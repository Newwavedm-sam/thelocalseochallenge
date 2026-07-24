/* @ds-bundle: {"format":3,"namespace":"LocalSEOChallengeDesignSystem_064433","components":[{"name":"LocalWordmark","sourcePath":"components/brand/LocalWordmark.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"ScoreTile","sourcePath":"components/data/ScoreTile.jsx"},{"name":"StarRating","sourcePath":"components/data/StarRating.jsx"},{"name":"StatCard","sourcePath":"components/data/StatCard.jsx"},{"name":"VisibilityGauge","sourcePath":"components/data/VisibilityGauge.jsx"}],"sourceHashes":{"components/brand/LocalWordmark.jsx":"4eea2ab7a38b","components/core/Badge.jsx":"687c4047e391","components/core/Button.jsx":"2889a370ec15","components/core/Card.jsx":"3495e1f3671d","components/core/Eyebrow.jsx":"cab87b8fec42","components/data/ScoreTile.jsx":"ff58a63d898e","components/data/StarRating.jsx":"466debd8e56d","components/data/StatCard.jsx":"24861d12eeb3","components/data/VisibilityGauge.jsx":"a199a4c03ac3","salon-ads.jsx":"4a2745ffc1f1","ui_kits/funnels/salon/SalonBottom.jsx":"e4e7b667eca4","ui_kits/funnels/salon/SalonTop.jsx":"be0d67b5add6","ui_kits/funnels/salon/tweaks-panel.jsx":"6591467622ed","ui_kits/funnels/universal/ChallengeBottom.jsx":"d33197cb7a86","ui_kits/funnels/universal/ChallengeKit.jsx":"1623b6ee4d6e","ui_kits/funnels/universal/ChallengeTop.jsx":"2d71780b8ff1","ui_kits/funnels/universal/tweaks-panel.jsx":"6591467622ed","ui_kits/instagram_ads/salon-ads.jsx":"d0e3a2b3771c","ui_kits/instagram_ads/tweaks-panel.jsx":"6591467622ed","ui_kits/landing/Hero.jsx":"c2232280306e","ui_kits/meta_ads/ads.jsx":"84dc1cf3bc8a","ui_kits/meta_ads/niches.js":"ea74fab17d35"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LocalSEOChallengeDesignSystem_064433 = window.LocalSEOChallengeDesignSystem_064433 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/LocalWordmark.jsx
try { (() => {
const GOOGLE = ["var(--google-blue)", "var(--google-red)", "var(--google-yellow)", "var(--google-blue)", "var(--google-green)"];

/**
 * LocalWordmark — text recreation of the brand lockup. Renders "The Local S.E.O"
 * with the multicolour Google "Local", optionally with the "CHALLENGE" line below.
 * Use `variant="light"` on dark plates, `"dark"` on white. For the exact pixel
 * lockup use the asset PNG instead (assets/local-seo-challenge-lockup-dark.png).
 */
function LocalWordmark({
  size = 44,
  variant = "dark",
  showChallenge = true,
  style = {}
}) {
  const ink = variant === "light" ? "#fff" : "var(--ink)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      lineHeight: 0.96,
      letterSpacing: "-0.02em",
      textAlign: "center",
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size,
      fontWeight: 700,
      color: ink
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500
    }
  }, "The "), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800
    }
  }, "Local".split("").map((ch, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      color: GOOGLE[i]
    }
  }, ch))), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 500
    }
  }, " S.E.O")), showChallenge && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: size * 1.18,
      fontWeight: 800,
      color: ink,
      marginTop: size * 0.02
    }
  }, "CHALLENGE"));
}
Object.assign(__ds_scope, { LocalWordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/LocalWordmark.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Badge — small pill label for status, niche tags, urgency and proof chips.
 * tone selects the colour; solid fills, soft tints, or outline.
 */
function Badge({
  children,
  tone = "gold",
  appearance = "soft",
  style = {},
  ...rest
}) {
  const tones = {
    gold: {
      solid: ["var(--gold)", "var(--ink)"],
      soft: ["#fff7e0", "var(--gold-600)"]
    },
    green: {
      solid: ["var(--success)", "#fff"],
      soft: ["#e7f9ee", "var(--success-700)"]
    },
    red: {
      solid: ["var(--danger)", "#fff"],
      soft: ["#fdeaea", "var(--danger-700)"]
    },
    blue: {
      solid: ["var(--info)", "#fff"],
      soft: ["#e8f0fe", "var(--info-700)"]
    },
    purple: {
      solid: ["var(--brand-purple)", "#fff"],
      soft: ["var(--brand-purple-soft)", "var(--brand-purple-700)"]
    },
    navy: {
      solid: ["var(--ink)", "#fff"],
      soft: ["#eef1f6", "var(--ink)"]
    }
  };
  const t = tones[tone] || tones.gold;
  const isSolid = appearance === "solid";
  const isOutline = appearance === "outline";
  const [bg, fg] = isSolid ? t.solid : t.soft;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: "0.04em",
      textTransform: "uppercase",
      lineHeight: 1,
      padding: "6px 11px",
      borderRadius: "var(--radius-pill)",
      background: isOutline ? "transparent" : bg,
      color: isOutline ? t.solid[0] : fg,
      border: isOutline ? `1.5px solid ${t.solid[0]}` : "1.5px solid transparent",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Button — the brand's primary call-to-action control.
 * Pill-shaped, bold uppercase Montserrat, with an optional trailing arrow.
 * Variants map to the marketing colour system (gold CTA, green = go, red = pain, etc.).
 */
function Button({
  children,
  variant = "gold",
  size = "md",
  arrow = false,
  fullWidth = false,
  as = "button",
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: 12,
      padding: "9px 16px",
      gap: 6
    },
    md: {
      fontSize: 14,
      padding: "13px 22px",
      gap: 8
    },
    lg: {
      fontSize: 16,
      padding: "17px 30px",
      gap: 10
    }
  };
  const palette = {
    gold: {
      bg: "var(--gold)",
      fg: "var(--ink)",
      bd: "transparent",
      shadow: "var(--shadow-cta)"
    },
    navy: {
      bg: "var(--ink)",
      fg: "#fff",
      bd: "transparent",
      shadow: "var(--shadow-sm)"
    },
    green: {
      bg: "var(--success)",
      fg: "#fff",
      bd: "transparent",
      shadow: "none"
    },
    red: {
      bg: "var(--danger)",
      fg: "#fff",
      bd: "transparent",
      shadow: "none"
    },
    blue: {
      bg: "var(--info)",
      fg: "#fff",
      bd: "transparent",
      shadow: "none"
    },
    purple: {
      bg: "var(--brand-purple)",
      fg: "#fff",
      bd: "transparent",
      shadow: "var(--shadow-purple)"
    },
    outline: {
      bg: "transparent",
      fg: "var(--ink)",
      bd: "var(--ink)",
      shadow: "none"
    },
    ghost: {
      bg: "transparent",
      fg: "var(--text-body)",
      bd: "transparent",
      shadow: "none"
    }
  };
  const s = sizes[size] || sizes.md;
  const p = palette[variant] || palette.gold;
  const Tag = as;
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      display: fullWidth ? "flex" : "inline-flex",
      width: fullWidth ? "100%" : "auto",
      alignItems: "center",
      justifyContent: "center",
      gap: s.gap,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: s.fontSize,
      letterSpacing: "0.02em",
      textTransform: "uppercase",
      lineHeight: 1,
      padding: s.padding,
      borderRadius: "var(--radius-pill)",
      border: `2px solid ${p.bd}`,
      background: p.bg,
      color: p.fg,
      boxShadow: p.shadow,
      cursor: "pointer",
      textDecoration: "none",
      transition: "filter var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out)",
      ...style
    },
    onMouseDown: e => e.currentTarget.style.transform = "scale(0.98)",
    onMouseUp: e => e.currentTarget.style.transform = "scale(1)",
    onMouseLeave: e => {
      e.currentTarget.style.transform = "scale(1)";
      e.currentTarget.style.filter = "none";
    },
    onMouseEnter: e => e.currentTarget.style.filter = "brightness(0.94)"
  }, rest), /*#__PURE__*/React.createElement("span", null, children), arrow && /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true",
    style: {
      fontWeight: 700
    }
  }, "\u2192"));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the brand's white content tile. Soft lift on white, friendly rounding.
 * `tone="dark"` flips it to an ink ad-frame surface; `tone="paper"` for subtle fills.
 */
function Card({
  children,
  tone = "light",
  pad = 24,
  radius = "var(--radius-lg)",
  elevated = true,
  style = {},
  ...rest
}) {
  const tones = {
    light: {
      bg: "var(--surface-card)",
      fg: "var(--text-body)",
      bd: "var(--line)"
    },
    paper: {
      bg: "var(--surface-subtle)",
      fg: "var(--text-body)",
      bd: "transparent"
    },
    dark: {
      bg: "var(--surface-dark)",
      fg: "rgba(255,255,255,0.8)",
      bd: "rgba(255,255,255,0.08)"
    }
  };
  const t = tones[tone] || tones.light;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: t.bg,
      color: t.fg,
      border: `1px solid ${t.bd}`,
      borderRadius: radius,
      padding: typeof pad === "number" ? `${pad}px` : pad,
      boxShadow: elevated && tone !== "paper" ? "var(--shadow-md)" : "none",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Eyebrow — wide-tracked uppercase kicker that sits above headlines.
 * Used for niche labels ("THE TRADES GROWTH CHALLENGE") and section tags.
 */
function Eyebrow({
  children,
  color = "var(--brand-purple)",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: "0.16em",
      textTransform: "uppercase",
      color,
      display: "inline-block",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/data/ScoreTile.jsx
try { (() => {
/**
 * ScoreTile — a single "metric /100" tile used in the visibility scorecard grid
 * (Reviews, Photos, Rankings, Website…). Big number, small denominator, label.
 */
function ScoreTile({
  value,
  outOf = 100,
  label,
  tone = "auto"
}) {
  const color = tone === "auto" ? value < 40 * (outOf / 100) ? "var(--score-poor)" : value < 70 * (outOf / 100) ? "var(--score-average)" : "var(--score-good)" : tone === "poor" ? "var(--score-poor)" : tone === "average" ? "var(--score-average)" : tone === "good" ? "var(--score-good)" : "var(--text-strong)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      padding: "14px 12px",
      textAlign: "center",
      minWidth: 88
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "center",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 26,
      lineHeight: 1,
      color
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, "/", outOf)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 10,
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginTop: 6
    }
  }, label));
}
Object.assign(__ds_scope, { ScoreTile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/ScoreTile.jsx", error: String((e && e.message) || e) }); }

// components/data/StarRating.jsx
try { (() => {
/**
 * StarRating — Google-style star row with a rating value and review count.
 * Renders filled / half / empty stars in Google review gold.
 */
function StarRating({
  rating = 4.9,
  count,
  max = 5,
  size = 18,
  showValue = true,
  color = "#fbbc05"
}) {
  const stars = [];
  for (let i = 1; i <= max; i++) {
    const fill = Math.max(0, Math.min(1, rating - (i - 1)));
    stars.push(fill);
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontFamily: "var(--font-body)"
    }
  }, showValue && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: size,
      color: "var(--text-strong)",
      fontFamily: "var(--font-display)"
    }
  }, rating.toFixed(1)), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      gap: 1
    }
  }, stars.map((f, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      position: "relative",
      width: size,
      height: size,
      display: "inline-block"
    }
  }, /*#__PURE__*/React.createElement(Star, {
    size: size,
    color: "#dadce0"
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      inset: 0,
      width: `${f * 100}%`,
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement(Star, {
    size: size,
    color: color
  }))))), count != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: size * 0.82,
      color: "var(--text-muted)"
    }
  }, "(", count.toLocaleString(), ")"));
}
function Star({
  size,
  color
}) {
  return /*#__PURE__*/React.createElement("svg", {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: color,
    style: {
      display: "block"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21.2 7.2 14.5 2.2 9.8l6.8-.9L12 2z"
  }));
}
Object.assign(__ds_scope, { StarRating });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StarRating.jsx", error: String((e && e.message) || e) }); }

// components/data/StatCard.jsx
try { (() => {
/**
 * StatCard — a Google-Business-Profile-Insights style metric row/tile:
 * coloured icon chip, label, big number, and a +/- delta vs previous period.
 * `icon` is any ReactNode (pass a Lucide/SVG glyph for the real-UI look).
 */
function StatCard({
  icon,
  label,
  value,
  delta,
  deltaDir = "up",
  iconBg = "var(--info)",
  layout = "row"
}) {
  const isRow = layout === "row";
  const deltaColor = deltaDir === "down" ? "var(--danger)" : "var(--success)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: isRow ? "row" : "column",
      alignItems: isRow ? "center" : "flex-start",
      gap: 12,
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      padding: isRow ? "14px 16px" : "16px",
      boxShadow: "var(--shadow-xs)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      flex: "none",
      width: 40,
      height: 40,
      borderRadius: "var(--radius-sm)",
      background: iconBg,
      color: "#fff",
      display: "grid",
      placeItems: "center"
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 24,
      color: "var(--text-strong)",
      lineHeight: 1.1
    }
  }, value), delta != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: 13,
      color: deltaColor,
      display: "inline-flex",
      alignItems: "center",
      gap: 2
    }
  }, deltaDir === "down" ? "↓" : "↑", " ", delta))));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/data/VisibilityGauge.jsx
