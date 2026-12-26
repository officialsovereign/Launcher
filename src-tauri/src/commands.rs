use std::path::{Path, PathBuf};

use tauri::{AppHandle, Emitter, Manager, State};

use crate::build_installer::{DownloadController, Manifest};

use crate::build_manager::{self, Build};
use crate::state::{AppState, ServerMode};

#[tauri::command]
pub fn validate_path(path: String) -> Result<String, String> {
    let p = Path::new(&path);
    if !p.exists() {
        std::fs::create_dir_all(p).map_err(|e| e.to_string())?;
    }
    if let Ok(exe) = std::env::current_exe() {
        if let Some(exe_dir) = exe.parent() {
            if p.starts_with(exe_dir) {
                return Err(format!(
                    "The Sovereign launcher is installed inside your game folder ({}). \
                     Put the game in its own folder, for example C:\\Sovereign, and choose that folder in the Library.",
                    exe_dir.display()
                ));
            }
        }
    }
    let marker = p.join(format!(".sovereign-write-test-{}", std::process::id()));
    std::fs::write(&marker, b"ok").map_err(|_| "This folder is not writable.".to_string())?;
    let _ = std::fs::remove_file(&marker);
    Ok("Build path and executable validated".into())
}

#[tauri::command]
pub fn add_build(
    path: String,
    name: Option<String>,
    version: Option<String>,
) -> Result<Build, String> {
    validate_path(path.clone())?;
    Ok(Build {
        id: build_manager::path_id(&path),
        build_version: version.unwrap_or_default(),
        season: String::new(),
        season_name: name.unwrap_or_default(),
        time_played: 0,
        build_path: path,
        season_icon: String::new(),
        installed: false,
    })
}

#[tauri::command]
pub fn finalize_add_build(build: Build) -> Result<(), String> {
    build_manager::finalize(build)
}

#[tauri::command]
pub fn remove_build(path: String) -> Result<(), String> {
    build_manager::remove(&path)
}

#[tauri::command]
pub fn open_build_folder(path: String) -> Result<(), String> {
    open_in_explorer(Path::new(&path))
}

#[tauri::command]
pub fn get_builds() -> Result<Vec<Build>, String> {
    build_manager::load_builds()
}

#[tauri::command]
pub fn get_drives() -> Result<Vec<(String, String, u64, u64, String)>, String> {
    #[cfg(windows)]
    {
        use sysinfo::{DiskExt, DiskKind, System, SystemExt};
        let mut sys = System::new();
        sys.refresh_disks_list();
        let mut out = Vec::new();
        for d in sys.disks() {
            let name = d.name().to_string_lossy().trim().to_string();
            let mount = d.mount_point().to_string_lossy().to_string();
            let kind = if d.is_removable() {
                "removable"
            } else {
                match d.kind() {
                    DiskKind::SSD => "ssd",
                    DiskKind::HDD => "hdd",
                    _ => "fixed",
                }
            };
            out.push((name, mount, d.total_space(), d.available_space(), kind.to_string()));
        }
        Ok(out)
    }
    #[cfg(not(windows))]
    {
        Ok(Vec::new())
    }
}

fn open_in_explorer(path: &Path) -> Result<(), String> {
    #[cfg(windows)]
    {
        std::process::Command::new("explorer")
            .arg(path)
            .spawn()
            .map_err(|e| e.to_string())?;
    }
    Ok(())
}

fn manifest_with_version(mut manifest: Manifest, version: Option<String>) -> Manifest {
    if let Some(v) = version {
        if !v.is_empty() {
            manifest.name = v;
        }
    }
    manifest
}

#[tauri::command]
pub async fn download(
    app: AppHandle,
    state: State<'_, AppState>,
    manifest: Manifest,
    version: Option<String>,
    path: String,
) -> Result<(), String> {
    let st = state.inner().clone();
    if !st.try_begin() {
        return Err("Another download or verification is already running".into());
    }
    let manifest = manifest_with_version(manifest, version);
    let res = DownloadController::download(app, st.clone(), manifest, PathBuf::from(path)).await;
    st.end_busy();
    res
}

