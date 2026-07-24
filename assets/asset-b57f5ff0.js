/* Generic Funnel Landing Page — industry-agnostic Local SEO Challenge funnel.
   A de-niched sibling of the Salon Growth Challenge kit: same brand system and
   composition, generic copy that reads clean for any local service business.
   Route any niche here as a testing ground before building a niched page. */

/* DS primitives are read lazily (after _ds_bundle.js loads) via ds(). */
const GF_NS = "LocalSEOChallengeDesignSystem_1ca9c6";
function ds() { return window[GF_NS] || {}; }

/* Point every CTA here. Swap per-niche if needed. */
const CTA_HREF = "https://thelocalseochallenge.com/challenge-info";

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

/* ---------------- icons (clean 2.2px stroke set) ---------------- */
const Ico = {
  check: (c = "var(--success)") => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="11" fill={c} /><path d="M7 12.4l3.2 3.2L17 9" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  x: (c = "var(--danger)") => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="11" fill="none" stroke={c} strokeWidth="2" /><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke={c} strokeWidth="2.2" strokeLinecap="round" /></svg>,
  dot: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="5" fill={c} /></svg>,
  play: () => <svg width="34" height="34" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>,
  phone: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
  globe: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" /></svg>,
  pin: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>,
  eye: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" /><circle cx="12" cy="12" r="3" /></svg>,
  star: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill={c}><path d="M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21.2 7.2 14.5 2.2 9.8l6.8-.9L12 2z" /></svg>,
  search: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>,
  shield: (c = "var(--gold)") => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>,
  store: (c = "var(--brand-purple)") => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l1.5-5h15L21 9M4 9v10a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9M3 9h18M9 20v-6h6v6" /></svg>,
};

/* ---------------- layout helpers ---------------- */
function Section({ bg = "white", children, id, py = 88 }) {
  const map = { white: "var(--white)", paper: "var(--surface-subtle)", ink: "var(--ink)" };
  const mob = useIsMobile();
  return <section id={id} style={{ background: map[bg], padding: mob ? `${Math.round(py * 0.64)}px 20px` : `${py}px 32px` }}>{children}</section>;
}
function Wrap({ children, narrow, style }) {
  return <div style={{ maxWidth: narrow ? 880 : 1120, margin: "0 auto", ...style }}>{children}</div>;
}
function Head({ eyebrow, title, intro, center = true, dark = false, maxIntro = 680 }) {
  const { Eyebrow } = ds();
  const mob = useIsMobile();
  return (
    <div style={{ textAlign: center ? "center" : "left", maxWidth: center ? 900 : "none", margin: center ? "0 auto" : 0 }}>
      {eyebrow && <Eyebrow color={dark ? "var(--gold)" : "var(--brand-purple)"}>{eyebrow}</Eyebrow>}
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: mob ? 28 : 40, lineHeight: 1.1, letterSpacing: "-0.02em", color: dark ? "#fff" : "var(--ink)", margin: "14px 0 0", textWrap: "balance" }}>{title}</h2>
      {intro && <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: dark ? "rgba(255,255,255,.72)" : "var(--text-body)", margin: `18px ${center ? "auto" : "0"} 0`, maxWidth: maxIntro }}>{intro}</p>}
    </div>
  );
}
function Bullet({ icon, children }) {
  return (
    <li style={{ display: "flex", alignItems: "flex-start", gap: 12, fontFamily: "var(--font-body)", fontSize: 16.5, lineHeight: 1.45, color: "var(--text-strong)" }}>
      <span style={{ marginTop: 1 }}>{icon}</span><span>{children}</span>
    </li>
  );
}
/* Neutral drop-in image placeholder (swap per niche). */
function ImagePlaceholder({ label, style }) {
  return (
    <div style={{ display: "grid", placeItems: "center", background: "repeating-linear-gradient(135deg, #efe9f4 0 14px, #e7dfef 14px 28px)", border: "1px solid var(--line)", ...style }}>
      <span style={{ fontFamily: "var(--font-mono, ui-monospace, Menlo, monospace)", fontSize: 12.5, letterSpacing: ".04em", color: "var(--slate-500, #6b7280)", background: "rgba(255,255,255,.72)", padding: "7px 12px", borderRadius: 6, textAlign: "center" }}>{label}</span>
    </div>
  );
}

/* ---------------- Google local-pack mock (hero visual) ---------------- */
/* Stylized, recognisable illustration of a Google local search result — used to
   show what ranking in the local pack looks like. Cycles the searched service. */
function GStars({ rating, size = 13 }) {
  const pct = Math.max(0, Math.min(100, (rating / 5) * 100));
  const row = (c) => [0, 1, 2, 3, 4].map((i) => (
    <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill={c} style={{ display: "block" }}>
      <path d="M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21.2 7.2 14.5 2.2 9.8l6.8-.9z" />
    </svg>
  ));
  return (
    <span style={{ position: "relative", display: "inline-flex" }}>
      <span style={{ display: "inline-flex", gap: 1 }}>{row("#dadce0")}</span>
      <span style={{ position: "absolute", inset: 0, display: "inline-flex", gap: 1, overflow: "hidden", width: pct + "%", whiteSpace: "nowrap" }}>{row("#fbbc05")}</span>
    </span>
  );
}

