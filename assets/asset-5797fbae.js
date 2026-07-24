/* The Salon Growth Challenge — bottom sections + full assembly. */

const { FDS: BDS, Ico: B, Section: Sec, Wrap: W, Head: Hd, Bullet: Blt, useIsMobile: useMob } = window.LSCSalonKit;
const { Button: SButton, Badge: SBadge, Eyebrow: SEyebrow, Card: SCard, VisibilityGauge: SGauge, ScoreTile: STile, StatCard: SStat, StarRating: SStars, LocalWordmark: SWordmark } = BDS;
const { useState: useFState } = React;

/* ---------------- 8. WHAT YOU GET ---------------- */
function IncludedSection() {
  const mob = useMob();
  const items = [
    "Salon Google Visibility training", "Google Business Profile optimisation walkthrough",
    "Review generation templates", "Competitor visibility checklist",
    "Profile improvement checklist", "Website & booking page review guide",
    "Google metrics tracking guide", "Salon Growth Action Plan",
    "Optional support & implementation pathway",
  ];
  return (
    <Sec bg="paper" id="join">
      <W>
        <Hd eyebrow="Everything You Get" title="What's Included Inside The Salon Growth Challenge" intro="When you join, you'll get the practical resources needed to review, improve and track your salon's Google visibility." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr", gap: 16, margin: "44px 0 0" }}>
          {items.map((it, i) => (
            <div key={it} style={{ display: "flex", alignItems: "center", gap: 14, background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: "20px 22px", boxShadow: "var(--shadow-sm)" }}>
              <span style={{ width: 34, height: 34, flex: "none", borderRadius: "var(--radius-sm)", background: i === 8 ? "var(--brand-purple)" : "var(--ink)", color: "#fff", display: "grid", placeItems: "center", fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14 }}>{i + 1}</span>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 15.5, color: "var(--text-strong)" }}>{it}</span>
            </div>
          ))}
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}><SButton variant="gold" size="lg" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Join The Salon Growth Challenge</SButton></div>
      </W>
    </Sec>
  );
}

/* ---------------- 9. WHO / WHAT / WHY ---------------- */
function WhoWhatWhySection() {
  return (
    <Sec bg="white">
      <W narrow style={{ textAlign: "center" }}>
        <Hd eyebrow="Who, What, Why…" title="Google Is Where People Are Ready To Book" intro="Instagram is great for showing your work. Referrals are powerful. But Google is where many people go when they're ready to find, compare and book a local salon." />
        <p style={{ fontFamily: "var(--font-body)", fontSize: 17, lineHeight: 1.65, color: "var(--text-body)", margin: "22px auto 0", maxWidth: 680 }}>
          We're not here to turn you into an SEO technician. We're here to help you understand the core levers that influence local visibility — so you can make better decisions, take action, and know when it makes sense to get help.
        </p>
        <div style={{ display: "flex", justifyContent: "center", gap: 36, marginTop: 40, flexWrap: "wrap" }}>
          {[["Find", "Easier to find on Google"], ["Trust", "Easier to trust at a glance"], ["Choose", "Easier to choose & book"]].map(([k, v]) => (
            <div key={k} style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 30, color: "var(--brand-purple)" }}>{k}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14.5, color: "var(--text-muted)", marginTop: 4 }}>{v}</div>
            </div>
          ))}
        </div>
      </W>
    </Sec>
  );
}

/* ---------------- 10. WHO THIS IS PERFECT FOR ---------------- */
function PerfectForSection() {
  const mob = useMob();
  const perfect = ["Hair salons", "Barbers", "Nail salons", "Beauty salons", "Brow & lash studios", "Skin clinics", "Cosmetic clinics", "Solo & multi-chair salons"];
  const useful = ["You want more bookings from Google", "You're relying too heavily on Instagram", "Competitors have more reviews than you", "Your Google profile needs improvement", "You want a DIY system before hiring an agency", "You're willing to take action, not just learn theory"];
  const notFor = ["You want instant results without action", "You don't serve local clients", "You won't improve profile, photos, reviews or website", "You only want someone to do everything for you", "You're looking for a magic SEO trick or loophole"];
  const Col = ({ accent, label, items, icon, glow }) => (
    <SCard style={{ flex: 1, padding: 30, borderTop: `4px solid ${accent}`, boxShadow: glow ? "var(--shadow-md)" : "var(--shadow-sm)" }}>
      <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: accent, marginBottom: 18 }}>{label}</div>
      <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
        {items.map((t) => <Blt key={t} icon={icon}>{t}</Blt>)}
      </ul>
    </SCard>
  );
  return (
    <Sec bg="paper">
      <W>
        <Hd eyebrow="Is This You?" title="Who Is This Perfect For?" intro="For salon and beauty business owners who know Google matters, but don't want to waste months guessing what to do next." />
        <div style={{ display: "flex", flexDirection: mob ? "column" : "row", gap: 22, marginTop: 44, alignItems: "stretch" }}>
          <Col accent="var(--brand-purple)" label="Perfect For" items={perfect} icon={B.scissors()} glow />
          <Col accent="var(--success-700)" label="Especially Useful If" items={useful} icon={B.check()} />
          <Col accent="var(--danger)" label="Not For You If" items={notFor} icon={B.x()} />
        </div>
        <div style={{ textAlign: "center", marginTop: 40 }}><SButton variant="gold" size="lg" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Yes, I Want The System</SButton></div>
      </W>
    </Sec>
  );
}

