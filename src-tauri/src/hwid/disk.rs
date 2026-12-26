use super::powershell_lines;

const PS_PARTITION: &str = "try {   Get-Partition -ErrorAction Stop |     Where-Object { $_.Guid -and       $_.Guid -ne '{00000000-0000-0000-0000-000000000000}' } |     Select-Object -ExpandProperty Guid |     Sort-Object -Unique } catch { }";

pub fn partition_guids() -> Vec<String> {
    powershell_lines(PS_PARTITION)
}

pub fn volume_serial() -> String {
    system_volume_serial()
        .map(|s| format!("{:08X}", s))
        .unwrap_or_default()
}

#[cfg(windows)]
fn system_volume_serial() -> Option<u32> {
    use windows::core::PCWSTR;
    use windows::Win32::Storage::FileSystem::GetVolumeInformationW;
    let root: Vec<u16> = "C:\\\0".encode_utf16().collect();
    let mut serial: u32 = 0;
    unsafe {
        GetVolumeInformationW(PCWSTR(root.as_ptr()), None, Some(&mut serial), None, None, None)
            .ok()?;
    }
    Some(serial)
}

#[cfg(not(windows))]
fn system_volume_serial() -> Option<u32> {
    None
}
