import {
  h as e,
  i as t,
  r,
  b as a,
  u as n,
  d as s,
  j as l,
  m as u,
  t as i,
  k as o,
  A as c,
  V as d,
  g as m,
  l as g,
  f as b,
  R as v
} from "./index-B9lU45Zj.js";
const h = "" + new URL("../roulette-gradient.png", import.meta.url).href,
  p = "" + new URL("../roulette-logo.svg", import.meta.url).href,
  f = "" + new URL("../roulette-stars.svg", import.meta.url).href,
  y = "" + new URL("../sounds/roulette-tick.m4a", import.meta.url).href,
  x = "" + new URL("../sounds/win.m4a", import.meta.url).href,
  N = Array.from({
    length: 50
  }, (e, t) => t + 1),
  j = 82 * N.length,
  k = -3649,
  S = Array(8).fill(N).flat(),
  R = [2, 5, 7, 9, 12, 14, 16, 19, 21, 23, 27, 30, 32, 34, 37, 39, 41, 44, 46, 48],
  w = [4, 18, 25, 29, 43, 50],
  B = [1, 11, 26, 36],
  T = ["bronze", "silver", "gold", "diamond"],
  A = {
    bronze: !1,
    silver: !1,
    gold: !1,
    diamond: !1
  },
  I = "rouletteHistory",
  _ = {
    bronze: "roulette.category.bronze",
    silver: "roulette.category.silver",
    gold: "roulette.category.gold",
    diamond: "roulette.category.diamond"
  },
  E = {
    bronze: 3,
    silver: 2,
    gold: 4,
    diamond: 1
  },
  M = e => B.includes(e) ? "diamond" : w.includes(e) ? "gold" : R.includes(e) ? "silver" : "bronze",
  O = e => Array.isArray(e) ? e.filter(e => Number.isInteger(e) && e >= 1 && e <= N.length).slice(0, 100) : [],
  z = () => {
    try {
      return O(JSON.parse(sessionStorage.getItem(I) || "[]"))
    } catch {
      return []
    }
  },
  P = e => {
    try {
      sessionStorage.setItem(I, JSON.stringify(e))
    } catch {}
  },
  L = {
    bronze: {
      totalAmount: 0,
      totalBets: 0,
      users: []
    },
    silver: {
      totalAmount: 0,
      totalBets: 0,
      users: []
    },
    gold: {
      totalAmount: 0,
      totalBets: 0,
      users: []
    },
    diamond: {
      totalAmount: 0,
      totalBets: 0,
      users: []
    }
  },
  G = (e, t) => {
    const r = e.users.findIndex(e => e.username === t.username),
      a = -1 === r ? [t, ...e.users].slice(0, 50) : e.users.map((e, a) => a === r ? {
        ...e,
        amount: e.amount + t.amount
      } : e);
    return {
      totalAmount: e.totalAmount + t.amount,
      totalBets: e.totalBets + 1,
      users: a
    }
  },
  W = e => {
    const t = {
      bronze: {
        totalAmount: 0,
        totalBets: 0,
        users: []
      },
      silver: {
        totalAmount: 0,
        totalBets: 0,
        users: []
      },
      gold: {
        totalAmount: 0,
        totalBets: 0,
        users: []
      },
      diamond: {
        totalAmount: 0,
        totalBets: 0,
        users: []
      }
    };
    if (!e) return t;
    for (const r of T)
      for (const a of e[r] ?? []) t[r] = G(t[r], {
        username: a.username,
        discordPfp: a.discordPfp,
        amount: a.amount
      });
    return t
  },
  C = [{
    key: "bronze",
    multiplier: 2,
    buttonBackground: "radial-gradient(circle at 55% 99%, rgba(172, 108, 68, 0) 0%, rgba(172, 108, 68, 0.28) 60%, rgba(172, 108, 68, 0.65) 100%)"
  }, {
    key: "silver",
    multiplier: 2,
    buttonBackground: "radial-gradient(circle at 55% 99%, rgba(85, 90, 100, 0) 0%, rgba(85, 90, 100, 0.28) 60%, rgba(85, 90, 100, 0.65) 100%)"
  }, {
    key: "gold",
    multiplier: 7,
    buttonBackground: "radial-gradient(circle at 55% 99%, rgba(225, 175, 72, 0) 0%, rgba(225, 175, 72, 0.28) 60%, rgba(225, 175, 72, 0.65) 100%)"
  }, {
    key: "diamond",
    multiplier: 10,
    buttonBackground: "radial-gradient(circle at 55% 99%, rgba(200, 215, 240, 0) 0%, rgba(200, 215, 240, 0.28) 60%, rgba(200, 215, 240, 0.65) 100%)"
  }],
  F = {
    position: "absolute",
    top: 0,
    right: 0,
    width: "100%",
    height: "100%",
    backgroundImage: `url(${h})`,
    backgroundPosition: "right center",
    backgroundRepeat: "no-repeat",
    opacity: 1,
    pointerEvents: "none"
  },
  J = e => B.includes(e) ? "radial-gradient(385.208% 335.199% at 71.831% 36.806%, rgba(0, 0, 0, 0), rgba(0, 0, 0, 1)), radial-gradient(171.702% 171.702% at 85.417% 88.194%, rgba(200, 215, 240, 1), rgba(40, 60, 85, 0))" : w.includes(e) ? "radial-gradient(385.208% 335.199% at 71.831% 36.806%, rgba(0, 0, 0, 0), rgba(0, 0, 0, 1)), radial-gradient(circle at 40% 42%, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 58%), radial-gradient(171.702% 171.702% at 85.417% 88.194%, rgba(225, 175, 72, 1), rgba(55, 38, 8, 0))" : R.includes(e) ? "radial-gradient(385.208% 335.199% at 71.831% 36.806%, rgba(0, 0, 0, 0), rgba(0, 0, 0, 1)), radial-gradient(circle at 40% 42%, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 58%), radial-gradient(171.702% 171.702% at 85.417% 88.194%, rgba(85, 90, 100, 1), rgba(40, 40, 50, 0))" : "radial-gradient(385.208% 335.199% at 71.831% 36.806%, rgba(0, 0, 0, 0), rgba(0, 0, 0, 1)), radial-gradient(circle at 40% 42%, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0) 58%), radial-gradient(171.702% 171.702% at 85.417% 88.194%, rgba(172, 108, 68, 1), rgba(40, 15, 5, 0))",
  $ = Object.fromEntries(N.map(e => [e, {
    width: 72,
    flex: "none",
    background: J(e),
    opacity: 1,
    transition: "opacity 300ms ease-in-out"
  }])),
  q = Object.fromEntries(N.map(e => [e, w.includes(e) || B.includes(e) ? p : f])),
  U = {
    transform: "translateX(-3649px)",
    gap: 10
  },
  D = v.memo(({
    winner: t
  }) => {
    const {
      t: r
    } = e("vault");
    return l.jsx(l.Fragment, {
      children: S.map((e, a) => l.jsx("div", {
        className: "box " + (e === t ? "box-winner" : ""),
        style: $[e],
        children: l.jsx("div", {
          className: "vault-slider-image-icon-box",
          children: l.jsx("img", {
            src: q[e],
            className: "vault-slider-image",
            alt: r("roulette.wheelIcon")
          })
        })
      }, a))
    })
  });