/* ---------------- 11. GUARANTEE ---------------- */
function GuaranteeSection() {
  const mob = useMob();
  const wins = ["More Business Profile views", "More calls", "More website clicks", "More direction requests", "More reviews", "Better profile completeness", "Stronger Google engagement", "Improved local visibility"];
  const reqs = ["Complete the challenge materials", "Implement the required action steps", "Submit before-and-after screenshots", "Track the agreed Google Business Profile metrics", "Follow the process within the required terms"];
  return (
    <Sec bg="ink">
      <W>
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>{B.shield()}<SEyebrow color="var(--gold)">Our Promise</SEyebrow></div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: mob ? 38 : 56, color: "#fff", margin: "12px 0 0", letterSpacing: "-0.02em" }}>The <span style={{ color: "var(--gold)" }}>$1,000</span> Guarantee</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.72)", margin: "18px auto 0", maxWidth: 720 }}>
            Follow the system, take action and complete the required steps. If you do — and don't see a noticeable improvement in your agreed Google Business Profile metrics — you may be eligible for the guarantee.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 22, marginTop: 44 }}>
          <SCard tone="dark" style={{ padding: 30, background: "var(--surface-dark-2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 18 }}>What Counts As Improvement</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
              {wins.map((t) => <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontFamily: "var(--font-body)", fontSize: 14.5, color: "rgba(255,255,255,.86)" }}>{B.check("var(--success)")}<span>{t}</span></li>)}
            </ul>
          </SCard>
          <SCard tone="dark" style={{ padding: 30, background: "var(--surface-dark-2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 18 }}>To Qualify, You Must</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
              {reqs.map((t) => <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontFamily: "var(--font-body)", fontSize: 14.5, color: "rgba(255,255,255,.86)" }}>{B.dot("var(--gold)")}<span>{t}</span></li>)}
            </ul>
          </SCard>
        </div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 13.5, lineHeight: 1.6, color: "rgba(255,255,255,.5)", margin: "28px auto 0", maxWidth: 760, textAlign: "center" }}>
          We can't guarantee specific rankings, bookings, revenue or customer numbers — every location and market is different. But we can give you a practical system, clear steps and a measurable way to track improvement.
        </p>
      </W>
    </Sec>
  );
}

