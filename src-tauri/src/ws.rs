use aes_gcm::aead::{Aead, KeyInit, Payload};
use aes_gcm::{Aes256Gcm, Nonce};
use futures_util::{SinkExt, StreamExt};
use hkdf::Hkdf;
use hmac::{Hmac, Mac};
use p256::ecdh::EphemeralSecret;
use p256::PublicKey;
use rand::rngs::OsRng;
use serde_json::json;
use sha2::Sha256;
use tauri::{AppHandle, Emitter};
use tokio_tungstenite::tungstenite::Message;

use crate::state::{AppState, UserState};

type HmacSha256 = Hmac<Sha256>;

pub const SERVER_STATIC_PUBKEY: [u8; 65] = [
    0x04, 0xce, 0x63, 0x82, 0xd4, 0xda, 0xaf, 0x4a, 0xaf, 0xf3, 0xc9, 0x8d,
    0x18, 0xbf, 0x5c, 0xda, 0x24, 0x8a, 0xe0, 0xce, 0xd1, 0xf2, 0x62, 0xde,
    0x72, 0x94, 0x20, 0x72, 0xed, 0x18, 0xca, 0x94, 0xf4, 0x30, 0x39, 0xa1,
    0xc4, 0xc9, 0x9a, 0x88, 0x3a, 0x06, 0xa4, 0x3a, 0x66, 0xb7, 0x22, 0x77,
    0xd3, 0x10, 0xd4, 0xb4, 0x11, 0xb1, 0x36, 0xdc, 0x3a, 0x11, 0x6b, 0x19,
    0xea, 0x0a, 0xc3, 0x6b, 0x5c,
];

pub const PROOF_KEY: [u8; 32] = [
    0x5f, 0x8d, 0x3c, 0x7a, 0xb1, 0xe2, 0x4f, 0x56, 0xc9, 0xa0, 0xd2, 0xb4,
    0x73, 0x8e, 0x91, 0xff, 0x2a, 0x6c, 0x4d, 0x3b, 0x7e, 0x5f, 0x10, 0x29,
    0x38, 0x47, 0x56, 0xa1, 0xb2, 0xc3, 0xd4, 0xe5,
];

const HKDF_INFO: &[u8] = b"sovereign-session-v1";

const PROOF_SUFFIX: &str = "client-auth-v1";

struct Session {
    aead: Aes256Gcm,
    conn_id: String,
    clock_offset_ms: i64,
    seq: u64,
}

impl Session {
    fn seal(&mut self, action: &str, payload: serde_json::Value, id: Option<u64>) -> Option<String> {
        self.seq += 1;
        let mut frame = json!({
            "action": action,
            "payload": serde_json::to_string(&payload).ok()?,
            "seq": self.seq,
            "ts": now_ms_with_offset(self.clock_offset_ms),
        });
        if let Some(id) = id {
            frame["id"] = json!(id);
        }

        let mut iv = [0u8; 12];
        rand::RngCore::fill_bytes(&mut OsRng, &mut iv);
        let pt = serde_json::to_vec(&frame).ok()?;
        let ct = self
            .aead
            .encrypt(Nonce::from_slice(&iv), Payload { msg: &pt, aad: self.conn_id.as_bytes() })
            .ok()?;
        let mut buf = iv.to_vec();
        buf.extend_from_slice(&ct);
        use base64::Engine;
        Some(base64::engine::general_purpose::STANDARD.encode(buf))
    }

    fn open(&self, b64: &str) -> Option<serde_json::Value> {
        use base64::Engine;
        let raw = base64::engine::general_purpose::STANDARD.decode(b64).ok()?;
        if raw.len() < 28 {
            return None;
        }
        let (iv, ct) = raw.split_at(12);
        let pt = self
            .aead
            .decrypt(Nonce::from_slice(iv), Payload { msg: ct, aad: self.conn_id.as_bytes() })
            .ok()?;
        serde_json::from_slice(&pt).ok()
    }
}

fn now_ms() -> u64 {
    use std::time::{SystemTime, UNIX_EPOCH};
    SystemTime::now()
        .duration_since(UNIX_EPOCH)
        .map(|d| d.as_millis() as u64)
        .unwrap_or(0)
}

fn now_ms_with_offset(offset_ms: i64) -> u64 {
    (now_ms() as i64 + offset_ms).max(0) as u64
}

pub fn spawn(app: AppHandle, state: AppState) {
    tauri::async_runtime::spawn(async move {
        let mut last = String::new();
        loop {
            match run_once(&app, &state).await {
                Err(e) => {
                    if e != last {
                        crate::logging::launcher_log(&format!("ws disconnected: {e}"));
                        last = e;
                    }
                }
                Ok(_) => last.clear(),
            }
            tokio::time::sleep(std::time::Duration::from_secs(5)).await;
        }
    });
}

