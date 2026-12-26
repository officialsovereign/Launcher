use tauri::{AppHandle, Emitter};

pub fn spawn_update_check(app: AppHandle) {
    tauri::async_runtime::spawn(async move {
        check_now(&app).await;
    });
}

pub async fn check_now(app: &AppHandle) {
    use tauri_plugin_updater::UpdaterExt;
    match app.updater() {
        Ok(updater) => match updater.check().await {
            Ok(Some(update)) => {
                let _ = app.emit(
                    "update_available",
                    serde_json::json!({ "version": update.version }),
                );
            }
            Ok(None) => {}
            Err(e) => crate::logging::launcher_log(&format!("update check failed: {e}")),
        },
        Err(e) => crate::logging::launcher_log(&format!("updater unavailable: {e}")),
    }
}