#[tauri::command]
pub async fn verify_build(
    app: AppHandle,
    state: State<'_, AppState>,
    manifest: Manifest,
    version: Option<String>,
    path: String,
) -> Result<Vec<String>, String> {
    let st = state.inner().clone();
    if !st.try_begin() {
        return Err("Another download or verification is already running".into());
    }
    let manifest = manifest_with_version(manifest, version);
    let install = PathBuf::from(&path);
    let needs = match DownloadController::verify(app.clone(), st.clone(), manifest.clone(), install.clone()).await {
        Ok(v) => v,
        Err(e) => {
            st.end_busy();
            return Err(e);
        }
    };
    if !needs.is_empty() {
        let subset = Manifest {
            name: manifest.name.clone(),
            size: 0,
            files: manifest.files.iter().filter(|f| needs.contains(&f.file)).cloned().collect(),
        };
        if let Err(e) = DownloadController::download(app, st.clone(), subset, install).await {
            st.end_busy();
            return Err(e);
        }
    }
    st.end_busy();
    Ok(needs)
}

#[tauri::command]
pub fn install_space(path: String, needed: Option<u64>) -> Result<serde_json::Value, String> {
    use sysinfo::{DiskExt, System, SystemExt};
    let install = PathBuf::from(&path);
    let drive = install
        .components()
        .next()
        .map(|c| c.as_os_str().to_string_lossy().to_string())
        .ok_or_else(|| format!("Cannot resolve install directory: {}", install.display()))?;

    let mut sys = System::new();
    sys.refresh_disks_list();

    let mut available: u64 = 0;
    let mut best_len: usize = 0;
    for d in sys.disks() {
        let mp = d.mount_point();
        if install.starts_with(mp) {
            let l = mp.as_os_str().len();
            if l >= best_len {
                best_len = l;
                available = d.available_space();
            }
        }
    }

    let needed = needed.unwrap_or(0);
    let failed = best_len == 0;
    Ok(serde_json::json!({
        "drive": drive,
        "needed": needed,
        "available": available,
        "failed": failed,
    }))
}

#[tauri::command]
pub fn pause_download(state: State<'_, AppState>) -> Result<(), String> {
    state.set_paused(true);
    Ok(())
}

#[tauri::command]
pub fn resume_download(state: State<'_, AppState>) -> Result<(), String> {
    state.set_paused(false);
    Ok(())
}

#[tauri::command]
pub fn cancel_download(state: State<'_, AppState>) -> Result<(), String> {
    state.request_cancel();
    Ok(())
}

#[tauri::command]
pub async fn verify_and_launch(
    _token: String,
    _username: String,
    check_id: Option<String>,
) -> Result<(), String> {
    crate::device_check::verify_and_launch(check_id).await
}

#[tauri::command]
pub async fn prepare_device_check() -> Result<(), String> {
    crate::device_check::prepare().await
}

#[allow(clippy::too_many_arguments)]
#[tauri::command]
pub async fn launch_build(
    app: AppHandle,
    state: State<'_, AppState>,
    path: String,
    email: Option<String>,
    auth_token: Option<String>,
    admin: Option<bool>,
    dev_mode: Option<bool>,
    dev_pak: Option<bool>,
    device_check_id: Option<String>,
    spectate: Option<serde_json::Value>,
) -> Result<u32, String> {

    let _ = (email, auth_token, admin, dev_mode, dev_pak, device_check_id, spectate);
    let install = PathBuf::from(&path);
    crate::logging::launcher_log("Starting Sovereign game process");
    let pid = crate::build_installer::launch_game(&install, state.server_mode())?;
    state.set_game_pid(Some(pid));
    crate::logging::launcher_log("Sovereign started successfully");

    let _ = app.emit("game-started", ());
    let app2 = app.clone();
    let st2 = state.inner().clone();
    tauri::async_runtime::spawn(async move {
        loop {
            tokio::time::sleep(std::time::Duration::from_secs(2)).await;
            if !process_alive(pid) {
                break;
            }
        }
        st2.set_game_pid(None);
        let _ = app2.emit("game-exited", ());
    });
    Ok(pid)
}

fn process_alive(pid: u32) -> bool {
    use sysinfo::{System, SystemExt};
    let mut sys = System::new();
    sys.refresh_processes();
    sys.process(sysinfo::Pid::from(pid as usize)).is_some()
}

#[tauri::command]
pub fn check_process(state: State<'_, AppState>, process_name: Option<String>) -> Result<bool, String> {
    use sysinfo::{ProcessExt, System, SystemExt};
    if let Some(pid) = state.game_pid() {
        let mut sys = System::new();
        sys.refresh_processes();
        if sys.process(sysinfo::Pid::from(pid as usize)).is_some() {
            return Ok(true);
        }
    }
    if let Some(name) = process_name {
        let mut sys = System::new();
        sys.refresh_processes();
        let found = sys.processes().values().any(|p| p.name().eq_ignore_ascii_case(&name));
        return Ok(found);
    }
    Ok(false)
}

