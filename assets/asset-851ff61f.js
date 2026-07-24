/* The Salon Growth Challenge — funnel kit: shared layout helpers, icons,
   and the top sections. Composes Local SEO Challenge design-system primitives. */

const FDS = window.LocalSEOChallengeDesignSystem_064433;
const { Button, Badge, Eyebrow, Card, VisibilityGauge, ScoreTile, StatCard, StarRating, LocalWordmark } = FDS;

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
  cam: (c = "currentColor") => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="1.5"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" /><circle cx="12" cy="13" r="4" /></svg>,
  shield: (c = "var(--gold)") => <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /><path d="M9 12l2 2 4-4" /></svg>,
  scissors: (c = "var(--brand-purple)") => <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><path d="M20 4L8.12 15.88M14.47 14.48L20 20M8.12 8.12L12 12" /></svg>,
};

/* ---------------- layout ---------------- */
function Section({ bg = "white", children, id, py = 88 }) {
  const map = { white: "var(--white)", paper: "var(--surface-subtle)", ink: "var(--ink)" };
  const mob = useIsMobile();
  return <section id={id} style={{ background: map[bg], padding: mob ? `${Math.round(py * 0.64)}px 20px` : `${py}px 32px` }}>{children}</section>;
}
function Wrap({ children, narrow, style }) {
  return <div style={{ maxWidth: narrow ? 880 : 1120, margin: "0 auto", ...style }}>{children}</div>;
}
function Head({ eyebrow, title, intro, center = true, dark = false, accent, maxIntro = 680 }) {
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

/* ---------------- 1. NAV ---------------- */
function Nav() {
  const links = ["How It Works", "What's Included", "Guarantee", "FAQ"];
  const mob = useIsMobile();
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 20, background: "rgba(255,255,255,.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--line)" }}>
      <Wrap style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: mob ? "12px 20px" : "16px 32px" }}>
        <LocalWordmark variant="dark" size={mob ? 17 : 24} style={{ textAlign: "left" }} />
        <nav style={{ display: "flex", alignItems: "center", gap: 30 }}>
          {!mob && links.map((l) => <a key={l} href="#" style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "var(--text-body)", textDecoration: "none" }}>{l}</a>)}
          <Button variant="gold" size="sm" as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">{mob ? "Join" : "Join Challenge"}</Button>
        </nav>
      </Wrap>
    </header>
  );
}

/* ---------------- 2. HERO ---------------- */
function Hero() {
  const mob = useIsMobile();
  const bullets = [
    "Improve your Google Business Profile",
    "Show up for more local salon & beauty searches",
    "Build trust with reviews, photos & profile optimisation",
    "Compare your visibility against nearby competitors",
    "Turn more Google searches into bookings & enquiries",
  ];
  return (
    <Section bg="white" py={64}>
      <Wrap style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1.04fr 0.96fr", gap: mob ? 40 : 60, alignItems: "center" }}>
        <div>
          <Eyebrow color="var(--brand-purple)">The Salon Growth Challenge</Eyebrow>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: mob ? 38 : 56, lineHeight: 1.04, letterSpacing: "-0.025em", color: "var(--ink)", margin: "16px 0 0", textWrap: "balance" }}>
            Get More Salon Bookings <span style={{ color: "var(--gold-600)" }}>From Google</span>
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 19, lineHeight: 1.5, color: "var(--text-body)", margin: "20px 0 0", maxWidth: 520 }}>
            A practical DIY Google visibility system for salons, barbers and beauty businesses that want more local clients finding and choosing them online.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "flex", flexDirection: "column", gap: 13 }}>
            {bullets.map((b) => <Bullet key={b} icon={Ico.check()}>{b}</Bullet>)}
          </ul>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30, flexWrap: "wrap" }}>
            <Button variant="gold" size="lg" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Join The Salon Growth Challenge</Button>
          </div>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", margin: "16px 0 0" }}>
            Built by a local SEO agency that helps real businesses grow through Google.
          </p>
        </div>

        <div style={{ position: "relative" }}>
          <div style={{ aspectRatio: "4 / 5", borderRadius: "var(--radius-xl)", overflow: "hidden", background: "linear-gradient(180deg,#efe9f4,#e4dcec)", border: "1px solid var(--line)", boxShadow: "var(--shadow-lg)" }}>
            <img src={(window.__resources && window.__resources.salonOwner) || "../../../assets/salon-owner.png"} alt="Smiling salon owner standing in the doorway of her boutique salon" style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top", display: "block" }} />
          </div>
          <div style={{ position: "absolute", left: mob ? 6 : -22, bottom: 30, background: "var(--white)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)", padding: "14px 18px", border: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 42, height: 42, borderRadius: "var(--radius-sm)", background: "var(--success)", color: "#fff", display: "grid", placeItems: "center" }}>{Ico.phone()}</span>
            <div><div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "var(--ink)", lineHeight: 1 }}>+38%</div><div style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "var(--text-muted)" }}>bookings in 28 days</div></div>
          </div>
          <div style={{ position: "absolute", right: mob ? 6 : -16, top: 28, background: "var(--white)", borderRadius: "var(--radius-pill)", boxShadow: "var(--shadow-md)", padding: "9px 16px", border: "1px solid var(--line)" }}>
            <StarRating rating={4.9} size={16} count={420} />
          </div>
        </div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 3. VIDEO ---------------- */
