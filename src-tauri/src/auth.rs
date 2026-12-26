#![allow(dead_code)]

use std::path::PathBuf;

pub const E_CREATE_STORAGE: &str = "Cannot create credential storage";
pub const E_RESOLVE_DIR: &str = "Cannot resolve credential storage directory";
pub const E_CREATE_FILE: &str = "Cannot create encrypted credential file";
pub const E_WRITE: &str = "Cannot write encrypted credentials";
pub const E_FLUSH: &str = "Cannot flush encrypted credentials";
pub const E_INSTALL: &str = "Cannot install encrypted credentials";
pub const E_OPEN: &str = "Cannot open encrypted credentials";
pub const E_READ: &str = "Cannot read encrypted credentials";
pub const E_REMOVE: &str = "Cannot remove encrypted credentials";
pub const E_INVALID_FILE: &str = "Encrypted credential file is invalid";
pub const E_INVALID_PATH: &str = "Invalid credential storage path";
pub const E_STORE_UNAVAILABLE: &str = "Credential store unavailable";
pub const E_PROTECTION_FAILED: &str = "Windows credential protection failed";
pub const E_INVALID_TOKEN: &str = "Invalid authentication token";
pub const E_STORED_INVALID: &str = "Stored authentication token is invalid";

const CRED_FILE: &str = "auth-token.dpapi";

pub fn token_file() -> PathBuf {
    if let Some(dir) = crate::app_data_dir() {
        return dir.join(CRED_FILE);
    }
    std::env::current_exe()
        .ok()
        .and_then(|p| p.parent().map(|d| d.join(CRED_FILE)))
        .unwrap_or_else(|| PathBuf::from(CRED_FILE))
}

pub fn write_token_file(token: &str) -> std::io::Result<()> {
    if token.trim().is_empty() {
        return Err(std::io::Error::new(
            std::io::ErrorKind::InvalidInput,
            E_INVALID_TOKEN,
        ));
    }
    let path = token_file();
    if let Some(parent) = path.parent() {
        std::fs::create_dir_all(parent)
            .map_err(|e| std::io::Error::new(e.kind(), format!("{E_CREATE_STORAGE}: {e}")))?;
    }
    let blob = dpapi_protect(token.as_bytes())
        .map_err(|e| std::io::Error::new(std::io::ErrorKind::Other, format!("{E_PROTECTION_FAILED}: {e}")))?;

    let tmp = path.with_extension("dpapi.tmp");
    std::fs::write(&tmp, &blob)
        .map_err(|e| std::io::Error::new(e.kind(), format!("{E_WRITE}: {e}")))?;
    std::fs::rename(&tmp, &path)
        .map_err(|e| std::io::Error::new(e.kind(), format!("{E_INSTALL}: {e}")))
}

pub fn read_token_file() -> Option<String> {
    let path = token_file();
    let blob = std::fs::read(&path).ok()?;
    if blob.is_empty() {
        return None;
    }
    let plain = dpapi_unprotect(&blob).ok()?;
    let s = String::from_utf8(plain).ok()?.trim().to_string();
    if s.is_empty() {
        None
    } else {
        Some(s)
    }
}

#[cfg(windows)]
#[repr(C)]
struct DataBlob {
    cb_data: u32,
    pb_data: *mut u8,
}

#[cfg(windows)]
#[link(name = "crypt32")]
extern "system" {
    fn CryptProtectData(
        p_data_in: *const DataBlob,
        sz_data_descr: *const u16,
        p_optional_entropy: *const DataBlob,
        pv_reserved: *const core::ffi::c_void,
        p_prompt_struct: *const core::ffi::c_void,
        dw_flags: u32,
        p_data_out: *mut DataBlob,
    ) -> i32;
    fn CryptUnprotectData(
        p_data_in: *const DataBlob,
        pp_data_descr: *mut *mut u16,
        p_optional_entropy: *const DataBlob,
        pv_reserved: *const core::ffi::c_void,
        p_prompt_struct: *const core::ffi::c_void,
        dw_flags: u32,
        p_data_out: *mut DataBlob,
    ) -> i32;
}

#[cfg(windows)]
#[link(name = "kernel32")]
extern "system" {
    fn LocalFree(h: *mut core::ffi::c_void) -> *mut core::ffi::c_void;
}

#[cfg(windows)]
fn dpapi_protect(data: &[u8]) -> Result<Vec<u8>, String> {
    let mut input = DataBlob {
        cb_data: data.len() as u32,
        pb_data: data.as_ptr() as *mut u8,
    };
    let mut out = DataBlob { cb_data: 0, pb_data: std::ptr::null_mut() };
    unsafe {
        let ok = CryptProtectData(
            &mut input,
            std::ptr::null(),
            std::ptr::null(),
            std::ptr::null(),
            std::ptr::null(),
            0,
            &mut out,
        );
        if ok == 0 || out.pb_data.is_null() {
            return Err("CryptProtectData failed".into());
        }
        let slice = std::slice::from_raw_parts(out.pb_data, out.cb_data as usize).to_vec();
        LocalFree(out.pb_data as *mut core::ffi::c_void);
        Ok(slice)
    }
}

#[cfg(windows)]
fn dpapi_unprotect(data: &[u8]) -> Result<Vec<u8>, String> {
    let mut input = DataBlob {
        cb_data: data.len() as u32,
        pb_data: data.as_ptr() as *mut u8,
    };
    let mut out = DataBlob { cb_data: 0, pb_data: std::ptr::null_mut() };
    unsafe {
        let ok = CryptUnprotectData(
            &mut input,
            std::ptr::null_mut(),
            std::ptr::null(),
            std::ptr::null(),
            std::ptr::null(),
            0,
            &mut out,
        );
        if ok == 0 || out.pb_data.is_null() {
            return Err(E_INVALID_FILE.into());
        }
        let slice = std::slice::from_raw_parts(out.pb_data, out.cb_data as usize).to_vec();
        LocalFree(out.pb_data as *mut core::ffi::c_void);
        Ok(slice)
    }
}

#[cfg(not(windows))]
fn dpapi_protect(data: &[u8]) -> Result<Vec<u8>, String> {
    Ok(data.to_vec())
}
#[cfg(not(windows))]
fn dpapi_unprotect(data: &[u8]) -> Result<Vec<u8>, String> {
    Ok(data.to_vec())
}

#[cfg(all(test, windows))]
mod tests {
    use super::*;

    #[test]
    fn dpapi_round_trips() {
        let secret = b"svrn-session-token-example";
        let blob = dpapi_protect(secret).expect("protect");
        assert_ne!(blob, secret, "stored blob must be encrypted, not plaintext");
        let back = dpapi_unprotect(&blob).expect("unprotect");
        assert_eq!(back, secret);
    }
}
