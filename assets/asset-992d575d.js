/* The Local SEO Challenge — universal "Accept The Challenge" page.
   Shared layout helpers, icon set, and design-system bindings.
   Niche-agnostic: routes salon / mechanic / dentist / trades / fitness / healthcare
   visitors to one final conversion page. */

const CDS = window.LocalSEOChallengeDesignSystem_064433;
const {
  Button, Badge, Eyebrow, Card, VisibilityGauge, ScoreTile, StatCard, StarRating, LocalWordmark,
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
  check: (c = "var(--success)") => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="11" fill={c} /><path d="M7 12.4l3.2 3.2L17 9" stroke="#fff" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" /></svg>,
  x: (c = "var(--danger)") => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="11" fill="none" stroke={c} strokeWidth="2" /><path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke={c} strokeWidth="2.2" strokeLinecap="round" /></svg>,
  dot: (c) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" style={{ flex: "none" }}><circle cx="12" cy="12" r="5" fill={c} /></svg>,
  play: () => <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>,
  phone: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" /></svg>,
  globe: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><path d="M2 12h20M12 2a15 15 0 0 1 0 20 15 15 0 0 1 0-20z" /></svg>,
  pin: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></svg>,
  star: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill={c}><path d="M12 2l2.9 6.2 6.8.9-5 4.7 1.3 6.7L12 17.8 5.9 21.2 7.2 14.5 2.2 9.8l6.8-.9L12 2z" /></svg>,
  search: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>,
  shield: (c = "var(--gold)") => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>,
  mail: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="2.5" y="4.5" width="19" height="15" rx="2.5" /><path d="M3 6l9 6 9-6" /></svg>,
  lock: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="4.5" y="10.5" width="15" height="10" rx="2.5" /><path d="M8 10.5V7a4 4 0 0 1 8 0v3.5" /></svg>,
  calendar: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><rect x="3.5" y="5" width="17" height="16" rx="2.5" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></svg>,
  clock: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3.5 2" /></svg>,
  target: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="5" /><circle cx="12" cy="12" r="1.4" fill={c} stroke="none" /></svg>,
  chart: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></svg>,
  trophy: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0V4z" /><path d="M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3M9 19h6M10 19v-3M14 19v-3" /></svg>,
  zap: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill={c}><path d="M13 2L4.5 13.5H11l-1 8.5L19.5 10H13l1-8z" /></svg>,
  doc: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" /><path d="M14 3v5h5M8.5 13h7M8.5 16.5h7" /></svg>,
  users: (c = "#fff") => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><circle cx="9" cy="8" r="3.2" /><path d="M3.5 20a5.5 5.5 0 0 1 11 0" /><path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 20a5.5 5.5 0 0 0-3-4.9" /></svg>,
};

/* ---------------- layout primitives ---------------- */
function Section({ bg = "white", children, id, py = 88, style }) {
  const map = { white: "var(--white)", paper: "var(--surface-subtle)", ink: "var(--ink)", ink2: "var(--ink-900)" };
  const mob = useIsMobile();
  return <section id={id} style={{ background: map[bg], padding: mob ? `${Math.round(py * 0.64)}px 20px` : `${py}px 32px`, ...style }}>{children}</section>;
}
function Wrap({ children, narrow, style }) {
  return <div style={{ maxWidth: narrow ? 880 : 1120, margin: "0 auto", ...style }}>{children}</div>;
}
function Head({ eyebrow, title, intro, center = true, dark = false, maxIntro = 700, highlight }) {
  const mob = useIsMobile();
  return (
    <div style={{ textAlign: center ? "center" : "left", maxWidth: center ? 900 : "none", margin: center ? "0 auto" : 0 }}>
      {eyebrow && <Eyebrow color={dark ? "var(--gold)" : "var(--brand-purple)"}>{eyebrow}</Eyebrow>}
      <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(26px, 5vw, 40px)", lineHeight: 1.1, letterSpacing: "-0.02em", color: dark ? "#fff" : "var(--ink)", margin: "14px 0 0", textWrap: "balance" }}>{title}</h2>
      {intro && <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(16px, 2.2vw, 18px)", lineHeight: 1.6, color: dark ? "rgba(255,255,255,.72)" : "var(--text-body)", margin: `18px ${center ? "auto" : "0"} 0`, maxWidth: maxIntro }}>{intro}</p>}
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

window.LSCChallengeKit = { CDS, I, Section, Wrap, Head, Bullet, useIsMobile };
