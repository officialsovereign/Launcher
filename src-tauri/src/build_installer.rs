use std::collections::HashSet;
use std::io::Read;
use std::path::{Component, Path, PathBuf};
use std::sync::atomic::Ordering;

use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};
use tauri::{AppHandle, Emitter};

use crate::server_mode::ServerMode;
use crate::state::AppState;

pub fn is_trusted_download_host(host: &str) -> bool {
    let h = host.trim_end_matches('.').to_ascii_lowercase();
    h == "svrn.online"
        || h.ends_with(".svrn.online")
        || h == "drive.google.com"
        || h == "drive.usercontent.google.com"
        || h.ends_with(".googleusercontent.com")
}

pub fn build_client() -> Result<reqwest::Client, String> {
    use reqwest::redirect::Policy;
    let policy = Policy::custom(|attempt| {
        if attempt.previous().len() > 10 {
            return attempt.error("Too many download redirects");
        }
        match attempt.url().host_str() {
            Some(h) if is_trusted_download_host(h) => attempt.follow(),
            _ => attempt.error("Untrusted download redirect"),
        }
    });
    reqwest::Client::builder()
        .user_agent(crate::USER_AGENT)
        .redirect(policy)
        .build()
        .map_err(|e| format!("Failed to build client: {e}"))
}

pub const EOS_PRODUCT_ID: &str = "b3bbf288b4864a2e964a8a7494b1de41";
pub const EOS_SANDBOX_ID: &str = "6102f5e3c8714fa4be9b4cee26953c09";
pub const EOS_DEPLOYMENT_ID: &str = "efb2aca349cc4cdeaf773e113a4c0ea7";

pub const RUNTIME_SIGNATURE_PUBKEY: [u8; 65] = [
    0x04, 0xfc, 0x06, 0xef, 0x03, 0x47, 0xbd, 0xe9, 0x22, 0x5c, 0x26, 0x98, 0xcb, 0x0f, 0x65, 0xfb,
    0xd4, 0xb0, 0xcd, 0x56, 0x20, 0x01, 0xb7, 0xbc, 0x8c, 0xa5, 0xe3, 0xc6, 0x4e, 0x46, 0x61, 0xc3,
    0x40, 0xd7, 0x46, 0xc8, 0x08, 0x6a, 0x29, 0x8c, 0xfb, 0xd8, 0xe6, 0xdf, 0x75, 0x0d, 0x51, 0x02,
    0x74, 0xec, 0x0c, 0x43, 0xc5, 0xe5, 0xbf, 0x14, 0xfc, 0x73, 0x6a, 0xfc, 0xc7, 0x4d, 0x7b, 0x01,
    0x4e,
];

pub fn verify_p256_signature(message: &[u8], signature: &[u8]) -> bool {
    use p256::ecdsa::signature::Verifier;
    use p256::ecdsa::{DerSignature, Signature, VerifyingKey};

    let vk = match VerifyingKey::from_sec1_bytes(&RUNTIME_SIGNATURE_PUBKEY) {
        Ok(k) => k,
        Err(_) => return false,
    };
    if let Ok(sig) = Signature::from_slice(signature) {
        if vk.verify(message, &sig).is_ok() {
            return true;
        }
    }
    if let Ok(sig) = DerSignature::try_from(signature) {
        if vk.verify(message, &sig).is_ok() {
            return true;
        }
    }
    false
}

pub async fn fetch_and_verify_managed_pak(
    client: &reqwest::Client,
    entry: &ManagedPakManifestEntry,
) -> Result<Vec<u8>, String> {
    let url = entry.url.as_deref().ok_or("managed pak entry missing url")?;
    let sig_url = entry
        .sig_url
        .as_deref()
        .ok_or("managed pak entry missing sig_url")?;

    let pak = http_get(client, url).await?;
    if let Some(expect) = &entry.sha256 {
        if !expect.is_empty() && !hex::encode(Sha256::digest(&pak)).eq_ignore_ascii_case(expect) {
            return Err("managed pak sha256 mismatch".into());
        }
    }

    let sig = http_get(client, sig_url).await?;
    if let Some(expect) = &entry.sig_sha256 {
        if !expect.is_empty() && !hex::encode(Sha256::digest(&sig)).eq_ignore_ascii_case(expect) {
            return Err("managed pak signature sha256 mismatch".into());
        }
    }

    let sig_bytes = decode_signature(&sig);
    if !verify_p256_signature(&pak, &sig_bytes) {
        return Err(
            "Sovereign's game runtime failed its signature check, so it was removed.".into(),
        );
    }
    Ok(pak)
}