#[tauri::command]
pub fn close_process(state: State<'_, AppState>) -> Result<(), String> {
    stop_game(state)
}

#[tauri::command]
pub fn stop_game(state: State<'_, AppState>) -> Result<(), String> {
    use sysinfo::{ProcessExt, System, SystemExt};
    if let Some(pid) = state.game_pid() {
        let mut sys = System::new();
        sys.refresh_processes();
        if let Some(proc_) = sys.process(sysinfo::Pid::from(pid as usize)) {
            proc_.kill();
        }
        state.set_game_pid(None);
    }
    Ok(())
}

#[tauri::command]
pub fn set_taskbar_progress(
    app: AppHandle,
    state: Option<String>,
    completed: Option<f64>,
    total: Option<f64>,
) -> Result<(), String> {
    use tauri::window::{ProgressBarState, ProgressBarStatus};
    if let Some(win) = app.get_webview_window("main") {
        let frac = match (completed, total) {
            (Some(c), Some(t)) if t > 0.0 => (c / t).clamp(0.0, 1.0),
            _ => 0.0,
        };
        let status = match state.as_deref().unwrap_or("") {
            "none" | "" => ProgressBarStatus::None,
            "paused" => ProgressBarStatus::Paused,
            "error" => ProgressBarStatus::Error,
            "indeterminate" => ProgressBarStatus::Indeterminate,
            _ => ProgressBarStatus::Normal,
        };
        let bar = ProgressBarState {
            status: Some(status),
            progress: Some((frac * 100.0) as u64),
        };
        win.set_progress_bar(bar).map_err(|e| e.to_string())?;
    }
    Ok(())
}

#[tauri::command]
pub fn set_auth_token(state: State<'_, AppState>, token: String) -> Result<(), String> {
    crate::auth::write_token_file(&token).map_err(|e| e.to_string())?;
    state.set_token(Some(token));
    Ok(())
}

#[tauri::command]
pub fn get_auth_token(state: State<'_, AppState>) -> Result<Option<String>, String> {
    Ok(state.token().or_else(crate::auth::read_token_file))
}

#[tauri::command]
pub fn clear_auth_token(state: State<'_, AppState>) -> Result<(), String> {
    let _ = std::fs::remove_file(crate::auth::token_file());
    state.set_token(None);
    Ok(())
}

#[tauri::command]
pub fn set_server_mode(state: State<'_, AppState>, mode: String) -> Result<(), String> {
    let m = ServerMode::from_str_lenient(&mode);
    state.set_server_mode(m);
    Ok(())
}

#[tauri::command]
pub async fn storage_clear(app: AppHandle) -> Result<(), String> {
    let _ = std::fs::remove_file(crate::auth::token_file());
    if let Some(win) = app.get_webview_window("main") {
        let _ = win.clear_all_browsing_data();
    }
    Ok(())
}

#[tauri::command]
pub fn bug_report_read_image(path: String) -> Result<String, String> {
    crate::bug_report::read_image(&path)
}

#[tauri::command]
pub fn bug_report_check_video(path: String) -> Result<u64, String> {
    crate::bug_report::check_video(&path)
}

#[tauri::command]
pub async fn bug_report_send(
    upload_url: String,
    pass: Option<String>,
    include_logs: Option<bool>,
    screenshot_jpeg_b64: Option<String>,
    video_path: Option<String>,
) -> Result<serde_json::Value, String> {
    crate::bug_report::send(
        &upload_url,
        "FortniteClient-Win64-Shipping.exe",
        pass,
        include_logs.unwrap_or(true),
        screenshot_jpeg_b64,
        video_path,
    )
    .await
}

#[tauri::command]
pub fn bug_report_preview() -> Result<serde_json::Value, String> {
    Ok(serde_json::json!({ "screenshot": null, "video": null }))
}

#[tauri::command]
pub fn spectate_send(app: AppHandle, address: String) -> Result<String, String> {
    app.emit("spectate_send_request", serde_json::json!({ "address": address }))
        .map_err(|e| e.to_string())?;
    Ok("launch".into())
}

#[tauri::command]
pub fn take_spectate_request(state: State<'_, AppState>) -> Result<Option<String>, String> {
    Ok(state.take_pending_spectate())
}
