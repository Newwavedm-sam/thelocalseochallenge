/* Universal "Accept The Challenge" — top sections:
   Nav, Hero, Industries strip, video, "After you accept" timeline, the step-by-step plan. */

const { CDS: TDS, I: T, Section: TSec, Wrap: TW, Head: THd, Bullet: TBlt, useIsMobile: useTMob } = window.LSCChallengeKit;
const { Button: TButton, Badge: TBadge, Eyebrow: TEyebrow, Card: TCard, VisibilityGauge: TGauge, ScoreTile: TTile, StarRating: TStars, LocalWordmark: TWordmark } = TDS;

const NICHES = ["Salons & Barbers", "Mechanics & Auto", "Dentists", "Trades", "Fitness Studios", "Healthcare Clinics"];

/* ---------------- NAV ---------------- */
function Nav({ urgent }) {
  const links = [["How It Works", "#how"], ["The Plan", "#days"], ["Guarantee", "#guarantee"], ["FAQ", "#faq"]];
  const mob = useTMob();
  return (
    <header style={{ position: "sticky", top: 0, zIndex: 30 }}>
      <div style={{ background: "rgba(255,255,255,.92)", backdropFilter: "blur(10px)", borderBottom: "1px solid var(--line)" }}>
        <TW style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, padding: mob ? "12px 20px" : "15px 32px" }}>
          <TWordmark variant="dark" size={mob ? 17 : 23} style={{ textAlign: "left" }} />
          <nav style={{ display: "flex", alignItems: "center", gap: 28 }}>
            {!mob && links.map(([l, h]) => <a key={l} href={h} style={{ fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14, color: "var(--text-body)", textDecoration: "none" }}>{l}</a>)}
            <TButton variant="gold" size="sm" as="a" href="#accept">{mob ? "Accept" : "Accept The Challenge"}</TButton>
          </nav>
        </TW>
      </div>
    </header>
  );
}