async fn run_once(app: &AppHandle, state: &AppState) -> Result<(), String> {
    let url = state.server_mode().ws_url();
    let (mut stream, _resp) = tokio_tungstenite::connect_async(url)
        .await
        .map_err(|e| e.to_string())?;

    let hello = next_json(&mut stream).await.ok_or("expected hello")?;
    if hello.get("type").and_then(|v| v.as_str()) != Some("hello") {
        return Err("Invalid handshake".into());
    }
    let conn_id = hello.get("connId").and_then(|v| v.as_str()).unwrap_or("");
    let challenge = hello.get("challenge").and_then(|v| v.as_str()).unwrap_or("");
    let server_ts = hello.get("serverTs").and_then(|v| v.as_f64());
    if conn_id.is_empty() || conn_id.len() > 128 || challenge.is_empty() || challenge.len() > 256 || server_ts.is_none() {
        return Err("Invalid handshake".into());
    }
    let conn_id = conn_id.to_string();
    let challenge = challenge.to_string();
    let clock_offset_ms = server_ts.unwrap() as i64 - now_ms() as i64;

    let eph = EphemeralSecret::random(&mut OsRng);
    let client_pub = p256::EncodedPoint::from(eph.public_key());
    let server_pub = PublicKey::from_sec1_bytes(&SERVER_STATIC_PUBKEY)
        .map_err(|e| format!("bad embedded server key: {e}"))?;
    let shared = eph.diffie_hellman(&server_pub);

    let salt = format!("{conn_id}|{challenge}");
    let hk = Hkdf::<Sha256>::new(Some(salt.as_bytes()), shared.raw_secret_bytes());
    let mut key = [0u8; 32];
    hk.expand(HKDF_INFO, &mut key).map_err(|_| "hkdf expand")?;
    let aead = Aes256Gcm::new_from_slice(&key).map_err(|_| "aead key")?;

    let mut mac = <HmacSha256 as Mac>::new_from_slice(&PROOF_KEY).map_err(|_| "hmac key")?;
    mac.update(format!("{conn_id}|{challenge}|{PROOF_SUFFIX}").as_bytes());
    let proof = hex::encode(mac.finalize().into_bytes());

    let auth = json!({
        "type": "auth",
        "proof": proof,
        "clientPubKey": hex::encode(client_pub.as_bytes()),
    });
    stream
        .send(Message::Text(auth.to_string()))
        .await
        .map_err(|e| e.to_string())?;

    let authed = next_json(&mut stream).await.ok_or("expected authed")?;
    if authed.get("type").and_then(|v| v.as_str()) != Some("authed") {
        return Err("Invalid authentication response".into());
    }
    crate::logging::launcher_log("ws authenticated");

    let mut session = Session { aead, conn_id, clock_offset_ms, seq: 0 };

    if let Some(tok) = state.token() {
        if let Some(f) = session.seal("user_info", json!({ "svrnToken": tok }), None) {
            stream.send(Message::Text(json!({ "e": f }).to_string())).await.ok();
        }
    }

    while let Some(msg) = stream.next().await {
        let msg = msg.map_err(|e| e.to_string())?;
        match msg {
            Message::Text(t) => {
                if let Ok(v) = serde_json::from_str::<serde_json::Value>(&t) {
                    if let Some(enc) = v.get("e").and_then(|x| x.as_str()) {
                        if let Some(frame) = session.open(enc) {
                            handle_server_frame(app, state, frame);
                        }
                    }
                }
            }
            Message::Ping(p) => {
                stream.send(Message::Pong(p)).await.ok();
            }
            Message::Close(_) => break,
            _ => {}
        }
    }
    Ok(())
}

async fn next_json(
    stream: &mut (impl StreamExt<Item = Result<Message, tokio_tungstenite::tungstenite::Error>> + Unpin),
) -> Option<serde_json::Value> {
    while let Some(Ok(msg)) = stream.next().await {
        if let Message::Text(t) = msg {
            if let Ok(v) = serde_json::from_str(&t) {
                return Some(v);
            }
        }
    }
    None
}

fn handle_server_frame(app: &AppHandle, state: &AppState, frame: serde_json::Value) {
    let payload: serde_json::Value = frame
        .get("payload")
        .and_then(|p| p.as_str())
        .and_then(|s| serde_json::from_str(s).ok())
        .unwrap_or_else(|| frame.get("payload").cloned().unwrap_or(serde_json::Value::Null));

    let action = frame.get("action").and_then(|a| a.as_str()).unwrap_or("");

    if let Ok(parsed) = serde_json::from_value::<UserState>(payload.clone()) {
        if parsed.auth_token.is_some() || parsed.email.is_some() {
            state.set_user_state(parsed.clone());
            let _ = app.emit("user_state", parsed);
        }
    }

    let _ = app.emit(
        "ws_message",
        json!({
            "action": action,
            "payload": payload,
            "seq": frame.get("seq"),
            "ts": frame.get("ts"),
            "id": frame.get("id"),
        }),
    );
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn server_static_pubkey_is_on_curve_p256() {
        assert!(PublicKey::from_sec1_bytes(&SERVER_STATIC_PUBKEY).is_ok());
    }

    #[test]
    fn proof_is_hmac_sha256_hex_over_recovered_message() {
        let (conn_id, challenge) = ("conn123", "chalABC");
        let mut mac = <HmacSha256 as Mac>::new_from_slice(&PROOF_KEY).unwrap();
        mac.update(format!("{conn_id}|{challenge}|{PROOF_SUFFIX}").as_bytes());
        let proof = hex::encode(mac.finalize().into_bytes());
        assert_eq!(proof.len(), 64);
    }

    #[test]
    fn seal_open_roundtrip() {
        let key = [7u8; 32];
        let aead = Aes256Gcm::new_from_slice(&key).unwrap();
        let mut s = Session { aead, conn_id: "cid-xyz".into(), clock_offset_ms: 0, seq: 0 };
        let enc = s.seal("user_info", json!({ "svrnToken": "t" }), Some(1)).unwrap();
        let dec = s.open(&enc).unwrap();
        assert_eq!(dec["action"], "user_info");
        assert_eq!(dec["id"], 1);
        assert_eq!(dec["payload"], "{\"svrnToken\":\"t\"}");
    }
}
