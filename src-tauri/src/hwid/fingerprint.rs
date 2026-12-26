#![allow(dead_code)]

use serde::{Deserialize, Serialize};
use sha2::{Digest, Sha256};

use super::collect_ids;

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
pub struct HwidIds {
    pub machine_guid: String,
    pub volume_serial: String,
    pub windows_product_id: String,
    pub board_product: String,
    pub board_vendor: String,
    pub bios_version: String,
    pub cpu_id: String,
    pub nic_ids: Vec<String>,
    pub usb_serials: Vec<String>,
    pub partition_guids: Vec<String>,
    pub bluetooth_addrs: Vec<String>,
    pub monitor_ids: Vec<String>,
    pub ram_modules: Vec<String>,
    pub tpm_ek: String,
}

#[derive(Clone, Debug, Serialize, Deserialize)]
pub struct HwidCheckRequest {
    pub game_version: String,
    pub hwid: String,
    pub ids: HwidIds,
    pub token: String,
    pub username: String,
}

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
pub struct HwidCheckResponse {
    #[serde(default)]
    pub session_token: Option<String>,
    #[serde(default)]
    pub deep_nonce: Option<String>,
    #[serde(default)]
    pub expires_in_ms: Option<u64>,
    #[serde(default)]
    pub attest_blob: Option<String>,
    #[serde(default)]
    pub attest_nonce: Option<String>,
    #[serde(flatten)]
    pub extra: serde_json::Value,
}

pub fn hardware_id() -> String {
    hwid_from_ids(&collect_ids())
}

pub fn hwid_from_ids(ids: &HwidIds) -> String {

    let sections: Vec<String> = vec![
        format!("machine_guid={}", ids.machine_guid),
        format!("volume={}", ids.volume_serial),
        format!("winpid={}", ids.windows_product_id),
        format!("board={}|{}|{}", ids.board_vendor, ids.board_product, ids.bios_version),
        format!("cpu={}", ids.cpu_id),
        format!("nic={}", ids.nic_ids.join(",")),
        format!("tpm={}", ids.tpm_ek),
        format!("monitor={}", ids.monitor_ids.join(",")),
        format!("partition={}", ids.partition_guids.join(",")),
        format!("bluetooth={}", ids.bluetooth_addrs.join(",")),
        format!("usb={}", ids.usb_serials.join(",")),
        format!("ram={}", ids.ram_modules.join(",")),
    ];
    let canon = sections.join("|");
    hex::encode(Sha256::digest(canon.as_bytes()))
}

pub fn build_hwid_check(token: String, username: String) -> HwidCheckRequest {
    let ids = collect_ids();
    HwidCheckRequest {
        game_version: env!("CARGO_PKG_VERSION").to_string(),
        hwid: hwid_from_ids(&ids),
        ids,
        token,
        username,
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn hwid_is_deterministic_hex_sha256() {
        let ids = HwidIds {
            machine_guid: "abc".into(),
            volume_serial: "DEADBEEF".into(),
            ..Default::default()
        };
        let a = hwid_from_ids(&ids);
        let b = hwid_from_ids(&ids);
        assert_eq!(a, b);
        assert_eq!(a.len(), 64);
        assert!(a.bytes().all(|c| c.is_ascii_hexdigit()));
    }
}
