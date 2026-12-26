#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

mod auth;
mod bug_report;
mod build_installer;
mod build_manager;
mod commands;
mod device_check;
mod hwid;
mod logging;
mod server_mode;
mod spectate;
mod state;
mod updater;
mod ws;

use std::path::PathBuf;

use tauri::{Emitter, Manager};

use state::AppState;

pub const USER_AGENT: &str = concat!("Sovereign/", env!("CARGO_PKG_VERSION"));

pub fn app_data_dir() -> Option<PathBuf> {
    std::env::var_os("LOCALAPPDATA")
        .map(|p| PathBuf::from(p).join("rocks.sovereign"))
}

fn main() {
    let primary = acquire_single_instance();
    if !primary {
        if let Some(url) = deep_link_from_args() {
            let rt = tokio::runtime::Builder::new_current_thread()
                .enable_all()
                .build()
                .unwrap();
            rt.block_on(async { spectate::forward_to_primary(&url).await });
        }
        return;
    }

    logging::launcher_log("Launcher 1.0.7 started");

    tauri::Builder::default()
        .plugin(tauri_plugin_deep_link::init())
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_os::init())
        .plugin(tauri_plugin_shell::init())
        .plugin(tauri_plugin_updater::Builder::new().build())
        .manage(AppState::new())
        .invoke_handler(tauri::generate_handler![
            commands::add_build,
            commands::open_build_folder,
            commands::remove_build,
            commands::finalize_add_build,
            commands::validate_path,
            commands::check_process,
            commands::close_process,
            commands::stop_game,
            commands::verify_build,
            commands::install_space,
            commands::pause_download,
            commands::resume_download,
            commands::cancel_download,
            commands::launch_build,
            commands::verify_and_launch,
            commands::set_auth_token,
            commands::set_taskbar_progress,
            commands::bug_report_read_image,
            commands::bug_report_check_video,
            commands::bug_report_send,
            commands::set_server_mode,
            commands::spectate_send,
            commands::storage_clear,
            commands::get_builds,
            commands::get_drives,
            commands::download,
            commands::prepare_device_check,
            commands::get_auth_token,
            commands::clear_auth_token,
            commands::bug_report_preview,
            commands::take_spectate_request,
        ])
        .setup(|app| {
            let handle = app.handle().clone();
            let st = app.state::<AppState>().inner().clone();

            if let Some(tok) = auth::read_token_file() {
                st.set_token(Some(tok));
            }

            {
                use tauri_plugin_deep_link::DeepLinkExt;
                let _ = app.deep_link().register_all();
                let h = handle.clone();
                app.deep_link().on_open_url(move |event| {
                    for url in event.urls() {
                        spectate::handle_deep_link(&h, url.as_str());
                    }
                });
            }

            spectate::serve(handle.clone());

            ws::spawn(handle.clone(), st.clone());

            if let Err(e) = build_tray(app) {
                logging::launcher_log(&format!("tray init failed: {e}"));
            }

            updater::spawn_update_check(handle.clone());

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running Sovereign");
}

fn build_tray(app: &tauri::App) -> tauri::Result<()> {
    use tauri::menu::{MenuBuilder, MenuItemBuilder};
    use tauri::tray::TrayIconBuilder;

    let show = MenuItemBuilder::with_id("show", "Open Sovereign").build(app)?;
    let update = MenuItemBuilder::with_id("update", "Check for updates").build(app)?;
    let quit = MenuItemBuilder::with_id("quit", "Quit").build(app)?;
    let menu = MenuBuilder::new(app).items(&[&show, &update, &quit]).build()?;

    let _tray = TrayIconBuilder::with_id("sovereign-tray")
        .tooltip("Sovereign")
        .icon(app.default_window_icon().unwrap().clone())
        .menu(&menu)
        .on_menu_event(|app, event| match event.id().as_ref() {
            "show" => {
                if let Some(w) = app.get_webview_window("main") {
                    let _ = w.show();
                    let _ = w.set_focus();
                }
            }
            "update" => {
                let _ = app.emit("tray-check-for-updates", ());
            }
            "quit" => app.exit(0),
            _ => {}
        })
        .build(app)?;
    Ok(())
}

#[cfg(windows)]
fn acquire_single_instance() -> bool {
    use windows::core::PCWSTR;
    use windows::Win32::Foundation::{GetLastError, ERROR_ALREADY_EXISTS};
    use windows::Win32::System::Threading::CreateMutexW;

    let name: Vec<u16> = "rocks.sovereign-single\0".encode_utf16().collect();
    unsafe {
        let handle = CreateMutexW(None, false, PCWSTR(name.as_ptr()));
        if handle.is_err() {
            return true;
        }
        std::mem::forget(handle);
        GetLastError() != ERROR_ALREADY_EXISTS
    }
}

#[cfg(not(windows))]
fn acquire_single_instance() -> bool {
    true
}

fn deep_link_from_args() -> Option<String> {
    std::env::args().find(|a| a.starts_with("sovereign://"))
}
