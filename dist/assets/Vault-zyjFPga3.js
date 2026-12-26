import {
  u as s,
  a as e,
  b as t,
  c as a,
  d as n,
  e as u,
  r as c,
  p as o,
  j as r,
  O as f,
  g as i,
  f as d
} from "./index-B9lU45Zj.js";
const m = () => {
  const {
    gradient: m
  } = s(), v = e(), {
    socket: b
  } = t(), k = a(), {
    setVbucks: g
  } = n(), y = u();
  c.useEffect(() => {
    document.body.style.background = m
  }, [m]), c.useEffect(() => {
    "/vault" == v.pathname && k({
      to: o.vaultRoulette
    })
  }, [v, k]);
  const E = c.useRef(!1);
  return c.useEffect(() => {
    const s = s => {
      try {
        const e = d(s);
        void 0 !== e.vbucksAmount && (g(e.vbucksAmount), sessionStorage.setItem("userVbucks", JSON.stringify(e.vbucksAmount)))
      } catch {}
    };
    if (b && b.readyState == WebSocket.OPEN) {
      if (!E.current) {
        const s = {
          action: "user_vbucks",
          svrnToken: i()
        };
        b.send(JSON.stringify(s)), E.current = !0
      }
      b.addEventListener("message", s)
    }
    return () => {
      b && b.removeEventListener("message", s)
    }
  }, [b, y, g]), r.jsx(f, {})
};
export {
  m as
  default
};