try { (() => {
/* Gauge geometry helpers (top semicircle: score 0→180°, 100→360°, y-down). */
function polar(cx, cy, r, deg) {
  const a = deg * Math.PI / 180;
  return {
    x: cx + r * Math.cos(a),
    y: cy + r * Math.sin(a)
  };
}
function arcPath(cx, cy, r, a0, a1) {
  const p0 = polar(cx, cy, r, a0);
  const p1 = polar(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M${p0.x} ${p0.y} A${r} ${r} 0 ${large} 1 ${p1.x} ${p1.y}`;
}

/**
 * VisibilityGauge — the signature "Google Visibility Score" dial.
 * Red→gold→green semicircular track with a marker at the score and a big
 * number in the well. Used on scorecards and the audit ad.
 */
function VisibilityGauge({
  score = 65,
  size = 240,
  label = "/100",
  caption
}) {
  const s = Math.max(0, Math.min(100, score));
  const w = size;
  const h = size * 0.62;
  const cx = w / 2;
  const cy = h * 0.92;
  const r = w * 0.4;
  const stroke = w * 0.07;
  const ang = v => 180 + v / 100 * 180;
  const marker = polar(cx, cy, r, ang(s));
  const tone = s < 40 ? "var(--score-poor)" : s < 70 ? "var(--score-average)" : "var(--score-good)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: w,
      fontFamily: "var(--font-display)",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: w,
    height: h + 6,
    viewBox: `0 0 ${w} ${h + 6}`
  }, /*#__PURE__*/React.createElement("path", {
    d: arcPath(cx, cy, r, ang(0), ang(38)),
    stroke: "var(--score-poor)",
    strokeWidth: stroke,
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: arcPath(cx, cy, r, ang(41), ang(68)),
    stroke: "var(--score-average)",
    strokeWidth: stroke,
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("path", {
    d: arcPath(cx, cy, r, ang(71), ang(100)),
    stroke: "var(--score-good)",
    strokeWidth: stroke,
    fill: "none",
    strokeLinecap: "round"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: marker.x,
    cy: marker.y,
    r: stroke * 0.78,
    fill: "#fff",
    stroke: tone,
    strokeWidth: stroke * 0.5
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: -h * 0.42,
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "center",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 800,
      fontSize: w * 0.26,
      lineHeight: 1,
      color: tone
    }
  }, Math.round(s)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 700,
      fontSize: w * 0.08,
      color: "var(--text-muted)"
    }
  }, label)), caption && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: w * 0.058,
      color: "var(--text-body)",
      marginTop: 6
    }
  }, caption)));
}
Object.assign(__ds_scope, { VisibilityGauge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/data/VisibilityGauge.jsx", error: String((e && e.message) || e) }); }

// salon-ads.jsx
try { (() => {
/* Instagram ad creatives for The Salon Growth Challenge.
   IG-native formats: Portrait 4:5 (1080×1350) and Story 9:16 (1080×1920).
   One concept set; each ad fills either frame via a flex column.
   Composes the design-system primitives — white-first with an ink logo band. */

const DS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button,
  Badge,
  Eyebrow,
  VisibilityGauge,
  ScoreTile,
  StatCard,
  StarRating,
  LocalWordmark
} = DS;

/* ---- inline glyphs (real-UI look) ---- */
const IG_Icon = {
  phone: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
  })),
  globe: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"
  })),
  pin: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  cam: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "38",
    height: "38",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "3.5"
  })),
  scissors: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "18",
    r: "3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "4",
    x2: "8.12",
    y2: "15.88"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14.47",
    y1: "14.48",
    x2: "20",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8.12",
    y1: "8.12",
    x2: "12",
    y2: "12"
  })),
  search: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  chevrons: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "34",
    height: "34",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m17 11-5-5-5 5M17 18l-5-5-5 5"
  }))
};

/* ===================================================================
   Shared frame. fmt = { w, h, tall }.  `tall` = 9:16 story.
   Stories keep content inside IG safe zones (top profile / bottom UI).
   =================================================================== */
function IGFrame({
  fmt,
  theme = "light",
  children,
  padTop
}) {
  const dark = theme === "dark";
  const tall = fmt.tall;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: fmt.w,
      height: fmt.h,
      position: "relative",
      overflow: "hidden",
      background: dark ? "var(--ink)" : "var(--white)",
      fontFamily: "var(--font-body)",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      minHeight: 0,
      padding: tall ? `${padTop != null ? padTop : 230}px 80px 40px` /* story top safe-zone */ : "70px 76px 28px"
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      flex: "none",
      height: tall ? 200 : 138,
      paddingBottom: tall ? 64 : 0,
      /* story bottom safe-zone (reply bar) */
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: tall ? "0 80px 64px" : "0 76px",
      borderTop: dark ? "1px solid rgba(255,255,255,.08)" : "none"
    }
  }, /*#__PURE__*/React.createElement(LocalWordmark, {
    variant: "light",
    size: tall ? 32 : 30,
    showChallenge: false,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontStyle: "italic",
      fontWeight: 600,
      fontSize: 16,
      color: "rgba(255,255,255,.7)"
    }
  }, "Presented by"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/newwave-logo-dark.png",
    alt: "New Wave Digital Marketing",
    style: {
      height: tall ? 52 : 54
    }
  }))));
}
const IGH = ({
  children,
  size,
  color = "var(--ink)",
  style
}) => /*#__PURE__*/React.createElement("h1", {
  style: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: size,
    lineHeight: 1.02,
    letterSpacing: "-0.02em",
    textTransform: "uppercase",
    color,
    margin: 0,
    textWrap: "balance",
    ...style
  }
}, children);

/* Header block (eyebrow + headline + optional sub) reused by every concept. */
function Head({
  d,
  tall,
  headline,
  sub,
  hSize
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: tall ? 22 : 16
    }
  }, headline), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: tall ? 34 : 28,
      color: "var(--text-body)",
      margin: `${tall ? 22 : 16}px 0 0`,
      fontWeight: 500,
      lineHeight: 1.3
    }
  }, sub));
}
function CTA({
  d,
  tall,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      marginTop: tall ? 28 : 14,
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true
  }, children), d.scarcity && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: tall ? 18 : 12,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: tall ? 24 : 19,
      color: "var(--danger)"
    }
  }, d.scarcity));
}

/* ===== 1. HERO — "Not showing up when clients search?" ===== */
function HeroAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 96 : 80,
      color: "var(--google-blue)"
    }, "Not Showing Up", /*#__PURE__*/React.createElement("br", null), "On Google?")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: t ? 36 : 22,
      margin: `${t ? 24 : 12}px 0`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      alignSelf: "center",
      background: "var(--white)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-md)",
      padding: t ? "20px 30px" : "16px 26px",
      width: "92%"
    }
  }, IG_Icon.search("var(--text-muted)"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: t ? 32 : 27,
      color: "var(--ink)",
      fontWeight: 500
    }
  }, d.search), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      display: "flex",
      gap: 6
    }
  }, ["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: t ? 13 : 11,
      height: t ? 13 : 11,
      borderRadius: "50%",
      background: c
    }
  })))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/google-maps-laptop-mock.png",
    alt: "Google Maps result",
    style: {
      width: "100%",
      maxWidth: t ? 900 : 820,
      alignSelf: "center",
      filter: "drop-shadow(var(--shadow-float))"
    },
    "data-comment-anchor": "b3f26eb84d-img-99-9"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      flex: "none",
      marginBottom: t ? 6 : 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 38 : 32,
      color: "var(--ink)",
      lineHeight: 1.15
    }
  }, "Get your salon found by the people already searching.")), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, d.ctaHero));
}

/* ===== 2. AUDIT — visibility gauge ===== */
function AuditAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 82 : 70
    }, "How Visible Is Your Salon ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold-600)"
      }
    }, "On Google?"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: t ? 50 : 30
    }
  }, /*#__PURE__*/React.createElement(VisibilityGauge, {
    score: d.score,
    size: t ? 480 : 420,
    caption: ""
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: t ? 22 : 16,
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[0],
    label: "Reviews"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[1],
    label: "Photos"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[2],
    label: "Rankings"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[3],
    label: "Website"
  }))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "See How To Improve"));
}

/* ===== 3. REVIEW GAP — which salon would you book? ===== */
function GapCard({
  title,
  titleTone,
  rating,
  count,
  accent,
  t
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: `2px solid ${accent}`,
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-md)",
      padding: t ? "40px 44px" : "30px 36px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 26 : 22,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: titleTone
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: t ? 22 : 16,
      transform: t ? "scale(1.85)" : "scale(1.55)"
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: rating,
    size: 26,
    showValue: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: t ? 34 : 26,
      fontSize: t ? 26 : 22,
      color: "var(--text-muted)"
    }
  }, count, " Reviews"));
}
function ReviewGapAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 82 : 70
    }, "Which Salon Would ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold-600)"
      }
    }, "You"), " Book?")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: t ? 32 : 24
    }
  }, /*#__PURE__*/React.createElement(GapCard, {
    t: t,
    title: "The Salon Down The Road",
    titleTone: "var(--success-700)",
    rating: 4.9,
    count: 420,
    accent: "var(--success)"
  }), /*#__PURE__*/React.createElement(GapCard, {
    t: t,
    title: "Your Salon",
    titleTone: "var(--danger-700)",
    rating: 3.2,
    count: 22,
    accent: "var(--danger)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: t ? 40 : 34,
      color: "var(--ink)",
      textTransform: "uppercase"
    }
  }, "More reviews = ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "more bookings"))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "Close The Gap"));
}

/* ===== 4. BOOKINGS — GBP insights ===== */
function BookingsAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 80 : 68
    }, "More Bookings ", /*#__PURE__*/React.createElement("br", null), "From Google."),
    sub: "The customers searching right now should be finding you."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-lg)",
      padding: t ? 48 : 38
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: t ? 30 : 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 30 : 26,
      color: "var(--ink)"
    }
  }, "Business Profile Insights"), /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, "Last 28 days")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: t ? 20 : 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    icon: IG_Icon.phone("#fff"),
    label: "Calls",
    value: "1,247",
    delta: "38%",
    iconBg: "var(--success)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: IG_Icon.globe("#fff"),
    label: "Website clicks",
    value: "892",
    delta: "27%",
    iconBg: "var(--info)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: IG_Icon.pin("#fff"),
    label: "Direction requests",
    value: "653",
    delta: "21%",
    iconBg: "var(--gold)"
  })))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "Get More Of These"));
}

/* ===== 5. CHALLENGE — leaderboard ===== */
function LbRow({
  rank,
  name,
  rating,
  you,
  t
}) {
  const medal = rank === 1 ? "var(--gold)" : rank === 2 ? "#c7ccd4" : "#d8a36b";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: t ? 24 : 20,
      background: you ? "var(--success)" : "var(--surface-card)",
      color: you ? "#fff" : "var(--ink)",
      border: you ? "none" : "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      padding: t ? "26px 30px" : "20px 26px",
      boxShadow: "var(--shadow-xs)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: t ? 54 : 46,
      height: t ? 54 : 46,
      flex: "none",
      borderRadius: "50%",
      background: you ? "rgba(255,255,255,.25)" : medal,
      color: you ? "#fff" : "var(--ink)",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: t ? 26 : 22
    }
  }, rank), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 30 : 26
    }
  }, name), you ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: t ? 32 : 28
    }
  }, "???") : /*#__PURE__*/React.createElement(StarRating, {
    rating: rating,
    size: t ? 26 : 22,
    showValue: true
  }));
}
function ChallengeAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 80 : 68
    }, "Can You ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold-600)"
      }
    }, "Outrank"), " The Salon Down The Road?")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: t ? 20 : 16
    }
  }, /*#__PURE__*/React.createElement(LbRow, {
    t: t,
    rank: 1,
    name: "Your Salon",
    you: true
  }), /*#__PURE__*/React.createElement(LbRow, {
    t: t,
    rank: 2,
    name: "Competitor",
    rating: 4.9
  }), /*#__PURE__*/React.createElement(LbRow, {
    t: t,
    rank: 3,
    name: "Competitor",
    rating: 4.7
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: t ? 14 : 8,
      color: "var(--text-body)",
      fontSize: t ? 30 : 26,
      fontWeight: 500
    }
  }, "Join the 5-Day Challenge.")), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "Accept The Challenge"));
}

/* ===== 6. TRANSFORM — salon photo hero ===== */
function TransformAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt,
    theme: "dark",
    padTop: t ? 200 : undefined
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--gold)"
  }, d.name), /*#__PURE__*/React.createElement(IGH, {
    size: t ? 92 : 78,
    color: "#fff",
    style: {
      marginTop: t ? 22 : 16
    }
  }, "More Clients.", /*#__PURE__*/React.createElement("br", null), "Fuller Books.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "Stronger Salon."))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      margin: `${t ? 30 : 18}px 0`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      aspectRatio: t ? "4 / 3.4" : "4 / 3",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      border: "1px solid rgba(255,255,255,.12)",
      boxShadow: "var(--shadow-float)",
      background: "repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 18px, rgba(255,255,255,.02) 18px 36px)",
      display: "grid",
      placeItems: "center",
      textAlign: "center",
      color: "rgba(255,255,255,.6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, IG_Icon.cam("rgba(255,255,255,.7)"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, ui-monospace, monospace)",
      fontSize: t ? 22 : 19,
      marginTop: 14,
      letterSpacing: ".02em"
    }
  }, "[ salon owner / interior photo ]"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: t ? 18 : 15,
      marginTop: 8,
      color: "rgba(255,255,255,.4)"
    }
  }, "warm, real, mid-shot \u2014 4:5 or wider")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: t ? 24 : 20,
      bottom: t ? 24 : 20,
      background: "var(--white)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-md)",
      padding: t ? "12px 20px" : "10px 16px"
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: 4.9,
    size: t ? 18 : 16,
    count: 420
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: t ? 28 : 22,
      marginTop: t ? 30 : 22,
      color: "rgba(255,255,255,.85)",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 26 : 22,
      textTransform: "uppercase",
      letterSpacing: ".04em"
    }
  }, /*#__PURE__*/React.createElement("span", null, "More visibility."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "\u2022"), /*#__PURE__*/React.createElement("span", null, "More trust."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "\u2022"), /*#__PURE__*/React.createElement("span", null, "More bookings."))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, d.ctaHero));
}
window.SALON_IG_ADS = [{
  id: "hero",
  label: "Not on Google?",
  Component: HeroAd
}, {
  id: "audit",
  label: "Visibility audit",
  Component: AuditAd
}, {
  id: "reviewgap",
  label: "Review gap",
  Component: ReviewGapAd
}, {
  id: "bookings",
  label: "More bookings",
  Component: BookingsAd
}, {
  id: "challenge",
  label: "Outrank",
  Component: ChallengeAd
}, {
  id: "transform",
  label: "Transformation",
  Component: TransformAd
}];
window.SALON_IG_FORMATS = [{
  id: "portrait",
  label: "Feed 4:5",
  w: 1080,
  h: 1350,
  tall: false
}, {
  id: "story",
  label: "Story 9:16",
  w: 1080,
  h: 1920,
  tall: true
}];
window.SALON_IG_DEFAULT = {
  name: "The Salon Growth Challenge",
  search: "hair salon near me",
  score: 38,
  tiles: [42, 22, 35, 51],
  ctaHero: "Accept The Challenge",
  scarcity: "Limited spots — save your seat"
};
window.SALON_IG_ICON = IG_Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "salon-ads.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/salon/SalonBottom.jsx
try { (() => {
/* The Salon Growth Challenge — bottom sections + full assembly. */

const {
  FDS: BDS,
  Ico: B,
  Section: Sec,
  Wrap: W,
  Head: Hd,
  Bullet: Blt,
  useIsMobile: useMob
} = window.LSCSalonKit;
const {
  Button: SButton,
  Badge: SBadge,
  Eyebrow: SEyebrow,
  Card: SCard,
  VisibilityGauge: SGauge,
  ScoreTile: STile,
  StatCard: SStat,
  StarRating: SStars,
  LocalWordmark: SWordmark
} = BDS;
const {
  useState: useFState
} = React;

/* ---------------- 8. WHAT YOU GET ---------------- */
function IncludedSection() {
  const mob = useMob();
  const items = ["Salon Google Visibility training", "Google Business Profile optimisation walkthrough", "Review generation templates", "Competitor visibility checklist", "Profile improvement checklist", "Website & booking page review guide", "Google metrics tracking guide", "Salon Growth Action Plan", "Optional support & implementation pathway"];
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "paper",
    id: "join"
  }, /*#__PURE__*/React.createElement(W, null, /*#__PURE__*/React.createElement(Hd, {
    eyebrow: "Everything You Get",
    title: "What's Included Inside The Salon Growth Challenge",
    intro: "When you join, you'll get the practical resources needed to review, improve and track your salon's Google visibility."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr",
      gap: 16,
      margin: "44px 0 0"
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      background: "var(--white)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-lg)",
      padding: "20px 22px",
      boxShadow: "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      flex: "none",
      borderRadius: "var(--radius-sm)",
      background: i === 8 ? "var(--brand-purple)" : "var(--ink)",
      color: "#fff",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 14
    }
  }, i + 1), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: 15.5,
      color: "var(--text-strong)"
    }
  }, it)))), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(SButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Join The Salon Growth Challenge"))));
}

/* ---------------- 9. WHO / WHAT / WHY ---------------- */
function WhoWhatWhySection() {
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "white"
  }, /*#__PURE__*/React.createElement(W, {
    narrow: true,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Hd, {
    eyebrow: "Who, What, Why\u2026",
    title: "Google Is Where People Are Ready To Book",
    intro: "Instagram is great for showing your work. Referrals are powerful. But Google is where many people go when they're ready to find, compare and book a local salon."
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 17,
      lineHeight: 1.65,
      color: "var(--text-body)",
      margin: "22px auto 0",
      maxWidth: 680
    }
  }, "We're not here to turn you into an SEO technician. We're here to help you understand the core levers that influence local visibility \u2014 so you can make better decisions, take action, and know when it makes sense to get help."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      gap: 36,
      marginTop: 40,
      flexWrap: "wrap"
    }
  }, [["Find", "Easier to find on Google"], ["Trust", "Easier to trust at a glance"], ["Choose", "Easier to choose & book"]].map(([k, v]) => /*#__PURE__*/React.createElement("div", {
    key: k,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 30,
      color: "var(--brand-purple)"
    }
  }, k), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, v))))));
}

/* ---------------- 10. WHO THIS IS PERFECT FOR ---------------- */
function PerfectForSection() {
  const mob = useMob();
  const perfect = ["Hair salons", "Barbers", "Nail salons", "Beauty salons", "Brow & lash studios", "Skin clinics", "Cosmetic clinics", "Solo & multi-chair salons"];
  const useful = ["You want more bookings from Google", "You're relying too heavily on Instagram", "Competitors have more reviews than you", "Your Google profile needs improvement", "You want a DIY system before hiring an agency", "You're willing to take action, not just learn theory"];
  const notFor = ["You want instant results without action", "You don't serve local clients", "You won't improve profile, photos, reviews or website", "You only want someone to do everything for you", "You're looking for a magic SEO trick or loophole"];
  const Col = ({
    accent,
    label,
    items,
    icon,
    glow
  }) => /*#__PURE__*/React.createElement(SCard, {
    style: {
      flex: 1,
      padding: 30,
      borderTop: `4px solid ${accent}`,
      boxShadow: glow ? "var(--shadow-md)" : "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: accent,
      marginBottom: 18
    }
  }, label), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 13
    }
  }, items.map(t => /*#__PURE__*/React.createElement(Blt, {
    key: t,
    icon: icon
  }, t))));
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "paper"
  }, /*#__PURE__*/React.createElement(W, null, /*#__PURE__*/React.createElement(Hd, {
    eyebrow: "Is This You?",
    title: "Who Is This Perfect For?",
    intro: "For salon and beauty business owners who know Google matters, but don't want to waste months guessing what to do next."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: mob ? "column" : "row",
      gap: 22,
      marginTop: 44,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement(Col, {
    accent: "var(--brand-purple)",
    label: "Perfect For",
    items: perfect,
    icon: B.scissors(),
    glow: true
  }), /*#__PURE__*/React.createElement(Col, {
    accent: "var(--success-700)",
    label: "Especially Useful If",
    items: useful,
    icon: B.check()
  }), /*#__PURE__*/React.createElement(Col, {
    accent: "var(--danger)",
    label: "Not For You If",
    items: notFor,
    icon: B.x()
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 40
    }
  }, /*#__PURE__*/React.createElement(SButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Yes, I Want The System"))));
}

/* ---------------- 11. GUARANTEE ---------------- */
function GuaranteeSection() {
  const mob = useMob();
  const wins = ["More Business Profile views", "More calls", "More website clicks", "More direction requests", "More reviews", "Better profile completeness", "Stronger Google engagement", "Improved local visibility"];
  const reqs = ["Complete the challenge materials", "Implement the required action steps", "Submit before-and-after screenshots", "Track the agreed Google Business Profile metrics", "Follow the process within the required terms"];
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "ink"
  }, /*#__PURE__*/React.createElement(W, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10
    }
  }, B.shield(), /*#__PURE__*/React.createElement(SEyebrow, {
    color: "var(--gold)"
  }, "Our Promise")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: mob ? 38 : 56,
      color: "#fff",
      margin: "12px 0 0",
      letterSpacing: "-0.02em"
    }
  }, "The ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "$1,000"), " Guarantee"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 18,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.72)",
      margin: "18px auto 0",
      maxWidth: 720
    }
  }, "Follow the system, take action and complete the required steps. If you do \u2014 and don't see a noticeable improvement in your agreed Google Business Profile metrics \u2014 you may be eligible for the guarantee.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 22,
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement(SCard, {
    tone: "dark",
    style: {
      padding: 30,
      background: "var(--surface-dark-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--gold)",
      marginBottom: 18
    }
  }, "What Counts As Improvement"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 13
    }
  }, wins.map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "rgba(255,255,255,.86)"
    }
  }, B.check("var(--success)"), /*#__PURE__*/React.createElement("span", null, t))))), /*#__PURE__*/React.createElement(SCard, {
    tone: "dark",
    style: {
      padding: 30,
      background: "var(--surface-dark-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--gold)",
      marginBottom: 18
    }
  }, "To Qualify, You Must"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 13
    }
  }, reqs.map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "rgba(255,255,255,.86)"
    }
  }, B.dot("var(--gold)"), /*#__PURE__*/React.createElement("span", null, t)))))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13.5,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.5)",
      margin: "28px auto 0",
      maxWidth: 760,
      textAlign: "center"
    }
  }, "We can't guarantee specific rankings, bookings, revenue or customer numbers \u2014 every location and market is different. But we can give you a practical system, clear steps and a measurable way to track improvement.")));
}

/* ---------------- 12. GOOGLE DATA WE CHECK ---------------- */
function GoogleDataSection() {
  const mob = useMob();
  const metrics = [{
    icon: B.eye,
    bg: "var(--brand-purple)",
    label: "Profile Views",
    val: "12.4k",
    delta: "31%",
    desc: "How many people are viewing your salon on Google."
  }, {
    icon: B.phone,
    bg: "var(--success)",
    label: "Calls",
    val: "1,247",
    delta: "38%",
    desc: "How often people call your salon from your profile."
  }, {
    icon: B.globe,
    bg: "var(--info)",
    label: "Website Clicks",
    val: "892",
    delta: "27%",
    desc: "People moving from Google to your website or booking page."
  }, {
    icon: B.pin,
    bg: "var(--gold)",
    label: "Direction Requests",
    val: "653",
    delta: "21%",
    desc: "How many people request directions to your salon."
  }, {
    icon: B.star,
    bg: "var(--danger)",
    label: "Reviews",
    val: "+64",
    delta: "19%",
    desc: "Review growth builds trust and influences comparison."
  }, {
    icon: B.search,
    bg: "var(--ink)",
    label: "Search Terms",
    val: "38",
    delta: "12%",
    desc: "The searches people use before finding your business."
  }];
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "white"
  }, /*#__PURE__*/React.createElement(W, null, /*#__PURE__*/React.createElement(Hd, {
    eyebrow: "The Numbers",
    title: "Google Business Profile Data We Like To Check",
    intro: "Most salon owners are surprised by how much useful information already exists inside their Google Business Profile. Inside the challenge, you'll learn how to read the numbers that show whether your salon is becoming more visible."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1.15fr 0.85fr",
      gap: 36,
      marginTop: 48,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr 1fr" : "1fr 1fr",
      gap: 16
    }
  }, metrics.map(m => /*#__PURE__*/React.createElement(SCard, {
    key: m.label,
    style: {
      padding: 22
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: "var(--radius-sm)",
      background: m.bg,
      display: "grid",
      placeItems: "center"
    }
  }, m.icon("#fff")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: 13,
      color: "var(--success-700)"
    }
  }, "\u2191 ", m.delta)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 28,
      color: "var(--ink)",
      marginTop: 14,
      lineHeight: 1
    }
  }, m.val), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: ".06em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginTop: 4
    }
  }, m.label), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      lineHeight: 1.45,
      color: "var(--text-body)",
      margin: "10px 0 0"
    }
  }, m.desc)))), /*#__PURE__*/React.createElement(SCard, {
    style: {
      padding: 34,
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--text-muted)"
    }
  }, "Your Salon Visibility Score"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      marginTop: 12
    }
  }, /*#__PURE__*/React.createElement(SGauge, {
    score: 48,
    size: 260,
    caption: ""
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "var(--text-body)",
      margin: "8px 0 20px"
    }
  }, "You're showing up \u2014 but leaving bookings on the table. Let's close the gap."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10,
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(STile, {
    value: 42,
    label: "Reviews"
  }), /*#__PURE__*/React.createElement(STile, {
    value: 28,
    label: "Photos"
  }), /*#__PURE__*/React.createElement(STile, {
    value: 71,
    label: "Website"
  }))))));
}

/* ---------------- 13. RESULTS + REVIEW GAP ---------------- */
function ResultsSection() {
  const mob = useMob();
  const list = ["Google Business Profile optimisation", "Review generation", "Local search visibility", "Service & location signals", "Website conversion", "Trust-building assets", "Google metric tracking"];
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "paper"
  }, /*#__PURE__*/React.createElement(W, {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: mob ? 32 : 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Hd, {
    center: false,
    eyebrow: "Real Strategies. Real Results.",
    title: "The Practical Pieces That Help Salons Get Found",
    intro: "Based on local SEO strategies used with real businesses. No fluff. No confusing jargon. Just the pieces that move visibility."
  }), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "26px 0 0",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 13
    }
  }, list.map(t => /*#__PURE__*/React.createElement(Blt, {
    key: t,
    icon: B.check()
  }, t))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 30
    }
  }, /*#__PURE__*/React.createElement(SButton, {
    variant: "navy",
    size: "md",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Improve My Salon's Visibility"))), /*#__PURE__*/React.createElement(SCard, {
    style: {
      padding: 34
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      textAlign: "center"
    }
  }, "Which salon gets the booking?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16,
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      border: "2px solid var(--success)",
      borderRadius: "var(--radius-lg)",
      padding: "20px 24px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--success-700)"
    }
  }, "Optimised Salon"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      transform: "scale(1.4)"
    }
  }, /*#__PURE__*/React.createElement(SStars, {
    rating: 4.9,
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--text-muted)",
      marginTop: 18
    }
  }, "420 reviews \xB7 ranks in the map pack")), /*#__PURE__*/React.createElement("div", {
    style: {
      border: "2px solid var(--danger)",
      borderRadius: "var(--radius-lg)",
      padding: "20px 24px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--danger-700)"
    }
  }, "Hidden Salon"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 12,
      transform: "scale(1.4)"
    }
  }, /*#__PURE__*/React.createElement(SStars, {
    rating: 3.2,
    size: 24
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--text-muted)",
      marginTop: 18
    }
  }, "22 reviews \xB7 buried below the fold"))))));
}

/* ---------------- 14. SUPPORT ---------------- */
function SupportSection() {
  const mob = useMob();
  const support = ["Challenge training", "Worksheets", "Profile review checklist", "Google visibility scorecard", "Email support", "Group support", "Optional implementation help", "Option to book a strategy call"];
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "white"
  }, /*#__PURE__*/React.createElement(W, {
    narrow: true,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Hd, {
    eyebrow: "You're Not Alone",
    title: "Get Your Salon SEO Support",
    intro: "You don't have to figure it all out alone. Inside the challenge you'll get practical guidance, examples and templates \u2014 and depending on your option, support, implementation help or a strategy call with our team."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, 1fr)",
      gap: 14,
      margin: "40px 0 0"
    }
  }, support.map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      background: "var(--surface-subtle)",
      borderRadius: "var(--radius-lg)",
      padding: "18px 16px",
      fontFamily: "var(--font-body)",
      fontWeight: 500,
      fontSize: 14,
      color: "var(--text-strong)",
      display: "flex",
      alignItems: "center",
      gap: 10,
      textAlign: "left"
    }
  }, B.check(), /*#__PURE__*/React.createElement("span", null, s)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36
    }
  }, /*#__PURE__*/React.createElement(SButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Join The Salon Growth Challenge"))));
}

/* ---------------- 15. FAQ ---------------- */
function FAQSection() {
  const faqs = [["Is this only for salons?", "This version is designed for salons, barbers and beauty businesses. The examples and positioning are focused on appointment-based local businesses."], ["Do I need SEO experience?", "No. This is built for business owners, not SEO experts. You'll learn the practical pieces that matter most without needing every technical detail."], ["Is this a course?", "It's more practical than a typical course. The goal isn't just to teach concepts — it's to help you review your current visibility, identify gaps, and start taking action."], ["Will this work if I already have a Google Business Profile?", "Yes. Most businesses already have a profile, but many aren't using it properly. The challenge helps you review and improve the one you already have."], ["Will this work if I'm a new salon?", "Yes. New salons can build their Google presence properly from the start; established salons can identify gaps and improve what's there."], ["Do you guarantee rankings?", "No. No ethical SEO provider should guarantee exact ranking positions. The goal is to improve the foundations that influence visibility, trust and bookings."], ["Can your team do it for me?", "Yes. The challenge is a DIY system, but if you want help implementing the strategy, you may be able to book a call with our team."], ["What if I'm already ranking?", "Great. The challenge can still surface missed opportunities in your profile, reviews, services, website and conversion flow. Ranking is only one part of turning visibility into bookings."], ["How long do I get access?", "You'll get access to the challenge materials so you can work through them at your own pace. (Use your actual access terms here.)"], ["Is this suitable for solo operators?", "Yes. It works for solo operators, small teams and larger salons — the system is designed around local visibility, trust and enquiries, regardless of size."]];
  const [open, setOpen] = useFState(0);
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "paper",
    id: "faq"
  }, /*#__PURE__*/React.createElement(W, {
    narrow: true
  }, /*#__PURE__*/React.createElement(Hd, {
    eyebrow: "Questions",
    title: "Frequently Asked Questions"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, faqs.map(([q, a], i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: q,
      style: {
        background: "var(--white)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: isOpen ? "var(--shadow-sm)" : "none"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(isOpen ? -1 : i),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "20px 24px",
        background: "none",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 17,
        color: "var(--ink)"
      }
    }, /*#__PURE__*/React.createElement("span", null, q), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: isOpen ? "var(--brand-purple)" : "var(--surface-subtle)",
        color: isOpen ? "#fff" : "var(--text-muted)",
        display: "grid",
        placeItems: "center",
        fontWeight: 700,
        fontSize: 18,
        transition: "all var(--dur-fast) var(--ease-out)"
      }
    }, isOpen ? "–" : "+")), isOpen && /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 15.5,
        lineHeight: 1.6,
        color: "var(--text-body)",
        margin: 0,
        padding: "0 24px 22px"
      }
    }, a));
  }))));
}

/* ---------------- 16. FINAL CTA ---------------- */
function FinalCTA() {
  const mob = useMob();
  return /*#__PURE__*/React.createElement(Sec, {
    bg: "ink"
  }, /*#__PURE__*/React.createElement(W, {
    narrow: true,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(SEyebrow, {
    color: "var(--gold)"
  }, "Your Next Booking Is Searching"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: mob ? 32 : 48,
      color: "#fff",
      margin: "14px 0 0",
      letterSpacing: "-0.02em",
      textWrap: "balance"
    }
  }, "Ready To Get More Salon Bookings ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "From Google?")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 18,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.72)",
      margin: "20px auto 0",
      maxWidth: 640
    }
  }, "Local clients are already searching. The question is whether they're finding and choosing your salon. Learn the practical DIY system for improving your Google visibility and turning more local searches into bookings."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(SButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Join The Salon Growth Challenge")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "rgba(255,255,255,.5)",
      marginTop: 16
    }
  }, "Start improving your Google visibility today.")));
}

/* ---------------- FOOTER ---------------- */
function FunnelFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#070b14",
      padding: "44px 32px"
    }
  }, /*#__PURE__*/React.createElement(W, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(SWordmark, {
    variant: "light",
    size: 22,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontStyle: "italic",
      fontWeight: 600,
      fontSize: 15,
      color: "rgba(255,255,255,.55)"
    }
  }, "Presented by"), /*#__PURE__*/React.createElement("img", {
    src: "../../../assets/newwave-logo-dark.png",
    alt: "New Wave Digital Marketing",
    style: {
      height: 40
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "rgba(255,255,255,.4)"
    }
  }, "\xA9 2026 New Wave Digital Marketing. Results vary by market.")));
}

/* ---------------- ASSEMBLY ---------------- */
function SalonFunnel() {
  const T = window.LSCSalonTop;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--white)"
    }
  }, /*#__PURE__*/React.createElement(T.Nav, null), /*#__PURE__*/React.createElement(T.Hero, null), /*#__PURE__*/React.createElement(T.VideoSection, null), /*#__PURE__*/React.createElement(T.PainSection, null), /*#__PURE__*/React.createElement(T.ForYouSection, null), /*#__PURE__*/React.createElement(T.AgencySection, null), /*#__PURE__*/React.createElement(T.SystemSection, null), /*#__PURE__*/React.createElement(IncludedSection, null), /*#__PURE__*/React.createElement(WhoWhatWhySection, null), /*#__PURE__*/React.createElement(PerfectForSection, null), /*#__PURE__*/React.createElement(GuaranteeSection, null), /*#__PURE__*/React.createElement(GoogleDataSection, null), /*#__PURE__*/React.createElement(ResultsSection, null), /*#__PURE__*/React.createElement(SupportSection, null), /*#__PURE__*/React.createElement(FAQSection, null), /*#__PURE__*/React.createElement(FinalCTA, null), /*#__PURE__*/React.createElement(FunnelFooter, null));
}
window.SalonFunnel = SalonFunnel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/salon/SalonBottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/salon/SalonTop.jsx
try { (() => {
/* The Salon Growth Challenge — funnel kit: shared layout helpers, icons,
   and the top sections. Composes Local SEO Challenge design-system primitives. */

const FDS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button,
  Badge,
  Eyebrow,
  Card,
  VisibilityGauge,
  ScoreTile,
  StatCard,
  StarRating,
  LocalWordmark
} = FDS;

/* ---------------- responsive hook ---------------- */
function useIsMobile(bp = 760) {
  const [m, setM] = React.useState(typeof window !== "undefined" && window.innerWidth <= bp);
  React.useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${bp}px)`);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [bp]);
  return m;
}

/* ---------------- icons (clean stroke set) ---------------- */
const Ico = {
  check: (c = "var(--success)") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "11",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 12.4l3.2 3.2L17 9",
    stroke: "#fff",
    strokeWidth: "2.3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  x: (c = "var(--danger)") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "11",
    fill: "none",
    stroke: c,
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 8.5l7 7M15.5 8.5l-7 7",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round"
  })),
  dot: c => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5",
    fill: c
  })),
  play: () => /*#__PURE__*/React.createElement("svg", {
    width: "34",
    height: "34",
    viewBox: "0 0 24 24",
    fill: "#fff"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z"
  })),
  phone: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
  })),
  globe: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"
  })),
  pin: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  eye: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  })),
  star: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: c
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21.2 7.2 14.5 2.2 9.8l6.8-.9L12 2z"
  })),
  search: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  cam: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "40",
    height: "40",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "1.5"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "4"
  })),
  shield: (c = "var(--gold)") => /*#__PURE__*/React.createElement("svg", {
    width: "30",
    height: "30",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 12l2 2 4-4"
  })),
  scissors: (c = "var(--brand-purple)") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "18",
    r: "3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12"
  }))
};

