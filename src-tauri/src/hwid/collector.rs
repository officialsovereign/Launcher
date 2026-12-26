use super::{bios, disk, ram};
use super::fingerprint::HwidIds;

const PS_NIC: &str = "Get-WmiObject Win32_NetworkAdapter | Where-Object { $_.PhysicalAdapter -eq $true -and $_.PNPDeviceID } | Select-Object -ExpandProperty PNPDeviceID | Sort-Object";

const PS_USB: &str = "Get-WmiObject Win32_PnPEntity | Where-Object {   $id = $_.PNPDeviceID;   $parts = $id -split '\\\\';   $id -match '^USB\\\\VID_' -and   $parts.Count -eq 3 -and   $parts[2] -notmatch '^\\d+&' -and   $parts[2].Length -ge 5 -and   $parts[2] -ne '0000000000000000' } | Select-Object -ExpandProperty PNPDeviceID | Sort-Object -Unique";

const PS_TPM_EK: &str = "$r = ''; $e = ''; try {   $info = Get-TpmEndorsementKeyInfo -HashAlgorithm Sha256 -ErrorAction Stop;   $r = $info.PublicKeyHash } catch { $e = 'EK_INFO: ' + $_.Exception.Message }; if (-not $r) {   try {     $cert = Get-ChildItem Cert:\\LocalMachine\\EK -ErrorAction SilentlyContinue |            Select-Object -First 1;     if ($cert) { $r = $cert.Thumbprint }     else { if (-not $e) { $e = 'CERT_STORE: no EK cert found' } }   } catch { if (-not $e) { $e = 'CERT_STORE: ' + $_.Exception.Message } } }; if ($r) { $r } else { 'ERR:' + $e }";

const PS_BLUETOOTH: &str = "$radios = Get-WmiObject -Namespace root\\wmi   -Class MSBluetooth_RadioInformation -ErrorAction SilentlyContinue; foreach ($r in $radios) {   $a = [long]$r.RadioAddress;   if ($a -and $a -ne 0) {     '{0:X2}{1:X2}{2:X2}{3:X2}{4:X2}{5:X2}' -f       (($a -shr 40) -band 0xFF), (($a -shr 32) -band 0xFF),       (($a -shr 24) -band 0xFF), (($a -shr 16) -band 0xFF),       (($a -shr 8) -band 0xFF), ($a -band 0xFF)   } }";

const PS_MONITOR: &str = "try {   Get-CimInstance -Namespace root\\wmi -ClassName WmiMonitorID -ErrorAction Stop |     ForEach-Object {       $sn = ($_.SerialNumberID | Where-Object { $_ -ne 0 } | ForEach-Object { [char]$_ }) -join '';       $sn.Trim()     } | Where-Object { $_ } | Sort-Object -Unique } catch { }";

pub fn collect_ids() -> HwidIds {
    HwidIds {
        machine_guid: bios::machine_guid().unwrap_or_default(),
        volume_serial: disk::volume_serial(),
        windows_product_id: bios::windows_product_id().unwrap_or_default(),
        board_product: bios::board_product().unwrap_or_default(),
        board_vendor: bios::board_vendor().unwrap_or_default(),
        bios_version: bios::bios_version().unwrap_or_default(),
        cpu_id: bios::cpu_id().unwrap_or_default(),
        nic_ids: powershell_lines(PS_NIC),
        usb_serials: powershell_lines(PS_USB),
        partition_guids: disk::partition_guids(),
        bluetooth_addrs: powershell_lines(PS_BLUETOOTH),
        monitor_ids: powershell_lines(PS_MONITOR),
        ram_modules: ram::modules(),
        tpm_ek: powershell_output(PS_TPM_EK)
            .filter(|s| !s.starts_with("ERR:"))
            .unwrap_or_default(),
    }
}

#[cfg(windows)]
pub(crate) fn powershell_output(script: &str) -> Option<String> {
    use base64::Engine;
    use std::os::windows::process::CommandExt;
    use std::process::Command;

    let utf16: Vec<u8> = script.encode_utf16().flat_map(|u| u.to_le_bytes()).collect();
    let encoded = base64::engine::general_purpose::STANDARD.encode(&utf16);

    const CREATE_NO_WINDOW: u32 = 0x0800_0000;
    let out = Command::new("powershell.exe")
        .args([
            "-NonInteractive",
            "-NoProfile",
            "-ExecutionPolicy",
            "Bypass",
            "-EncodedCommand",
            &encoded,
        ])
        .creation_flags(CREATE_NO_WINDOW)
        .output()
        .ok()?;
    if !out.status.success() {
        return None;
    }
    let s = String::from_utf8_lossy(&out.stdout).trim().to_string();
    if s.is_empty() {
        None
    } else {
        Some(s)
    }
}

#[cfg(not(windows))]
pub(crate) fn powershell_output(_script: &str) -> Option<String> {
    None
}

pub(crate) fn powershell_lines(script: &str) -> Vec<String> {
    powershell_output(script)
        .map(|s| {
            s.lines()
                .map(|l| l.trim().to_string())
                .filter(|l| !l.is_empty())
                .collect()
        })
        .unwrap_or_default()
}