/* ---------------- 12. GOOGLE DATA WE CHECK ---------------- */
function GoogleDataSection() {
  const mob = useMob();
  const metrics = [
    { icon: B.eye, bg: "var(--brand-purple)", label: "Profile Views", val: "12.4k", delta: "31%", desc: "How many people are viewing your salon on Google." },
    { icon: B.phone, bg: "var(--success)", label: "Calls", val: "1,247", delta: "38%", desc: "How often people call your salon from your profile." },
    { icon: B.globe, bg: "var(--info)", label: "Website Clicks", val: "892", delta: "27%", desc: "People moving from Google to your website or booking page." },
    { icon: B.pin, bg: "var(--gold)", label: "Direction Requests", val: "653", delta: "21%", desc: "How many people request directions to your salon." },
    { icon: B.star, bg: "var(--danger)", label: "Reviews", val: "+64", delta: "19%", desc: "Review growth builds trust and influences comparison." },
    { icon: B.search, bg: "var(--ink)", label: "Search Terms", val: "38", delta: "12%", desc: "The searches people use before finding your business." },
  ];
  return (
    <Sec bg="white">
      <W>
        <Hd eyebrow="The Numbers" title="Google Business Profile Data We Like To Check" intro="Most salon owners are surprised by how much useful information already exists inside their Google Business Profile. Inside the challenge, you'll learn how to read the numbers that show whether your salon is becoming more visible." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1.15fr 0.85fr", gap: 36, marginTop: 48, alignItems: "center" }}>
          <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "1fr 1fr", gap: 16 }}>
            {metrics.map((m) => (
              <SCard key={m.label} style={{ padding: 22 }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <span style={{ width: 40, height: 40, borderRadius: "var(--radius-sm)", background: m.bg, display: "grid", placeItems: "center" }}>{m.icon("#fff")}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: 13, color: "var(--success-700)" }}>↑ {m.delta}</span>
                </div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 28, color: "var(--ink)", marginTop: 14, lineHeight: 1 }}>{m.val}</div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--text-muted)", marginTop: 4 }}>{m.label}</div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 13, lineHeight: 1.45, color: "var(--text-body)", margin: "10px 0 0" }}>{m.desc}</p>
              </SCard>
            ))}
          </div>
          <SCard style={{ padding: 34, textAlign: "center" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-muted)" }}>Your Salon Visibility Score</div>
            <div style={{ display: "grid", placeItems: "center", marginTop: 12 }}><SGauge score={48} size={260} caption="" /></div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: 14.5, color: "var(--text-body)", margin: "8px 0 20px" }}>You're showing up — but leaving bookings on the table. Let's close the gap.</p>
            <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
              <STile value={42} label="Reviews" />
              <STile value={28} label="Photos" />
              <STile value={71} label="Website" />
            </div>
          </SCard>
        </div>
      </W>
    </Sec>
  );
}

/* ---------------- 13. RESULTS + REVIEW GAP ---------------- */
function ResultsSection() {
  const mob = useMob();
  const list = ["Google Business Profile optimisation", "Review generation", "Local search visibility", "Service & location signals", "Website conversion", "Trust-building assets", "Google metric tracking"];
  return (
    <Sec bg="paper">
      <W style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: mob ? 32 : 56, alignItems: "center" }}>
        <div>
          <Hd center={false} eyebrow="Real Strategies. Real Results." title="The Practical Pieces That Help Salons Get Found" intro="Based on local SEO strategies used with real businesses. No fluff. No confusing jargon. Just the pieces that move visibility." />
          <ul style={{ listStyle: "none", padding: 0, margin: "26px 0 0", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 13 }}>
            {list.map((t) => <Blt key={t} icon={B.check()}>{t}</Blt>)}
          </ul>
          <div style={{ marginTop: 30 }}><SButton variant="navy" size="md" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Improve My Salon's Visibility</SButton></div>
        </div>
        <SCard style={{ padding: 34 }}>
          <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--text-muted)", textAlign: "center" }}>Which salon gets the booking?</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 20 }}>
            <div style={{ border: "2px solid var(--success)", borderRadius: "var(--radius-lg)", padding: "20px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--success-700)" }}>Optimised Salon</div>
              <div style={{ marginTop: 12, transform: "scale(1.4)" }}><SStars rating={4.9} size={24} /></div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", marginTop: 18 }}>420 reviews · ranks in the map pack</div>
            </div>
            <div style={{ border: "2px solid var(--danger)", borderRadius: "var(--radius-lg)", padding: "20px 24px", textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 12, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--danger-700)" }}>Hidden Salon</div>
              <div style={{ marginTop: 12, transform: "scale(1.4)" }}><SStars rating={3.2} size={24} /></div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "var(--text-muted)", marginTop: 18 }}>22 reviews · buried below the fold</div>
            </div>
          </div>
        </SCard>
      </W>
    </Sec>
  );
}

/* ---------------- 14. SUPPORT ---------------- */
function SupportSection() {
  const mob = useMob();
  const support = ["Challenge training", "Worksheets", "Profile review checklist", "Google visibility scorecard", "Email support", "Group support", "Optional implementation help", "Option to book a strategy call"];
  return (
    <Sec bg="white">
      <W narrow style={{ textAlign: "center" }}>
        <Hd eyebrow="You're Not Alone" title="Get Your Salon SEO Support" intro="You don't have to figure it all out alone. Inside the challenge you'll get practical guidance, examples and templates — and depending on your option, support, implementation help or a strategy call with our team." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, 1fr)", gap: 14, margin: "40px 0 0" }}>
          {support.map((s) => (
            <div key={s} style={{ background: "var(--surface-subtle)", borderRadius: "var(--radius-lg)", padding: "18px 16px", fontFamily: "var(--font-body)", fontWeight: 500, fontSize: 14, color: "var(--text-strong)", display: "flex", alignItems: "center", gap: 10, textAlign: "left" }}>
              {B.check()}<span>{s}</span>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36 }}><SButton variant="gold" size="lg" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Join The Salon Growth Challenge</SButton></div>
      </W>
    </Sec>
  );
}

