use std::sync::Arc;
use parking_lot::Mutex;

pub use crate::server_mode::ServerMode;

#[derive(Clone, Debug, Default, serde::Serialize, serde::Deserialize)]
pub struct UserState {
    #[serde(default)]
    pub email: Option<String>,
    #[serde(default, rename = "authToken")]
    pub auth_token: Option<String>,
    #[serde(default)]
    pub admin: bool,
    #[serde(default, rename = "devMode")]
    pub dev_mode: bool,
    #[serde(default, rename = "deviceCheckId")]
    pub device_check_id: Option<String>,
    #[serde(default)]
    pub spectate: Option<serde_json::Value>,
    #[serde(default, rename = "gameRunningState")]
    pub game_running_state: Option<String>,
    #[serde(default, rename = "checkId")]
    pub check_id: Option<String>,
}

#[derive(Clone)]
pub struct AppState {
    inner: Arc<Inner>,
}

pub struct Inner {
    pub server_mode: Mutex<ServerMode>,
    pub auth_token: Mutex<Option<String>>,
    pub user_state: Mutex<UserState>,
    pub busy: Mutex<bool>,
    pub cancel: Arc<std::sync::atomic::AtomicBool>,
    pub paused: Arc<std::sync::atomic::AtomicBool>,
    pub game_pid: Mutex<Option<u32>>,
    pub pending_spectate: Mutex<Option<String>>,
}

impl AppState {
    pub fn new() -> Self {
        AppState {
            inner: Arc::new(Inner {
                server_mode: Mutex::new(ServerMode::Live),
                auth_token: Mutex::new(None),
                user_state: Mutex::new(UserState::default()),
                busy: Mutex::new(false),
                cancel: Arc::new(std::sync::atomic::AtomicBool::new(false)),
                paused: Arc::new(std::sync::atomic::AtomicBool::new(false)),
                game_pid: Mutex::new(None),
                pending_spectate: Mutex::new(None),
            }),
        }
    }

    pub fn set_pending_spectate(&self, pass: Option<String>) {
        *self.inner.pending_spectate.lock() = pass;
    }
    pub fn take_pending_spectate(&self) -> Option<String> {
        self.inner.pending_spectate.lock().take()
    }

    pub fn server_mode(&self) -> ServerMode {
        *self.inner.server_mode.lock()
    }
    pub fn set_server_mode(&self, m: ServerMode) {
        *self.inner.server_mode.lock() = m;
    }
    pub fn token(&self) -> Option<String> {
        self.inner.auth_token.lock().clone()
    }
    pub fn set_token(&self, t: Option<String>) {
        *self.inner.auth_token.lock() = t;
    }
    pub fn game_pid(&self) -> Option<u32> {
        *self.inner.game_pid.lock()
    }
    pub fn user_state_guard(&self) -> parking_lot::MutexGuard<'_, UserState> {
        self.inner.user_state.lock()
    }
    pub fn set_user_state(&self, us: UserState) {
        *self.inner.user_state.lock() = us;
    }
    pub fn user_state(&self) -> UserState {
        self.inner.user_state.lock().clone()
    }
    pub fn set_game_pid(&self, pid: Option<u32>) {
        *self.inner.game_pid.lock() = pid;
    }

    pub fn try_begin(&self) -> bool {
        let mut b = self.inner.busy.lock();
        if *b {
            false
        } else {
            *b = true;
            self.inner.cancel.store(false, std::sync::atomic::Ordering::SeqCst);
            self.inner.paused.store(false, std::sync::atomic::Ordering::SeqCst);
            true
        }
    }
    pub fn end_busy(&self) {
        *self.inner.busy.lock() = false;
    }
    pub fn request_cancel(&self) {
        self.inner.cancel.store(true, std::sync::atomic::Ordering::SeqCst);
    }
    pub fn set_paused(&self, v: bool) {
        self.inner.paused.store(v, std::sync::atomic::Ordering::SeqCst);
    }
    pub fn is_cancelled(&self) -> bool {
        self.inner.cancel.load(std::sync::atomic::Ordering::SeqCst)
    }
    pub fn is_paused(&self) -> bool {
        self.inner.paused.load(std::sync::atomic::Ordering::SeqCst)
    }
}

impl Default for AppState {
    fn default() -> Self {
        Self::new()
    }
}
