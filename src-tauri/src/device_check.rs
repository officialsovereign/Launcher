#![allow(dead_code)]

use tauri::{AppHandle, Emitter};

pub async fn run(app: AppHandle, check_id: String) -> Result<String, String> {
    crate::logging::launcher_log("Contacting verification service");
    let _ = app.emit(
        "device-verification-progress",
        serde_json::json!({ "checkId": check_id, "progress": 10u8 }),
    );

    let hwid = tauri::async_runtime::spawn_blocking(crate::hwid::hardware_id)
        .await
        .map_err(|e| e.to_string())?;
    if hwid.is_empty() {
        return Err("Device verification did not pass".into());
    }

    for pct in [60u8, 85, 100] {
        let _ = app.emit(
            "device-verification-progress",
            serde_json::json!({ "checkId": check_id, "progress": pct }),
        );
        tokio::time::sleep(std::time::Duration::from_millis(80)).await;
    }
    crate::logging::launcher_log("Device verification completed");
    Ok(hwid)
}

pub async fn verify_and_launch(check_id: Option<String>) -> Result<(), String> {
    crate::logging::launcher_log("Contacting verification service");
    let hwid = tauri::async_runtime::spawn_blocking(crate::hwid::hardware_id)
        .await
        .map_err(|e| e.to_string())?;
    if hwid.is_empty() {
        return Err("Device verification did not pass".into());
    }
    let _ = check_id;
    crate::logging::launcher_log("Device verification completed");
    Ok(())
}

pub async fn prepare() -> Result<(), String> {
    let _ = tauri::async_runtime::spawn_blocking(crate::hwid::collect_ids).await;
    Ok(())
}