fn decode_signature(raw: &[u8]) -> Vec<u8> {
    if raw.len() == 64 || (raw.first() == Some(&0x30) && raw.len() >= 70 && raw.len() <= 72) {
        return raw.to_vec();
    }
    if let Ok(text) = std::str::from_utf8(raw) {
        let t = text.trim();
        if let Ok(b) = hex::decode(t) {
            return b;
        }
        use base64::Engine;
        if let Ok(b) = base64::engine::general_purpose::STANDARD.decode(t) {
            return b;
        }
    }
    raw.to_vec()
}

#[cfg(test)]
mod sig_tests {
    use super::*;

    #[test]
    fn runtime_pubkey_parses_as_p256() {
        use p256::ecdsa::VerifyingKey;
        assert!(VerifyingKey::from_sec1_bytes(&RUNTIME_SIGNATURE_PUBKEY).is_ok());
    }

    #[test]
    fn rejects_garbage_signatures() {
        assert!(!verify_p256_signature(b"payload", &[0u8; 64]));
        assert!(!verify_p256_signature(b"payload", &[0xABu8; 70]));
        assert!(!verify_p256_signature(b"payload", b""));
    }
}

pub const GAME_EXE: &str = "FortniteGame/Binaries/Win64/FortniteClient-Win64-Shipping.exe";
pub const EAC_SETUP_EXE: &str = "FortniteGame/Binaries/Win64/EasyAntiCheat/EasyAntiCheat_EOS_Setup.exe";
pub const EAC_SETTINGS_JSON: &str = "FortniteGame/Binaries/Win64/EasyAntiCheat/Settings.json";
pub const EAC_SPLASH: &str = "EasyAntiCheat/SplashScreen.png";

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct FileEntry {
    #[serde(alias = "File", alias = "path", alias = "name")]
    pub file: String,
    #[serde(alias = "FileSize", alias = "size", default)]
    pub size: u64,
    #[serde(alias = "ChunksIds", alias = "chunks", default)]
    pub chunks: Vec<String>,
    #[serde(alias = "Sha256", alias = "Hash", alias = "sha256", default)]
    pub sha256: Option<String>,
    #[serde(alias = "Url", alias = "url", default)]
    pub url: Option<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Manifest {
    #[serde(alias = "Name", alias = "name", alias = "version")]
    pub name: String,
    #[serde(alias = "Size", alias = "total", default)]
    pub size: u64,
    #[serde(alias = "Chunks", alias = "files")]
    pub files: Vec<FileEntry>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct ManagedPakManifestEntry {
    #[serde(alias = "Url", default)]
    pub url: Option<String>,
    #[serde(alias = "Sha256", alias = "Hash", default)]
    pub sha256: Option<String>,
    pub sig_url: Option<String>,
    pub sig_sha256: Option<String>,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct EacPackageEntry {
    #[serde(alias = "File", alias = "path", default)]
    pub file: String,
    #[serde(alias = "FileSize", alias = "size", default)]
    pub size: u64,
    #[serde(alias = "Sha256", alias = "Hash", default)]
    pub sha256: Option<String>,
}

impl Manifest {
    pub fn validate(&self) -> Result<(), String> {
        if self.name.trim().is_empty() {
            return Err("Invalid download version".into());
        }
        let mut seen = HashSet::new();
        let mut total: u64 = 0;
        for f in &self.files {
            if f.file.trim().is_empty() {
                return Err("Manifest file path cannot be empty".into());
            }
            let rel = f.file.replace('\\', "/");
            if is_unsafe_rel_path(&rel) {
                return Err(format!(
                    "Manifest file path '{}' escapes the install directory",
                    f.file
                ));
            }
            if f.chunks.is_empty() && f.url.is_none() && f.size != 0 {
                return Err("Manifest contains invalid file chunks".into());
            }
            if !seen.insert(rel.to_lowercase()) {
                return Err("Manifest contains duplicate destination paths".into());
            }
            total = total
                .checked_add(f.size)
                .ok_or("Manifest size overflow")?;
        }
        if self.size != 0 && total != self.size {
            return Err("Manifest total size does not match its files".into());
        }
        Ok(())
    }
}

fn is_unsafe_rel_path(rel: &str) -> bool {
    let p = Path::new(rel);
    if p.is_absolute() {
        return true;
    }
    let mut depth: i32 = 0;
    for c in p.components() {
        match c {
            Component::ParentDir => {
                depth -= 1;
                if depth < 0 {
                    return true;
                }
            }
            Component::Normal(_) => depth += 1,
            Component::CurDir => {}
            _ => return true,
        }
    }
    false
}

#[derive(Clone, Serialize)]
pub struct VerifyProgress {
    pub completed: u64,
    pub total: u64,
    pub file: String,
}

pub struct DownloadController;

impl DownloadController {
    pub async fn download(
        app: AppHandle,
        state: AppState,
        manifest: Manifest,
        install_dir: PathBuf,
    ) -> Result<(), String> {
        manifest.validate()?;
        let cdn = state.server_mode().cdn_base().to_string();
        let version = manifest.name.clone();
        let total: u64 = manifest.files.iter().map(|f| f.size).sum();
        let client = build_client()?;

        let mut completed: u64 = 0;
        for f in &manifest.files {
            if state.is_cancelled() {
                let _ = app.emit("download_cancelled", &f.file);
                return Err("download_cancelled".into());
            }
            while state.is_paused() && !state.is_cancelled() {
                tokio::time::sleep(std::time::Duration::from_millis(150)).await;
            }

            let dest = safe_join(&install_dir, &f.file)
                .ok_or("Manifest path is unsafe or escapes the install directory")?;
            if let Some(parent) = dest.parent() {
                tokio::fs::create_dir_all(parent)
                    .await
                    .map_err(|e| format!("Cannot write chunk: {e}"))?;
            }

            let tmp = dest.with_extension("svrn-part");
            let mut hasher = Sha256::new();
            let mut out = tokio::fs::File::create(&tmp)
                .await
                .map_err(|e| format!("Cannot write chunk: {e}"))?;
            use tokio::io::AsyncWriteExt;

            let sources: Vec<String> = if let Some(u) = &f.url {
                vec![u.clone()]
            } else {
                f.chunks
                    .iter()
                    .map(|id| format!("{cdn}/{version}/{id}.chunk"))
                    .collect()
            };

            for src in sources {
                let bytes = http_get(&client, &src).await?;
                let plain = gunzip(&bytes);
                hasher.update(&plain);
                out.write_all(&plain)
                    .await
                    .map_err(|e| format!("Cannot write chunk: {e}"))?;
                completed += plain.len() as u64;
                let _ = app.emit("progress", (completed, total));
            }
            out.flush().await.ok();
            drop(out);

            if let Some(expect) = &f.sha256 {
                let got = hex::encode(hasher.finalize());
                if !expect.is_empty() && !got.eq_ignore_ascii_case(expect) {
                    let _ = tokio::fs::remove_file(&tmp).await;
                    return Err(format!("Failed to finish {}: sha256 mismatch", f.file));
                }
            }
            tokio::fs::rename(&tmp, &dest)
                .await
                .map_err(|e| format!("Failed to finish {}: {e}", f.file))?;
        }

        let _ = app.emit("download_complete", &version);
        Ok(())
    }

    pub async fn verify(
        app: AppHandle,
        state: AppState,
        manifest: Manifest,
        install_dir: PathBuf,
    ) -> Result<Vec<String>, String> {
        manifest.validate()?;
        let total = manifest.files.len() as u64;
        let _ = app.emit("verify_scan_done", total);

        let mut to_repair = Vec::new();
        let mut done: u64 = 0;
        for f in &manifest.files {
            if state.is_cancelled() {
                let _ = app.emit("download_cancelled", &f.file);
                return Err("download_cancelled".into());
            }
            let dest = safe_join(&install_dir, &f.file)
                .ok_or("Manifest path is unsafe or escapes the install directory")?;
            let ok = verify_one(&dest, f).await;
            if !ok {
                to_repair.push(f.file.clone());
            }
            done += 1;
            let _ = app.emit(
                "verify_progress",
                VerifyProgress {
                    completed: done,
                    total,
                    file: f.file.clone(),
                },
            );
        }
        let _ = app.emit("verify_complete", to_repair.len() as u64);
        Ok(to_repair)
    }
}

async fn verify_one(path: &Path, f: &FileEntry) -> bool {
    let meta = match tokio::fs::metadata(path).await {
        Ok(m) => m,
        Err(_) => return false,
    };
    if f.size != 0 && meta.len() != f.size {
        return false;
    }
    if let Some(expect) = &f.sha256 {
        if expect.is_empty() {
            return true;
        }
        match sha256_file(path).await {
            Ok(got) => got.eq_ignore_ascii_case(expect),
            Err(_) => false,
        }
    } else {
        true
    }
}

async fn sha256_file(path: &Path) -> std::io::Result<String> {
    let data = tokio::fs::read(path).await?;
    let mut h = Sha256::new();
    h.update(&data);
    Ok(hex::encode(h.finalize()))
}

fn safe_join(root: &Path, rel: &str) -> Option<PathBuf> {
    let rel = rel.replace('\\', "/");
    if is_unsafe_rel_path(&rel) {
        return None;
    }
    let mut out = root.to_path_buf();
    for c in Path::new(&rel).components() {
        if let Component::Normal(p) = c {
            out.push(p);
        }
    }
    Some(out)
}

async fn http_get(client: &reqwest::Client, url: &str) -> Result<Vec<u8>, String> {
    let mut last = String::new();
    for attempt in 0..4u32 {
        match client.get(url).send().await.and_then(|r| r.error_for_status()) {
            Ok(resp) => match resp.bytes().await {
                Ok(b) => return Ok(b.to_vec()),
                Err(e) => last = e.to_string(),
            },
            Err(e) => last = e.to_string(),
        }
        tokio::time::sleep(std::time::Duration::from_millis(
            (200u64 << attempt).min(4000),
        ))
        .await;
    }
    Err(format!("failed to fetch {url}: {last}"))
}

fn gunzip(data: &[u8]) -> Vec<u8> {
    if data.len() >= 2 && data[0] == 0x1f && data[1] == 0x8b {
        let mut d = flate2::read::GzDecoder::new(data);
        let mut out = Vec::new();
        if d.read_to_end(&mut out).is_ok() {
            return out;
        }
    }
    data.to_vec()
}

pub fn write_eac_settings(install_dir: &Path) -> std::io::Result<()> {
    let settings = serde_json::json!({
        "title": "Sovereign",
        "executable": GAME_EXE,
        "productid": EOS_PRODUCT_ID,
        "sandboxid": EOS_SANDBOX_ID,
        "deploymentid": EOS_DEPLOYMENT_ID,
        "requested_splash": EAC_SPLASH,
        "wait_for_game_process_exit": "true",
        "hide_bootstrapper": "false"
    });
    let path = install_dir.join(EAC_SETTINGS_JSON.replace('/', std::path::MAIN_SEPARATOR_STR));
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent)?;
    }
    std::fs::write(path, serde_json::to_vec_pretty(&settings)?)
}

pub fn launch_game(install_dir: &Path, mode: ServerMode) -> Result<u32, String> {

    crate::build_manager::refresh_launch_runtime(mode);
    let note = mode.launch_policy_note();
    if !note.is_empty() {
        crate::logging::launcher_log(note);
    }

    crate::logging::launcher_log("Checking Fortnite executable");
    let game = install_dir.join(GAME_EXE.replace('/', std::path::MAIN_SEPARATOR_STR));

    if mode == ServerMode::Staging {
        crate::build_manager::verify_staging_client(install_dir)?;
    }

    let target = if mode.skips_eac() {

        game
    } else {
        write_eac_settings(install_dir).map_err(|e| format!("Failed to launch: {e}"))?;
        let eac = install_dir.join(EAC_SETUP_EXE.replace('/', std::path::MAIN_SEPARATOR_STR));
        if eac.exists() {
            crate::logging::launcher_log("Easy Anti-Cheat service already installed");
        }
        if eac.exists() {
            eac
        } else {
            game
        }
    };

    let child = std::process::Command::new(&target)
        .current_dir(install_dir)
        .spawn()
        .map_err(|e| format!("Failed to launch {}: {e}", target.display()))?;
    if !mode.skips_eac() {
        crate::logging::launcher_log("Easy Anti-Cheat setup completed");
    }
    Ok(child.id())
}
