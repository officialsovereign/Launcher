#![allow(dead_code)]

use serde::{Deserialize, Serialize};

#[derive(Clone, Debug, Default, Serialize, Deserialize)]
pub struct CrossCheck {
    pub smbios_via_syscall: bool,
    pub smbios_api_hooked: bool,
    pub smbios_copy_mismatch: bool,
    pub cert_store_api_hooked: bool,
    pub ncrypt_api_hooked: bool,
    pub disk_path_mismatch: bool,
    pub hypervisor_vendor: bool,
    pub vulnerable_drivers: bool,
    pub test_signing: bool,
    pub kernel_debug: bool,
    pub hvci: bool,
    pub process_hardened: bool,
}

pub fn run_crosscheck() -> CrossCheck {
    CrossCheck::default()
}
