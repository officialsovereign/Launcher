#![allow(dead_code)]

use std::fmt;

#[derive(Clone, Copy, Debug, PartialEq, Eq, Default)]
pub enum ServerMode {

    #[default]
    Live,

    Staging,

    Dev,
}

impl ServerMode {

    pub fn from_str_lenient(s: &str) -> ServerMode {
        match s.trim().to_ascii_lowercase().as_str() {
            "dev" => ServerMode::Dev,
            "staging" => ServerMode::Staging,
            _ => ServerMode::Live,
        }
    }

    pub fn as_str(self) -> &'static str {
        match self {
            ServerMode::Live => "live",
            ServerMode::Staging => "staging",
            ServerMode::Dev => "dev",
        }
    }

    pub fn ws_url(self) -> &'static str {
        match self {
            ServerMode::Live => "wss://ws.svrn.online",
            ServerMode::Staging | ServerMode::Dev => "wss://staging.svrn.online",
        }
    }
    pub fn auth_url(self) -> &'static str {
        "https://auth.svrn.online/auth"
    }
    pub fn cdn_base(self) -> &'static str {
        "https://cdn.svrn.online"
    }
    pub fn file_base(self) -> &'static str {
        "https://file.svrn.online"
    }

    pub fn skips_eac(self) -> bool {
        matches!(self, ServerMode::Staging | ServerMode::Dev)
    }

    pub fn skips_pak_checks(self) -> bool {
        matches!(self, ServerMode::Dev)
    }

    pub fn launch_policy_note(self) -> &'static str {
        match self {
            ServerMode::Staging => {
                "Staging server: skipping Easy Anti-Cheat, using the staging client DLL and the installed paks"
            }
            ServerMode::Dev => "Dev mode: skipping Easy Anti-Cheat and PAK checks",
            ServerMode::Live => "",
        }
    }
}

pub const DEV_MODE_RESTRICTED: &str = "Dev mode is limited to owners and admins";

impl fmt::Display for ServerMode {
    fn fmt(&self, f: &mut fmt::Formatter<'_>) -> fmt::Result {
        f.write_str(self.as_str())
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn mode_parsing_and_endpoints() {
        assert_eq!(ServerMode::from_str_lenient("DEV"), ServerMode::Dev);
        assert_eq!(ServerMode::from_str_lenient("staging"), ServerMode::Staging);
        assert_eq!(ServerMode::from_str_lenient("whatever"), ServerMode::Live);
        assert_eq!(ServerMode::Live.ws_url(), "wss://ws.svrn.online");
        assert_eq!(ServerMode::Staging.ws_url(), "wss://staging.svrn.online");
        assert!(ServerMode::Dev.skips_eac() && ServerMode::Dev.skips_pak_checks());
        assert!(ServerMode::Staging.skips_eac() && !ServerMode::Staging.skips_pak_checks());
        assert!(!ServerMode::Live.skips_eac());
    }
}