/* ---------------- layout ---------------- */
function Section({
  bg = "white",
  children,
  id,
  py = 88
}) {
  const map = {
    white: "var(--white)",
    paper: "var(--surface-subtle)",
    ink: "var(--ink)"
  };
  const mob = useIsMobile();
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      background: map[bg],
      padding: mob ? `${Math.round(py * 0.64)}px 20px` : `${py}px 32px`
    }
  }, children);
}
function Wrap({
  children,
  narrow,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: narrow ? 880 : 1120,
      margin: "0 auto",
      ...style
    }
  }, children);
}
function Head({
  eyebrow,
  title,
  intro,
  center = true,
  dark = false,
  accent,
  maxIntro = 680
}) {
  const mob = useIsMobile();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: center ? "center" : "left",
      maxWidth: center ? 900 : "none",
      margin: center ? "0 auto" : 0
    }
  }, eyebrow && /*#__PURE__*/React.createElement(Eyebrow, {
    color: dark ? "var(--gold)" : "var(--brand-purple)"
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: mob ? 28 : 40,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      color: dark ? "#fff" : "var(--ink)",
      margin: "14px 0 0",
      textWrap: "balance"
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 18,
      lineHeight: 1.6,
      color: dark ? "rgba(255,255,255,.72)" : "var(--text-body)",
      margin: `18px ${center ? "auto" : "0"} 0`,
      maxWidth: maxIntro
    }
  }, intro));
}
function Bullet({
  icon,
  children
}) {
  return /*#__PURE__*/React.createElement("li", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      fontFamily: "var(--font-body)",
      fontSize: 16.5,
      lineHeight: 1.45,
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1
    }
  }, icon), /*#__PURE__*/React.createElement("span", null, children));
}

/* ---------------- 1. NAV ---------------- */
function Nav() {
  const links = ["How It Works", "What's Included", "Guarantee", "FAQ"];
  const mob = useIsMobile();
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 20,
      background: "rgba(255,255,255,.92)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      padding: mob ? "12px 20px" : "16px 32px"
    }
  }, /*#__PURE__*/React.createElement(LocalWordmark, {
    variant: "dark",
    size: mob ? 17 : 24,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 30
    }
  }, !mob && links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 14,
      color: "var(--text-body)",
      textDecoration: "none"
    }
  }, l)), /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "sm",
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, mob ? "Join" : "Join Challenge"))));
}

/* ---------------- 2. HERO ---------------- */
function Hero() {
  const mob = useIsMobile();
  const bullets = ["Improve your Google Business Profile", "Show up for more local salon & beauty searches", "Build trust with reviews, photos & profile optimisation", "Compare your visibility against nearby competitors", "Turn more Google searches into bookings & enquiries"];
  return /*#__PURE__*/React.createElement(Section, {
    bg: "white",
    py: 64
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1.04fr 0.96fr",
      gap: mob ? 40 : 60,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, "The Salon Growth Challenge"), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: mob ? 38 : 56,
      lineHeight: 1.04,
      letterSpacing: "-0.025em",
      color: "var(--ink)",
      margin: "16px 0 0",
      textWrap: "balance"
    }
  }, "Get More Salon Bookings ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "From Google")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 19,
      lineHeight: 1.5,
      color: "var(--text-body)",
      margin: "20px 0 0",
      maxWidth: 520
    }
  }, "A practical DIY Google visibility system for salons, barbers and beauty businesses that want more local clients finding and choosing them online."), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "26px 0 0",
      display: "flex",
      flexDirection: "column",
      gap: 13
    }
  }, bullets.map(b => /*#__PURE__*/React.createElement(Bullet, {
    key: b,
    icon: Ico.check()
  }, b))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      marginTop: 30,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Join The Salon Growth Challenge")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--text-muted)",
      margin: "16px 0 0"
    }
  }, "Built by a local SEO agency that helps real businesses grow through Google.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "4 / 5",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      background: "linear-gradient(180deg,#efe9f4,#e4dcec)",
      border: "1px solid var(--line)",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../../assets/salon-owner.png",
    alt: "Smiling salon owner standing in the doorway of her boutique salon",
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover",
      objectPosition: "center top",
      display: "block"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: mob ? 6 : -22,
      bottom: 30,
      background: "var(--white)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-md)",
      padding: "14px 18px",
      border: "1px solid var(--line)",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 42,
      height: 42,
      borderRadius: "var(--radius-sm)",
      background: "var(--success)",
      color: "#fff",
      display: "grid",
      placeItems: "center"
    }
  }, Ico.phone()), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 22,
      color: "var(--ink)",
      lineHeight: 1
    }
  }, "+38%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, "bookings in 28 days"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      right: mob ? 6 : -16,
      top: 28,
      background: "var(--white)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-md)",
      padding: "9px 16px",
      border: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: 4.9,
    size: 16,
    count: 420
  })))));
}

/* ---------------- 3. VIDEO ---------------- */
function VideoSection() {
  return /*#__PURE__*/React.createElement(Section, {
    bg: "ink",
    py: 84
  }, /*#__PURE__*/React.createElement(Wrap, {
    narrow: true,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Head, {
    dark: true,
    eyebrow: "Watch This First",
    title: "Outrank Your Local Competitors On Google Maps",
    intro: "See why Google visibility matters for salons, how local customers compare businesses, and what you can do to start improving your presence."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36,
      position: "relative",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-float)",
      aspectRatio: "16 / 9",
      background: "#0a0f1a",
      border: "1px solid rgba(255,255,255,.08)"
    }
  }, /*#__PURE__*/React.createElement("iframe", {
    title: "vimeo-player",
    src: "https://player.vimeo.com/video/997559047?h=a09102d32e",
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      border: "none"
    },
    frameBorder: "0",
    referrerPolicy: "strict-origin-when-cross-origin",
    allow: "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share",
    allowFullScreen: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Yes, I Want More Bookings From Google"))));
}

/* ---------------- 4. PAIN ---------------- */
function PainSection() {
  const visibility = ["Other salons show above you on Google Maps", "You're not getting enough bookings from Google", "Your Google profile doesn't show your best work", "Your reviews aren't growing consistently", "You rely too heavily on Instagram and referrals", "You're not sure what actually affects local rankings"];
  const booking = ["People view your profile but don't book", "Competitors have more reviews and better photos", "Your website doesn't convert enough visitors", "Your service pages aren't helping local search", "You don't know which Google metrics matter", "You want a simple system you can follow yourself"];
  const Col = ({
    tone,
    label,
    items
  }) => /*#__PURE__*/React.createElement(Card, {
    style: {
      flex: 1,
      padding: 34,
      borderTop: `4px solid ${tone}`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      color: tone,
      marginBottom: 18
    }
  }, label), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, items.map(t => /*#__PURE__*/React.createElement(Bullet, {
    key: t,
    icon: Ico.x(tone)
  }, t))));
  const mobP = useIsMobile();
  return /*#__PURE__*/React.createElement(Section, {
    bg: "paper"
  }, /*#__PURE__*/React.createElement(Wrap, null, /*#__PURE__*/React.createElement(Head, {
    eyebrow: "Sound Familiar?",
    title: "Be Honest\u2026 Does This Sound Like You?",
    intro: "You might be amazing at hair, beauty, nails, brows, lashes or skin \u2014 but if nearby competitors look more visible and trustworthy on Google, they may be winning the bookings before clients ever find you."
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 22,
      color: "var(--ink)",
      margin: "22px auto 0",
      maxWidth: 640
    }
  }, "Most salons don't have a quality problem. They have a ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--danger)"
    }
  }, "visibility problem.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: mobP ? "column" : "row",
      gap: 26,
      marginTop: 44,
      alignItems: "stretch"
    }
  }, /*#__PURE__*/React.createElement(Col, {
    tone: "var(--brand-purple)",
    label: "Visibility Problems",
    items: visibility
  }), /*#__PURE__*/React.createElement(Col, {
    tone: "var(--danger)",
    label: "Booking Problems",
    items: booking
  })), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontFamily: "var(--font-body)",
      fontSize: 17,
      color: "var(--text-body)",
      margin: "36px auto 0",
      maxWidth: 720
    }
  }, "If any of that feels familiar, the Salon Growth Challenge shows you what to improve, why it matters, and how to start making your salon easier to find and easier to choose.")));
}

/* ---------------- 5. NOT SURE / FOR YOU ---------------- */
function ForYouSection() {
  const mob = useIsMobile();
  const searches = ["Hairdresser near me", "Barber near me", "Nail salon near me", "Beauty salon near me", "Brows near me", "Lashes near me", "Skin clinic near me"];
  return /*#__PURE__*/React.createElement(Section, {
    bg: "white"
  }, /*#__PURE__*/React.createElement(Wrap, {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: mob ? 32 : 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Head, {
    center: false,
    eyebrow: "Not Sure If This Is For You?",
    title: "If People Are Searching, Your Google Should Be Winning Bookings",
    intro: "This is for salon, barber and beauty business owners who want a practical way to improve their local visibility on Google. You don't need to become an SEO expert \u2014 you just need to understand the core pieces that help more local clients find you."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "navy",
    size: "md",
    arrow: true,
    as: "a",
    href: "https://thelocalseochallenge.com/challenge-info",
    target: "_blank",
    rel: "noopener"
  }, "Show Me How It Works"))), /*#__PURE__*/React.createElement(Card, {
    style: {
      padding: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      marginBottom: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 36,
      height: 36,
      borderRadius: "var(--radius-sm)",
      background: "var(--google-blue)",
      display: "grid",
      placeItems: "center"
    }
  }, Ico.search()), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 16,
      color: "var(--ink)"
    }
  }, "People near you are searching\u2026")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, searches.map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      padding: "12px 16px",
      background: "var(--surface-subtle)",
      borderRadius: "var(--radius-pill)",
      fontFamily: "var(--font-body)",
      fontSize: 15.5,
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      opacity: .5
    }
  }, Ico.search("var(--slate-500)")), s))))));
}

