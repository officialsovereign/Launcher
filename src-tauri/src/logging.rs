use once_cell::sync::Lazy;
use regex::Regex;

pub fn launcher_log(msg: &str) {
    let line = format!("[launcher] {}", redact(msg));
    println!("{line}");
    if let Some(dir) = crate::app_data_dir() {
        let _ = std::fs::create_dir_all(&dir);
        use std::io::Write;
        if let Ok(mut f) = std::fs::OpenOptions::new()
            .create(true)
            .append(true)
            .open(dir.join("launcher.log"))
        {
            let _ = writeln!(f, "{line}");
        }
    }
}

struct Rule {
    re: Regex,
    rep: &'static str,
}

static RULES: Lazy<Vec<Rule>> = Lazy::new(|| {
    let mk = |p: &str, rep: &'static str| Rule { re: Regex::new(p).unwrap(), rep };
    vec![
        mk(
            r#"(?i)(-(?:AUTH_PASSWORD|AUTH_LOGIN|caldera|fltoken|epicusername|epicuserid|epicsandboxid)=)("[^"]*"|[^\s"]+)"#,
            "${1}[removed]",
        ),
        mk(
            r#"(?i)(authorization"?\s*[:=]\s*"?)(?:[a-z]+\s+)?[^\s"\\]+"#,
            "${1}[removed]",
        ),
        mk(r#"(?i)\bbearer\s+[A-Za-z0-9._~+/=-]+"#, "bearer [removed]"),
        mk(r#"(?i)\beg1~[A-Za-z0-9._~+/=-]+"#, "[removed]"),
        mk(r#"\beyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]+(?:\.[A-Za-z0-9_-]*)?"#, "[removed]"),
        mk(r#"\be30\.[A-Za-z0-9_-]{8,}(?:\.[A-Za-z0-9_-]*)?"#, "[removed]"),
        mk(
            r#"(?i)((?:svrn_?token|access_?token|refresh_?token|auth_?token|id_?token|exchange_?code|client_?secret|password)"?\s*[:=]\s*)("[^"]*"|[^\s",;&}]+)"#,
            "${1}[removed]",
        ),
        mk(r#"(?i)("(?:payload|signature)"\s*:\s*)("[^"]*")"#, "${1}\"[removed]\""),
        mk(r#"(?i)(cf-footer-ip"?>)[^<]+"#, "${1}[removed]"),
        mk(r#"(?i)(\byour ip(?: address)?(?: is)?:?\s*)[0-9a-f]*[.:][0-9a-f.:]+"#, "${1}[removed]"),
        mk(r#"(WinSock: I am |LogInit: Computer: )[^\r\n]*"#, "${1}[removed]"),
        mk(r#"(?i)([?&](?:code|token|key|sig|signature)=)[^\s"&]+"#, "${1}[removed]"),
        mk(r#"[A-Za-z0-9._%+-]+@[A-Za-z0-9-]+(?:\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}\b"#, "[email]"),
        mk(r#"(?i)([A-Z]:[\\/]+Users[\\/]+)[^\\/:*?"<>|\r\n]{1,64}([\\/])"#, "${1}<user>${2}"),
        mk(r#"(?i)([A-Z]:[\\/]+Users[\\/]+)[^\\/"\s]+"#, "${1}<user>"),
    ]
});

pub fn redact(input: &str) -> String {
    let mut s = std::borrow::Cow::Borrowed(input);
    for rule in RULES.iter() {
        let out = rule.re.replace_all(&s, rule.rep).into_owned();
        s = std::borrow::Cow::Owned(out);
    }
    s.into_owned()
}
