/* @ds-bundle: {"format":4,"namespace":"LocalSEOChallengeDesignSystem_1ca9c6","components":[{"name":"LocalWordmark","sourcePath":"components/brand/LocalWordmark.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"ScoreTile","sourcePath":"components/data/ScoreTile.jsx"},{"name":"StarRating","sourcePath":"components/data/StarRating.jsx"},{"name":"StatCard","sourcePath":"components/data/StatCard.jsx"},{"name":"VisibilityGauge","sourcePath":"components/data/VisibilityGauge.jsx"}],"sourceHashes":{"components/brand/LocalWordmark.jsx":"345f0fb40744","components/core/Badge.jsx":"522bb2482430","components/core/Button.jsx":"4c9dfd3a682a","components/core/Card.jsx":"225853521dc3","components/core/Eyebrow.jsx":"24fbaa4eab5d","components/data/ScoreTile.jsx":"9eb9e59ce0dc","components/data/StarRating.jsx":"092abc443d54","components/data/StatCard.jsx":"2292272493d5","components/data/VisibilityGauge.jsx":"2a5031c8a51a","ui_kits/salon_funnel/SalonBottom.jsx":"0c304956a464","ui_kits/salon_funnel/SalonTop.jsx":"6547cdc0a6c9"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.LocalSEOChallengeDesignSystem_1ca9c6 = window.LocalSEOChallengeDesignSystem_1ca9c6 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/LocalWordmark.jsx
try { (() => {
/* Local SEO Challenge — LocalWordmark */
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
/* Local SEO Challenge — Badge */
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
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
/* Local SEO Challenge — Button */
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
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
/* Local SEO Challenge — Card */
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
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
/* Local SEO Challenge — Eyebrow */
function _extends() {
  return _extends = Object.assign ? Object.assign.bind() : function (n) {
    for (var e = 1; e < arguments.length; e++) {
      var t = arguments[e];
      for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]);
    }
    return n;
  }, _extends.apply(null, arguments);
}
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
/* Local SEO Challenge — ScoreTile */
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
/* Local SEO Challenge — StarRating */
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
/* Local SEO Challenge — StatCard */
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
/* Local SEO Challenge — VisibilityGauge */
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

// ui_kits/salon_funnel/SalonBottom.jsx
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
    src: window.__resources && window.__resources.newwaveLogo || "../../assets/newwave-logo.png",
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
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/salon_funnel/SalonBottom.jsx", error: String((e && e.message) || e) }); }

// ui_kits/salon_funnel/SalonTop.jsx
try { (() => {
/* The Salon Growth Challenge — funnel kit: shared layout helpers, icons,
   and the top sections. Composes Local SEO Challenge design-system primitives. */

const FDS = window.LocalSEOChallengeDesignSystem_1ca9c6;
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
    src: window.__resources && window.__resources.salonOwner || "../../assets/salon-owner-hero.png",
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
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/salon_funnel/SalonTop.jsx", error: String((e && e.message) || e) }); }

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