/* ---------------- 6. AGENCY CREDIBILITY ---------------- */
function AgencySection() {
  const mob = useIsMobile();
  const gaps = ["Incomplete Google profiles", "Weak or inconsistent review systems", "Poor service descriptions", "Not enough quality photos", "Missing location signals", "Websites that don't support local search", "No clear tracking of calls, clicks or bookings"];
  return /*#__PURE__*/React.createElement(Section, {
    bg: "paper"
  }, /*#__PURE__*/React.createElement(Wrap, {
    narrow: true
  }, /*#__PURE__*/React.createElement(Head, {
    eyebrow: "Straight From The Agency",
    title: "We Run A Local SEO Agency. Here's The Truth.",
    intro: "Most salons don't need more random marketing advice. They need a practical system for improving the parts of their Google presence that influence visibility, trust and bookings. Reviewing local businesses every day, we see the same gaps again and again:",
    maxIntro: 760
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 14,
      margin: "36px 0 0"
    }
  }, gaps.map(g => /*#__PURE__*/React.createElement("div", {
    key: g,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      background: "var(--white)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      padding: "16px 18px",
      fontFamily: "var(--font-body)",
      fontSize: 15.5,
      color: "var(--text-strong)",
      boxShadow: "var(--shadow-xs)"
    }
  }, Ico.x("var(--danger)"), g))), /*#__PURE__*/React.createElement("p", {
    style: {
      textAlign: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 22,
      color: "var(--ink)",
      margin: "34px auto 0",
      maxWidth: 640
    }
  }, "You can do it yourself. ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      fontWeight: 500,
      fontSize: 18
    }
  }, "Or, once you've gone through the challenge, decide you want help implementing it faster."))));
}

/* ---------------- 7. STEP-BY-STEP SYSTEM ---------------- */
function SystemSection() {
  const mob = useIsMobile();
  const steps = [{
    n: 1,
    verb: "Review",
    title: "Find Your Salon Visibility Gaps",
    body: "Before improving anything, you need to know where the opportunities are. Review how your salon appears on Google and compare it against nearby competitors.",
    items: ["Where your salon appears in local searches", "Which competitors show above you", "How your reviews & photos compare", "Whether your services are clearly listed", "Whether your location signals are strong enough", "Which gaps are costing you bookings"]
  }, {
    n: 2,
    verb: "Improve",
    title: "Improve Your Google Business Profile",
    body: "Your Google profile is often the first impression a potential client has of your salon. Improve the key parts so it looks more complete, trustworthy and relevant.",
    items: ["Business categories & services", "Descriptions & opening hours", "Booking links & photos", "Service areas", "Profile completeness", "Trust signals"]
  }, {
    n: 3,
    verb: "Build",
    title: "Build A Better Review System",
    body: "Reviews can influence who gets the booking. Create a simple process for asking happy clients for reviews and building more trust over time.",
    items: ["A review request message", "A direct review link", "A follow-up process", "A review response framework", "A review tracking system", "A way to close the review gap"]
  }, {
    n: 4,
    verb: "Review",
    title: "Make Your Website Support Bookings",
    body: "Your website should help people choose you, not confuse them. Review whether it supports your Google visibility and converts visitors into enquiries.",
    items: ["Service pages & booking buttons", "Location signals & trust elements", "Before-and-after photos", "Client testimonials", "Mobile experience", "Local SEO basics"]
  }, {
    n: 5,
    verb: "Track",
    title: "Track The Numbers That Matter",
    body: "Most salon owners either don't check their Google metrics or don't know what they mean. Learn how to check whether your presence is improving.",
    items: ["Profile views", "Calls", "Website clicks", "Direction requests", "Search terms", "Review growth & booking enquiries"]
  }, {
    n: 6,
    verb: "Plan",
    title: "Build Your Salon Growth Plan",
    body: "By the end, you'll have a clearer plan for improving your Google presence and attracting more local clients over time. Simple and practical — not overwhelming.",
    items: ["A prioritised action list", "Your visibility baseline", "Ongoing review habits", "A repeatable monthly check", "Clear next steps", "A system you can keep using"]
  }];
  return /*#__PURE__*/React.createElement(Section, {
    bg: "white",
    id: "how"
  }, /*#__PURE__*/React.createElement(Wrap, null, /*#__PURE__*/React.createElement(Head, {
    eyebrow: "The System",
    title: "The Step-By-Step Salon Google Visibility System",
    intro: "Not random SEO advice. A practical system for finding gaps, fixing weak points, and improving the signals that help local clients find and choose your salon."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 22,
      marginTop: 48
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement(Card, {
    key: s.n,
    style: {
      padding: 0,
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : i % 2 === 0 ? "320px 1fr" : "1fr 320px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      order: mob ? 0 : i % 2 === 0 ? 0 : 1,
      background: "var(--ink)",
      color: "#fff",
      padding: "34px 32px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 54,
      color: "var(--gold)",
      lineHeight: 1
    }
  }, String(s.n).padStart(2, "0")), /*#__PURE__*/React.createElement(Badge, {
    tone: "purple",
    appearance: "solid"
  }, "Step ", s.n)), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 24,
      margin: "16px 0 0",
      lineHeight: 1.12
    }
  }, s.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      lineHeight: 1.5,
      color: "rgba(255,255,255,.7)",
      margin: "12px 0 0"
    }
  }, s.body)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "32px 34px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginBottom: 16
    }
  }, "You'll ", s.verb, ":"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 13
    }
  }, s.items.map(it => /*#__PURE__*/React.createElement(Bullet, {
    key: it,
    icon: Ico.check()
  }, it)))))))));
}
window.LSCSalonKit = {
  FDS,
  Ico,
  Section,
  Wrap,
  Head,
  Bullet,
  useIsMobile
};
window.LSCSalonTop = {
  Nav,
  Hero,
  VideoSection,
  PainSection,
  ForYouSection,
  AgencySection,
  SystemSection
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/salon/SalonTop.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/salon/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/salon/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/universal/ChallengeBottom.jsx
try { (() => {
/* Universal "Accept The Challenge" — bottom sections + assembly:
   What's included, Guarantee, Offer/price, Proof, FAQ, Final CTA, Footer. */

const {
  CDS: BDS,
  I: B,
  Section: BSec,
  Wrap: BW,
  Head: BHd,
  Bullet: BBlt,
  useIsMobile: useBMob
} = window.LSCChallengeKit;
const {
  Button: BButton,
  Badge: BBadge,
  Eyebrow: BEyebrow,
  Card: BCard,
  VisibilityGauge: BGauge,
  ScoreTile: BTile,
  StarRating: BStars,
  LocalWordmark: BWordmark
} = BDS;
const {
  useState: useBState
} = React;

/* ---------------- WHAT'S INCLUDED ---------------- */
function IncludedSection() {
  const mob = useBMob();
  const items = [{
    icon: B.play,
    title: "Step-by-step lessons",
    body: "Short, focused videos — one per step, no fluff."
  }, {
    icon: B.doc,
    title: "Plain-English worksheets",
    body: "Fill-in-the-blank sheets that do the thinking for you."
  }, {
    icon: B.star,
    title: "Review request templates",
    body: "Copy-paste scripts and your direct review link."
  }, {
    icon: B.pin,
    title: "Profile optimisation checklist",
    body: "Every Google Business Profile field, explained."
  }, {
    icon: B.chart,
    title: "Metrics tracking guide",
    body: "The numbers that matter and how to read them."
  }, {
    icon: B.trophy,
    title: "Your growth plan",
    body: "A prioritised plan you keep and reuse forever."
  }, {
    icon: B.users,
    title: "Support & implementation path",
    body: "Get help — or have us do it for you — if you want it."
  }];
  return /*#__PURE__*/React.createElement(BSec, {
    bg: "white"
  }, /*#__PURE__*/React.createElement(BW, null, /*#__PURE__*/React.createElement(BHd, {
    eyebrow: "Everything You Get",
    title: "What's Included When You Accept",
    intro: "The moment you join, all of this is yours \u2014 practical tools, not just videos to watch."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 16,
      margin: "44px 0 0"
    }
  }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
    key: it.title,
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 16,
      background: "var(--white)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-lg)",
      padding: "22px 24px",
      boxShadow: "var(--shadow-sm)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      flex: "none",
      borderRadius: "var(--radius-md)",
      background: i === 6 ? "var(--brand-purple)" : "var(--ink)",
      display: "grid",
      placeItems: "center"
    }
  }, it.icon("#fff")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 17,
      color: "var(--ink)"
    }
  }, it.title), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      lineHeight: 1.45,
      color: "var(--text-body)",
      margin: "5px 0 0"
    }
  }, it.body)))))));
}

/* ---------------- GUARANTEE ---------------- */
function GuaranteeSection() {
  const mob = useBMob();
  const wins = ["More profile views", "More calls", "More website clicks", "More direction requests", "More reviews", "Better profile completeness", "Stronger engagement", "Improved local visibility"];
  const reqs = ["Complete every step of the challenge", "Implement the required action steps", "Submit your before-and-after screenshots", "Track the agreed Google Business Profile metrics", "Follow the process within the guarantee terms"];
  return /*#__PURE__*/React.createElement(BSec, {
    bg: "ink",
    id: "guarantee"
  }, /*#__PURE__*/React.createElement(BW, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 10
    }
  }, B.shield(), /*#__PURE__*/React.createElement(BEyebrow, {
    color: "var(--gold)"
  }, "Our Promise")), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "clamp(32px, 6vw, 56px)",
      color: "#fff",
      margin: "12px 0 0",
      letterSpacing: "-0.02em"
    }
  }, "The ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "$1,000"), " Guarantee"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 18,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.74)",
      margin: "18px auto 0",
      maxWidth: 740
    }
  }, "Do the work and you carry the risk for none of it. Complete the challenge, take the actions and track your numbers \u2014 if you don't see a noticeable improvement in your agreed Google metrics, you may be eligible to be paid ", /*#__PURE__*/React.createElement("strong", {
    style: {
      color: "#fff"
    }
  }, "$1,000"), ". We're that confident the system works.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 22,
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement(BCard, {
    tone: "dark",
    style: {
      padding: 30,
      background: "var(--surface-dark-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--gold)",
      marginBottom: 18
    }
  }, "What Counts As Improvement"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 13
    }
  }, wins.map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "rgba(255,255,255,.86)"
    }
  }, B.check("var(--success)"), /*#__PURE__*/React.createElement("span", null, t))))), /*#__PURE__*/React.createElement(BCard, {
    tone: "dark",
    style: {
      padding: 30,
      background: "var(--surface-dark-2)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--gold)",
      marginBottom: 18
    }
  }, "To Qualify, You Must"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 13
    }
  }, reqs.map(t => /*#__PURE__*/React.createElement("li", {
    key: t,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "flex-start",
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "rgba(255,255,255,.86)"
    }
  }, B.dot("var(--gold)"), /*#__PURE__*/React.createElement("span", null, t)))))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13.5,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.5)",
      margin: "28px auto 0",
      maxWidth: 760,
      textAlign: "center"
    }
  }, "We can't guarantee specific rankings, revenue or customer numbers \u2014 every location and market is different. We guarantee a practical system, clear steps, and a measurable way to track improvement. Full guarantee terms are provided when you join.")));
}

/* ---------------- OFFER / ORDER FORM ---------------- */
function OfferSection({
  showPrice,
  urgent
}) {
  const mob = useBMob();
  React.useEffect(() => {
    const SRC = "https://link.newwavedm.com/js/form_embed.js";
    if (!document.querySelector('script[src="' + SRC + '"]')) {
      const s = document.createElement("script");
      s.src = SRC;
      s.async = true;
      document.body.appendChild(s);
    }
  }, []);
  return /*#__PURE__*/React.createElement(BSec, {
    bg: "white",
    id: "accept"
  }, /*#__PURE__*/React.createElement(BW, {
    narrow: true
  }, /*#__PURE__*/React.createElement(BHd, {
    eyebrow: "The Offer",
    title: "Accept The Challenge Today",
    intro: "One simple decision. Complete the form below for instant access \u2014 backed by a guarantee that puts the risk on us."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 44,
      background: "var(--white)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-md)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("iframe", {
    src: "https://link.newwavedm.com/widget/form/mnMXtctbP9DfcyqhQUdu",
    id: "inline-mnMXtctbP9DfcyqhQUdu",
    title: "Order Form-prebuilt (1)",
    scrolling: "no",
    style: {
      width: "100%",
      height: mob ? 920 : 760,
      border: "none",
      display: "block"
    },
    "data-layout": "{'id':'INLINE'}",
    "data-trigger-type": "alwaysShow",
    "data-trigger-value": "",
    "data-activation-type": "alwaysActivated",
    "data-activation-value": "",
    "data-deactivation-type": "neverDeactivate",
    "data-deactivation-value": "",
    "data-form-name": "Order Form-prebuilt (1)",
    "data-height": "undefined",
    "data-layout-iframe-id": "inline-mnMXtctbP9DfcyqhQUdu",
    "data-form-id": "mnMXtctbP9DfcyqhQUdu"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 10,
      marginTop: 22,
      padding: "14px 18px",
      background: "var(--brand-purple-soft)",
      borderRadius: "var(--radius-md)"
    }
  }, B.shield("var(--brand-purple)"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "var(--brand-purple-700)",
      fontWeight: 600
    }
  }, "Protected by the $1,000 guarantee + 30-day money-back."))));
}

/* ---------------- PROOF ---------------- */
function ProofSection() {
  const mob = useBMob();
  const quotes = [{
    q: "We went from buried on page two to the top three for our area. The calls are noticeably up.",
    who: "Auto repair shop",
    where: "Gold Coast, QLD",
    stars: 5
  }, {
    q: "I'm not technical at all and I still finished every day. The worksheets made it impossible to overthink.",
    who: "Hair & beauty salon",
    where: "Brisbane, QLD",
    stars: 5
  }, {
    q: "The before-and-after on our profile views was the proof I needed. Clear, practical, no fluff.",
    who: "Dental practice",
    where: "Melbourne, VIC",
    stars: 5
  }];
  const stats = [["~20", "minutes per step"], ["$1,000", "results guarantee"], ["6", "industries, one method"], ["∞", "lifetime access"]];
  return /*#__PURE__*/React.createElement(BSec, {
    bg: "white"
  }, /*#__PURE__*/React.createElement(BW, null, /*#__PURE__*/React.createElement(BHd, {
    eyebrow: "Real Businesses, Real Numbers",
    title: "It Works Across Every Local Industry",
    intro: "The same five steps, proven by businesses that look nothing alike \u2014 because being found on Google works the same way for all of them."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr",
      gap: 18,
      margin: "44px 0 0"
    }
  }, quotes.map(c => /*#__PURE__*/React.createElement(BCard, {
    key: c.who,
    style: {
      padding: 28,
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement(BStars, {
    rating: c.stars,
    size: 18
  }), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 16,
      lineHeight: 1.55,
      color: "var(--text-strong)",
      margin: "16px 0 18px",
      flex: 1
    }
  }, "\u201C", c.q, "\u201D"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 14.5,
      color: "var(--ink)"
    }
  }, c.who), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, c.where)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, 1fr)",
      gap: 16,
      marginTop: 22
    }
  }, stats.map(([v, l]) => /*#__PURE__*/React.createElement("div", {
    key: l,
    style: {
      textAlign: "center",
      background: "var(--surface-subtle)",
      borderRadius: "var(--radius-lg)",
      padding: "24px 16px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: 38,
      color: "var(--brand-purple)",
      lineHeight: 1
    }
  }, v), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13.5,
      color: "var(--text-muted)",
      marginTop: 6
    }
  }, l)))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12.5,
      color: "var(--text-muted)",
      textAlign: "center",
      margin: "20px auto 0",
      maxWidth: 640
    }
  }, "Illustrative examples. Results vary by business, market and effort.")));
}

/* ---------------- FAQ ---------------- */
function FAQSection() {
  const faqs = [["Does this work for my type of business?", "Yes. The challenge is built for any local service business — salons, mechanics, dentists, trades, fitness studios, clinics and more. The method for getting found on Google is the same; only your examples differ."], ["How much time does it really take?", "About 20 minutes per step, and you work through them at your own pace. Each lesson is short and paired with a worksheet, so you spend your time doing rather than watching."], ["When does it start?", "The moment you accept. There's no cohort start date to wait for — Step 1 unlocks instantly and you work at your own pace from there."], ["Do I need any SEO or tech experience?", "None. It's built for business owners, not specialists. If you can use Google, you can do this challenge."], ["What is the $1,000 guarantee, exactly?", "If you complete every step, take the required actions and track your metrics, and you still don't see a noticeable improvement in your agreed Google numbers, you may be eligible to be paid $1,000. Full terms are provided when you join."], ["Is there really a money-back option too?", "Yes. On top of the results guarantee, you're covered by a 30-day money-back guarantee if the challenge isn't for you."], ["What if I already have a Google Business Profile?", "Perfect — most businesses do, but few use it properly. The challenge helps you audit and improve the profile you already have."], ["Can your team just do it for me?", "Yes. The challenge is DIY, but if you'd rather have it implemented for you, you finish with the option to book a call with our team."], ["How long do I get access?", "Lifetime access to the materials, so you can revisit them and reuse your growth plan whenever you like."]];
  const [open, setOpen] = useBState(0);
  return /*#__PURE__*/React.createElement(BSec, {
    bg: "paper",
    id: "faq"
  }, /*#__PURE__*/React.createElement(BW, {
    narrow: true
  }, /*#__PURE__*/React.createElement(BHd, {
    eyebrow: "Before You Decide",
    title: "Frequently Asked Questions"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 40,
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, faqs.map(([q, a], i) => {
    const isOpen = open === i;
    return /*#__PURE__*/React.createElement("div", {
      key: q,
      style: {
        background: "var(--white)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-lg)",
        overflow: "hidden",
        boxShadow: isOpen ? "var(--shadow-sm)" : "none"
      }
    }, /*#__PURE__*/React.createElement("button", {
      onClick: () => setOpen(isOpen ? -1 : i),
      style: {
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 16,
        padding: "20px 24px",
        background: "none",
        border: "none",
        cursor: "pointer",
        textAlign: "left",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 17,
        color: "var(--ink)"
      }
    }, /*#__PURE__*/React.createElement("span", null, q), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: "none",
        width: 26,
        height: 26,
        borderRadius: "50%",
        background: isOpen ? "var(--brand-purple)" : "var(--surface-subtle)",
        color: isOpen ? "#fff" : "var(--text-muted)",
        display: "grid",
        placeItems: "center",
        fontWeight: 700,
        fontSize: 18
      }
    }, isOpen ? "–" : "+")), isOpen && /*#__PURE__*/React.createElement("p", {
      style: {
        fontFamily: "var(--font-body)",
        fontSize: 15.5,
        lineHeight: 1.6,
        color: "var(--text-body)",
        margin: 0,
        padding: "0 24px 22px"
      }
    }, a));
  }))));
}

/* ---------------- FINAL CTA ---------------- */
function FinalCTA({
  urgent
}) {
  const mob = useBMob();
  return /*#__PURE__*/React.createElement(BSec, {
    bg: "ink2"
  }, /*#__PURE__*/React.createElement(BW, {
    narrow: true,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(BEyebrow, {
    color: "var(--gold)"
  }, "The Last Step"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "clamp(30px, 6vw, 52px)",
      color: "#fff",
      margin: "14px 0 0",
      letterSpacing: "-0.02em",
      textWrap: "balance"
    }
  }, "You Know What Happens Next. ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "Accept The Challenge.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 18,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.74)",
      margin: "20px auto 0",
      maxWidth: 640
    }
  }, "A clear plan, about 20 minutes per step, and a $1,000 guarantee. The only thing left to do is start \u2014 and your next customer is already searching."), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(BButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "#accept"
  }, "Accept The Challenge")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "rgba(255,255,255,.5)",
      marginTop: 16
    }
  }, "Instant access \xB7 Day 1 unlocks immediately.")));
}