/* ---------------- HERO ---------------- */
function Hero({ urgent }) {
  const mob = useTMob(980);
  const bullets = [
    "A clear, step-by-step path — one outcome: get found on Google.",
    "Built for any local service business — work at your own pace.",
    "~20 minutes per step, with a worksheet that does the thinking for you.",
    "Backed by our $1,000 guarantee if you do the work.",
  ];
  const days = [
    ["01", "Audit your visibility", "var(--brand-purple)"],
    ["02", "Optimise your Google profile", "var(--info)"],
    ["03", "Build trust & reviews", "var(--success)"],
    ["04", "Convert more searches", "var(--gold-600)"],
    ["05", "Track & lock in your plan", "var(--ink)"],
  ];
  return (
    <TSec bg="white" py={60}>
      <TW style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1.06fr 0.94fr", gap: mob ? 40 : 56, alignItems: "center" }}>
        <div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "7px 14px", borderRadius: "var(--radius-pill)", background: "var(--brand-purple-soft)", border: "1px solid var(--line)" }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "var(--success)" }} />
            <span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12.5, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--brand-purple-700)" }}>The Local SEO Challenge</span>
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(34px, 7vw, 60px)", lineHeight: 1.02, letterSpacing: "-0.03em", color: "var(--ink)", margin: "18px 0 0", textWrap: "balance" }}>
            Accept The <span style={{ color: "var(--gold-600)" }}>Challenge.</span>
          </h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: "clamp(17px, 2.6vw, 20px)", lineHeight: 1.5, color: "var(--text-body)", margin: "18px 0 0", maxWidth: 540 }}>
            A step-by-step plan to make your business easier to find, trust and choose on Google — whatever you do, wherever you are. This is the last step. Here's exactly what happens next.
          </p>
          <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "flex", flexDirection: "column", gap: 12 }}>
            {bullets.map((b) => <TBlt key={b} icon={T.check()}>{b}</TBlt>)}
          </ul>
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginTop: 30, flexWrap: "wrap" }}>
            <TButton variant="gold" size="lg" arrow as="a" href="#accept">Accept The Challenge</TButton>
            <a href="#how" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 14, color: "var(--text-body)", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 7 }}>
              See how it works <span aria-hidden style={{ color: "var(--brand-purple)" }}>↓</span>
            </a>
          </div>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", margin: "16px 0 0" }}>
            Instant access the moment you join.
          </p>
        </div>

        {/* Right: the step-by-step plan snapshot */}
        <div style={{ position: "relative" }}>
          <TCard style={{ padding: 0, overflow: "hidden", boxShadow: "var(--shadow-lg)" }}>
            <div style={{ background: "var(--ink)", padding: "20px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11.5, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)" }}>Your Plan</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: "#fff", marginTop: 2 }}>The Challenge Plan</div>
              </div>
              <span style={{ width: 46, height: 46, borderRadius: "var(--radius-md)", background: "var(--gold)", display: "grid", placeItems: "center" }}>{T.calendar("var(--ink)")}</span>
            </div>
            <div style={{ padding: "12px 16px 16px" }}>
              {days.map(([n, label, c]) => (
                <div key={n} style={{ display: "flex", alignItems: "center", gap: 14, padding: "13px 8px", borderBottom: n === "05" ? "none" : "1px solid var(--line)" }}>
                  <span style={{ width: 38, height: 38, flex: "none", borderRadius: "var(--radius-sm)", background: c, color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 15 }}>{n}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: 15.5, color: "var(--text-strong)" }}>{label}</span>
                  <span style={{ marginLeft: "auto", fontFamily: "var(--font-body)", fontSize: 12.5, color: "var(--text-muted)" }}>~20 min</span>
                </div>
              ))}
            </div>
          </TCard>
          <div style={{ position: "absolute", left: mob ? 6 : -22, bottom: -18, background: "var(--white)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)", padding: "12px 16px", border: "1px solid var(--line)", display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ width: 40, height: 40, borderRadius: "var(--radius-sm)", background: "var(--success)", color: "#fff", display: "grid", placeItems: "center" }}>{T.zap()}</span>
            <div><div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 16, color: "var(--ink)", lineHeight: 1.1 }}>Step 1 unlocks instantly</div><div style={{ fontFamily: "var(--font-body)", fontSize: 12.5, color: "var(--text-muted)" }}>No waiting for a start date</div></div>
          </div>
        </div>
      </TW>
    </TSec>
  );
}

/* ---------------- INDUSTRIES STRIP ---------------- */
function IndustriesStrip() {
  const mob = useTMob();
  return (
    <TSec bg="ink" py={56}>
      <TW style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12.5, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--gold)" }}>One Challenge. Every Local Business.</div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: mob ? 17 : 19, lineHeight: 1.5, color: "rgba(255,255,255,.78)", margin: "12px auto 0", maxWidth: 720 }}>
          However you arrived here, the method is the same. The same system that helps a salon get booked helps a mechanic, a dentist or a tradie get found.
        </p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, marginTop: 28 }}>
          {NICHES.map((n) => (
            <span key={n} style={{ display: "inline-flex", alignItems: "center", gap: 9, padding: "10px 18px", borderRadius: "var(--radius-pill)", background: "var(--surface-dark-2)", border: "1px solid rgba(255,255,255,.1)", fontFamily: "var(--font-display)", fontWeight: 600, fontSize: 14.5, color: "#fff" }}>
              {T.pin("var(--gold)")}{n}
            </span>
          ))}
        </div>
      </TW>
    </TSec>
  );
}