function ResultRow({ mine, name, rating, count, cat, meta, hours, hoursGood, quote, action }) {
  return (
    <div style={{ position: "relative", display: "flex", gap: 12, padding: mine ? "16px 16px 16px 14px" : "14px 8px", borderTop: mine ? "none" : "1px solid #ecedef", background: mine ? "linear-gradient(90deg, rgba(97,86,196,.09), rgba(97,86,196,.02))" : "transparent", borderRadius: mine ? 12 : 0, boxShadow: mine ? "inset 3px 0 0 var(--brand-purple)" : "none" }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontFamily: "arial, sans-serif", fontSize: 16, color: "#202124", fontWeight: mine ? 700 : 400, lineHeight: 1.2 }}>{name}</div>
        <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 4 }}>
          <span style={{ fontFamily: "arial, sans-serif", fontSize: 13, color: "#70757a" }}>{rating.toFixed(1)}</span>
          <GStars rating={rating} />
          <span style={{ fontFamily: "arial, sans-serif", fontSize: 13, color: "#70757a" }}>({count})</span>
          <span style={{ fontFamily: "arial, sans-serif", fontSize: 13, color: "#70757a" }}>· {cat}</span>
        </div>
        <div style={{ fontFamily: "arial, sans-serif", fontSize: 13, color: "#70757a", marginTop: 3 }}>{meta}</div>
        <div style={{ fontFamily: "arial, sans-serif", fontSize: 13, marginTop: 3, color: hoursGood ? "#1a8759" : "#d93025" }}>{hours}</div>
        <div style={{ fontFamily: "arial, sans-serif", fontSize: 13, color: "#5f6368", marginTop: 5, fontStyle: "italic", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>“{quote}”</div>
      </div>
      <div style={{ flex: "none", width: 58, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, paddingTop: 2 }}>
        <span style={{ width: 34, height: 34, borderRadius: "50%", background: "#e8f0fe", display: "grid", placeItems: "center" }}>
          {action === "Directions"
            ? <svg width="17" height="17" viewBox="0 0 24 24" fill="var(--google-blue)"><path d="M21.7 11.3l-9-9a1 1 0 0 0-1.4 0l-9 9a1 1 0 0 0 0 1.4l9 9a1 1 0 0 0 1.4 0l9-9a1 1 0 0 0 0-1.4zM14 14.5V12h-4v3H8v-4a1 1 0 0 1 1-1h5V7.5l3.5 3.5z" /></svg>
            : <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--google-blue)" strokeWidth="2"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" /></svg>}
        </span>
        <span style={{ fontFamily: "arial, sans-serif", fontSize: 11.5, color: "var(--google-blue)" }}>{action}</span>
      </div>
    </div>
  );
}