/* ---------------- FOOTER ---------------- */
function FunnelFooter() {
  return /*#__PURE__*/React.createElement("footer", {
    style: {
      background: "#070b14",
      padding: "44px 32px"
    }
  }, /*#__PURE__*/React.createElement(BW, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(BWordmark, {
    variant: "light",
    size: 22,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontStyle: "italic",
      fontWeight: 600,
      fontSize: 15,
      color: "rgba(255,255,255,.55)"
    }
  }, "Presented by"), /*#__PURE__*/React.createElement("img", {
    src: window.__resources && window.__resources.newwaveLogo || "../../../assets/newwave-logo-dark.png",
    alt: "New Wave Digital Marketing",
    style: {
      height: 40
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 13,
      color: "rgba(255,255,255,.4)"
    }
  }, "\xA9 2026 New Wave Digital Marketing. Results vary by market.")));
}

/* ---------------- ASSEMBLY ---------------- */
function ChallengeFunnel({
  showPrice = true,
  urgent = true
}) {
  const Top = window.LSCChallengeTop;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--white)"
    }
  }, /*#__PURE__*/React.createElement(Top.Nav, {
    urgent: urgent
  }), /*#__PURE__*/React.createElement(Top.Hero, {
    urgent: urgent
  }), /*#__PURE__*/React.createElement(Top.VideoSection, null), /*#__PURE__*/React.createElement(Top.AfterYouAccept, null), /*#__PURE__*/React.createElement(Top.FiveDays, null), /*#__PURE__*/React.createElement(IncludedSection, null), /*#__PURE__*/React.createElement(GuaranteeSection, null), /*#__PURE__*/React.createElement(OfferSection, {
    showPrice: showPrice,
    urgent: urgent
  }), /*#__PURE__*/React.createElement(ProofSection, null), /*#__PURE__*/React.createElement(FAQSection, null), /*#__PURE__*/React.createElement(FinalCTA, {
    urgent: urgent
  }), /*#__PURE__*/React.createElement(FunnelFooter, null));
}
window.ChallengeFunnel = ChallengeFunnel;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/universal/ChallengeBottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/universal/ChallengeKit.jsx
try { (() => {
/* The Local SEO Challenge — universal "Accept The Challenge" page.
   Shared layout helpers, icon set, and design-system bindings.
   Niche-agnostic: routes salon / mechanic / dentist / trades / fitness / healthcare
   visitors to one final conversion page. */

const CDS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button,
  Badge,
  Eyebrow,
  Card,
  VisibilityGauge,
  ScoreTile,
  StatCard,
  StarRating,
  LocalWordmark
} = CDS;

/* ---------------- responsive hook ---------------- */
function useIsMobile(bp = 760) {
  const [m, setM] = React.useState(typeof window !== "undefined" && window.innerWidth <= bp);
  React.useEffect(() => {
    const mq = window.matchMedia(`(max-width: ${bp}px)`);
    const on = () => setM(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [bp]);
  return m;
}

/* ---------------- icon set (clean even stroke) ---------------- */
const I = {
  check: (c = "var(--success)") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "11",
    fill: c
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 12.4l3.2 3.2L17 9",
    stroke: "#fff",
    strokeWidth: "2.3",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  })),
  x: (c = "var(--danger)") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "11",
    fill: "none",
    stroke: c,
    strokeWidth: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8.5 8.5l7 7M15.5 8.5l-7 7",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round"
  })),
  dot: c => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    style: {
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5",
    fill: c
  })),
  play: () => /*#__PURE__*/React.createElement("svg", {
    width: "30",
    height: "30",
    viewBox: "0 0 24 24",
    fill: "#fff"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M8 5v14l11-7z"
  })),
  phone: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
  })),
  globe: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"
  })),
  pin: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  star: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: c
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21.2 7.2 14.5 2.2 9.8l6.8-.9L12 2z"
  })),
  search: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  shield: (c = "var(--gold)") => /*#__PURE__*/React.createElement("svg", {
    width: "30",
    height: "30",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 12l2 2 4-4"
  })),
  mail: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "2.5",
    y: "4.5",
    width: "19",
    height: "15",
    rx: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 6l9 6 9-6"
  })),
  lock: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "4.5",
    y: "10.5",
    width: "15",
    height: "10",
    rx: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 10.5V7a4 4 0 0 1 8 0v3.5"
  })),
  calendar: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "3.5",
    y: "5",
    width: "17",
    height: "16",
    rx: "2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 9.5h17M8 3v4M16 3v4"
  })),
  clock: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 7v5l3.5 2"
  })),
  target: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "9"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "1.4",
    fill: c,
    stroke: "none"
  })),
  chart: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M4 20V10M10 20V4M16 20v-7M22 20H2"
  })),
  trophy: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M7 4h10v5a5 5 0 0 1-10 0V4z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M9 19h6M10 19v-3M14 19v-3"
  })),
  zap: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: c
  }, /*#__PURE__*/React.createElement("path", {
    d: "M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l1-8z"
  })),
  doc: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M14 3v5h5M8.5 13h7M8.5 16.5h7"
  })),
  users: (c = "#fff") => /*#__PURE__*/React.createElement("svg", {
    width: "22",
    height: "22",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "8",
    r: "3.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3.5 20a5.5 5.5 0 0 1 11 0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 20a5.5 5.5 0 0 0-3-4.9"
  }))
};

/* ---------------- layout primitives ---------------- */
function Section({
  bg = "white",
  children,
  id,
  py = 88,
  style
}) {
  const map = {
    white: "var(--white)",
    paper: "var(--surface-subtle)",
    ink: "var(--ink)",
    ink2: "var(--ink-900)"
  };
  const mob = useIsMobile();
  return /*#__PURE__*/React.createElement("section", {
    id: id,
    style: {
      background: map[bg],
      padding: mob ? `${Math.round(py * 0.64)}px 20px` : `${py}px 32px`,
      ...style
    }
  }, children);
}
function Wrap({
  children,
  narrow,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: narrow ? 880 : 1120,
      margin: "0 auto",
      ...style
    }
  }, children);
}
function Head({
  eyebrow,
  title,
  intro,
  center = true,
  dark = false,
  maxIntro = 700,
  highlight
}) {
  const mob = useIsMobile();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: center ? "center" : "left",
      maxWidth: center ? 900 : "none",
      margin: center ? "0 auto" : 0
    }
  }, eyebrow && /*#__PURE__*/React.createElement(Eyebrow, {
    color: dark ? "var(--gold)" : "var(--brand-purple)"
  }, eyebrow), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "clamp(26px, 5vw, 40px)",
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      color: dark ? "#fff" : "var(--ink)",
      margin: "14px 0 0",
      textWrap: "balance"
    }
  }, title), intro && /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "clamp(16px, 2.2vw, 18px)",
      lineHeight: 1.6,
      color: dark ? "rgba(255,255,255,.72)" : "var(--text-body)",
      margin: `18px ${center ? "auto" : "0"} 0`,
      maxWidth: maxIntro
    }
  }, intro));
}
function Bullet({
  icon,
  children
}) {
  return /*#__PURE__*/React.createElement("li", {
    style: {
      display: "flex",
      alignItems: "flex-start",
      gap: 12,
      fontFamily: "var(--font-body)",
      fontSize: 16.5,
      lineHeight: 1.45,
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 1
    }
  }, icon), /*#__PURE__*/React.createElement("span", null, children));
}
window.LSCChallengeKit = {
  CDS,
  I,
  Section,
  Wrap,
  Head,
  Bullet,
  useIsMobile
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/universal/ChallengeKit.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/universal/ChallengeTop.jsx
try { (() => {
/* Universal "Accept The Challenge" — top sections:
   Nav, Hero, Industries strip, video, "After you accept" timeline, the step-by-step plan. */

const {
  CDS: TDS,
  I: T,
  Section: TSec,
  Wrap: TW,
  Head: THd,
  Bullet: TBlt,
  useIsMobile: useTMob
} = window.LSCChallengeKit;
const {
  Button: TButton,
  Badge: TBadge,
  Eyebrow: TEyebrow,
  Card: TCard,
  VisibilityGauge: TGauge,
  ScoreTile: TTile,
  StarRating: TStars,
  LocalWordmark: TWordmark
} = TDS;
const NICHES = ["Salons & Barbers", "Mechanics & Auto", "Dentists", "Trades", "Fitness Studios", "Healthcare Clinics"];

/* ---------------- NAV ---------------- */
function Nav({
  urgent
}) {
  const links = [["How It Works", "#how"], ["The Plan", "#days"], ["Guarantee", "#guarantee"], ["FAQ", "#faq"]];
  const mob = useTMob();
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: "sticky",
      top: 0,
      zIndex: 30
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "rgba(255,255,255,.92)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement(TW, {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12,
      padding: mob ? "12px 20px" : "15px 32px"
    }
  }, /*#__PURE__*/React.createElement(TWordmark, {
    variant: "dark",
    size: mob ? 17 : 23,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 28
    }
  }, !mob && links.map(([l, h]) => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: h,
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 14,
      color: "var(--text-body)",
      textDecoration: "none"
    }
  }, l)), /*#__PURE__*/React.createElement(TButton, {
    variant: "gold",
    size: "sm",
    as: "a",
    href: "#accept"
  }, mob ? "Accept" : "Accept The Challenge")))));
}

/* ---------------- HERO ---------------- */
function Hero({
  urgent
}) {
  const mob = useTMob(980);
  const bullets = ["A clear, step-by-step path — one outcome: get found on Google.", "Built for any local service business — work at your own pace.", "~20 minutes per step, with a worksheet that does the thinking for you.", "Backed by our $1,000 guarantee if you do the work."];
  const days = [["01", "Audit your visibility", "var(--brand-purple)"], ["02", "Optimise your Google profile", "var(--info)"], ["03", "Build trust & reviews", "var(--success)"], ["04", "Convert more searches", "var(--gold-600)"], ["05", "Track & lock in your plan", "var(--ink)"]];
  return /*#__PURE__*/React.createElement(TSec, {
    bg: "white",
    py: 60
  }, /*#__PURE__*/React.createElement(TW, {
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1.06fr 0.94fr",
      gap: mob ? 40 : 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      padding: "7px 14px",
      borderRadius: "var(--radius-pill)",
      background: "var(--brand-purple-soft)",
      border: "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 8,
      height: 8,
      borderRadius: "50%",
      background: "var(--success)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12.5,
      letterSpacing: ".04em",
      textTransform: "uppercase",
      color: "var(--brand-purple-700)"
    }
  }, "The Local SEO Challenge")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "clamp(34px, 7vw, 60px)",
      lineHeight: 1.02,
      letterSpacing: "-0.03em",
      color: "var(--ink)",
      margin: "18px 0 0",
      textWrap: "balance"
    }
  }, "Accept The ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "Challenge.")), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "clamp(17px, 2.6vw, 20px)",
      lineHeight: 1.5,
      color: "var(--text-body)",
      margin: "18px 0 0",
      maxWidth: 540
    }
  }, "A step-by-step plan to make your business easier to find, trust and choose on Google \u2014 whatever you do, wherever you are. This is the last step. Here's exactly what happens next."), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "26px 0 0",
      display: "flex",
      flexDirection: "column",
      gap: 12
    }
  }, bullets.map(b => /*#__PURE__*/React.createElement(TBlt, {
    key: b,
    icon: T.check()
  }, b))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      marginTop: 30,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(TButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "#accept"
  }, "Accept The Challenge"), /*#__PURE__*/React.createElement("a", {
    href: "#how",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 14,
      color: "var(--text-body)",
      textDecoration: "none",
      display: "inline-flex",
      alignItems: "center",
      gap: 7
    }
  }, "See how it works ", /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      color: "var(--brand-purple)"
    }
  }, "\u2193"))), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 14,
      color: "var(--text-muted)",
      margin: "16px 0 0"
    }
  }, "Instant access the moment you join.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement(TCard, {
    style: {
      padding: 0,
      overflow: "hidden",
      boxShadow: "var(--shadow-lg)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      padding: "20px 24px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11.5,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      color: "var(--gold)"
    }
  }, "Your Plan"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 22,
      color: "#fff",
      marginTop: 2
    }
  }, "The Challenge Plan")), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      borderRadius: "var(--radius-md)",
      background: "var(--gold)",
      display: "grid",
      placeItems: "center"
    }
  }, T.calendar("var(--ink)"))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "12px 16px 16px"
    }
  }, days.map(([n, label, c]) => /*#__PURE__*/React.createElement("div", {
    key: n,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      padding: "13px 8px",
      borderBottom: n === "05" ? "none" : "1px solid var(--line)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      flex: "none",
      borderRadius: "var(--radius-sm)",
      background: c,
      color: "#fff",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 15
    }
  }, n), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: 15.5,
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      fontFamily: "var(--font-body)",
      fontSize: 12.5,
      color: "var(--text-muted)"
    }
  }, "~20 min"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: mob ? 6 : -22,
      bottom: -18,
      background: "var(--white)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-md)",
      padding: "12px 16px",
      border: "1px solid var(--line)",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 40,
      borderRadius: "var(--radius-sm)",
      background: "var(--success)",
      color: "#fff",
      display: "grid",
      placeItems: "center"
    }
  }, T.zap()), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 16,
      color: "var(--ink)",
      lineHeight: 1.1
    }
  }, "Step 1 unlocks instantly"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 12.5,
      color: "var(--text-muted)"
    }
  }, "No waiting for a start date"))))));
}

/* ---------------- INDUSTRIES STRIP ---------------- */
function IndustriesStrip() {
  const mob = useTMob();
  return /*#__PURE__*/React.createElement(TSec, {
    bg: "ink",
    py: 56
  }, /*#__PURE__*/React.createElement(TW, {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 12.5,
      letterSpacing: ".14em",
      textTransform: "uppercase",
      color: "var(--gold)"
    }
  }, "One Challenge. Every Local Business."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: mob ? 17 : 19,
      lineHeight: 1.5,
      color: "rgba(255,255,255,.78)",
      margin: "12px auto 0",
      maxWidth: 720
    }
  }, "However you arrived here, the method is the same. The same system that helps a salon get booked helps a mechanic, a dentist or a tradie get found."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: 12,
      marginTop: 28
    }
  }, NICHES.map(n => /*#__PURE__*/React.createElement("span", {
    key: n,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 9,
      padding: "10px 18px",
      borderRadius: "var(--radius-pill)",
      background: "var(--surface-dark-2)",
      border: "1px solid rgba(255,255,255,.1)",
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 14.5,
      color: "#fff"
    }
  }, T.pin("var(--gold)"), n)))));
}

/* ---------------- AFTER YOU ACCEPT (process timeline) ---------------- */
function AfterYouAccept() {
  const mob = useTMob();
  const steps = [{
    icon: T.check,
    c: "var(--success)",
    time: "Now",
    title: "You accept the challenge",
    body: "Click the button, confirm your spot and you're in. No long form, no sales call to book first."
  }, {
    icon: T.mail,
    c: "var(--info)",
    time: "Within 60 seconds",
    title: "Your welcome email lands",
    body: "We send your login and a 2-minute orientation video so you know exactly where to start."
  }, {
    icon: T.lock,
    c: "var(--brand-purple)",
    time: "Immediately",
    title: "Step 1 unlocks",
    body: "There's no waiting for a cohort start date. You log in and Step 1 is already open and waiting."
  }, {
    icon: T.calendar,
    c: "var(--gold-600)",
    time: "At your pace",
    title: "One short lesson per step",
    body: "Each step: a short video, a plain-English worksheet and one clear action — about 20 minutes. Work through them at your own pace."
  }, {
    icon: T.trophy,
    c: "var(--ink)",
    time: "After Day 5",
    title: "You keep your growth plan",
    body: "You finish with a prioritised plan you own forever — and the option to have our team implement it for you if you'd rather not DIY."
  }];
  return /*#__PURE__*/React.createElement(TSec, {
    bg: "white",
    id: "how"
  }, /*#__PURE__*/React.createElement(TW, null, /*#__PURE__*/React.createElement(THd, {
    eyebrow: "No Surprises",
    title: "Exactly What Happens After You Accept",
    intro: "The whole point of this page is to remove every unknown. Here's the entire process, start to finish, before you commit a cent."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 50,
      position: "relative"
    }
  }, !mob && /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: 27,
      top: 10,
      bottom: 10,
      width: 2,
      background: "var(--line)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, steps.map((s, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "grid",
      gridTemplateColumns: mob ? "auto 1fr" : "56px 1fr",
      gap: mob ? 16 : 24,
      alignItems: "start",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 56,
      flex: "none",
      borderRadius: "var(--radius-md)",
      background: s.c,
      display: "grid",
      placeItems: "center",
      boxShadow: "var(--shadow-sm)",
      position: "relative",
      zIndex: 1
    }
  }, s.icon("#fff")), /*#__PURE__*/React.createElement(TCard, {
    style: {
      padding: "22px 26px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 19,
      color: "var(--ink)",
      margin: 0
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      fontSize: 15,
      marginRight: 8
    }
  }, String(i + 1).padStart(2, "0")), s.title), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: mob ? 0 : "auto",
      padding: "4px 11px",
      borderRadius: "var(--radius-pill)",
      background: "var(--surface-subtle)",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11.5,
      letterSpacing: ".04em",
      textTransform: "uppercase",
      color: "var(--text-body)"
    }
  }, s.time)), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 15.5,
      lineHeight: 1.55,
      color: "var(--text-body)",
      margin: "10px 0 0"
    }
  }, s.body))))))));
}

/* ---------------- THE PLAN (step by step) ---------------- */
function FiveDays() {
  const mob = useTMob(900);
  const days = [{
    n: 1,
    icon: T.search,
    c: "var(--brand-purple)",
    title: "Find Out Where You Really Stand",
    do: "Run a simple visibility audit and benchmark yourself against the businesses ranking above you.",
    out: "A clear, honest picture of your starting point and the gaps costing you customers.",
    items: ["Your map-pack ranking", "Competitor comparison", "Your baseline score"]
  }, {
    n: 2,
    icon: T.pin,
    c: "var(--info)",
    title: "Optimise Your Google Profile",
    do: "Work through your Google Business Profile section by section using the checklist.",
    out: "A complete, trustworthy profile that gives Google — and customers — every reason to choose you.",
    items: ["Categories & services", "Photos & descriptions", "Hours, links & areas"]
  }, {
    n: 3,
    icon: T.star,
    c: "var(--success)",
    title: "Build Trust & Reviews",
    do: "Set up a repeatable system for asking for, getting and responding to reviews.",
    out: "A steady, growing stream of reviews that builds trust and influences who gets the call.",
    items: ["Review request script", "Your direct review link", "A response framework"]
  }, {
    n: 4,
    icon: T.globe,
    c: "var(--gold-600)",
    title: "Turn Searches Into Customers",
    do: "Review the path from Google to your website or booking page and fix what leaks.",
    out: "A site that supports local search and converts visitors into calls, bookings and enquiries.",
    items: ["Conversion check", "Local signals", "Mobile & booking flow"]
  }, {
    n: 5,
    icon: T.chart,
    c: "var(--ink)",
    title: "Track It & Lock In Your Plan",
    do: "Learn which Google numbers actually matter and build your ongoing growth plan.",
    out: "A measurable baseline, a monthly habit, and a prioritised plan you keep forever.",
    items: ["The metrics that matter", "Your monthly check", "Your growth plan"]
  }];
  return /*#__PURE__*/React.createElement(TSec, {
    bg: "paper",
    id: "days"
  }, /*#__PURE__*/React.createElement(TW, null, /*#__PURE__*/React.createElement(THd, {
    eyebrow: "The Method",
    title: "What You'll Actually Do, Step By Step",
    intro: "Not theory. Each step is one focused move that builds on the last \u2014 finishing with a more visible business and a plan to keep it that way."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18,
      marginTop: 48
    }
  }, days.map((d, i) => /*#__PURE__*/React.createElement(TCard, {
    key: d.n,
    style: {
      padding: 0,
      overflow: "hidden",
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "300px 1fr"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      color: "#fff",
      padding: "30px 30px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 13,
      letterSpacing: ".12em",
      textTransform: "uppercase",
      color: "var(--gold)"
    }
  }, "Step ", d.n), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 34,
      height: 34,
      borderRadius: "var(--radius-sm)",
      background: d.c,
      display: "grid",
      placeItems: "center"
    }
  }, d.icon("#fff"))), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 23,
      margin: "14px 0 0",
      lineHeight: 1.14
    }
  }, d.title)), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "26px 30px",
      display: "grid",
      gridTemplateColumns: mob ? "1fr" : "1fr 1fr",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      color: "var(--brand-purple)",
      marginBottom: 8
    }
  }, "What you do"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 15,
      lineHeight: 1.5,
      color: "var(--text-body)",
      margin: "0 0 16px"
    }
  }, d.do), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      color: "var(--success-700)",
      marginBottom: 8
    }
  }, "What you walk away with"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: 15,
      lineHeight: 1.5,
      color: "var(--text-body)",
      margin: 0
    }
  }, d.out)), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-subtle)",
      borderRadius: "var(--radius-md)",
      padding: "18px 20px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 11,
      letterSpacing: ".1em",
      textTransform: "uppercase",
      color: "var(--text-muted)",
      marginBottom: 12
    }
  }, "Inside today"), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: 0,
      display: "flex",
      flexDirection: "column",
      gap: 11
    }
  }, d.items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      fontFamily: "var(--font-body)",
      fontSize: 14.5,
      color: "var(--text-strong)"
    }
  }, T.check("var(--success)"), it))))))))));
}