function VideoSection() {
  return (
    <Section bg="ink" py={84}>
      <Wrap narrow style={{ textAlign: "center" }}>
        <Head dark eyebrow="Watch This First" title="Outrank Your Local Competitors On Google Maps" intro="See why Google visibility matters for salons, how local customers compare businesses, and what you can do to start improving your presence." />
        <div style={{ marginTop: 36, position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-float)", aspectRatio: "16 / 9", background: "#0a0f1a", border: "1px solid rgba(255,255,255,.08)" }}>
          <iframe title="vimeo-player" src="https://player.vimeo.com/video/997559047?h=a09102d32e" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }} frameBorder="0" referrerPolicy="strict-origin-when-cross-origin" allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share" allowFullScreen></iframe>
        </div>
        <div style={{ marginTop: 32 }}><Button variant="gold" size="lg" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Yes, I Want More Bookings From Google</Button></div>
      </Wrap>
    </Section>
  );
}

/* ---------------- 4. PAIN ---------------- */
function PainSection() {
  const visibility = [
    "Other salons show above you on Google Maps",
    "You're not getting enough bookings from Google",
    "Your Google profile doesn't show your best work",
    "Your reviews aren't growing consistently",
    "You rely too heavily on Instagram and referrals",
    "You're not sure what actually affects local rankings",
  ];
  const booking = [
    "People view your profile but don't book",
    "Competitors have more reviews and better photos",
    "Your website doesn't convert enough visitors",
    "Your service pages aren't helping local search",
    "You don't know which Google metrics matter",
    "You want a simple system you can follow yourself",
  ];
  const Col = ({ tone, label, items }) => (
    <Card style={{ flex: 1, padding: 34, borderTop: `4px solid ${tone}` }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".1em", textTransform: "uppercase", color: tone, marginBottom: 18 }}>{label}</div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 14 }}>
        {items.map((t) => <Bullet key={t} icon={Ico.x(tone)}>{t}</Bullet>)}
      </ul>
    </Card>
  );
  const mobP = useIsMobile();
  return (
    <Section bg="paper">
      <Wrap>
        <Head eyebrow="Sound Familiar?" title="Be Honest… Does This Sound Like You?" intro="You might be amazing at hair, beauty, nails, brows, lashes or skin — but if nearby competitors look more visible and trustworthy on Google, they may be winning the bookings before clients ever find you." />
        <p style={{ textAlign: "center", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 22, color: "var(--ink)", margin: "22px auto 0", maxWidth: 640 }}>
          Most salons don't have a quality problem. They have a <span style={{ color: "var(--danger)" }}>visibility problem.</span>
        </p>
        <div style={{ display: "flex", flexDirection: mobP ? "column" : "row", gap: 26, marginTop: 44, alignItems: "stretch" }}>
          <Col tone="var(--brand-purple)" label="Visibility Problems" items={visibility} />
          <Col tone="var(--danger)" label="Booking Problems" items={booking} />
        </div>
        <p style={{ textAlign: "center", fontFamily: "var(--font-body)", fontSize: 17, color: "var(--text-body)", margin: "36px auto 0", maxWidth: 720 }}>
          If any of that feels familiar, the Salon Growth Challenge shows you what to improve, why it matters, and how to start making your salon easier to find and easier to choose.
        </p>
      </Wrap>
    </Section>
  );
}

