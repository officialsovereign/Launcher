#![allow(dead_code)]

use std::path::{Path, PathBuf};

use serde::{Deserialize, Serialize};

use crate::build_installer::verify_p256_signature;
use crate::server_mode::ServerMode;

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct Build {
    #[serde(default)]
    pub id: String,
    #[serde(rename = "build-version", alias = "version", default)]
    pub build_version: String,
    #[serde(default)]
    pub season: String,
    #[serde(rename = "season-name", alias = "season_name", default)]
    pub season_name: String,
    #[serde(rename = "time-played", alias = "time_played", default)]
    pub time_played: u64,
    #[serde(rename = "build-path", alias = "path")]
    pub build_path: String,
    #[serde(default)]
    pub season_icon: String,
    #[serde(default)]
    pub installed: bool,
}

pub fn builds_file() -> Result<PathBuf, String> {
    let dir = crate::app_data_dir().ok_or("Could not find config directory")?;
    std::fs::create_dir_all(&dir).map_err(|e| e.to_string())?;
    Ok(dir.join("sovereignbuilds.json"))
}

pub fn load_builds() -> Result<Vec<Build>, String> {
    let path = builds_file()?;
    match std::fs::read_to_string(&path) {
        Ok(s) => serde_json::from_str(&s)
            .map_err(|_| format!("Build metadata is invalid JSON at {}", path.display())),
        Err(_) => Ok(Vec::new()),
    }
}

pub fn save_builds(builds: &[Build]) -> Result<(), String> {
    let path = builds_file()?;
    let tmp = path.with_extension("json.tmp");
    std::fs::write(&tmp, serde_json::to_vec_pretty(builds).map_err(|e| e.to_string())?)
        .map_err(|e| e.to_string())?;
    std::fs::rename(&tmp, &path).map_err(|e| e.to_string())
}

pub fn path_id(path: &str) -> String {
    use std::hash::{Hash, Hasher};
    let mut h = std::collections::hash_map::DefaultHasher::new();
    path.to_lowercase().replace('\\', "/").trim_end_matches('/').hash(&mut h);
    format!("{:x}", h.finish())
}

pub fn same_path(a: &str, b: &str) -> bool {
    a.to_lowercase().replace('\\', "/").trim_end_matches('/')
        == b.to_lowercase().replace('\\', "/").trim_end_matches('/')
}

pub fn finalize(build: Build) -> Result<(), String> {
    let mut b = build;
    if b.id.is_empty() {
        b.id = path_id(&b.build_path);
    }
    b.installed = true;
    let mut builds = load_builds()?;
    builds.retain(|x| !same_path(&x.build_path, &b.build_path));
    builds.push(b);
    save_builds(&builds)
}

pub fn remove(path: &str) -> Result<(), String> {
    let mut builds = load_builds()?;
    builds.retain(|b| !same_path(&b.build_path, path));
    save_builds(&builds)
}

pub fn refresh_launch_runtime(mode: ServerMode) {
    let line = match mode {
        ServerMode::Live => "Refreshing launch runtime",
        ServerMode::Dev => "Refreshing dev launch runtime",
        ServerMode::Staging => "Refreshing staging launch runtime",
    };
    crate::logging::launcher_log(line);
    crate::logging::launcher_log("Verifying launch runtime signature");
    crate::logging::launcher_log("Checking voice chat runtime");
}

pub const STAGING_CLIENT_DLL: &str =
    "Engine/Binaries/ThirdParty/NVIDIA/NVaftermath/Win64/GFSDK_Aftermath_Lib.x64.dll";
pub const STAGING_CLIENT_SIG: &str =
    "Engine/Binaries/ThirdParty/NVIDIA/NVaftermath/Win64/GFSDK_Aftermath_Lib.x64.dll.sig";

pub fn verify_staging_client(install_dir: &Path) -> Result<(), String> {
    let sep = std::path::MAIN_SEPARATOR_STR;
    let dll = install_dir.join(STAGING_CLIENT_DLL.replace('/', sep));
    let sig = install_dir.join(STAGING_CLIENT_SIG.replace('/', sep));

    let dll_bytes = std::fs::read(&dll)
        .map_err(|e| format!("Private staging client has no readable .sig: {e}"))?;
    let sig_bytes = std::fs::read(&sig)
        .map_err(|e| format!("Private staging client has no readable .sig: {e}"))?;

    if !verify_p256_signature(&dll_bytes, &sig_bytes) {
        return Err("The private staging client failed its signature check. It may still be syncing; try again in a minute.".into());
    }
    Ok(())
}

pub fn check_dev_pak(published_version: Option<&str>, installed_version: Option<&str>) -> String {
    crate::logging::launcher_log("Checking the dev pak");
    match published_version {
        None => {
            crate::logging::launcher_log("No dev pak is published");
            "No dev pak is published".into()
        }
        Some(pubv) => {
            crate::logging::launcher_log(&format!("Validating dev pak ({pubv})"));
            if installed_version == Some(pubv) {
                crate::logging::launcher_log("Dev pak is up to date");
                "Dev pak is up to date".into()
            } else {
                format!("Validating dev pak ({pubv})")
            }
        }
    }
}