/* ---------------- VIDEO (upload your plan walkthrough) ---------------- */
function VideoSection() {
  const mob = useTMob();
  return /*#__PURE__*/React.createElement(TSec, {
    bg: "ink",
    py: 84
  }, /*#__PURE__*/React.createElement(TW, {
    narrow: true,
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(THd, {
    dark: true,
    eyebrow: "Watch This First",
    title: "See The Plan Before You Accept",
    intro: "A short walkthrough of exactly what you'll do and what it looks like in your own Google profile. Watch it, then decide."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 36,
      position: "relative",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      boxShadow: "var(--shadow-float)",
      aspectRatio: "16 / 9",
      background: "#0a0f1a",
      border: "1px solid rgba(255,255,255,.08)"
    }
  }, /*#__PURE__*/React.createElement("iframe", {
    title: "vimeo-player",
    src: "https://player.vimeo.com/video/1075027467?h=c826e3c27c",
    referrerPolicy: "strict-origin-when-cross-origin",
    allow: "autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share",
    allowFullScreen: true,
    style: {
      position: "absolute",
      inset: 0,
      width: "100%",
      height: "100%",
      border: "none"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 24,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: 16,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(TButton, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "#accept"
  }, "Yes, I'm In \u2014 Accept The Challenge"))));
}
window.LSCChallengeTop = {
  Nav,
  Hero,
  IndustriesStrip,
  VideoSection,
  AfterYouAccept,
  FiveDays,
  NICHES
};
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/universal/ChallengeTop.jsx", error: String((e && e.message) || e) }); }

// ui_kits/funnels/universal/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/funnels/universal/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram_ads/salon-ads.jsx
try { (() => {
/* Instagram ad creatives for The Salon Growth Challenge.
   IG-native formats: Portrait 4:5 (1080×1350) and Story 9:16 (1080×1920).
   One concept set; each ad fills either frame via a flex column.
   Composes the design-system primitives — white-first with an ink logo band. */

const DS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button,
  Badge,
  Eyebrow,
  VisibilityGauge,
  ScoreTile,
  StatCard,
  StarRating,
  LocalWordmark
} = DS;

/* ---- inline glyphs (real-UI look) ---- */
const IG_Icon = {
  phone: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
  })),
  globe: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"
  })),
  pin: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  cam: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "38",
    height: "38",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "3.5"
  })),
  scissors: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "6",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "6",
    cy: "18",
    r: "3"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "20",
    y1: "4",
    x2: "8.12",
    y2: "15.88"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14.47",
    y1: "14.48",
    x2: "20",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8.12",
    y1: "8.12",
    x2: "12",
    y2: "12"
  })),
  search: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.4",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  })),
  chevrons: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "34",
    height: "34",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.6",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "m17 11-5-5-5 5M17 18l-5-5-5 5"
  }))
};

/* ===================================================================
   Shared frame. fmt = { w, h, tall }.  `tall` = 9:16 story.
   Stories keep content inside IG safe zones (top profile / bottom UI).
   =================================================================== */
function IGFrame({
  fmt,
  theme = "light",
  children,
  padTop
}) {
  const dark = theme === "dark";
  const tall = fmt.tall;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: fmt.w,
      height: fmt.h,
      position: "relative",
      overflow: "hidden",
      background: dark ? "var(--ink)" : "var(--white)",
      fontFamily: "var(--font-body)",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      minHeight: 0,
      padding: tall ? `${padTop != null ? padTop : 230}px 80px 40px` /* story top safe-zone */ : "70px 76px 28px"
    }
  }, children), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      flex: "none",
      height: tall ? 200 : 138,
      paddingBottom: tall ? 64 : 0,
      /* story bottom safe-zone (reply bar) */
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: tall ? "0 80px 64px" : "0 76px",
      borderTop: dark ? "1px solid rgba(255,255,255,.08)" : "none"
    }
  }, /*#__PURE__*/React.createElement(LocalWordmark, {
    variant: "light",
    size: tall ? 32 : 30,
    showChallenge: false,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontStyle: "italic",
      fontWeight: 600,
      fontSize: 16,
      color: "rgba(255,255,255,.7)"
    }
  }, "Presented by"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/newwave-logo-dark.png",
    alt: "New Wave Digital Marketing",
    style: {
      height: tall ? 52 : 54
    }
  }))));
}
const IGH = ({
  children,
  size,
  color = "var(--ink)",
  style
}) => /*#__PURE__*/React.createElement("h1", {
  style: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: size,
    lineHeight: 1.02,
    letterSpacing: "-0.02em",
    textTransform: "uppercase",
    color,
    margin: 0,
    textWrap: "balance",
    ...style
  }
}, children);

/* Header block (eyebrow + headline + optional sub) reused by every concept. */
function Head({
  d,
  tall,
  headline,
  sub,
  hSize
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, d.name), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: tall ? 22 : 16
    }
  }, headline), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: tall ? 34 : 28,
      color: "var(--text-body)",
      margin: `${tall ? 22 : 16}px 0 0`,
      fontWeight: 500,
      lineHeight: 1.3
    }
  }, sub));
}
function CTA({
  d,
  tall,
  children
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      marginTop: tall ? 28 : 14,
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true
  }, children), d.scarcity && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: tall ? 18 : 12,
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: tall ? 24 : 19,
      color: "var(--danger)"
    }
  }, d.scarcity));
}

/* ===== 1. HERO — "Not showing up when clients search?" ===== */
function HeroAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 96 : 80,
      color: "var(--google-blue)"
    }, "Not Showing Up", /*#__PURE__*/React.createElement("br", null), "On Google?")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: t ? 36 : 22,
      margin: `${t ? 24 : 12}px 0`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      alignSelf: "center",
      background: "var(--white)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-md)",
      padding: t ? "20px 30px" : "16px 26px",
      width: "92%"
    }
  }, IG_Icon.search("var(--text-muted)"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: t ? 32 : 27,
      color: "var(--ink)",
      fontWeight: 500
    }
  }, d.search), /*#__PURE__*/React.createElement("span", {
    style: {
      marginLeft: "auto",
      display: "flex",
      gap: 6
    }
  }, ["#4285F4", "#EA4335", "#FBBC05", "#34A853"].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: t ? 13 : 11,
      height: t ? 13 : 11,
      borderRadius: "50%",
      background: c
    }
  })))), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/google-maps-laptop-mock.png",
    alt: "Google Maps result",
    style: {
      width: "100%",
      maxWidth: t ? 900 : 820,
      alignSelf: "center",
      filter: "drop-shadow(var(--shadow-float))"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      flex: "none",
      marginBottom: t ? 6 : 2
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 38 : 32,
      color: "var(--ink)",
      lineHeight: 1.15
    }
  }, "Get your salon found by the people already searching.")), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, d.ctaHero));
}

/* ===== 2. AUDIT — visibility gauge ===== */
function AuditAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 82 : 70
    }, "How Visible Is Your Salon ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold-600)"
      }
    }, "On Google?"))
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: t ? 50 : 30
    }
  }, /*#__PURE__*/React.createElement(VisibilityGauge, {
    score: d.score,
    size: t ? 480 : 420,
    caption: ""
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: t ? 22 : 16,
      flexWrap: "wrap",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[0],
    label: "Reviews"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[1],
    label: "Photos"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[2],
    label: "Rankings"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: d.tiles[3],
    label: "Website"
  }))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "See How To Improve"));
}

/* ===== 3. REVIEW GAP — which salon would you book? ===== */
function GapCard({
  title,
  titleTone,
  rating,
  count,
  accent,
  t
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: `2px solid ${accent}`,
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-md)",
      padding: t ? "40px 44px" : "30px 36px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 26 : 22,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: titleTone
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: t ? 22 : 16,
      transform: t ? "scale(1.85)" : "scale(1.55)"
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: rating,
    size: 26,
    showValue: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: t ? 34 : 26,
      fontSize: t ? 26 : 22,
      color: "var(--text-muted)"
    }
  }, count, " Reviews"));
}
function ReviewGapAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 82 : 70
    }, "Which Salon Would ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold-600)"
      }
    }, "You"), " Book?")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: t ? 32 : 24
    }
  }, /*#__PURE__*/React.createElement(GapCard, {
    t: t,
    title: "The Salon Down The Road",
    titleTone: "var(--success-700)",
    rating: 4.9,
    count: 420,
    accent: "var(--success)"
  }), /*#__PURE__*/React.createElement(GapCard, {
    t: t,
    title: "Your Salon",
    titleTone: "var(--danger-700)",
    rating: 3.2,
    count: 22,
    accent: "var(--danger)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: t ? 40 : 34,
      color: "var(--ink)",
      textTransform: "uppercase"
    }
  }, "More reviews = ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "more bookings"))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "Close The Gap"));
}

/* ===== 4. BOOKINGS — GBP insights ===== */
function BookingsAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 80 : 68
    }, "More Bookings ", /*#__PURE__*/React.createElement("br", null), "From Google."),
    sub: "The customers searching right now should be finding you."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-lg)",
      padding: t ? 48 : 38
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: t ? 30 : 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 30 : 26,
      color: "var(--ink)"
    }
  }, "Business Profile Insights"), /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, "Last 28 days")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: t ? 20 : 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    icon: IG_Icon.phone("#fff"),
    label: "Calls",
    value: "1,247",
    delta: "38%",
    iconBg: "var(--success)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: IG_Icon.globe("#fff"),
    label: "Website clicks",
    value: "892",
    delta: "27%",
    iconBg: "var(--info)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: IG_Icon.pin("#fff"),
    label: "Direction requests",
    value: "653",
    delta: "21%",
    iconBg: "var(--gold)"
  })))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "Get More Of These"));
}

/* ===== 5. CHALLENGE — leaderboard ===== */
function LbRow({
  rank,
  name,
  rating,
  you,
  t
}) {
  const medal = rank === 1 ? "var(--gold)" : rank === 2 ? "#c7ccd4" : "#d8a36b";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: t ? 24 : 20,
      background: you ? "var(--success)" : "var(--surface-card)",
      color: you ? "#fff" : "var(--ink)",
      border: you ? "none" : "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      padding: t ? "26px 30px" : "20px 26px",
      boxShadow: "var(--shadow-xs)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: t ? 54 : 46,
      height: t ? 54 : 46,
      flex: "none",
      borderRadius: "50%",
      background: you ? "rgba(255,255,255,.25)" : medal,
      color: you ? "#fff" : "var(--ink)",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: t ? 26 : 22
    }
  }, rank), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 30 : 26
    }
  }, name), you ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: t ? 32 : 28
    }
  }, "???") : /*#__PURE__*/React.createElement(StarRating, {
    rating: rating,
    size: t ? 26 : 22,
    showValue: true
  }));
}
function ChallengeAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt
  }, /*#__PURE__*/React.createElement(Head, {
    d: d,
    tall: t,
    headline: /*#__PURE__*/React.createElement(IGH, {
      size: t ? 80 : 68
    }, "Can You ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--gold-600)"
      }
    }, "Outrank"), " The Salon Down The Road?")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: t ? 20 : 16
    }
  }, /*#__PURE__*/React.createElement(LbRow, {
    t: t,
    rank: 1,
    name: "Your Salon",
    you: true
  }), /*#__PURE__*/React.createElement(LbRow, {
    t: t,
    rank: 2,
    name: "Competitor",
    rating: 4.9
  }), /*#__PURE__*/React.createElement(LbRow, {
    t: t,
    rank: 3,
    name: "Competitor",
    rating: 4.7
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: t ? 14 : 8,
      color: "var(--text-body)",
      fontSize: t ? 30 : 26,
      fontWeight: 500
    }
  }, "Join the 5-Day Challenge.")), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, "Accept The Challenge"));
}

/* ===== 6. TRANSFORM — salon photo hero ===== */
function TransformAd({
  d,
  fmt
}) {
  const t = fmt.tall;
  return /*#__PURE__*/React.createElement(IGFrame, {
    fmt: fmt,
    theme: "dark",
    padTop: t ? 200 : undefined
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      flex: "none"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--gold)"
  }, d.name), /*#__PURE__*/React.createElement(IGH, {
    size: t ? 92 : 78,
    color: "#fff",
    style: {
      marginTop: t ? 22 : 16
    }
  }, "More Clients.", /*#__PURE__*/React.createElement("br", null), "Fuller Books.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "Stronger Salon."))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      margin: `${t ? 30 : 18}px 0`
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      width: "100%",
      aspectRatio: t ? "4 / 3.4" : "4 / 3",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      border: "1px solid rgba(255,255,255,.12)",
      boxShadow: "var(--shadow-float)",
      background: "repeating-linear-gradient(135deg, rgba(255,255,255,.05) 0 18px, rgba(255,255,255,.02) 18px 36px)",
      display: "grid",
      placeItems: "center",
      textAlign: "center",
      color: "rgba(255,255,255,.6)"
    }
  }, /*#__PURE__*/React.createElement("div", null, IG_Icon.cam("rgba(255,255,255,.7)"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono, ui-monospace, monospace)",
      fontSize: t ? 22 : 19,
      marginTop: 14,
      letterSpacing: ".02em"
    }
  }, "[ salon owner / interior photo ]"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: t ? 18 : 15,
      marginTop: 8,
      color: "rgba(255,255,255,.4)"
    }
  }, "warm, real, mid-shot \u2014 4:5 or wider")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: t ? 24 : 20,
      bottom: t ? 24 : 20,
      background: "var(--white)",
      borderRadius: "var(--radius-pill)",
      boxShadow: "var(--shadow-md)",
      padding: t ? "12px 20px" : "10px 16px"
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: 4.9,
    size: t ? 18 : 16,
    count: 420
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      gap: t ? 28 : 22,
      marginTop: t ? 30 : 22,
      color: "rgba(255,255,255,.85)",
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: t ? 26 : 22,
      textTransform: "uppercase",
      letterSpacing: ".04em"
    }
  }, /*#__PURE__*/React.createElement("span", null, "More visibility."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "\u2022"), /*#__PURE__*/React.createElement("span", null, "More trust."), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold)"
    }
  }, "\u2022"), /*#__PURE__*/React.createElement("span", null, "More bookings."))), /*#__PURE__*/React.createElement(CTA, {
    d: d,
    tall: t
  }, d.ctaHero));
}
window.SALON_IG_ADS = [{
  id: "hero",
  label: "Not on Google?",
  Component: HeroAd
}, {
  id: "audit",
  label: "Visibility audit",
  Component: AuditAd
}, {
  id: "reviewgap",
  label: "Review gap",
  Component: ReviewGapAd
}, {
  id: "bookings",
  label: "More bookings",
  Component: BookingsAd
}, {
  id: "challenge",
  label: "Outrank",
  Component: ChallengeAd
}, {
  id: "transform",
  label: "Transformation",
  Component: TransformAd
}];
window.SALON_IG_FORMATS = [{
  id: "portrait",
  label: "Feed 4:5",
  w: 1080,
  h: 1350,
  tall: false
}, {
  id: "story",
  label: "Story 9:16",
  w: 1080,
  h: 1920,
  tall: true
}];
window.SALON_IG_DEFAULT = {
  name: "The Salon Growth Challenge",
  search: "hair salon near me",
  score: 38,
  tiles: [42, 22, 35, 51],
  ctaHero: "Accept The Challenge",
  scarcity: "Limited spots — save your seat"
};
window.SALON_IG_ICON = IG_Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram_ads/salon-ads.jsx", error: String((e && e.message) || e) }); }