function GoogleResultMock({ mob }) {
  const services = ["Electrician", "Plumber", "Mechanic", "Gardener", "Handyman"];
  const reduce = (typeof window !== "undefined" && window.matchMedia) ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false;
  const [i, setI] = React.useState(0);
  React.useEffect(() => {
    if (reduce) return;
    const t = setInterval(() => setI((v) => (v + 1) % services.length), 2600);
    return () => clearInterval(t);
  }, [reduce]);
  const svc = services[i];
  const results = [
    { mine: true, name: "Your Business", rating: 4.9, count: 16, meta: "7+ yrs in business · Your City", hours: "Open 24 hours", hoursGood: true, quote: "Great communication, on time, quality workmanship.", action: "Website" },
    { name: "Across-Town Co.", rating: 5.0, count: 353, meta: "10+ yrs in business · Your City", hours: "Open 24 hours", hoursGood: true, quote: "Punctual, polite, explained the work clearly.", action: "Website" },
    { name: "Rival Services", rating: 4.8, count: 24, meta: "10+ yrs in business · Your City", hours: "Open · Closes 5pm", hoursGood: true, quote: "Professional, prompt and solved it, no questions.", action: "Directions" },
  ];
  const gLetters = [["G", "var(--google-blue)"], ["o", "var(--google-red)"], ["o", "var(--google-yellow)"], ["g", "var(--google-blue)"], ["l", "var(--google-green)"], ["e", "var(--google-red)"]];
  const searchIcon = (c, s = 18) => <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>;
  return (
    <React.Fragment>
      <style>{`@keyframes gfCaret{0%,49%{opacity:1}50%,100%{opacity:0}}@keyframes gfWord{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ background: "#fff", borderRadius: "var(--radius-xl)", boxShadow: "var(--shadow-float)", border: "1px solid var(--line)", overflow: "hidden" }}>
        {/* search bar */}
        <div style={{ padding: mob ? "16px 16px 10px" : "18px 20px 12px", display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
          <span style={{ fontFamily: "arial, sans-serif", fontSize: 22, fontWeight: 500, letterSpacing: "-1px" }}>{gLetters.map(([ch, c], k) => <span key={k} style={{ color: c }}>{ch}</span>)}</span>
          <div style={{ flex: 1, minWidth: 200, display: "flex", alignItems: "center", gap: 10, background: "#fff", border: "1px solid #dfe1e5", borderRadius: 24, padding: mob ? "9px 14px" : "11px 18px", boxShadow: "0 1px 6px rgba(32,33,36,.14)" }}>
            {searchIcon("#9aa0a6")}
            <span style={{ flex: 1, fontFamily: "arial, sans-serif", fontSize: mob ? 14.5 : 16, color: "#202124", whiteSpace: "nowrap", overflow: "hidden" }}>
              <span key={svc} style={{ display: "inline-block", animation: reduce ? "none" : "gfWord .45s ease" }}>{svc.toLowerCase()}</span> near me<span style={{ display: "inline-block", width: 1.5, height: "1.05em", background: "#4285f4", marginLeft: 2, verticalAlign: "-2px", animation: reduce ? "none" : "gfCaret 1.1s step-end infinite" }} />
            </span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M12 14a3 3 0 0 0 3-3V6a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3z" fill="#4285f4" /><path d="M17 11a5 5 0 0 1-10 0M12 16v4" stroke="#34a853" strokeWidth="2" strokeLinecap="round" fill="none" /></svg>
          </div>
        </div>
        {/* autocomplete dropdown */}
        <div style={{ borderTop: "1px solid #f1f3f4", padding: "6px 0 10px" }}>
          {services.map((s) => {
            const active = s === svc;
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", gap: 14, padding: mob ? "7px 18px" : "8px 24px", background: active ? "#f1f3f4" : "transparent" }}>
                {searchIcon("#9aa0a6", 15)}
                <span style={{ fontFamily: "arial, sans-serif", fontSize: mob ? 14 : 15, color: "#202124", fontWeight: active ? 600 : 400 }}>{s.toLowerCase()} near me</span>
              </div>
            );
          })}
        </div>
        {/* results + map */}
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1.5fr 1fr", borderTop: "1px solid #f1f3f4" }}>
          <div style={{ padding: mob ? "12px 12px" : "14px 16px", display: "flex", flexDirection: "column" }}>
            {results.map((r, k) => <ResultRow key={k} {...r} cat={svc} />)}
            <div style={{ textAlign: "center", marginTop: 8, paddingTop: 10, borderTop: "1px solid #ecedef", fontFamily: "arial, sans-serif", fontSize: 13, color: "var(--google-blue)" }}>More businesses →</div>
          </div>
          {/* map */}
          <div style={{ position: "relative", minHeight: mob ? 150 : "auto", background: "#e9efe6", overflow: "hidden", borderLeft: mob ? "none" : "1px solid #f1f3f4", borderTop: mob ? "1px solid #f1f3f4" : "none" }}>
            <div style={{ position: "absolute", right: -30, top: -20, width: 130, height: "80%", background: "#a9d8f0", transform: "rotate(14deg)", borderRadius: 24 }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "26%", background: "#d3e8cc" }} />
            <div style={{ position: "absolute", left: "-5%", top: "36%", width: "120%", height: 7, background: "#fdd663", transform: "rotate(-5deg)" }} />
            <div style={{ position: "absolute", left: "14%", top: "-10%", width: 5, height: "130%", background: "#fff", transform: "rotate(16deg)" }} />
            <div style={{ position: "absolute", left: 0, top: "62%", width: "120%", height: 4, background: "#fff", transform: "rotate(-9deg)" }} />
            <div style={{ position: "absolute", left: "40%", top: "34%" }}>
              <div style={{ position: "relative", width: 24, height: 24, background: "var(--google-red)", borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", boxShadow: "0 3px 7px rgba(0,0,0,.32)" }}>
                <div style={{ position: "absolute", left: 8, top: 8, width: 8, height: 8, background: "#fff", borderRadius: "50%" }} />
              </div>
            </div>
            {[["66%", "20%"], ["24%", "72%"]].map(([l, t], k) => (
              <div key={k} style={{ position: "absolute", left: l, top: t, width: 14, height: 14, background: "#9aa0a6", borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", opacity: .85 }} />
            ))}
          </div>
        </div>
      </div>
      {/* marker callout */}
      {!mob && (
        <div style={{ position: "absolute", top: 150, right: -18, transform: "rotate(-5deg)", pointerEvents: "none", textAlign: "center" }}>
          <div style={{ fontFamily: "var(--font-marker)", fontWeight: 700, fontSize: 30, lineHeight: .92, color: "var(--brand-purple)" }}>Local SEO<br />puts you here</div>
          <svg width="96" height="66" viewBox="0 0 96 66" fill="none" style={{ display: "block", marginTop: 2 }}>
            <path d="M86 6C72 30 44 40 10 44" stroke="var(--brand-purple)" strokeWidth="3" strokeLinecap="round" />
            <path d="M10 44l14-3M10 44l9 11" stroke="var(--brand-purple)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      )}
    </React.Fragment>
  );
}

/* ---------------- 1. NAV ---------------- */
function Nav() {
  const { Button, LocalWordmark } = ds();
  const links = [["How It Works", "how"], ["What's Included", "join"], ["Guarantee", "guarantee"], ["FAQ", "faq"]];
  const mob = useIsMobile();
  const go = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.pageYOffset - 72;
    try { window.scrollTo({ top: y, behavior: "smooth" }); }
    catch (_) { window.scrollTo(0, y); }
  };
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--line)" }}>
      <Wrap style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: mob ? "12px 20px" : "16px 32px" }}>
        <LocalWordmark variant="dark" size={mob ? 17 : 24} style={{ textAlign: "left" }} />
        <nav style={{ display: "flex", alignItems: "center", gap: mob ? 14 : 26 }}>
          {!mob && links.map(([l, id]) => <a key={l} href={"#" + id} onClick={(e) => go(e, id)} style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "var(--text-body)", textDecoration: "none", cursor: "pointer" }}>{l}</a>)}
          <a href="calculator.html" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--brand-purple)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--brand-purple)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="4" y="2" width="16" height="20" rx="2" /><path d="M8 6h8M8 10h2M12 10h2M16 10h0M8 14h2M12 14h2M16 14h0M8 18h6" /></svg>
            {mob ? "Calculator" : "Free Calculator"}
          </a>
          <Button variant="gold" size="sm" as="a" href={CTA_HREF} target="_blank" rel="noopener">{mob ? "Join" : "Join Challenge"}</Button>
        </nav>
      </Wrap>
    </header>
  );
}

/* ---------------- 2. HERO ---------------- */
function Hero() {
  const { Button, Eyebrow } = ds();
  const mob = useIsMobile();
  const bullets = [
    "Improve your Google Business Profile",
    "Show up for more local searches in your area",
    "Build trust with reviews, photos & profile optimisation",
    "Compare your visibility against nearby competitors",
    "Turn more Google searches into calls, enquiries & bookings",
  ];
  return (
    <Section bg="white" py={64}>
      <Wrap style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1.04fr 0.96fr", gap: mob ? 40 : 60, alignItems: "center" }}>
        <div>
          <Eyebrow color="var(--brand-purple)">The Local SEO Challenge</Eyebrow>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: mob ? 38 : 56, lineHeight: 1.04, letterSpacing: "-0.025em", color: "var(--ink)", margin: "16px 0 0", textWrap: "balance" }}>
            Get More Local Customers <span style={{ color: "var(--gold-600)" }}>From Google</span>
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.5, color: "var(--text-body)", margin: "20px 0 0", maxWidth: 520 }}>
            A practical DIY Google-visibility system for local service businesses that want more nearby customers finding and choosing them online.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "flex", flexDirection: "column", gap: 13 }}>
            {bullets.map((b) => <Bullet key={b} icon={Ico.check()}>{b}</Bullet>)}
          </ul>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30, flexWrap: "wrap" }}>
            <Button variant="gold" size="lg" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Join The Challenge</Button>
          </div>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", margin: "16px 0 0" }}>
            Built by a local SEO agency that helps real businesses grow through Google.
          </p>
        </div>

        <div style={{ position: "relative" }}>
          <GoogleResultMock mob={mob} />
          <div style={{ position: "absolute", left: mob ? 6 : -26, bottom: mob ? -16 : 26, background: "var(--white)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)", padding: "13px 17px", border: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 12, zIndex: 2 }}>
            <span style={{ width: 40, height: 40, borderRadius: "var(--radius-sm)", background: "var(--success)", color: "#fff", display: "grid", placeItems: "center" }}>{Ico.phone()}</span>
            <div><div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 21, color: "var(--ink)", lineHeight: 1 }}>+38%</div><div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-muted)" }}>enquiries in 28 days</div></div>
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 3. VIDEO ---------------- */
function VideoSection() {
  const { Button } = ds();
  return (
    <Section bg="ink" py={84}>
      <Wrap narrow style={{ textAlign: "center" }}>
        <Head dark eyebrow="Watch This First" title="Outrank Your Local Competitors On Google Maps" intro="See why Google visibility matters for local businesses, how nearby customers compare who to call, and what you can do to start improving your presence." />
        <div style={{ marginTop: 36, position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-float)", aspectRatio: "16 / 9", background: "#0a0f1a", border: "1px solid rgba(255,255,255,.08)" }}>
          <iframe title="Intro video" src="https://player.vimeo.com/video/997559047?h=a09102d32e" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} frameBorder="0" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" allowFullScreen></iframe>
        </div>
        <div style={{ marginTop: 32 }}><Button variant="gold" size="lg" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Yes, I Want More Customers From Google</Button></div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 4. PAIN ---------------- */
function PainSection() {
  const { Card } = ds();
  const visibility = [
    "Other businesses show above you on Google Maps",
    "You're not getting enough enquiries from Google",
    "Your Google profile doesn't show your best work",
    "Your reviews aren't growing consistently",
    "You rely too heavily on referrals and word of mouth",
    "You're not sure what actually affects local rankings",
  ];
  const conversion = [
    "People view your profile but don't get in touch",
    "Competitors have more reviews and better photos",
    "Your website doesn't convert enough visitors",
    "Your service pages aren't helping local search",
    "You don't know which Google metrics matter",
    "You want a simple system you can follow yourself",
  ];
  const Col = ({ tone, label, items }) => {
    const { Card } = ds();
    return (
      <Card style={{ flex: 1, padding: 34, borderTop: `4px solid ${tone}` }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: tone, marginBottom: 18 }}>{label}</div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
          {items.map((t) => <Bullet key={t} icon={Ico.x(tone)}>{t}</Bullet>)}
        </ul>
      </Card>
    );
  };
  const mobP = useIsMobile();
  return (
    <Section bg="paper">
      <Wrap>
        <Head eyebrow="Sound Familiar?" title="Be Honest… Does This Sound Like You?" intro="You might be excellent at what you do — but if nearby competitors look more visible and trustworthy on Google, they may be winning the customers before people ever find you." />
        <p style={{ textAlign: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "22px auto 0", maxWidth: 640 }}>
          Most local businesses don't have a quality problem. They have a <span style={{ color: "var(--danger)" }}>visibility problem.</span>
        </p>
        <div style={{ display: "flex", flexDirection: mobP ? "column" : "row", gap: 26, marginTop: 44, alignItems: "stretch" }}>
          <Col tone="var(--brand-purple)" label="Visibility Problems" items={visibility} />
          <Col tone="var(--danger)" label="Conversion Problems" items={conversion} />
        </div>
        <p style={{ textAlign: "center", fontFamily: "var(--font-body)", fontSize: 17, color: "var(--text-body)", margin: "36px auto 0", maxWidth: 720 }}>
          If any of that feels familiar, the Local SEO Challenge shows you what to improve, why it matters, and how to start making your business easier to find and easier to choose.
        </p>
      </Wrap>
    </Section>
  );
}

/* ---------------- 5. NOT SURE / FOR YOU ---------------- */
function ForYouSection() {
  const { Button } = ds();
  const mob = useIsMobile();
  const searches = ["Electrician near me", "Dentist near me", "Hair salon near me", "Plumber near me", "Gym near me", "Accountant near me", "Cafe near me"];
  return (
    <Section bg="white">
      <Wrap style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? 32 : 56, alignItems: "center" }}>
        <div>
          <Head center={false} eyebrow="Not Sure If This Is For You?" title="If People Are Searching, Your Google Should Be Winning The Job" intro="This is for local business owners who want a practical way to improve their visibility on Google. You don't need to become an SEO expert — you just need to understand the core pieces that help more nearby customers find you." />
          <div style={{ marginTop: 28 }}><Button variant="navy" size="md" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Show Me How It Works</Button></div>
        </div>
        <SearchCard searches={searches} />
      </Wrap>
    </Section>
  );
}
function SearchCard({ searches }) {
  const { Card } = ds();
  return (
    <Card style={{ padding: 30 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 18 }}>
        <span style={{ width: 36, height: 36, borderRadius: "var(--radius-sm)", background: "var(--google-blue)", display: "grid", placeItems: "center" }}>{Ico.search()}</span>
        <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, color: "var(--ink)" }}>People near you are searching…</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {searches.map((s) => (
          <div key={s} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", background: "var(--surface-subtle)", borderRadius: "var(--radius-pill)", fontFamily: "var(--font-body)", fontSize: 15.5, color: "var(--text-strong)" }}>
            <span style={{ opacity: .5 }}>{Ico.search("var(--slate-500)")}</span>{s}
          </div>
        ))}
      </div>
    </Card>
  );
}

/* ---------------- 6. AGENCY CREDIBILITY ---------------- */
function AgencySection() {
  const mob = useIsMobile();
  const gaps = ["Incomplete Google profiles", "Weak or inconsistent review systems", "Poor service descriptions", "Not enough quality photos", "Missing location signals", "Websites that don't support local search", "No clear tracking of calls, clicks or enquiries"];
  return (
    <Section bg="paper">
      <Wrap narrow>
        <Head eyebrow="Straight From The Agency" title="We Run A Local SEO Agency. Here's The Truth." intro="Most local businesses don't need more random marketing advice. They need a practical system for improving the parts of their Google presence that influence visibility, trust and enquiries. Reviewing local businesses every day, we see the same gaps again and again:" maxIntro={760} />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 14, margin: "36px 0 0" }}>
          {gaps.map((g) => (
            <div key={g} style={{ display: "flex", alignItems: "center", gap: 12, background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-md)", padding: "16px 18px", fontFamily: "var(--font-body)", fontSize: 15.5, color: "var(--text-strong)", boxShadow: "var(--shadow-xs)" }}>
              {Ico.x("var(--danger)")}{g}
            </div>
          ))}
        </div>
        <p style={{ textAlign: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "34px auto 0", maxWidth: 640 }}>
          You can do it yourself. <span style={{ color: "var(--text-muted)", fontWeight: 500, fontSize: 18 }}>Or, once you've gone through the challenge, decide you want help implementing it faster.</span>
        </p>
      </Wrap>
    </Section>
  );
}

/* ---------------- 7. STEP-BY-STEP SYSTEM ---------------- */
function SystemSection() {
  const { Card, Badge } = ds();
  const mob = useIsMobile();
  const steps = [
    { n: 1, verb: "Review", title: "Find Your Visibility Gaps", body: "Before improving anything, you need to know where the opportunities are. Review how your business appears on Google and compare it against nearby competitors.", items: ["Where you appear in local searches", "Which competitors show above you", "How your reviews & photos compare", "Whether your services are clearly listed", "Whether your location signals are strong enough", "Which gaps are costing you customers"] },
    { n: 2, verb: "Improve", title: "Improve Your Google Business Profile", body: "Your Google profile is often the first impression a potential customer has of your business. Improve the key parts so it looks more complete, trustworthy and relevant.", items: ["Business categories & services", "Descriptions & opening hours", "Booking / contact links & photos", "Service areas", "Profile completeness", "Trust signals"] },
    { n: 3, verb: "Build", title: "Build A Better Review System", body: "Reviews can influence who gets the job. Create a simple process for asking happy customers for reviews and building more trust over time.", items: ["A review request message", "A direct review link", "A follow-up process", "A review response framework", "A review tracking system", "A way to close the review gap"] },
    { n: 4, verb: "Review", title: "Make Your Website Support Enquiries", body: "Your website should help people choose you, not confuse them. Review whether it supports your Google visibility and converts visitors into enquiries.", items: ["Service pages & contact buttons", "Location signals & trust elements", "Proof, photos & case studies", "Customer testimonials", "Mobile experience", "Local SEO basics"] },
    { n: 5, verb: "Track", title: "Track The Numbers That Matter", body: "Most owners either don't check their Google metrics or don't know what they mean. Learn how to check whether your presence is improving.", items: ["Profile views", "Calls", "Website clicks", "Direction requests", "Search terms", "Review growth & enquiries"] },
    { n: 6, verb: "Plan", title: "Build Your Growth Plan", body: "By the end, you'll have a clearer plan for improving your Google presence and attracting more local customers over time. Simple and practical — not overwhelming.", items: ["A prioritised action list", "Your visibility baseline", "Ongoing review habits", "A repeatable monthly check", "Clear next steps", "A system you can keep using"] },
  ];
  return (
    <Section bg="white" id="how">
      <Wrap>
        <Head eyebrow="The System" title="The Step-By-Step Google Visibility System" intro="Not random SEO advice. A practical system for finding gaps, fixing weak points, and improving the signals that help local customers find and choose your business." />
        <div style={{ display: "flex", flexDirection: "column", gap: 22, marginTop: 48 }}>
          {steps.map((s, i) => (
            <Card key={s.n} style={{ padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: mob ? "1fr" : (i % 2 === 0 ? "320px 1fr" : "1fr 320px") }}>
              <div style={{ order: mob ? 0 : (i % 2 === 0 ? 0 : 1), background: "var(--ink)", color: "#fff", padding: "34px 32px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 54, color: "var(--gold)", lineHeight: 1 }}>{String(s.n).padStart(2, "0")}</span>
                  <Badge tone="purple" appearance="solid">Step {s.n}</Badge>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 24, margin: "16px 0 0", lineHeight: 1.12 }}>{s.title}</h3>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 14.5, lineHeight: 1.5, color: "rgba(255,255,255,.7)", margin: "12px 0 0" }}>{s.body}</p>
              </div>
              <div style={{ padding: "32px 34px" }}>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 16 }}>You'll {s.verb}:</div>
                <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 13 }}>
                  {s.items.map((it) => <Bullet key={it} icon={Ico.check()}>{it}</Bullet>)}
                </ul>
              </div>
            </Card>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 8. WHAT YOU GET ---------------- */
function IncludedSection() {
  const { Button } = ds();
  const mob = useIsMobile();
  const items = [
    "Local Google Visibility training", "Google Business Profile optimisation walkthrough",
    "Review generation templates", "Competitor visibility checklist",
    "Profile improvement checklist", "Website & contact page review guide",
    "Google metrics tracking guide", "Local Growth Action Plan",
    "Optional support & implementation pathway",
  ];
  return (
    <Section bg="paper" id="join">
      <Wrap>
        <Head eyebrow="Everything You Get" title="What's Included Inside The Local SEO Challenge" intro="When you join, you'll get the practical resources needed to review, improve and track your business's Google visibility." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr", gap: 16, margin: "44px 0 0" }}>
          {items.map((it, i) => (
            <div key={it} style={{ display: "flex", alignItems: "center", gap: 14, background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: "20px 22px", boxShadow: "var(--shadow-sm)" }}>
              <span style={{ width: 34, height: 34, flex: "none", borderRadius: "var(--radius-sm)", background: i === 8 ? "var(--brand-purple)" : "var(--ink)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14 }}>{i + 1}</span>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 15.5, color: "var(--text-strong)" }}>{it}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}><Button variant="gold" size="lg" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Join The Challenge</Button></div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 9. WHO / WHAT / WHY ---------------- */
function WhoWhatWhySection() {
  return (
    <Section bg="white">
      <Wrap narrow style={{ textAlign: "center" }}>
        <Head eyebrow="Who, What, Why…" title="Google Is Where People Are Ready To Buy" intro="Social media is great for showing your work. Referrals are powerful. But Google is where many people go when they're ready to find, compare and choose a local business." />
        <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--text-body)", margin: "22px auto 0", maxWidth: 680 }}>
          We're not here to turn you into an SEO technician. We're here to help you understand the core levers that influence local visibility — so you can make better decisions, take action, and know when it makes sense to get help.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 36, marginTop: 40, flexWrap: "wrap" }}>
          {[["Find", "Easier to find on Google"], ["Trust", "Easier to trust at a glance"], ["Choose", "Easier to choose & contact"]].map(([k, v]) => (
            <div key={k} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 30, color: "var(--brand-purple)" }}>{k}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14.5, color: "var(--text-muted)", marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 10. WHO THIS IS PERFECT FOR ---------------- */
function PerfectForSection() {
  const { Button } = ds();
  const mob = useIsMobile();
  const perfect = ["Trades & home services", "Health & medical clinics", "Beauty & personal care", "Fitness & wellness", "Professional services", "Hospitality & food", "Automotive & repair", "Solo & multi-location"];
  const useful = ["You want more enquiries from Google", "You're relying too heavily on referrals", "Competitors have more reviews than you", "Your Google profile needs improvement", "You want a DIY system before hiring an agency", "You're willing to take action, not just learn theory"];
  const notFor = ["You want instant results without action", "You don't serve local customers", "You won't improve profile, photos, reviews or website", "You only want someone to do everything for you", "You're looking for a magic SEO trick or loophole"];
  const Col = ({ accent, label, items, icon, glow }) => {
    const { Card } = ds();
    return (
      <Card style={{ flex: 1, padding: 30, borderTop: `4px solid ${accent}`, boxShadow: glow ? "var(--shadow-md)" : "var(--shadow-sm)" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: accent, marginBottom: 18 }}>{label}</div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
          {items.map((t) => <Bullet key={t} icon={icon}>{t}</Bullet>)}
        </ul>
      </Card>
    );
  };
  return (
    <Section bg="paper">
      <Wrap>
        <Head eyebrow="Is This You?" title="Who Is This Perfect For?" intro="For local business owners who know Google matters, but don't want to waste months guessing what to do next." />
        <div style={{ display: "flex", flexDirection: mob ? "column" : "row", gap: 22, marginTop: 44, alignItems: "stretch" }}>
          <Col accent="var(--brand-purple)" label="Perfect For" items={perfect} icon={Ico.store()} glow />
          <Col accent="var(--success-700)" label="Especially Useful If" items={useful} icon={Ico.check()} />
          <Col accent="var(--danger)" label="Not For You If" items={notFor} icon={Ico.x()} />
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}><Button variant="gold" size="lg" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Yes, I Want The System</Button></div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 11. GUARANTEE ---------------- */
function GuaranteeSection() {
  const { Card, Eyebrow } = ds();
  const mob = useIsMobile();
  const wins = ["More Business Profile views", "More calls", "More website clicks", "More direction requests", "More reviews", "Better profile completeness", "Stronger Google engagement", "Improved local visibility"];
  const reqs = ["Complete the challenge materials", "Implement the required action steps", "Submit before-and-after screenshots", "Track the agreed Google Business Profile metrics", "Follow the process within the required terms"];
  return (
    <Section bg="ink" id="guarantee">
      <Wrap>
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>{Ico.shield()}<Eyebrow color="var(--gold)">Our Promise</Eyebrow></div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: mob ? 38 : 56, color: "#fff", margin: "12px 0 0", letterSpacing: "-0.02em" }}>The <span style={{ color: "var(--gold)" }}>$1,000</span> Guarantee</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.72)", margin: "18px auto 0", maxWidth: 720 }}>
            Follow the system, take action and complete the required steps. If you do — and don't see a noticeable improvement in your agreed Google Business Profile metrics — you may be eligible for the guarantee.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 22, marginTop: 44 }}>
          <Card tone="dark" style={{ padding: 30, background: "var(--surface-dark-2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 18 }}>What Counts As Improvement</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              {wins.map((t) => <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontFamily: "var(--font-body)", fontSize: 14.5, color: "rgba(255,255,255,.86)" }}>{Ico.check("var(--success)")}<span>{t}</span></li>)}
            </ul>
          </Card>
          <Card tone="dark" style={{ padding: 30, background: "var(--surface-dark-2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 18 }}>To Qualify, You Must</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
              {reqs.map((t) => <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontFamily: "var(--font-body)", fontSize: 14.5, color: "rgba(255,255,255,.86)" }}>{Ico.dot("var(--gold)")}<span>{t}</span></li>)}
            </ul>
          </Card>
        </div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 13.5, lineHeight: 1.6, color: "rgba(255,255,255,.5)", margin: "28px auto 0", maxWidth: 760, textAlign: "center" }}>
          We can't guarantee specific rankings, enquiries, revenue or customer numbers — every location and market is different. But we can give you a practical system, clear steps and a measurable way to track improvement.
        </p>
      </Wrap>
    </Section>
  );
}

/* ---------------- 12. GOOGLE DATA WE CHECK ---------------- */
function GoogleDataSection() {
  const { Card, VisibilityGauge, ScoreTile } = ds();
  const mob = useIsMobile();
  const metrics = [
    { icon: Ico.eye, bg: "var(--brand-purple)", label: "Profile Views", val: "12.4k", delta: "31%", desc: "How many people are viewing your business on Google." },
    { icon: Ico.phone, bg: "var(--success)", label: "Calls", val: "1,247", delta: "38%", desc: "How often people call your business from your profile." },
    { icon: Ico.globe, bg: "var(--info)", label: "Website Clicks", val: "892", delta: "27%", desc: "People moving from Google to your website or contact page." },
    { icon: Ico.pin, bg: "var(--gold)", label: "Direction Requests", val: "653", delta: "21%", desc: "How many people request directions to your business." },
    { icon: Ico.star, bg: "var(--danger)", label: "Reviews", val: "+64", delta: "19%", desc: "Review growth builds trust and influences comparison." },
    { icon: Ico.search, bg: "var(--ink)", label: "Search Terms", val: "38", delta: "12%", desc: "The searches people use before finding your business." },
  ];
  return (
    <Section bg="white">
      <Wrap>
        <Head eyebrow="The Numbers" title="Google Business Profile Data We Like To Check" intro="Most owners are surprised by how much useful information already exists inside their Google Business Profile. Inside the challenge, you'll learn how to read the numbers that show whether your business is becoming more visible." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1.15fr 0.85fr", gap: 36, marginTop: 48, alignItems: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
            {metrics.map((m) => (
              <Card key={m.label} style={{ padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ width: 40, height: 40, borderRadius: "var(--radius-sm)", background: m.bg, display: "grid", placeItems: "center" }}>{m.icon("#fff")}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, color: "var(--success-700)" }}>↑ {m.delta}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, color: "var(--ink)", marginTop: 14, lineHeight: 1 }}>{m.val}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-muted)", marginTop: 4 }}>{m.label}</div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 13, lineHeight: 1.45, color: "var(--text-body)", margin: "10px 0 0" }}>{m.desc}</p>
              </Card>
            ))}
          </div>
          <Card style={{ padding: 34, textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-muted)" }}>Your Local Visibility Score</div>
            <div style={{ display: "grid", placeItems: "center", marginTop: 12 }}><VisibilityGauge score={48} size={260} caption="" /></div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 14.5, color: "var(--text-body)", margin: "8px 0 20px" }}>You're showing up — but leaving business on the table. Let's close the gap.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <ScoreTile value={42} label="Reviews" />
              <ScoreTile value={28} label="Photos" />
              <ScoreTile value={71} label="Website" />
            </div>
          </Card>
        </div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 13. RESULTS + REVIEW GAP ---------------- */
function ResultsSection() {
  const { Button, Card, StarRating } = ds();
  const mob = useIsMobile();
  const list = ["Google Business Profile optimisation", "Review generation", "Local search visibility", "Service & location signals", "Website conversion", "Trust-building assets", "Google metric tracking"];
  return (
    <Section bg="paper">
      <Wrap style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? 32 : 56, alignItems: "center" }}>
        <div>
          <Head center={false} eyebrow="Real Strategies. Real Results." title="The Practical Pieces That Help Businesses Get Found" intro="Based on local SEO strategies used with real businesses. No fluff. No confusing jargon. Just the pieces that move visibility." />
          <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
            {list.map((t) => <Bullet key={t} icon={Ico.check()}>{t}</Bullet>)}
          </ul>
          <div style={{ marginTop: 30 }}><Button variant="navy" size="md" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Improve My Visibility</Button></div>
        </div>
        <Card style={{ padding: 34 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-muted)", textAlign: "center" }}>Which business gets the customer?</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
            <div style={{ border: "2px solid var(--success)", borderRadius: "var(--radius-lg)", padding: "20px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--success-700)" }}>Optimised Business</div>
              <div style={{ marginTop: 12, transform: "scale(1.4)" }}><StarRating rating={4.9} size={24} /></div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", marginTop: 18 }}>420 reviews · ranks in the map pack</div>
            </div>
            <div style={{ border: "2px solid var(--danger)", borderRadius: "var(--radius-lg)", padding: "20px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--danger-700)" }}>Hidden Business</div>
              <div style={{ marginTop: 12, transform: "scale(1.4)" }}><StarRating rating={3.2} size={24} /></div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", marginTop: 18 }}>22 reviews · buried below the fold</div>
            </div>
          </div>
        </Card>
      </Wrap>
    </Section>
  );
}

/* ---------------- 14. SUPPORT ---------------- */
function SupportSection() {
  const { Button } = ds();
  const mob = useIsMobile();
  const support = ["Challenge training", "Worksheets", "Profile review checklist", "Google visibility scorecard", "Email support", "Group support", "Optional implementation help", "Option to book a strategy call"];
  return (
    <Section bg="white">
      <Wrap narrow style={{ textAlign: "center" }}>
        <Head eyebrow="You're Not Alone" title="Get Your Local SEO Support" intro="You don't have to figure it all out alone. Inside the challenge you'll get practical guidance, examples and templates — and depending on your option, support, implementation help or a strategy call with our team." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, 1fr)", gap: 14, margin: "40px 0 0" }}>
          {support.map((s) => (
            <div key={s} style={{ background: "var(--surface-subtle)", borderRadius: "var(--radius-lg)", padding: "18px 16px", fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 14, color: "var(--text-strong)", display: "flex", alignItems: "center", gap: 10, textAlign: "left" }}>
              {Ico.check()}<span>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36 }}><Button variant="gold" size="lg" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Join The Challenge</Button></div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 15. FAQ ---------------- */
function FAQSection() {
  const faqs = [
    ["Is this for my type of business?", "Yes. This is built for local, appointment- or enquiry-based service businesses — trades, clinics, beauty, fitness, professional services, hospitality and more. The positioning is designed to fit any local business."],
    ["Do I need SEO experience?", "No. This is built for business owners, not SEO experts. You'll learn the practical pieces that matter most without needing every technical detail."],
    ["Is this a course?", "It's more practical than a typical course. The goal isn't just to teach concepts — it's to help you review your current visibility, identify gaps, and start taking action."],
    ["Will this work if I already have a Google Business Profile?", "Yes. Most businesses already have a profile, but many aren't using it properly. The challenge helps you review and improve the one you already have."],
    ["Will this work if I'm a new business?", "Yes. New businesses can build their Google presence properly from the start; established ones can identify gaps and improve what's there."],
    ["Do you guarantee rankings?", "No. No ethical SEO provider should guarantee exact ranking positions. The goal is to improve the foundations that influence visibility, trust and enquiries."],
    ["Can your team do it for me?", "Yes. The challenge is a DIY system, but if you want help implementing the strategy, you may be able to book a call with our team."],
    ["What if I'm already ranking?", "Great. The challenge can still surface missed opportunities in your profile, reviews, services, website and conversion flow. Ranking is only one part of turning visibility into customers."],
    ["How long do I get access?", "You'll get access to the challenge materials so you can work through them at your own pace. (Use your actual access terms here.)"],
    ["Is this suitable for solo operators?", "Yes. It works for solo operators, small teams and larger businesses — the system is designed around local visibility, trust and enquiries, regardless of size."],
  ];
  const [open, setOpen] = React.useState(0);
  return (
    <Section bg="paper" id="faq">
      <Wrap narrow>
        <Head eyebrow="Questions" title="Frequently Asked Questions" />
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} style={{ background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: isOpen ? "var(--shadow-sm)" : "none" }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>
                  <span>{q}</span>
                  <span style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", background: isOpen ? "var(--brand-purple)" : "var(--surface-subtle)", color: isOpen ? "#fff" : "var(--text-muted)", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 18, transition: "all var(--dur-fast) var(--ease-out)" }}>{isOpen ? "–" : "+"}</span>
                </button>
                {isOpen && <p style={{ fontFamily: "var(--font-body)", fontSize: 15.5, lineHeight: 1.6, color: "var(--text-body)", margin: 0, padding: "0 24px 22px" }}>{a}</p>}
              </div>
            );
          })}
        </div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 16. FINAL CTA ---------------- */
function FinalCTA() {
  const { Button, Eyebrow } = ds();
  const mob = useIsMobile();
  return (
    <Section bg="ink">
      <Wrap narrow style={{ textAlign: "center" }}>
        <Eyebrow color="var(--gold)">Your Next Customer Is Searching</Eyebrow>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: mob ? 32 : 48, color: "#fff", margin: "14px 0 0", letterSpacing: "-0.02em", textWrap: "balance" }}>
          Ready To Get More Local Customers <span style={{ color: "var(--gold)" }}>From Google?</span>
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.72)", margin: "20px auto 0", maxWidth: 640 }}>
          Local customers are already searching. The question is whether they're finding and choosing your business. Learn the practical DIY system for improving your Google visibility and turning more local searches into enquiries.
        </p>
        <div style={{ marginTop: 32 }}><Button variant="gold" size="lg" arrow as="a" href={CTA_HREF} target="_blank" rel="noopener">Join The Challenge</Button></div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,.5)", marginTop: 16 }}>Start improving your Google visibility today.</p>
      </Wrap>
    </Section>
  );
}

/* ---------------- FOOTER ---------------- */
function FunnelFooter() {
  const { LocalWordmark } = ds();
  return (
    <footer style={{ background: "#070b14", padding: "44px 32px" }}>
      <Wrap style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
        <LocalWordmark variant="light" size={22} style={{ textAlign: "left" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 600, fontSize: 15, color: "rgba(255,255,255,.55)" }}>Presented by</span>
          <img src={(window.__resources && window.__resources.newwaveLogo) || "../../assets/newwave-logo.png"} alt="New Wave Digital Marketing" style={{ height: 40 }} />
        </div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,.4)" }}>© 2026 New Wave Digital Marketing. Results vary by market.</div>
      </Wrap>
    </footer>
  );
}

/* ---------------- ASSEMBLY ---------------- */
function GenericFunnel() {
  return (
    <div style={{ background: "var(--white)" }}>
      <Nav />
      <Hero />
      <VideoSection />
      <PainSection />
      <ForYouSection />
      <AgencySection />
      <SystemSection />
      <IncludedSection />
      <WhoWhatWhySection />
      <PerfectForSection />
      <GuaranteeSection />
      <GoogleDataSection />
      <ResultsSection />
      <SupportSection />
      <FAQSection />
      <FinalCTA />
      <FunnelFooter />
    </div>
  );
}

window.GenericFunnel = GenericFunnel;
if (typeof module !== "undefined") { module.exports = { GenericFunnel }; }
