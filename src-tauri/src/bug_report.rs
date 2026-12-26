use std::path::Path;

pub fn read_image(path: &str) -> Result<String, String> {
    let bytes = std::fs::read(path).map_err(|_| "bad_image".to_string())?;
    let is_img = bytes.starts_with(&[0xFF, 0xD8, 0xFF])
        || bytes.starts_with(&[0x89, 0x50, 0x4E, 0x47]);
    if !is_img {
        return Err("bad_image".into());
    }
    use base64::Engine;
    Ok(base64::engine::general_purpose::STANDARD.encode(bytes))
}

pub fn check_video(path: &str) -> Result<u64, String> {
    let meta = std::fs::metadata(path).map_err(|_| "bad_video".to_string())?;
    const MAX_VIDEO: u64 = 64 * 1024 * 1024;
    if meta.len() == 0 {
        return Err("bad_video".into());
    }
    if meta.len() > MAX_VIDEO {
        return Err("videos_limited".into());
    }
    Ok(meta.len())
}

pub async fn send(
    upload_url: &str,
    process_name: &str,
    pass: Option<String>,
    include_logs: bool,
    screenshot_jpeg_b64: Option<String>,
    video_path: Option<String>,
) -> Result<serde_json::Value, String> {
    let mut form = reqwest::multipart::Form::new().text("process", process_name.to_string());
    if let Some(p) = pass {
        form = form.text("pass", p);
    }

    if include_logs {
        let logs = collect_logs(process_name);
        let redacted = crate::logging::redact(&logs);
        form = form.part(
            "logs",
            reqwest::multipart::Part::text(redacted).file_name("logs.txt"),
        );
    }
    if let Some(b64) = screenshot_jpeg_b64 {
        use base64::Engine;
        if let Ok(bytes) = base64::engine::general_purpose::STANDARD.decode(b64) {
            form = form.part(
                "screenshot",
                reqwest::multipart::Part::bytes(bytes)
                    .file_name("screenshot.jpg")
                    .mime_str("image/jpeg")
                    .map_err(|e| e.to_string())?,
            );
        }
    }
    if let Some(vp) = video_path {
        if let Ok(bytes) = std::fs::read(&vp) {
            form = form.part(
                "video",
                reqwest::multipart::Part::bytes(bytes).file_name("clip.mp4"),
            );
        }
    }

    let client = reqwest::Client::builder()
        .user_agent(crate::USER_AGENT)
        .build()
        .map_err(|e| e.to_string())?;
    let resp = client
        .post(upload_url)
        .multipart(form)
        .send()
        .await
        .map_err(|_| "support_unavailable".to_string())?;
    if !resp.status().is_success() {
        return Err("support_unavailable".into());
    }
    resp.json::<serde_json::Value>()
        .await
        .or_else(|_| Ok(serde_json::json!({ "ok": true })))
}

fn collect_logs(process_name: &str) -> String {
    let mut out = String::new();
    if let Some(dir) = crate::app_data_dir() {
        push_log(&mut out, &dir.join("launcher.log"));
    }
    let candidates = [
        format!("FortniteGame/Saved/Logs/{process_name}.log"),
        "FortniteGame/Saved/Logs/FortniteGame.log".to_string(),
    ];
    for c in candidates {
        push_log(&mut out, Path::new(&c));
    }
    out
}

fn push_log(out: &mut String, path: &Path) {
    if let Ok(s) = std::fs::read_to_string(path) {
        out.push_str(&format!("\n===== {} =====\n", path.display()));
        let tail: String = s.chars().rev().take(200_000).collect::<String>().chars().rev().collect();
        out.push_str(&tail);
    }
}