// ui_kits/instagram_ads/tweaks-panel.jsx
try { (() => {
// @ds-adherence-ignore -- omelette starter scaffold (raw elements/hex/px by design)

/* BEGIN USAGE */
// tweaks-panel.jsx
// Reusable Tweaks shell + form-control helpers.
// Exports (to window): useTweaks, TweaksPanel, TweakSection, TweakRow, TweakSlider,
//   TweakToggle, TweakRadio, TweakSelect, TweakText, TweakNumber, TweakColor, TweakButton.
//
// Owns the host protocol (listens for __activate_edit_mode / __deactivate_edit_mode,
// posts __edit_mode_available / __edit_mode_set_keys / __edit_mode_dismissed) so
// individual prototypes don't re-roll it. Ships a consistent set of controls so you
// don't hand-draw <input type="range">, segmented radios, steppers, etc.
//
// Usage (in an HTML file that loads React + Babel):
//
//   const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
//     "primaryColor": "#D97757",
//     "palette": ["#D97757", "#29261b", "#f6f4ef"],
//     "fontSize": 16,
//     "density": "regular",
//     "dark": false
//   }/*EDITMODE-END*/;
//
//   function App() {
//     const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
//     return (
//       <div style={{ fontSize: t.fontSize, color: t.primaryColor }}>
//         Hello
//         <TweaksPanel>
//           <TweakSection label="Typography" />
//           <TweakSlider label="Font size" value={t.fontSize} min={10} max={32} unit="px"
//                        onChange={(v) => setTweak('fontSize', v)} />
//           <TweakRadio  label="Density" value={t.density}
//                        options={['compact', 'regular', 'comfy']}
//                        onChange={(v) => setTweak('density', v)} />
//           <TweakSection label="Theme" />
//           <TweakColor  label="Primary" value={t.primaryColor}
//                        options={['#D97757', '#2A6FDB', '#1F8A5B', '#7A5AE0']}
//                        onChange={(v) => setTweak('primaryColor', v)} />
//           <TweakColor  label="Palette" value={t.palette}
//                        options={[['#D97757', '#29261b', '#f6f4ef'],
//                                  ['#475569', '#0f172a', '#f1f5f9']]}
//                        onChange={(v) => setTweak('palette', v)} />
//           <TweakToggle label="Dark mode" value={t.dark}
//                        onChange={(v) => setTweak('dark', v)} />
//         </TweaksPanel>
//       </div>
//     );
//   }
//
// TweakRadio is the segmented control for 2–3 short options (auto-falls-back to
// TweakSelect past ~16/~10 chars per label); reach for TweakSelect directly when
// options are many or long. For color tweaks always curate 3-4 options rather than
// a free picker; an option can also be a whole 2–5 color palette (the stored value
// is the array). The Tweak* controls are a floor, not a ceiling — build custom
// controls inside the panel if a tweak calls for UI they don't cover.
/* END USAGE */
// ─────────────────────────────────────────────────────────────────────────────

const __TWEAKS_STYLE = `
  .twk-panel{position:fixed;right:16px;bottom:16px;z-index:2147483646;width:280px;
    max-height:calc(100vh - 32px);display:flex;flex-direction:column;
    transform:scale(var(--dc-inv-zoom,1));transform-origin:bottom right;
    background:rgba(250,249,247,.78);color:#29261b;
    -webkit-backdrop-filter:blur(24px) saturate(160%);backdrop-filter:blur(24px) saturate(160%);
    border:.5px solid rgba(255,255,255,.6);border-radius:14px;
    box-shadow:0 1px 0 rgba(255,255,255,.5) inset,0 12px 40px rgba(0,0,0,.18);
    font:11.5px/1.4 ui-sans-serif,system-ui,-apple-system,sans-serif;overflow:hidden}
  .twk-hd{display:flex;align-items:center;justify-content:space-between;
    padding:10px 8px 10px 14px;cursor:move;user-select:none}
  .twk-hd b{font-size:12px;font-weight:600;letter-spacing:.01em}
  .twk-x{appearance:none;border:0;background:transparent;color:rgba(41,38,27,.55);
    width:22px;height:22px;border-radius:6px;cursor:default;font-size:13px;line-height:1}
  .twk-x:hover{background:rgba(0,0,0,.06);color:#29261b}
  .twk-body{padding:2px 14px 14px;display:flex;flex-direction:column;gap:10px;
    overflow-y:auto;overflow-x:hidden;min-height:0;
    scrollbar-width:thin;scrollbar-color:rgba(0,0,0,.15) transparent}
  .twk-body::-webkit-scrollbar{width:8px}
  .twk-body::-webkit-scrollbar-track{background:transparent;margin:2px}
  .twk-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:4px;
    border:2px solid transparent;background-clip:content-box}
  .twk-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);
    border:2px solid transparent;background-clip:content-box}
  .twk-row{display:flex;flex-direction:column;gap:5px}
  .twk-row-h{flex-direction:row;align-items:center;justify-content:space-between;gap:10px}
  .twk-lbl{display:flex;justify-content:space-between;align-items:baseline;
    color:rgba(41,38,27,.72)}
  .twk-lbl>span:first-child{font-weight:500}
  .twk-val{color:rgba(41,38,27,.5);font-variant-numeric:tabular-nums}

  .twk-sect{font-size:10px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;
    color:rgba(41,38,27,.45);padding:10px 0 0}
  .twk-sect:first-child{padding-top:0}

  .twk-field{appearance:none;box-sizing:border-box;width:100%;min-width:0;height:26px;padding:0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;
    background:rgba(255,255,255,.6);color:inherit;font:inherit;outline:none}
  .twk-field:focus{border-color:rgba(0,0,0,.25);background:rgba(255,255,255,.85)}
  select.twk-field{padding-right:22px;
    background-image:url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'><path fill='rgba(0,0,0,.5)' d='M0 0h10L5 6z'/></svg>");
    background-repeat:no-repeat;background-position:right 8px center}

  .twk-slider{appearance:none;-webkit-appearance:none;width:100%;height:4px;margin:6px 0;
    border-radius:999px;background:rgba(0,0,0,.12);outline:none}
  .twk-slider::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;
    width:14px;height:14px;border-radius:50%;background:#fff;
    border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}
  .twk-slider::-moz-range-thumb{width:14px;height:14px;border-radius:50%;
    background:#fff;border:.5px solid rgba(0,0,0,.12);box-shadow:0 1px 3px rgba(0,0,0,.2);cursor:default}

  .twk-seg{position:relative;display:flex;padding:2px;border-radius:8px;
    background:rgba(0,0,0,.06);user-select:none}
  .twk-seg-thumb{position:absolute;top:2px;bottom:2px;border-radius:6px;
    background:rgba(255,255,255,.9);box-shadow:0 1px 2px rgba(0,0,0,.12);
    transition:left .15s cubic-bezier(.3,.7,.4,1),width .15s}
  .twk-seg.dragging .twk-seg-thumb{transition:none}
  .twk-seg button{appearance:none;position:relative;z-index:1;flex:1;border:0;
    background:transparent;color:inherit;font:inherit;font-weight:500;min-height:22px;
    border-radius:6px;cursor:default;padding:4px 6px;line-height:1.2;
    overflow-wrap:anywhere}

  .twk-toggle{position:relative;width:32px;height:18px;border:0;border-radius:999px;
    background:rgba(0,0,0,.15);transition:background .15s;cursor:default;padding:0}
  .twk-toggle[data-on="1"]{background:#34c759}
  .twk-toggle i{position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;
    background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.25);transition:transform .15s}
  .twk-toggle[data-on="1"] i{transform:translateX(14px)}

  .twk-num{display:flex;align-items:center;box-sizing:border-box;min-width:0;height:26px;padding:0 0 0 8px;
    border:.5px solid rgba(0,0,0,.1);border-radius:7px;background:rgba(255,255,255,.6)}
  .twk-num-lbl{font-weight:500;color:rgba(41,38,27,.6);cursor:ew-resize;
    user-select:none;padding-right:8px}
  .twk-num input{flex:1;min-width:0;height:100%;border:0;background:transparent;
    font:inherit;font-variant-numeric:tabular-nums;text-align:right;padding:0 8px 0 0;
    outline:none;color:inherit;-moz-appearance:textfield}
  .twk-num input::-webkit-inner-spin-button,.twk-num input::-webkit-outer-spin-button{
    -webkit-appearance:none;margin:0}
  .twk-num-unit{padding-right:8px;color:rgba(41,38,27,.45)}

  .twk-btn{appearance:none;height:26px;padding:0 12px;border:0;border-radius:7px;
    background:rgba(0,0,0,.78);color:#fff;font:inherit;font-weight:500;cursor:default}
  .twk-btn:hover{background:rgba(0,0,0,.88)}
  .twk-btn.secondary{background:rgba(0,0,0,.06);color:inherit}
  .twk-btn.secondary:hover{background:rgba(0,0,0,.1)}

  .twk-swatch{appearance:none;-webkit-appearance:none;width:56px;height:22px;
    border:.5px solid rgba(0,0,0,.1);border-radius:6px;padding:0;cursor:default;
    background:transparent;flex-shrink:0}
  .twk-swatch::-webkit-color-swatch-wrapper{padding:0}
  .twk-swatch::-webkit-color-swatch{border:0;border-radius:5.5px}
  .twk-swatch::-moz-color-swatch{border:0;border-radius:5.5px}

  .twk-chips{display:flex;gap:6px}
  .twk-chip{position:relative;appearance:none;flex:1;min-width:0;height:46px;
    padding:0;border:0;border-radius:6px;overflow:hidden;cursor:default;
    box-shadow:0 0 0 .5px rgba(0,0,0,.12),0 1px 2px rgba(0,0,0,.06);
    transition:transform .12s cubic-bezier(.3,.7,.4,1),box-shadow .12s}
  .twk-chip:hover{transform:translateY(-1px);
    box-shadow:0 0 0 .5px rgba(0,0,0,.18),0 4px 10px rgba(0,0,0,.12)}
  .twk-chip[data-on="1"]{box-shadow:0 0 0 1.5px rgba(0,0,0,.85),
    0 2px 6px rgba(0,0,0,.15)}
  .twk-chip>span{position:absolute;top:0;bottom:0;right:0;width:34%;
    display:flex;flex-direction:column;box-shadow:-1px 0 0 rgba(0,0,0,.1)}
  .twk-chip>span>i{flex:1;box-shadow:0 -1px 0 rgba(0,0,0,.1)}
  .twk-chip>span>i:first-child{box-shadow:none}
  .twk-chip svg{position:absolute;top:6px;left:6px;width:13px;height:13px;
    filter:drop-shadow(0 1px 1px rgba(0,0,0,.3))}
`;

// ── useTweaks ───────────────────────────────────────────────────────────────
// Single source of truth for tweak values. setTweak persists via the host
// (__edit_mode_set_keys → host rewrites the EDITMODE block on disk).
function useTweaks(defaults) {
  const [values, setValues] = React.useState(defaults);
  // Accepts either setTweak('key', value) or setTweak({ key: value, ... }) so a
  // useState-style call doesn't write a "[object Object]" key into the persisted
  // JSON block.
  const setTweak = React.useCallback((keyOrEdits, val) => {
    const edits = typeof keyOrEdits === 'object' && keyOrEdits !== null ? keyOrEdits : {
      [keyOrEdits]: val
    };
    setValues(prev => ({
      ...prev,
      ...edits
    }));
    window.parent.postMessage({
      type: '__edit_mode_set_keys',
      edits
    }, '*');
    // Same-window signal so in-page listeners (deck-stage rail thumbnails)
    // can react — the parent message only reaches the host, not peers.
    window.dispatchEvent(new CustomEvent('tweakchange', {
      detail: edits
    }));
  }, []);
  return [values, setTweak];
}

// ── TweaksPanel ─────────────────────────────────────────────────────────────
// Floating shell. Registers the protocol listener BEFORE announcing
// availability — if the announce ran first, the host's activate could land
// before our handler exists and the toolbar toggle would silently no-op.
// The close button posts __edit_mode_dismissed so the host's toolbar toggle
// flips off in lockstep; the host echoes __deactivate_edit_mode back which
// is what actually hides the panel.
function TweaksPanel({
  title = 'Tweaks',
  children
}) {
  const [open, setOpen] = React.useState(false);
  const dragRef = React.useRef(null);
  const offsetRef = React.useRef({
    x: 16,
    y: 16
  });
  const PAD = 16;
  const clampToViewport = React.useCallback(() => {
    const panel = dragRef.current;
    if (!panel) return;
    const w = panel.offsetWidth,
      h = panel.offsetHeight;
    const maxRight = Math.max(PAD, window.innerWidth - w - PAD);
    const maxBottom = Math.max(PAD, window.innerHeight - h - PAD);
    offsetRef.current = {
      x: Math.min(maxRight, Math.max(PAD, offsetRef.current.x)),
      y: Math.min(maxBottom, Math.max(PAD, offsetRef.current.y))
    };
    panel.style.right = offsetRef.current.x + 'px';
    panel.style.bottom = offsetRef.current.y + 'px';
  }, []);
  React.useEffect(() => {
    if (!open) return;
    clampToViewport();
    if (typeof ResizeObserver === 'undefined') {
      window.addEventListener('resize', clampToViewport);
      return () => window.removeEventListener('resize', clampToViewport);
    }
    const ro = new ResizeObserver(clampToViewport);
    ro.observe(document.documentElement);
    return () => ro.disconnect();
  }, [open, clampToViewport]);
  React.useEffect(() => {
    const onMsg = e => {
      const t = e?.data?.type;
      if (t === '__activate_edit_mode') setOpen(true);else if (t === '__deactivate_edit_mode') setOpen(false);
    };
    window.addEventListener('message', onMsg);
    window.parent.postMessage({
      type: '__edit_mode_available'
    }, '*');
    return () => window.removeEventListener('message', onMsg);
  }, []);
  const dismiss = () => {
    setOpen(false);
    window.parent.postMessage({
      type: '__edit_mode_dismissed'
    }, '*');
  };
  const onDragStart = e => {
    const panel = dragRef.current;
    if (!panel) return;
    const r = panel.getBoundingClientRect();
    const sx = e.clientX,
      sy = e.clientY;
    const startRight = window.innerWidth - r.right;
    const startBottom = window.innerHeight - r.bottom;
    const move = ev => {
      offsetRef.current = {
        x: startRight - (ev.clientX - sx),
        y: startBottom - (ev.clientY - sy)
      };
      clampToViewport();
    };
    const up = () => {
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mouseup', up);
    };
    window.addEventListener('mousemove', move);
    window.addEventListener('mouseup', up);
  };
  if (!open) return null;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("style", null, __TWEAKS_STYLE), /*#__PURE__*/React.createElement("div", {
    ref: dragRef,
    className: "twk-panel",
    "data-omelette-chrome": "",
    style: {
      right: offsetRef.current.x,
      bottom: offsetRef.current.y
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-hd",
    onMouseDown: onDragStart
  }, /*#__PURE__*/React.createElement("b", null, title), /*#__PURE__*/React.createElement("button", {
    className: "twk-x",
    "aria-label": "Close tweaks",
    onMouseDown: e => e.stopPropagation(),
    onClick: dismiss
  }, "\u2715")), /*#__PURE__*/React.createElement("div", {
    className: "twk-body"
  }, children)));
}

// ── Layout helpers ──────────────────────────────────────────────────────────

function TweakSection({
  label,
  children
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "twk-sect"
  }, label), children);
}
function TweakRow({
  label,
  value,
  children,
  inline = false
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: inline ? 'twk-row twk-row-h' : 'twk-row'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label), value != null && /*#__PURE__*/React.createElement("span", {
    className: "twk-val"
  }, value)), children);
}

// ── Controls ────────────────────────────────────────────────────────────────

function TweakSlider({
  label,
  value,
  min = 0,
  max = 100,
  step = 1,
  unit = '',
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label,
    value: `${value}${unit}`
  }, /*#__PURE__*/React.createElement("input", {
    type: "range",
    className: "twk-slider",
    min: min,
    max: max,
    step: step,
    value: value,
    onChange: e => onChange(Number(e.target.value))
  }));
}
function TweakToggle({
  label,
  value,
  onChange
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-row twk-row-h"
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-lbl"
  }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "twk-toggle",
    "data-on": value ? '1' : '0',
    role: "switch",
    "aria-checked": !!value,
    onClick: () => onChange(!value)
  }, /*#__PURE__*/React.createElement("i", null)));
}
function TweakRadio({
  label,
  value,
  options,
  onChange
}) {
  const trackRef = React.useRef(null);
  const [dragging, setDragging] = React.useState(false);
  // The active value is read by pointer-move handlers attached for the lifetime
  // of a drag — ref it so a stale closure doesn't fire onChange for every move.
  const valueRef = React.useRef(value);
  valueRef.current = value;

  // Segments wrap mid-word once per-segment width runs out. The track is
  // ~248px (280 panel − 28 body pad − 4 seg pad), each button loses 12px
  // to its own padding, and 11.5px system-ui averages ~6.3px/char — so 2
  // options fit ~16 chars each, 3 fit ~10. Past that (or >3 options), fall
  // back to a dropdown rather than wrap.
  const labelLen = o => String(typeof o === 'object' ? o.label : o).length;
  const maxLen = options.reduce((m, o) => Math.max(m, labelLen(o)), 0);
  const fitsAsSegments = maxLen <= ({
    2: 16,
    3: 10
  }[options.length] ?? 0);
  if (!fitsAsSegments) {
    // <select> emits strings — map back to the original option value so the
    // fallback stays type-preserving (numbers, booleans) like the segment path.
    const resolve = s => {
      const m = options.find(o => String(typeof o === 'object' ? o.value : o) === s);
      return m === undefined ? s : typeof m === 'object' ? m.value : m;
    };
    return /*#__PURE__*/React.createElement(TweakSelect, {
      label: label,
      value: value,
      options: options,
      onChange: s => onChange(resolve(s))
    });
  }
  const opts = options.map(o => typeof o === 'object' ? o : {
    value: o,
    label: o
  });
  const idx = Math.max(0, opts.findIndex(o => o.value === value));
  const n = opts.length;
  const segAt = clientX => {
    const r = trackRef.current.getBoundingClientRect();
    const inner = r.width - 4;
    const i = Math.floor((clientX - r.left - 2) / inner * n);
    return opts[Math.max(0, Math.min(n - 1, i))].value;
  };
  const onPointerDown = e => {
    setDragging(true);
    const v0 = segAt(e.clientX);
    if (v0 !== valueRef.current) onChange(v0);
    const move = ev => {
      if (!trackRef.current) return;
      const v = segAt(ev.clientX);
      if (v !== valueRef.current) onChange(v);
    };
    const up = () => {
      setDragging(false);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    ref: trackRef,
    role: "radiogroup",
    onPointerDown: onPointerDown,
    className: dragging ? 'twk-seg dragging' : 'twk-seg'
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-seg-thumb",
    style: {
      left: `calc(2px + ${idx} * (100% - 4px) / ${n})`,
      width: `calc((100% - 4px) / ${n})`
    }
  }), opts.map(o => /*#__PURE__*/React.createElement("button", {
    key: o.value,
    type: "button",
    role: "radio",
    "aria-checked": o.value === value
  }, o.label))));
}
function TweakSelect({
  label,
  value,
  options,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("select", {
    className: "twk-field",
    value: value,
    onChange: e => onChange(e.target.value)
  }, options.map(o => {
    const v = typeof o === 'object' ? o.value : o;
    const l = typeof o === 'object' ? o.label : o;
    return /*#__PURE__*/React.createElement("option", {
      key: v,
      value: v
    }, l);
  })));
}
function TweakText({
  label,
  value,
  placeholder,
  onChange
}) {
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("input", {
    className: "twk-field",
    type: "text",
    value: value,
    placeholder: placeholder,
    onChange: e => onChange(e.target.value)
  }));
}
function TweakNumber({
  label,
  value,
  min,
  max,
  step = 1,
  unit = '',
  onChange
}) {
  const clamp = n => {
    if (min != null && n < min) return min;
    if (max != null && n > max) return max;
    return n;
  };
  const startRef = React.useRef({
    x: 0,
    val: 0
  });
  const onScrubStart = e => {
    e.preventDefault();
    startRef.current = {
      x: e.clientX,
      val: value
    };
    const decimals = (String(step).split('.')[1] || '').length;
    const move = ev => {
      const dx = ev.clientX - startRef.current.x;
      const raw = startRef.current.val + dx * step;
      const snapped = Math.round(raw / step) * step;
      onChange(clamp(Number(snapped.toFixed(decimals))));
    };
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "twk-num"
  }, /*#__PURE__*/React.createElement("span", {
    className: "twk-num-lbl",
    onPointerDown: onScrubStart
  }, label), /*#__PURE__*/React.createElement("input", {
    type: "number",
    value: value,
    min: min,
    max: max,
    step: step,
    onChange: e => onChange(clamp(Number(e.target.value)))
  }), unit && /*#__PURE__*/React.createElement("span", {
    className: "twk-num-unit"
  }, unit));
}

// Relative-luminance contrast pick — checkmarks drawn over a swatch need to
// read on both #111 and #fafafa without per-option configuration. Hex input
// only (#rgb / #rrggbb); named or rgb()/hsl() colors fall through to "light".
function __twkIsLight(hex) {
  const h = String(hex).replace('#', '');
  const x = h.length === 3 ? h.replace(/./g, c => c + c) : h.padEnd(6, '0');
  const n = parseInt(x.slice(0, 6), 16);
  if (Number.isNaN(n)) return true;
  const r = n >> 16 & 255,
    g = n >> 8 & 255,
    b = n & 255;
  return r * 299 + g * 587 + b * 114 > 148000;
}
const __TwkCheck = ({
  light
}) => /*#__PURE__*/React.createElement("svg", {
  viewBox: "0 0 14 14",
  "aria-hidden": "true"
}, /*#__PURE__*/React.createElement("path", {
  d: "M3 7.2 5.8 10 11 4.2",
  fill: "none",
  strokeWidth: "2.2",
  strokeLinecap: "round",
  strokeLinejoin: "round",
  stroke: light ? 'rgba(0,0,0,.78)' : '#fff'
}));