let H = null;
const V = () => {
  const {
    t: v,
    i18n: h
  } = e("vault"), p = e => new Intl.NumberFormat(h.language).format(e);
  t();
  const [f, R] = r.useState(!1), [w, B] = r.useState(13), [I, $] = r.useState(!1), [V, X] = r.useState(0), [K, Q] = r.useState(0), [Y, Z] = r.useState(z), [ee, te] = r.useState(() => z().length), [re, ae] = r.useState(!1), ne = r.useRef(!1), se = e => {
    ne.current ? ne.current = !1 : !Number.isInteger(e) || e < 1 || e > N.length || (Z(t => {
      const r = [e, ...t].slice(0, 100);
      return P(r), r
    }), te(e => e + 1))
  }, le = r.useMemo(() => {
    const e = {
      bronze: 0,
      silver: 0,
      gold: 0,
      diamond: 0
    };
    for (const t of Y) e[M(t)]++;
    return e
  }, [Y]), [ue, ie] = r.useState(!1), [oe, ce] = r.useState(A), [de, me] = r.useState(L), [ge, be] = r.useState(15), [ve, he] = r.useState(!1), pe = r.useRef(null), fe = r.useRef(null), ye = r.useRef(null), xe = r.useRef(!1), Ne = r.useRef(k), je = r.useRef(!1), ke = r.useRef(-1), Se = r.useRef({}), Re = r.useRef(null), we = r.useRef({}), {
    socket: Be
  } = a(), {
    selectedThemeIndex: Te
  } = n(), {
    vbucks: Ae,
    setVbucks: Ie
  } = s(), _e = i[Te], Ee = r.useRef(null), Me = r.useRef(null), Oe = m(), ze = (e, t = .3) => {
    if (!g()) return;
    let r = we.current[e];
    r || (r = new Audio(e), we.current[e] = r), r.volume = t, r.currentTime = 0, r.play().catch(() => {})
  }, Pe = r.useCallback(() => {
    (null == Be ? void 0 : Be.readyState) === WebSocket.OPEN && Be.send(JSON.stringify({
      action: "get_timer_time",
      svrnToken: Oe
    }))
  }, [Be, Oe]), Le = () => {
    const e = Ee.current;
    return .5 * (e ? e.clientWidth : window.innerWidth)
  }, Ge = e => {
    Ne.current = e, Me.current && (Me.current.style.transform = `translateX(${e}px)`)
  }, We = r.useRef(null), Ce = r.useRef(0);
  r.useEffect(() => {
    const e = Ee.current;
    if (!e || "undefined" == typeof ResizeObserver) return;
    We.current = Le();
    const t = new ResizeObserver(() => {
      const e = Le(),
        t = e - (We.current ?? e);
      We.current = e, 0 !== t && (je.current ? Ce.current += t : Ge(Ne.current + t))
    });
    return t.observe(e), () => t.disconnect()
  }, []);
  const Fe = (e, t) => {
      var r;
      const a = null == (r = Me.current) ? void 0 : r.children[e];
      a && (a.style.opacity = t)
    },
    Je = e => {
      var t;
      const r = null == (t = Me.current) ? void 0 : t.children;
      if (r) {
        for (let t = 0; t < r.length; t++) r[t].style.opacity = e ? "0.2" : "1";
        ke.current = -1
      }
    },
    $e = (e, t) => {
      const r = Math.floor((t - e) / 82);
      r !== ke.current && (Fe(ke.current, "0.2"), Fe(r, "1"), ke.current = r)
    },
    qe = (e, t, r, a = 6500, n = 6e3) => {
      if (je.current) return;
      const s = S.indexOf(e);
      if (-1 == s) return B(e), Q(e => e + 1), void se(e);
      je.current = !0, ne.current = !1, Ce.current = 0, Re.current = null, R(!0);
      const l = Le(),
        u = (e => {
          let t = e;
          for (; t <= k - j / 2;) t += j;
          for (; t > k + j / 2;) t -= j;
          return t
        })(Ne.current),
        i = l - (82 * s + 41) - r,
        o = (1 + t) * j,
        c = i - Math.max(0, Math.ceil((i - u + o) / j)) * j;
      Ge(u), Je(!0), $e(u, l);
      const d = Math.max(1, n);
      let m = null;
      const g = t => {
        null == m && (m = t);
        const r = t - m,
          n = Math.min(r / d, 1),
          s = Ce.current,
          i = u + (c - u) * (o = n, 1 - Math.pow(1 - o, 4)) + s;
        var o;
        Ge(i), $e(i, l + s), r < a ? pe.current = requestAnimationFrame(g) : (pe.current = null, Ge(c + s), Je(!1), je.current = !1, R(!1), $(!1), Q(e => e + 1), se(e), me(L), (() => {
          const e = Re.current;
          Re.current = null, e ? Ke(Math.max(0, e.ms - (performance.now() - e.at))) : (ye.current && clearTimeout(ye.current), ye.current = setTimeout(() => {
            ye.current = null;
            const e = Re.current;
            Re.current = null, e ? Ke(Math.max(0, e.ms - (performance.now() - e.at))) : Pe()
          }, 300))
        })())
      };
      pe.current && cancelAnimationFrame(pe.current), pe.current = requestAnimationFrame(g)
    };
  r.useEffect(() => {
    K > 0 && (ie(!0), ze(y))
  }, [K]);
  const Ue = r.useRef({
    roll: qe,
    startTimer: e => {}
  });
  r.useEffect(() => {
    if (!Be) return;
    const e = (e, t, r, a) => {
        Ue.current.roll(e, t, r, a, a), B(e), $(!0), ce(A)
      },
      t = t => {
        var r, a, n;
        let s;
        try {
          s = b(t)
        } catch {
          return
        }
        if (s)
          if ("spin_result" !== s.action)
            if ("start_timer" !== s.action) {
              if ("bet_placed" === s.action) {
                const {
                  category: e,
                  username: t,
                  discordPfp: r,
                  amount: a
                } = s;
                return void me(n => n[e] ? {
                  ...n,
                  [e]: G(n[e], {
                    username: t,
                    discordPfp: r,
                    amount: a
                  })
                } : n)
              }
              if ("prize_awarded" === s.action) return ze(x), void("number" == typeof s.balance ? Ie(s.balance) : Ie(e => e + s.prize));
              if ("accepted" === s.betResult || "rejected" === s.betResult) {
                const e = s.category,
                  t = Se.current[e];
                return delete Se.current[e], void("accepted" === s.betResult ? "number" == typeof s.balance && Ie(s.balance) : t && (Ie(e => e + t), ce(t => ({
                  ...t,
                  [e]: !1
                }))))
              }
              if (s.timerTime) Ue.current.startTimer(s.timerTime);
              else {
                if (Array.isArray(null == (r = s.GameStatus) ? void 0 : r.history)) {
                  const e = O(s.GameStatus.history);
                  je.current && "TIMER" === s.GameStatus.phase && (ne.current = !0), Z(e), te(e.length), ae(!0), P(e)
                }
                if ("TIMER" === (null == (a = s.GameStatus) ? void 0 : a.phase) && s.middletimerTime) return Ue.current.startTimer(s.middletimerTime), void me(W(s.GameStatus.currentBets));
                "SPINNING" === (null == (n = s.GameStatus) ? void 0 : n.phase) && s.spinTime && (me(W(s.GameStatus.currentBets)), e(s.GameStatus.targetBox, s.GameStatus.multiplier, s.GameStatus.offset, s.spinTime))
              }
            } else "number" == typeof s.remainingMs && (je.current || ye.current ? Re.current = {
              ms: s.remainingMs,
              at: performance.now()
            } : Ue.current.startTimer(s.remainingMs));
        else e(s.targetBox, s.multiplier, s.offset)
      };
    return Be.addEventListener("message", t), () => {
      Be.removeEventListener("message", t)
    }
  }, [Be, Ie]), r.useEffect(() => (xe.current = !1, null !== H && (clearTimeout(H), H = null), (null == Be ? void 0 : Be.readyState) === WebSocket.OPEN && (Be.send(JSON.stringify({
    action: "connect_roulette",
    svrnToken: Oe
  })), xe.current = !0), () => {
    if ((null == Be ? void 0 : Be.readyState) === WebSocket.OPEN && xe.current) {
      const e = Be;
      null !== H && clearTimeout(H), H = setTimeout(() => {
        H = null, e.readyState === WebSocket.OPEN && e.send(JSON.stringify({
          action: "disconnect_roulette",
          svrnToken: Oe
        }))
      }, 1e3)
    }
    xe.current = !1
  }), [Be, Oe]), r.useEffect(() => () => {
    pe.current && cancelAnimationFrame(pe.current), fe.current && clearInterval(fe.current), ye.current && clearTimeout(ye.current), pe.current = null, fe.current = null, ye.current = null, je.current = !1
  }, []);
  const [De, He] = r.useState(0), [Ve, Xe] = r.useState(0), Ke = e => {
    const t = Math.min(e / 1e3, 14);
    fe.current && (clearInterval(fe.current), fe.current = null), he(!1), Xe(t >= 13 ? 1 : t / 14), He(t), be(t), he(!0), fe.current = setInterval(() => {
      be(e => e <= 1 ? (clearInterval(fe.current), fe.current = null, he(!1), 0) : e - 1)
    }, 1e3)
  };
  Ue.current = {
    roll: qe,
    startTimer: Ke
  };
  const Qe = r.useMemo(() => {
      const e = {};
      for (const t of T) e[t] = [...de[t].users].sort((e, t) => t.amount - e.amount);
      return e
    }, [de]),
    Ye = e => {
      const t = Qe[e];
      return t.length ? l.jsx("div", {
        className: "vault-roulette-bet-list-box",
        style: {
          background: _e.tertiary_button_gradient
        },
        children: l.jsx(c, {
          mode: "popLayout",
          children: t.map(t => l.jsx("div", {
            className: "vault-roulette-bet-user-box",
            style: {
              background: _e.tertiary_button_gradient
            },
            children: l.jsxs("div", {
              className: "vault-user-info-container",
              children: [l.jsxs("div", {
                className: "vault-roulette-user-left",
                children: [l.jsx("div", {
                  className: "vault-user-image-container",
                  children: l.jsx("div", {
                    className: "vault-user-image",
                    style: {
                      backgroundImage: `url('${t.discordPfp}')`,
                      backgroundSize: "cover",
                      backgroundPosition: "center"
                    }
                  })
                }), l.jsx("div", {
                  className: "vault-user-details",
                  children: l.jsx("span", {
                    className: "vault-username",
                    children: t.username
                  })
                })]
              }), l.jsxs("div", {
                className: "vault-roulette-user-right",
                children: [l.jsx("span", {
                  className: "vault-roulette-user-text",
                  children: p(t.amount)
                }), l.jsx("img", {
                  className: "vault-user-vbucks-icon",
                  src: d,
                  alt: v("vbucksIcon")
                })]
              })]
            })
          }, `${e}-${t.username}`))
        })
      }) : null
    };
  return l.jsxs("div", {
    className: "page-container",
    children: [l.jsxs("div", {
      "data-stagger": !0,
      className: "vault-roulette-history",
      "aria-label": Y.length > 0 ? v("roulette.historyLabel", {
        count: Y.length
      }) : v("roulette.recentResults"),
      children: [l.jsxs("div", {
        className: "vault-roulette-history-stats",
        children: [l.jsx("span", {
          className: "vault-roulette-history-label",
          title: re ? void 0 : v("roulette.historyLocalHint"),
          children: Y.length > 0 ? v("roulette.lastCount", {
            count: Y.length
          }) : v("roulette.lastResults")
        }), T.map(e => l.jsxs("span", {
          className: "vault-roulette-history-count",
          title: v("roulette.categoryCount", {
            category: v(_[e]),
            count: le[e],
            total: Y.length
          }),
          children: [l.jsx("span", {
            className: "vault-roulette-history-swatch",
            style: {
              background: J(E[e])
            }
          }), le[e]]
        }, e))]
      }), l.jsxs("div", {
        className: "vault-roulette-history-tiles",
        children: [0 === Y.length && l.jsx("span", {
          className: "vault-roulette-history-empty",
          children: v("roulette.historyEmpty")
        }), Y.slice(0, 10).map((e, t) => l.jsx("span", {
          className: "vault-roulette-history-tile" + (0 === t ? " vault-roulette-history-tile--latest" : ""),
          style: {
            background: J(e)
          },
          title: v(_[M(e)]),
          children: l.jsx("img", {
            src: q[e],
            alt: "",
            draggable: !1
          })
        }, ee - t))]
      })]
    }), l.jsxs("div", {
      "data-stagger": !0,
      className: "vault-roulette-spin-box " + (ue ? "spin-box-winner" : ""),
      children: [l.jsx("div", {
        className: "center-line"
      }), l.jsx("div", {
        className: "vault-slider-container",
        ref: Ee,
        children: l.jsx("div", {
          className: "slider-container",
          children: l.jsx("div", {
            className: "slider",
            ref: Me,
            style: U,
            children: l.jsx(D, {
              winner: f ? null : w
            })
          })
        })
      })]
    }), l.jsx("div", {
      "data-stagger": !0,
      className: "vault-roulette-timer-line" + (ve && ge <= 5 ? " vault-roulette-timer-line--low" : ""),
      children: l.jsx(u.div, {
        className: "progress-bar",
        children: l.jsx(u.div, {
          className: "progress-fill",
          initial: {
            width: 100 * Ve + "%"
          },
          animate: {
            width: ve ? "0%" : ge / 14 * 100 + "%",
            transition: {
              duration: ve ? ge : 0,
              ease: "linear"
            }
          }
        }, De)
      })
    }), l.jsx("div", {
      className: "vault-roulette-layout",
      children: l.jsxs("div", {
        className: "vault-roulette-bet-header",
        children: [l.jsx("input", {
          "data-stagger": !0,
          type: "text",
          className: "vault-roulette-betting-input",
          placeholder: v("roulette.betPlaceholder"),
          spellCheck: !1,
          value: V,
          style: {
            background: _e.tertiary_button_gradient
          },
          onChange: e => {
            let t = e.target.value.replace(/,/g, "");
            if (/^\d*$/.test(t)) {
              const e = Math.min(Number(t) || 0, Ae);
              X(e)
            }
          }
        }), l.jsx("div", {
          className: "vault-preset-container",
          children: [1, 10, 100, 1e3].map((e, t) => l.jsx("div", {
            "data-stagger": !0,
            className: "vault-roulette-quick-bet-box",
            ...o(() => X(Math.min(V + e, Ae))),
            "aria-label": v("roulette.quickBetLabel", {
              amount: e
            }),
            style: {
              background: _e.tertiary_button_gradient,
              animationDelay: 45 + 15 * t + "ms"
            },
            children: v("roulette.quickBet", {
              amount: e
            })
          }, e))
        })]
      })
    }), l.jsx("div", {
      className: "vault-roulette-pack-container",
      children: C.map(e => {
        const t = e.key,
          r = de[t],
          a = oe[e.key] || I || !V;
        return l.jsxs("div", {
          className: "vault-roll-grid",
          children: [l.jsxs("div", {
            "data-stagger": !0,
            className: "vault-roulette-pack-box",
            children: [l.jsx("div", {
              style: F
            }), l.jsx("span", {
              className: "vault-roulette-pack-box-bet-text",
              children: v(_[e.key])
            }), e.multiplier && l.jsx("span", {
              className: "vault-roulette-pack-box-bet-multi",
              children: v("roulette.multiplier", {
                multiplier: e.multiplier
              })
            }), l.jsxs("div", {
              className: "vault-roulette-pack-box-bet-button",
              ...o(() => (e => {
                if (!(oe[e] || I || V <= 0 || V > Ae) && (null == Be ? void 0 : Be.readyState) === WebSocket.OPEN) {
                  const t = {
                    action: "place_bet",
                    svrnToken: Oe,
                    category: e,
                    amount: V,
                    betTime: (new Date).toISOString()
                  };
                  Be.send(JSON.stringify(t)), Se.current[e] = V, ce(t => ({
                    ...t,
                    [e]: !0
                  })), Ie(e => e - V)
                }
              })(e.key), Boolean(a)),
              "aria-label": v("roulette.placeBetOn", {
                category: v(_[e.key])
              }),
              children: [l.jsx("div", {
                className: "vault-roulette-pack-box-bet-blur"
              }), l.jsx("div", {
                className: "vault-roulette-pack-box-bet-foreground",
                style: {
                  background: e.buttonBackground
                },
                children: l.jsx("span", {
                  className: "default-span",
                  children: oe[e.key] ? v("roulette.betPlaced") : v("roulette.placeBet")
                })
              })]
            })]
          }), l.jsx("div", {
            className: "vault-roulette-bet-total-container",
            children: l.jsxs("div", {
              "data-stagger": !0,
              className: "vault-roulette-bet-total-box",
              style: {
                background: _e.tertiary_button_gradient
              },
              children: [l.jsx(c, {
                mode: "popLayout",
                children: l.jsx(u.span, {
                  className: "vault-roulette-bet-total-text",
                  initial: {
                    y: 20,
                    opacity: 0
                  },
                  animate: {
                    y: 0,
                    opacity: 1
                  },
                  exit: {
                    y: -20,
                    opacity: 0
                  },
                  transition: {
                    type: "spring",
                    stiffness: 200,
                    damping: 20
                  },
                  children: p(r.totalBets)
                }, r.totalBets)
              }), l.jsxs("span", {
                className: "vault-roulette-bet-total-left",
                children: [" ", v("roulette.betCount", {
                  count: r.totalBets
                })]
              }), l.jsxs("div", {
                className: "vault-roulette-bet-total-right",
                children: [l.jsx(c, {
                  mode: "popLayout",
                  children: l.jsx(u.span, {
                    className: "vault-roulette-bet-total-text",
                    initial: {
                      y: 20,
                      opacity: 0
                    },
                    animate: {
                      y: 0,
                      opacity: 1
                    },
                    exit: {
                      y: -20,
                      opacity: 0
                    },
                    transition: {
                      type: "spring",
                      stiffness: 200,
                      damping: 20
                    },
                    children: p(r.totalAmount)
                  }, r.totalAmount)
                }), l.jsx("img", {
                  className: "vault-vbucks-icon",
                  src: d,
                  alt: v("vbucksIcon")
                })]
              })]
            })
          }), l.jsx("div", {
            "data-stagger": !0,
            className: "vault-roulette-bet-list-container",
            children: Ye(t)
          })]
        }, e.key)
      })
    })]
  })
};
export {
  V as
  default
};
