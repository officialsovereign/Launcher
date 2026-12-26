pub const PIPE_NAME: &str = r"\\.\pipe\SovereignSpectate";

use tauri::{AppHandle, Emitter, Manager};

#[cfg(windows)]
pub fn serve(app: AppHandle) {
    tauri::async_runtime::spawn(async move {
        use tokio::io::AsyncReadExt;
        use tokio::net::windows::named_pipe::ServerOptions;
        loop {
            let server = match ServerOptions::new()
                .first_pipe_instance(false)
                .create(PIPE_NAME)
            {
                Ok(s) => s,
                Err(_) => {
                    tokio::time::sleep(std::time::Duration::from_millis(500)).await;
                    continue;
                }
            };
            if server.connect().await.is_err() {
                continue;
            }
            let mut server = server;
            let mut buf = Vec::new();
            if server.read_to_end(&mut buf).await.is_ok() {
                if let Ok(url) = String::from_utf8(buf) {
                    let url = url.trim().to_string();
                    if !url.is_empty() {
                        handle_deep_link(&app, &url);
                    }
                }
            }
        }
    });
}

#[cfg(not(windows))]
pub fn serve(_app: AppHandle) {}

#[cfg(windows)]
pub async fn forward_to_primary(url: &str) -> bool {
    use tokio::io::AsyncWriteExt;
    use tokio::net::windows::named_pipe::ClientOptions;
    match ClientOptions::new().open(PIPE_NAME) {
        Ok(mut client) => client.write_all(url.as_bytes()).await.is_ok(),
        Err(_) => false,
    }
}

#[cfg(not(windows))]
pub async fn forward_to_primary(_url: &str) -> bool {
    false
}

pub fn handle_deep_link(app: &AppHandle, url: &str) {
    crate::logging::launcher_log(&format!("deep link: {url}"));
    let rest = url
        .strip_prefix("sovereign://")
        .or_else(|| url.strip_prefix("sovereign:"))
        .unwrap_or(url);

    if let Some(spec) = rest
        .strip_prefix("spectate/")
        .or_else(|| rest.strip_prefix("spectate"))
    {
        let pass = spec.trim_end_matches('/').to_string();
        if let Some(st) = app.try_state::<crate::state::AppState>() {
            st.set_pending_spectate(Some(pass));
        }
        let _ = app.emit("spectate-deep-link", spec.to_string());
    } else {
        let _ = app.emit("auth-deep-link", rest.to_string());
    }
}
