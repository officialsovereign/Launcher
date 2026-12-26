pub fn machine_guid() -> Option<String> {
    reg_hklm(r"SOFTWARE\Microsoft\Cryptography", "MachineGuid")
}

pub fn windows_product_id() -> Option<String> {
    reg_hklm(r"SOFTWARE\Microsoft\Windows NT\CurrentVersion", "ProductId")
}

pub fn board_product() -> Option<String> {
    reg_hklm(r"HARDWARE\DESCRIPTION\System\BIOS", "BaseBoardProduct")
}
pub fn board_vendor() -> Option<String> {
    reg_hklm(r"HARDWARE\DESCRIPTION\System\BIOS", "BaseBoardManufacturer")
}
pub fn bios_version() -> Option<String> {
    reg_hklm(r"HARDWARE\DESCRIPTION\System\BIOS", "BIOSVersion")
}
pub fn cpu_id() -> Option<String> {
    reg_hklm(
        r"HARDWARE\DESCRIPTION\System\CentralProcessor\0",
        "ProcessorNameString",
    )
}

pub(crate) fn reg_hklm(subkey: &str, value: &str) -> Option<String> {
    use winreg::enums::HKEY_LOCAL_MACHINE;
    use winreg::RegKey;
    let hklm = RegKey::predef(HKEY_LOCAL_MACHINE);
    let key = hklm.open_subkey(subkey).ok()?;
    key.get_value::<String, _>(value)
        .ok()
        .map(|s| s.trim().to_string())
        .filter(|s| !s.is_empty())
}