/* ---------------- 15. FAQ ---------------- */
function FAQSection() {
  const faqs = [
    ["Is this only for salons?", "This version is designed for salons, barbers and beauty businesses. The examples and positioning are focused on appointment-based local businesses."],
    ["Do I need SEO experience?", "No. This is built for business owners, not SEO experts. You'll learn the practical pieces that matter most without needing every technical detail."],
    ["Is this a course?", "It's more practical than a typical course. The goal isn't just to teach concepts — it's to help you review your current visibility, identify gaps, and start taking action."],
    ["Will this work if I already have a Google Business Profile?", "Yes. Most businesses already have a profile, but many aren't using it properly. The challenge helps you review and improve the one you already have."],
    ["Will this work if I'm a new salon?", "Yes. New salons can build their Google presence properly from the start; established salons can identify gaps and improve what's there."],
    ["Do you guarantee rankings?", "No. No ethical SEO provider should guarantee exact ranking positions. The goal is to improve the foundations that influence visibility, trust and bookings."],
    ["Can your team do it for me?", "Yes. The challenge is a DIY system, but if you want help implementing the strategy, you may be able to book a call with our team."],
    ["What if I'm already ranking?", "Great. The challenge can still surface missed opportunities in your profile, reviews, services, website and conversion flow. Ranking is only one part of turning visibility into bookings."],
    ["How long do I get access?", "You'll get access to the challenge materials so you can work through them at your own pace. (Use your actual access terms here.)"],
    ["Is this suitable for solo operators?", "Yes. It works for solo operators, small teams and larger salons — the system is designed around local visibility, trust and enquiries, regardless of size."],
  ];
  const [open, setOpen] = useFState(0);
  return (
    <Sec bg="paper" id="faq">
      <W narrow>
        <Hd eyebrow="Questions" title="Frequently Asked Questions" />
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
      </W>
    </Sec>
  );
}

/* ---------------- 16. FINAL CTA ---------------- */
function FinalCTA() {
  const mob = useMob();
  return (
    <Sec bg="ink">
      <W narrow style={{ textAlign: "center" }}>
        <SEyebrow color="var(--gold)">Your Next Booking Is Searching</SEyebrow>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: mob ? 32 : 48, color: "#fff", margin: "14px 0 0", letterSpacing: "-0.02em", textWrap: "balance" }}>
          Ready To Get More Salon Bookings <span style={{ color: "var(--gold)" }}>From Google?</span>
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.72)", margin: "20px auto 0", maxWidth: 640 }}>
          Local clients are already searching. The question is whether they're finding and choosing your salon. Learn the practical DIY system for improving your Google visibility and turning more local searches into bookings.
        </p>
        <div style={{ marginTop: 32 }}><SButton variant="gold" size="lg" arrow as="a" href="https://thelocalseochallenge.com/challenge-info" target="_blank" rel="noopener">Join The Salon Growth Challenge</SButton></div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,.5)", marginTop: 16 }}>Start improving your Google visibility today.</p>
      </W>
    </Sec>
  );
}

/* ---------------- FOOTER ---------------- */
function FunnelFooter() {
  return (
    <footer style={{ background: "#070b14", padding: "44px 32px" }}>
      <W style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
        <SWordmark variant="light" size={22} style={{ textAlign: "left" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 600, fontSize: 15, color: "rgba(255,255,255,.55)" }}>Presented by</span>
          <img src={(window.__resources && window.__resources.newwaveLogo) || "../../../assets/newwave-logo-dark.png"} alt="New Wave Digital Marketing" style={{ height: 40 }} />
        </div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,.4)" }}>© 2026 New Wave Digital Marketing. Results vary by market.</div>
      </W>
    </footer>
  );
}

/* ---------------- ASSEMBLY ---------------- */
function SalonFunnel() {
  const T = window.LSCSalonTop;
  return (
    <div style={{ background: "var(--white)" }}>
      <T.Nav />
      <T.Hero />
      <T.VideoSection />
      <T.PainSection />
      <T.ForYouSection />
      <T.AgencySection />
      <T.SystemSection />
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
window.SalonFunnel = SalonFunnel;