/* ---------------- AFTER YOU ACCEPT (process timeline) ---------------- */
function AfterYouAccept() {
  const mob = useTMob();
  const steps = [
    { icon: T.check, c: "var(--success)", time: "Now", title: "You accept the challenge", body: "Click the button, confirm your spot and you're in. No long form, no sales call to book first." },
    { icon: T.mail, c: "var(--info)", time: "Within 60 seconds", title: "Your welcome email lands", body: "We send your login and a 2-minute orientation video so you know exactly where to start." },
    { icon: T.lock, c: "var(--brand-purple)", time: "Immediately", title: "Step 1 unlocks", body: "There's no waiting for a cohort start date. You log in and Step 1 is already open and waiting." },
    { icon: T.calendar, c: "var(--gold-600)", time: "At your pace", title: "One short lesson per step", body: "Each step: a short video, a plain-English worksheet and one clear action — about 20 minutes. Work through them at your own pace." },
    { icon: T.trophy, c: "var(--ink)", time: "After Day 5", title: "You keep your growth plan", body: "You finish with a prioritised plan you own forever — and the option to have our team implement it for you if you'd rather not DIY." },
  ];
  return (
    <TSec bg="white" id="how">
      <TW>
        <THd eyebrow="No Surprises" title="Exactly What Happens After You Accept" intro="The whole point of this page is to remove every unknown. Here's the entire process, start to finish, before you commit a cent." />
        <div style={{ marginTop: 50, position: "relative" }}>
          {/* vertical spine */}
          {!mob && <div style={{ position: "absolute", left: 27, top: 10, bottom: 10, width: 2, background: "var(--line)" }} />}
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            {steps.map((s, i) => (
              <div key={i} style={{ display: "grid", gridTemplateColumns: mob ? "auto 1fr" : "56px 1fr", gap: mob ? 16 : 24, alignItems: "start", position: "relative" }}>
                <span style={{ width: 56, height: 56, flex: "none", borderRadius: "var(--radius-md)", background: s.c, display: "grid", placeItems: "center", boxShadow: "var(--shadow-sm)", position: "relative", zIndex: 1 }}>{s.icon("#fff")}</span>
                <TCard style={{ padding: "22px 26px" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
                    <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 19, color: "var(--ink)", margin: 0 }}>
                      <span style={{ color: "var(--text-muted)", fontSize: 15, marginRight: 8 }}>{String(i + 1).padStart(2, "0")}</span>{s.title}
                    </h3>
                    <span style={{ marginLeft: mob ? 0 : "auto", padding: "4px 11px", borderRadius: "var(--radius-pill)", background: "var(--surface-subtle)", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11.5, letterSpacing: ".04em", textTransform: "uppercase", color: "var(--text-body)" }}>{s.time}</span>
                  </div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 15.5, lineHeight: 1.55, color: "var(--text-body)", margin: "10px 0 0" }}>{s.body}</p>
                </TCard>
              </div>
            ))}
          </div>
        </div>
      </TW>
    </TSec>
  );
}