/* ---------------- 5. NOT SURE / FOR YOU ---------------- */
function ForYouSection() {
  const mob = useIsMobile();
  const searches = ["Hairdresser near me", "Barber near me", "Nail salon near me", "Beauty salon near me", "Brows near me", "Lashes near me", "Skin clinic near me"];
  return (
    <Section bg="white">
      <Wrap style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? 32 : 56, alignItems: "center" }}>
        <div>
          <Head center={false} eyebrow="Not Sure If This Is For You?" title="If People Are Searching, Your Google Should Be Winning Bookings" intro="This is for salon, barber and beauty business owners who want a practical way to improve their local visibility on Google. You don't need to become an SEO expert — you just need to understand the core pieces that help more local clients find you." />
          <div style={{ marginTop: 28 }}><Button variant="navy" size="md" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Show Me How It Works</Button></div>
        </div>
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
      </Wrap>
    </Section>
  );
}

/* ---------------- 6. AGENCY CREDIBILITY ---------------- */
function AgencySection() {
  const mob = useIsMobile();
  const gaps = ["Incomplete Google profiles", "Weak or inconsistent review systems", "Poor service descriptions", "Not enough quality photos", "Missing location signals", "Websites that don't support local search", "No clear tracking of calls, clicks or bookings"];
  return (
    <Section bg="paper">
      <Wrap narrow>
        <Head eyebrow="Straight From The Agency" title="We Run A Local SEO Agency. Here's The Truth." intro="Most salons don't need more random marketing advice. They need a practical system for improving the parts of their Google presence that influence visibility, trust and bookings. Reviewing local businesses every day, we see the same gaps again and again:" maxIntro={760} />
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
  const mob = useIsMobile();
  const steps = [
    { n: 1, verb: "Review", title: "Find Your Salon Visibility Gaps", body: "Before improving anything, you need to know where the opportunities are. Review how your salon appears on Google and compare it against nearby competitors.", items: ["Where your salon appears in local searches", "Which competitors show above you", "How your reviews & photos compare", "Whether your services are clearly listed", "Whether your location signals are strong enough", "Which gaps are costing you bookings"] },
    { n: 2, verb: "Improve", title: "Improve Your Google Business Profile", body: "Your Google profile is often the first impression a potential client has of your salon. Improve the key parts so it looks more complete, trustworthy and relevant.", items: ["Business categories & services", "Descriptions & opening hours", "Booking links & photos", "Service areas", "Profile completeness", "Trust signals"] },
    { n: 3, verb: "Build", title: "Build A Better Review System", body: "Reviews can influence who gets the booking. Create a simple process for asking happy clients for reviews and building more trust over time.", items: ["A review request message", "A direct review link", "A follow-up process", "A review response framework", "A review tracking system", "A way to close the review gap"] },
    { n: 4, verb: "Review", title: "Make Your Website Support Bookings", body: "Your website should help people choose you, not confuse them. Review whether it supports your Google visibility and converts visitors into enquiries.", items: ["Service pages & booking buttons", "Location signals & trust elements", "Before-and-after photos", "Client testimonials", "Mobile experience", "Local SEO basics"] },
    { n: 5, verb: "Track", title: "Track The Numbers That Matter", body: "Most salon owners either don't check their Google metrics or don't know what they mean. Learn how to check whether your presence is improving.", items: ["Profile views", "Calls", "Website clicks", "Direction requests", "Search terms", "Review growth & booking enquiries"] },
    { n: 6, verb: "Plan", title: "Build Your Salon Growth Plan", body: "By the end, you'll have a clearer plan for improving your Google presence and attracting more local clients over time. Simple and practical — not overwhelming.", items: ["A prioritised action list", "Your visibility baseline", "Ongoing review habits", "A repeatable monthly check", "Clear next steps", "A system you can keep using"] },
  ];
  return (
    <Section bg="white" id="how">
      <Wrap>
        <Head eyebrow="The System" title="The Step-By-Step Salon Google Visibility System" intro="Not random SEO advice. A practical system for finding gaps, fixing weak points, and improving the signals that help local clients find and choose your salon." />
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

window.LSCSalonKit = { FDS, Ico, Section, Wrap, Head, Bullet, useIsMobile };
window.LSCSalonTop = { Nav, Hero, VideoSection, PainSection, ForYouSection, AgencySection, SystemSection };