// TweakColor — curated color/palette picker. Each option is either a single
// hex string or an array of 1-5 hex strings; the card adapts — a lone color
// renders solid, a palette renders colors[0] as the hero (left ~2/3) with the
// rest stacked in a sharp column on the right. onChange emits the
// option in the shape it was passed (string stays string, array stays array).
// Without options it falls back to the native color input for back-compat.
function TweakColor({
  label,
  value,
  options,
  onChange
}) {
  if (!options || !options.length) {
    return /*#__PURE__*/React.createElement("div", {
      className: "twk-row twk-row-h"
    }, /*#__PURE__*/React.createElement("div", {
      className: "twk-lbl"
    }, /*#__PURE__*/React.createElement("span", null, label)), /*#__PURE__*/React.createElement("input", {
      type: "color",
      className: "twk-swatch",
      value: value,
      onChange: e => onChange(e.target.value)
    }));
  }
  // Native <input type=color> emits lowercase hex per the HTML spec, so
  // compare case-insensitively. String() guards JSON.stringify(undefined),
  // which returns the primitive undefined (no .toLowerCase).
  const key = o => String(JSON.stringify(o)).toLowerCase();
  const cur = key(value);
  return /*#__PURE__*/React.createElement(TweakRow, {
    label: label
  }, /*#__PURE__*/React.createElement("div", {
    className: "twk-chips",
    role: "radiogroup"
  }, options.map((o, i) => {
    const colors = Array.isArray(o) ? o : [o];
    const [hero, ...rest] = colors;
    const sup = rest.slice(0, 4);
    const on = key(o) === cur;
    return /*#__PURE__*/React.createElement("button", {
      key: i,
      type: "button",
      className: "twk-chip",
      role: "radio",
      "aria-checked": on,
      "data-on": on ? '1' : '0',
      "aria-label": colors.join(', '),
      title: colors.join(' · '),
      style: {
        background: hero
      },
      onClick: () => onChange(o)
    }, sup.length > 0 && /*#__PURE__*/React.createElement("span", null, sup.map((c, j) => /*#__PURE__*/React.createElement("i", {
      key: j,
      style: {
        background: c
      }
    }))), on && /*#__PURE__*/React.createElement(__TwkCheck, {
      light: __twkIsLight(hero)
    }));
  })));
}
function TweakButton({
  label,
  onClick,
  secondary = false
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: secondary ? 'twk-btn secondary' : 'twk-btn',
    onClick: onClick
  }, label);
}
Object.assign(window, {
  useTweaks,
  TweaksPanel,
  TweakSection,
  TweakRow,
  TweakSlider,
  TweakToggle,
  TweakRadio,
  TweakSelect,
  TweakText,
  TweakNumber,
  TweakColor,
  TweakButton
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/instagram_ads/tweaks-panel.jsx", error: String((e && e.message) || e) }); }

// ui_kits/landing/Hero.jsx
try { (() => {
/* Landing-page hero for The Local SEO Challenge funnels (niche-skinnable). */
const LDS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button,
  Badge,
  Eyebrow,
  StarRating,
  LocalWordmark
} = LDS;
const Check = () => /*#__PURE__*/React.createElement("svg", {
  width: "26",
  height: "26",
  viewBox: "0 0 24 24",
  fill: "none",
  style: {
    flex: "none"
  }
}, /*#__PURE__*/React.createElement("circle", {
  cx: "12",
  cy: "12",
  r: "11",
  fill: "var(--success)"
}), /*#__PURE__*/React.createElement("path", {
  d: "M7 12.5l3.2 3.2L17 9",
  stroke: "#fff",
  strokeWidth: "2.4",
  strokeLinecap: "round",
  strokeLinejoin: "round"
}));
function LandingHero({
  niche
}) {
  const benefits = ["Rank higher on Google Maps", "Get more calls, bookings & reviews", "Turn local searches into customers"];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--white)",
      fontFamily: "var(--font-body)"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      maxWidth: 1180,
      margin: "0 auto",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "22px 32px"
    }
  }, /*#__PURE__*/React.createElement(LocalWordmark, {
    variant: "dark",
    size: 26,
    showChallenge: false,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 32
    }
  }, ["How It Works", "Results", "FAQ"].map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 600,
      fontSize: 14,
      color: "var(--text-body)",
      textDecoration: "none"
    }
  }, l)), /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "sm",
    as: "a",
    href: "#"
  }, "Join Challenge"))), /*#__PURE__*/React.createElement("section", {
    style: {
      maxWidth: 1180,
      margin: "0 auto",
      padding: "24px 32px 72px",
      display: "grid",
      gridTemplateColumns: "1.05fr 0.95fr",
      gap: 56,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, niche.name), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 52,
      lineHeight: 1.04,
      letterSpacing: "-0.02em",
      color: "var(--ink)",
      margin: "16px 0 0",
      textWrap: "balance"
    }
  }, niche.headline), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 19,
      lineHeight: 1.5,
      color: "var(--text-body)",
      margin: "20px 0 0",
      maxWidth: 520
    }
  }, "A step-by-step, 5-day challenge. ", niche.promise), /*#__PURE__*/React.createElement("ul", {
    style: {
      listStyle: "none",
      padding: 0,
      margin: "28px 0 0",
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, benefits.map(b => /*#__PURE__*/React.createElement("li", {
    key: b,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      fontSize: 17,
      fontWeight: 500,
      color: "var(--text-strong)"
    }
  }, /*#__PURE__*/React.createElement(Check, null), " ", b))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 18,
      marginTop: 32,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true,
    as: "a",
    href: "#"
  }, "Join The 5-Day Challenge"), /*#__PURE__*/React.createElement(Badge, {
    tone: "red",
    appearance: "soft"
  }, "Limited spots \u2014 save your seat")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 14,
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, ["#6156c4", "#22c55e", "#2563eb", "#ef4444", "#fbbc05"].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 38,
      height: 38,
      borderRadius: "50%",
      background: c,
      border: "2px solid #fff",
      marginLeft: i ? -10 : 0
    }
  }))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(StarRating, {
    rating: 4.9,
    size: 16,
    showValue: false
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      marginTop: 2
    }
  }, "Trusted by local business owners")))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: "4 / 5",
      borderRadius: "var(--radius-xl)",
      overflow: "hidden",
      background: "linear-gradient(180deg,#eef0f4,#dfe3ea)",
      border: "1px solid var(--line)",
      boxShadow: "var(--shadow-lg)",
      display: "grid",
      placeItems: "center",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-muted)"
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "44",
    height: "44",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.6",
    style: {
      margin: "0 auto 10px"
    }
  }, /*#__PURE__*/React.createElement("path", {
    d: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "13",
    r: "4"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 14,
      textTransform: "uppercase",
      letterSpacing: ".06em"
    }
  }, "Business owner photo"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      marginTop: 4
    }
  }, "Drop a real photo of the ", niche.trade.toLowerCase(), " here"))), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      left: -22,
      bottom: 28,
      background: "var(--white)",
      borderRadius: "var(--radius-lg)",
      boxShadow: "var(--shadow-md)",
      padding: "14px 18px",
      border: "1px solid var(--line)",
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 42,
      height: 42,
      borderRadius: "var(--radius-sm)",
      background: "var(--success)",
      color: "#fff",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 20
    }
  }, "\u2191"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 22,
      color: "var(--ink)",
      lineHeight: 1
    }
  }, "+38%"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-muted)"
    }
  }, "calls in 28 days"))))));
}
window.LSC_LandingHero = LandingHero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/landing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/meta_ads/ads.jsx
try { (() => {
/* Meta ad creatives for The Local SEO Challenge.
   1080×1080 canvases composing the design-system primitives.
   Mostly white-background with an ink logo band; one dark hero. */

const DS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button,
  Badge,
  Eyebrow,
  VisibilityGauge,
  ScoreTile,
  StatCard,
  StarRating,
  LocalWordmark
} = DS;

/* ---- inline glyphs (real-UI look) ---- */
const Icon = {
  phone: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z"
  })),
  globe: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z"
  })),
  pin: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "26",
    height: "26",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "10",
    r: "3"
  })),
  trophy: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "30",
    height: "30",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6M18 9h1.5a2.5 2.5 0 0 0 0-5H18M4 22h16M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22M18 2H6v7a6 6 0 0 0 12 0V2z"
  })),
  search: (c = "currentColor") => /*#__PURE__*/React.createElement("svg", {
    width: "24",
    height: "24",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: c,
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.3-4.3"
  }))
};

/* ===== Shared 1080 frame with logo band ===== */
function AdFrame({
  theme = "light",
  children,
  band = true
}) {
  const dark = theme === "dark";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: 1080,
      height: 1080,
      position: "relative",
      overflow: "hidden",
      background: dark ? "var(--ink)" : "var(--white)",
      fontFamily: "var(--font-body)",
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      padding: "64px 70px 24px",
      minHeight: 0
    }
  }, children), band && /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--ink)",
      height: 150,
      flex: "none",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 70px",
      borderTop: dark ? "1px solid rgba(255,255,255,.08)" : "none"
    }
  }, /*#__PURE__*/React.createElement(LocalWordmark, {
    variant: "light",
    size: 34,
    showChallenge: false,
    style: {
      textAlign: "left"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontStyle: "italic",
      fontWeight: 600,
      fontSize: 18,
      color: "rgba(255,255,255,.7)"
    }
  }, "Presented by"), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/newwave-logo-dark.png",
    alt: "New Wave Digital Marketing",
    style: {
      height: 60
    }
  }))));
}
const H = ({
  children,
  size = 76,
  color = "var(--ink)",
  style
}) => /*#__PURE__*/React.createElement("h1", {
  style: {
    fontFamily: "var(--font-display)",
    fontWeight: 800,
    fontSize: size,
    lineHeight: 1.02,
    letterSpacing: "-0.02em",
    textTransform: "uppercase",
    color,
    margin: 0,
    textWrap: "balance",
    ...style
  }
}, children);
const hot = c => /*#__PURE__*/React.createElement("span", {
  style: {
    color: c
  }
}, c ? undefined : null);

/* ===== 1. HERO — "Not showing up in Google?" (uses the real screenshot mock) ===== */
function HeroAd({
  niche
}) {
  return /*#__PURE__*/React.createElement(AdFrame, {
    theme: "light",
    band: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, niche.name), /*#__PURE__*/React.createElement(H, {
    size: 82,
    color: "var(--google-blue)",
    style: {
      marginTop: 18
    }
  }, "Not Showing Up", /*#__PURE__*/React.createElement("br", null), "In Google?")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "grid",
      placeItems: "center",
      margin: "10px 0"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/google-maps-laptop-mock.png",
    alt: "Google Maps result",
    style: {
      width: "100%",
      maxWidth: 880,
      filter: "drop-shadow(var(--shadow-float))"
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 36,
      color: "var(--ink)"
    }
  }, "Fix your Google ranking with ", /*#__PURE__*/React.createElement(LocalWordmark, {
    variant: "dark",
    size: 36,
    showChallenge: false,
    style: {
      display: "inline-block",
      verticalAlign: "middle"
    }
  }), ".")));
}

/* ===== 2. AUDIT — "How visible is your business on Google?" ===== */
function AuditAd({
  niche
}) {
  return /*#__PURE__*/React.createElement(AdFrame, {
    theme: "light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, niche.name), /*#__PURE__*/React.createElement(H, {
    size: 74,
    style: {
      marginTop: 18
    }
  }, "How Visible Is Your Business ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "On Google?"))), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      gap: 30
    }
  }, /*#__PURE__*/React.createElement(VisibilityGauge, {
    score: 38,
    size: 420,
    caption: ""
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 18
    }
  }, /*#__PURE__*/React.createElement(ScoreTile, {
    value: 42,
    label: "Reviews"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: 22,
    label: "Photos"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: 35,
    label: "Rankings"
  }), /*#__PURE__*/React.createElement(ScoreTile, {
    value: 51,
    label: "Website"
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      margin: "8px 0 18px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true
  }, "See How To Improve")));
}

/* ===== 3. INSIGHTS — "Most business owners never look at this." ===== */
function InsightsAd({
  niche
}) {
  return /*#__PURE__*/React.createElement(AdFrame, {
    theme: "light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, niche.name), /*#__PURE__*/React.createElement(H, {
    size: 70,
    style: {
      marginTop: 18
    }
  }, "Most Business Owners ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--google-red)"
    }
  }, "Never"), " Look At This."), /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 30,
      color: "var(--text-body)",
      margin: "18px 0 0",
      fontWeight: 500
    }
  }, "This is where you'll find your next customers.")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "100%",
      background: "var(--surface-card)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-lg)",
      padding: 40
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: 24
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 26,
      color: "var(--ink)"
    }
  }, "Business Profile Insights"), /*#__PURE__*/React.createElement(Badge, {
    tone: "navy"
  }, "Last 28 days")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    icon: Icon.phone("#fff"),
    label: "Calls",
    value: "1,247",
    delta: "38%",
    iconBg: "var(--success)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: Icon.globe("#fff"),
    label: "Website clicks",
    value: "892",
    delta: "27%",
    iconBg: "var(--info)"
  }), /*#__PURE__*/React.createElement(StatCard, {
    icon: Icon.pin("#fff"),
    label: "Direction requests",
    value: "653",
    delta: "21%",
    iconBg: "var(--gold)"
  })))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      margin: "10px 0 18px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true
  }, "Get More Of These")));
}

/* ===== 4. REVIEW GAP — "Which business would you choose?" ===== */
function GapCard({
  titleTone,
  title,
  rating,
  count,
  accent
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: `2px solid ${accent}`,
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-md)",
      padding: "34px 40px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 22,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: titleTone
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 16,
      transform: "scale(1.6)"
    }
  }, /*#__PURE__*/React.createElement(StarRating, {
    rating: rating,
    size: 26,
    showValue: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 26,
      fontSize: 22,
      color: "var(--text-muted)"
    }
  }, count, " Reviews"));
}
function ReviewGapAd({
  niche
}) {
  return /*#__PURE__*/React.createElement(AdFrame, {
    theme: "light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, niche.name), /*#__PURE__*/React.createElement(H, {
    size: 74,
    style: {
      marginTop: 18
    }
  }, "Which Business Would ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "You"), " Choose?")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 30
    }
  }, /*#__PURE__*/React.createElement(GapCard, {
    title: "Their Business",
    titleTone: "var(--success-700)",
    rating: 4.9,
    count: 420,
    accent: "var(--success)"
  }), /*#__PURE__*/React.createElement(GapCard, {
    title: "Your Business",
    titleTone: "var(--danger-700)",
    rating: 3.2,
    count: 22,
    accent: "var(--danger)"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 34,
      color: "var(--ink)",
      textTransform: "uppercase"
    }
  }, "More reviews = ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "more customers"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      margin: "8px 0 18px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true
  }, "Close The Gap")));
}

/* ===== 5. CHALLENGE — leaderboard "Can you outrank your competitors?" ===== */
function LbRow({
  rank,
  name,
  rating,
  you
}) {
  const medal = rank === 1 ? "var(--gold)" : rank === 2 ? "#c7ccd4" : "#d8a36b";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 20,
      background: you ? "var(--success)" : "var(--surface-card)",
      color: you ? "#fff" : "var(--ink)",
      border: you ? "none" : "1px solid var(--line)",
      borderRadius: "var(--radius-md)",
      padding: "20px 26px",
      boxShadow: "var(--shadow-xs)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      flex: "none",
      borderRadius: "50%",
      background: you ? "rgba(255,255,255,.25)" : medal,
      color: you ? "#fff" : "var(--ink)",
      display: "grid",
      placeItems: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 22
    }
  }, rank), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 26
    }
  }, name), you ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 28
    }
  }, "???") : /*#__PURE__*/React.createElement(StarRating, {
    rating: rating,
    size: 22,
    showValue: true
  }));
}
function ChallengeAd({
  niche
}) {
  return /*#__PURE__*/React.createElement(AdFrame, {
    theme: "light"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--brand-purple)"
  }, niche.name), /*#__PURE__*/React.createElement(H, {
    size: 72,
    style: {
      marginTop: 18
    }
  }, "Can You ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--gold-600)"
    }
  }, "Outrank"), " Your Competitors?")), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement(LbRow, {
    rank: 1,
    name: "Your Business",
    you: true
  }), /*#__PURE__*/React.createElement(LbRow, {
    rank: 2,
    name: "Competitor",
    rating: 4.9
  }), /*#__PURE__*/React.createElement(LbRow, {
    rank: 3,
    name: "Competitor",
    rating: 4.7
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginTop: 8,
      color: "var(--text-body)",
      fontSize: 26,
      fontWeight: 500
    }
  }, "Join the 5-Day Challenge. ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--danger)",
      fontWeight: 700
    }
  }, "Spots are limited."))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      placeItems: "center",
      margin: "8px 0 18px"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "gold",
    size: "lg",
    arrow: true
  }, "Accept The Challenge")));
}
window.LSC_ADS = [{
  id: "hero",
  label: "Hero",
  Component: HeroAd
}, {
  id: "audit",
  label: "Audit",
  Component: AuditAd
}, {
  id: "insights",
  label: "GBP Insights",
  Component: InsightsAd
}, {
  id: "reviewgap",
  label: "Review Gap",
  Component: ReviewGapAd
}, {
  id: "challenge",
  label: "Challenge",
  Component: ChallengeAd
}];
window.LSC_AD_ICON = Icon;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/meta_ads/ads.jsx", error: String((e && e.message) || e) }); }

// ui_kits/meta_ads/niches.js
try { (() => {
/* Shared niche data for The Local SEO Challenge funnels.
   One challenge, six industry skins — only the wrapper changes. */
window.LSC_NICHES = [{
  id: "trades",
  label: "Trades",
  name: "The Trades Growth Challenge",
  headline: "Generate More Calls & Quote Requests From Google",
  promise: "Learn how to increase your visibility when local customers need your services.",
  targets: ["Plumbers", "Electricians", "Builders", "Concreters", "Locksmiths"],
  search: "plumber near me",
  business: "Flow Right Plumbing",
  trade: "Plumber",
  suburb: "Mermaid Waters QLD"
}, {
  id: "dentist",
  label: "Dentists",
  name: "The Dentist Growth Challenge",
  headline: "Get More High-Value Patients From Google",
  promise: "Learn the Google Maps and local SEO system used to help dentists attract more patient enquiries.",
  targets: ["Dentists", "Orthodontists", "Dental Clinics"],
  search: "dentist near me",
  business: "Coastline Dental",
  trade: "Dentist",
  suburb: "Broadbeach QLD"
}, {
  id: "healthcare",
  label: "Healthcare",
  name: "The Healthcare Growth Challenge",
  headline: "Get More Patients From Google",
  promise: "Improve your Google visibility and attract more local patient bookings.",
  targets: ["GPs", "Physios", "Chiropractors", "Podiatrists", "Allied Health"],
  search: "physio near me",
  business: "Bayside Physio",
  trade: "Physiotherapist",
  suburb: "Robina QLD"
}, {
  id: "salon",
  label: "Salons",
  name: "The Salon Growth Challenge",
  headline: "Become the Most Visible Salon In Your Area",
  promise: "Get found more often on Google and attract more appointment bookings.",
  targets: ["Hairdressers", "Barbers", "Beauty Clinics", "Nail Salons"],
  search: "hair salon near me",
  business: "Luxe Hair Studio",
  trade: "Hair Salon",
  suburb: "Burleigh Heads QLD"
}, {
  id: "fitness",
  label: "Fitness",
  name: "The Fitness Studio Growth Challenge",
  headline: "Get More Membership Enquiries From Google",
  promise: "Increase your local visibility and attract more prospective members.",
  targets: ["Gyms", "Pilates", "Yoga", "PT Studios"],
  search: "gym near me",
  business: "Peak Fitness Studio",
  trade: "Gym",
  suburb: "Southport QLD"
}, {
  id: "automotive",
  label: "Automotive",
  name: "The Automotive Growth Challenge",
  headline: "Generate More Local Customers From Google",
  promise: "Learn how to rank higher and attract more local vehicle owners.",
  targets: ["Mechanics", "Auto Electricians", "Detailers", "Tyre Shops", "Service Centres"],
  search: "mechanic near me",
  business: "Coast Auto Care",
  trade: "Mechanic",
  suburb: "Nerang QLD"
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/meta_ads/niches.js", error: String((e && e.message) || e) }); }

__ds_ns.LocalWordmark = __ds_scope.LocalWordmark;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.ScoreTile = __ds_scope.ScoreTile;

__ds_ns.StarRating = __ds_scope.StarRating;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.VisibilityGauge = __ds_scope.VisibilityGauge;

})();
