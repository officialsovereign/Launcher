use super::powershell_lines;

const PS_RAM: &str = "try {   Get-CimInstance Win32_PhysicalMemory -ErrorAction Stop |     ForEach-Object { ($_.SerialNumber + '|' + $_.Capacity + '|' + $_.PartNumber).Trim() } |     Where-Object { $_ -and $_ -ne '|0|' } |     Sort-Object -Unique } catch { }";

pub fn modules() -> Vec<String> {
    powershell_lines(PS_RAM)
}