/* ---------------- THE PLAN (step by step) ---------------- */
function FiveDays() {
  const mob = useTMob(900);
  const days = [
    { n: 1, icon: T.search, c: "var(--brand-purple)", title: "Find Out Where You Really Stand", do: "Run a simple visibility audit and benchmark yourself against the businesses ranking above you.", out: "A clear, honest picture of your starting point and the gaps costing you customers.", items: ["Your map-pack ranking", "Competitor comparison", "Your baseline score"] },
    { n: 2, icon: T.pin, c: "var(--info)", title: "Optimise Your Google Profile", do: "Work through your Google Business Profile section by section using the checklist.", out: "A complete, trustworthy profile that gives Google — and customers — every reason to choose you.", items: ["Categories & services", "Photos & descriptions", "Hours, links & areas"] },
    { n: 3, icon: T.star, c: "var(--success)", title: "Build Trust & Reviews", do: "Set up a repeatable system for asking for, getting and responding to reviews.", out: "A steady, growing stream of reviews that builds trust and influences who gets the call.", items: ["Review request script", "Your direct review link", "A response framework"] },
    { n: 4, icon: T.globe, c: "var(--gold-600)", title: "Turn Searches Into Customers", do: "Review the path from Google to your website or booking page and fix what leaks.", out: "A site that supports local search and converts visitors into calls, bookings and enquiries.", items: ["Conversion check", "Local signals", "Mobile & booking flow"] },
    { n: 5, icon: T.chart, c: "var(--ink)", title: "Track It & Lock In Your Plan", do: "Learn which Google numbers actually matter and build your ongoing growth plan.", out: "A measurable baseline, a monthly habit, and a prioritised plan you keep forever.", items: ["The metrics that matter", "Your monthly check", "Your growth plan"] },
  ];
  return (
    <TSec bg="paper" id="days">
      <TW>
        <THd eyebrow="The Method" title="What You'll Actually Do, Step By Step" intro="Not theory. Each step is one focused move that builds on the last — finishing with a more visible business and a plan to keep it that way." />
        <div style={{ display: "flex", flexDirection: "column", gap: 18, marginTop: 48 }}>
          {days.map((d, i) => (
            <TCard key={d.n} style={{ padding: 0, overflow: "hidden", display: "grid", gridTemplateColumns: mob ? "1fr" : "300px 1fr" }}>
              <div style={{ background: "var(--ink)", color: "#fff", padding: "30px 30px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)" }}>Step {d.n}</span>
                  <span style={{ width: 34, height: 34, borderRadius: "var(--radius-sm)", background: d.c, display: "grid", placeItems: "center" }}>{d.icon("#fff")}</span>
                </div>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 23, margin: "14px 0 0", lineHeight: 1.14 }}>{d.title}</h3>
              </div>
              <div style={{ padding: "26px 30px", display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 24 }}>
                <div>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--brand-purple)", marginBottom: 8 }}>What you do</div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.5, color: "var(--text-body)", margin: "0 0 16px" }}>{d.do}</p>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--success-700)", marginBottom: 8 }}>What you walk away with</div>
                  <p style={{ fontFamily: "var(--font-body)", fontSize: 15, lineHeight: 1.5, color: "var(--text-body)", margin: 0 }}>{d.out}</p>
                </div>
                <div style={{ background: "var(--surface-subtle)", borderRadius: "var(--radius-md)", padding: "18px 20px" }}>
                  <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 12 }}>Inside today</div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
                    {d.items.map((it) => <li key={it} style={{ display: "flex", gap: 10, alignItems: "center", fontFamily: "var(--font-body)", fontSize: 14.5, color: "var(--text-strong)" }}>{T.check("var(--success)")}{it}</li>)}
                  </ul>
                </div>
              </div>
            </TCard>
          ))}
        </div>
      </TW>
    </TSec>
  );
}

/* ---------------- VIDEO (upload your plan walkthrough) ---------------- */
function VideoSection() {
  const mob = useTMob();
  return (
    <TSec bg="ink" py={84}>
      <TW narrow style={{ textAlign: "center" }}>
        <THd dark eyebrow="Watch This First" title="See The Plan Before You Accept" intro="A short walkthrough of exactly what you'll do and what it looks like in your own Google profile. Watch it, then decide." />

        <div style={{ marginTop: 36, position: "relative", borderRadius: "var(--radius-xl)", overflow: "hidden", boxShadow: "var(--shadow-float)", aspectRatio: "16 / 9", background: "#0a0f1a", border: "1px solid rgba(255,255,255,.08)" }}>
          <iframe
            title="vimeo-player"
            src="https://player.vimeo.com/video/1075027467?h=c826e3c27c"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
            allowFullScreen
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
          />
        </div>

        <div style={{ marginTop: 24, display: "flex", alignItems: "center", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <TButton variant="gold" size="lg" arrow as="a" href="#accept">Yes, I'm In — Accept The Challenge</TButton>
        </div>
      </TW>
    </TSec>
  );
}

window.LSCChallengeTop = { Nav, Hero, IndustriesStrip, VideoSection, AfterYouAccept, FiveDays, NICHES };
