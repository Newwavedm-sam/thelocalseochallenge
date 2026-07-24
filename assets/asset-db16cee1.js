/* Universal "Accept The Challenge" — bottom sections + assembly:
   What's included, Guarantee, Offer/price, Proof, FAQ, Final CTA, Footer. */

const { CDS: BDS, I: B, Section: BSec, Wrap: BW, Head: BHd, Bullet: BBlt, useIsMobile: useBMob } = window.LSCChallengeKit;
const { Button: BButton, Badge: BBadge, Eyebrow: BEyebrow, Card: BCard, VisibilityGauge: BGauge, ScoreTile: BTile, StarRating: BStars, LocalWordmark: BWordmark } = BDS;
const { useState: useBState } = React;

/* ---------------- WHAT'S INCLUDED ---------------- */
function IncludedSection() {
  const mob = useBMob();
  const items = [
    { icon: B.play, title: "Step-by-step lessons", body: "Short, focused videos — one per step, no fluff." },
    { icon: B.doc, title: "Plain-English worksheets", body: "Fill-in-the-blank sheets that do the thinking for you." },
    { icon: B.star, title: "Review request templates", body: "Copy-paste scripts and your direct review link." },
    { icon: B.pin, title: "Profile optimisation checklist", body: "Every Google Business Profile field, explained." },
    { icon: B.chart, title: "Metrics tracking guide", body: "The numbers that matter and how to read them." },
    { icon: B.trophy, title: "Your growth plan", body: "A prioritised plan you keep and reuse forever." },
    { icon: B.users, title: "Support & implementation path", body: "Get help — or have us do it for you — if you want it." },
  ];
  return (
    <BSec bg="white">
      <BW>
        <BHd eyebrow="Everything You Get" title="What's Included When You Accept" intro="The moment you join, all of this is yours — practical tools, not just videos to watch." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 16, margin: "44px 0 0" }}>
          {items.map((it, i) => (
            <div key={it.title} style={{ display: "flex", alignItems: "flex-start", gap: 16, background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", padding: "22px 24px", boxShadow: "var(--shadow-sm)" }}>
              <span style={{ width: 44, height: 44, flex: "none", borderRadius: "var(--radius-md)", background: i === 6 ? "var(--brand-purple)" : "var(--ink)", display: "grid", placeItems: "center" }}>{it.icon("#fff")}</span>
              <div>
                <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 17, color: "var(--ink)" }}>{it.title}</div>
                <p style={{ fontFamily: "var(--font-body)", fontSize: 14.5, lineHeight: 1.45, color: "var(--text-body)", margin: "5px 0 0" }}>{it.body}</p>
              </div>
            </div>
          ))}
        </div>
      </BW>
    </BSec>
  );
}

/* ---------------- GUARANTEE ---------------- */
function GuaranteeSection() {
  const mob = useBMob();
  const wins = ["More profile views", "More calls", "More website clicks", "More direction requests", "More reviews", "Better profile completeness", "Stronger engagement", "Improved local visibility"];
  const reqs = ["Complete every step of the challenge", "Implement the required action steps", "Submit your before-and-after screenshots", "Track the agreed Google Business Profile metrics", "Follow the process within the guarantee terms"];
  return (
    <BSec bg="ink" id="guarantee">
      <BW>
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>{B.shield()}<BEyebrow color="var(--gold)">Our Promise</BEyebrow></div>
          <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "clamp(32px, 6vw, 56px)", color: "#fff", margin: "12px 0 0", letterSpacing: "-0.02em" }}>The <span style={{ color: "var(--gold)" }}>$1,000</span> Guarantee</h2>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.74)", margin: "18px auto 0", maxWidth: 740 }}>
            Do the work and you carry the risk for none of it. Complete the challenge, take the actions and track your numbers — if you don't see a noticeable improvement in your agreed Google metrics, you may be eligible to be paid <strong style={{ color: "#fff" }}>$1,000</strong>. We're that confident the system works.
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 22, marginTop: 44 }}>
          <BCard tone="dark" style={{ padding: 30, background: "var(--surface-dark-2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 18 }}>What Counts As Improvement</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr", gap: 13 }}>
              {wins.map((t) => <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontFamily: "var(--font-body)", fontSize: 14.5, color: "rgba(255,255,255,.86)" }}>{B.check("var(--success)")}<span>{t}</span></li>)}
            </ul>
          </BCard>
          <BCard tone="dark" style={{ padding: 30, background: "var(--surface-dark-2)" }}>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: "var(--gold)", marginBottom: 18 }}>To Qualify, You Must</div>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 13 }}>
              {reqs.map((t) => <li key={t} style={{ display: "flex", gap: 10, alignItems: "flex-start", fontFamily: "var(--font-body)", fontSize: 14.5, color: "rgba(255,255,255,.86)" }}>{B.dot("var(--gold)")}<span>{t}</span></li>)}
            </ul>
          </BCard>
        </div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 13.5, lineHeight: 1.6, color: "rgba(255,255,255,.5)", margin: "28px auto 0", maxWidth: 760, textAlign: "center" }}>
          We can't guarantee specific rankings, revenue or customer numbers — every location and market is different. We guarantee a practical system, clear steps, and a measurable way to track improvement. Full guarantee terms are provided when you join.
        </p>
      </BW>
    </BSec>
  );
}

/* ---------------- OFFER / ORDER FORM ---------------- */
function OfferSection({ showPrice, urgent }) {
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
  return (
    <BSec bg="white" id="accept">
      <BW narrow>
        <BHd eyebrow="The Offer" title="Accept The Challenge Today" intro="One simple decision. Complete the form below for instant access — backed by a guarantee that puts the risk on us." />
        <div style={{ marginTop: 44, background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", boxShadow: "var(--shadow-md)", overflow: "hidden" }}>
          <iframe
            src="https://link.newwavedm.com/widget/form/mnMXtctbP9DfcyqhQUdu"
            id="inline-mnMXtctbP9DfcyqhQUdu"
            title="Order Form-prebuilt (1)"
            scrolling="no"
            style={{ width: "100%", height: mob ? 920 : 760, border: "none", display: "block" }}
            data-layout="{'id':'INLINE'}"
            data-trigger-type="alwaysShow"
            data-trigger-value=""
            data-activation-type="alwaysActivated"
            data-activation-value=""
            data-deactivation-type="neverDeactivate"
            data-deactivation-value=""
            data-form-name="Order Form-prebuilt (1)"
            data-height="undefined"
            data-layout-iframe-id="inline-mnMXtctbP9DfcyqhQUdu"
            data-form-id="mnMXtctbP9DfcyqhQUdu"
          />
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginTop: 22, padding: "14px 18px", background: "var(--brand-purple-soft)", borderRadius: "var(--radius-md)" }}>
          {B.shield("var(--brand-purple)")}
          <span style={{ fontFamily: "var(--font-body)", fontSize: 14.5, color: "var(--brand-purple-700)", fontWeight: 600 }}>Protected by the $1,000 guarantee + 30-day money-back.</span>
        </div>
      </BW>
    </BSec>
  );
}

/* ---------------- PROOF ---------------- */
function ProofSection() {
  const mob = useBMob();
  const quotes = [
    { q: "We went from buried on page two to the top three for our area. The calls are noticeably up.", who: "Auto repair shop", where: "Gold Coast, QLD", stars: 5 },
    { q: "I'm not technical at all and I still finished every day. The worksheets made it impossible to overthink.", who: "Hair & beauty salon", where: "Brisbane, QLD", stars: 5 },
    { q: "The before-and-after on our profile views was the proof I needed. Clear, practical, no fluff.", who: "Dental practice", where: "Melbourne, VIC", stars: 5 },
  ];
  const stats = [["~20", "minutes per step"], ["$1,000", "results guarantee"], ["6", "industries, one method"], ["∞", "lifetime access"]];
  return (
    <BSec bg="white">
      <BW>
        <BHd eyebrow="Real Businesses, Real Numbers" title="It Works Across Every Local Industry" intro="The same five steps, proven by businesses that look nothing alike — because being found on Google works the same way for all of them." />
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr" : "1fr 1fr 1fr", gap: 18, margin: "44px 0 0" }}>
          {quotes.map((c) => (
            <BCard key={c.who} style={{ padding: 28, display: "flex", flexDirection: "column" }}>
              <BStars rating={c.stars} size={18} />
              <p style={{ fontFamily: "var(--font-body)", fontSize: 16, lineHeight: 1.55, color: "var(--text-strong)", margin: "16px 0 18px", flex: 1 }}>“{c.q}”</p>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 14.5, color: "var(--ink)" }}>{c.who}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "var(--text-muted)", marginTop: 2 }}>{c.where}</div>
            </BCard>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: mob ? "1fr 1fr" : "repeat(4, 1fr)", gap: 16, marginTop: 22 }}>
          {stats.map(([v, l]) => (
            <div key={l} style={{ textAlign: "center", background: "var(--surface-subtle)", borderRadius: "var(--radius-lg)", padding: "24px 16px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: 38, color: "var(--brand-purple)", lineHeight: 1 }}>{v}</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13.5, color: "var(--text-muted)", marginTop: 6 }}>{l}</div>
            </div>
          ))}
        </div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 12.5, color: "var(--text-muted)", textAlign: "center", margin: "20px auto 0", maxWidth: 640 }}>Illustrative examples. Results vary by business, market and effort.</p>
      </BW>
    </BSec>
  );
}

/* ---------------- FAQ ---------------- */
function FAQSection() {
  const faqs = [
    ["Does this work for my type of business?", "Yes. The challenge is built for any local service business — salons, mechanics, dentists, trades, fitness studios, clinics and more. The method for getting found on Google is the same; only your examples differ."],
    ["How much time does it really take?", "About 20 minutes per step, and you work through them at your own pace. Each lesson is short and paired with a worksheet, so you spend your time doing rather than watching."],
    ["When does it start?", "The moment you accept. There's no cohort start date to wait for — Step 1 unlocks instantly and you work at your own pace from there."],
    ["Do I need any SEO or tech experience?", "None. It's built for business owners, not specialists. If you can use Google, you can do this challenge."],
    ["What is the $1,000 guarantee, exactly?", "If you complete every step, take the required actions and track your metrics, and you still don't see a noticeable improvement in your agreed Google numbers, you may be eligible to be paid $1,000. Full terms are provided when you join."],
    ["Is there really a money-back option too?", "Yes. On top of the results guarantee, you're covered by a 30-day money-back guarantee if the challenge isn't for you."],
    ["What if I already have a Google Business Profile?", "Perfect — most businesses do, but few use it properly. The challenge helps you audit and improve the profile you already have."],
    ["Can your team just do it for me?", "Yes. The challenge is DIY, but if you'd rather have it implemented for you, you finish with the option to book a call with our team."],
    ["How long do I get access?", "Lifetime access to the materials, so you can revisit them and reuse your growth plan whenever you like."],
  ];
  const [open, setOpen] = useBState(0);
  return (
    <BSec bg="paper" id="faq">
      <BW narrow>
        <BHd eyebrow="Before You Decide" title="Frequently Asked Questions" />
        <div style={{ marginTop: 40, display: "flex", flexDirection: "column", gap: 12 }}>
          {faqs.map(([q, a], i) => {
            const isOpen = open === i;
            return (
              <div key={q} style={{ background: "var(--white)", border: "1px solid var(--line)", borderRadius: "var(--radius-lg)", overflow: "hidden", boxShadow: isOpen ? "var(--shadow-sm)" : "none" }}>
                <button onClick={() => setOpen(isOpen ? -1 : i)} style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, padding: "20px 24px", background: "none", border: "none", cursor: "pointer", textAlign: "left", fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17, color: "var(--ink)" }}>
                  <span>{q}</span>
                  <span style={{ flex: "none", width: 26, height: 26, borderRadius: "50%", background: isOpen ? "var(--brand-purple)" : "var(--surface-subtle)", color: isOpen ? "#fff" : "var(--text-muted)", display: "grid", placeItems: "center", fontWeight: 700, fontSize: 18 }}>{isOpen ? "–" : "+"}</span>
                </button>
                {isOpen && <p style={{ fontFamily: "var(--font-body)", fontSize: 15.5, lineHeight: 1.6, color: "var(--text-body)", margin: 0, padding: "0 24px 22px" }}>{a}</p>}
              </div>
            );
          })}
        </div>
      </BW>
    </BSec>
  );
}

/* ---------------- FINAL CTA ---------------- */
function FinalCTA({ urgent }) {
  const mob = useBMob();
  return (
    <BSec bg="ink2">
      <BW narrow style={{ textAlign: "center" }}>
        <BEyebrow color="var(--gold)">The Last Step</BEyebrow>
        <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: "clamp(30px, 6vw, 52px)", color: "#fff", margin: "14px 0 0", letterSpacing: "-0.02em", textWrap: "balance" }}>
          You Know What Happens Next. <span style={{ color: "var(--gold)" }}>Accept The Challenge.</span>
        </h2>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 18, lineHeight: 1.6, color: "rgba(255,255,255,.74)", margin: "20px auto 0", maxWidth: 640 }}>
          A clear plan, about 20 minutes per step, and a $1,000 guarantee. The only thing left to do is start — and your next customer is already searching.
        </p>
        <div style={{ marginTop: 32 }}><BButton variant="gold" size="lg" arrow as="a" href="#accept">Accept The Challenge</BButton></div>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: "rgba(255,255,255,.5)", marginTop: 16 }}>
          Instant access · Day 1 unlocks immediately.
        </p>
      </BW>
    </BSec>
  );
}

/* ---------------- FOOTER ---------------- */
function FunnelFooter() {
  return (
    <footer style={{ background: "#070b14", padding: "44px 32px" }}>
      <BW style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 24, flexWrap: "wrap" }}>
        <BWordmark variant="light" size={22} style={{ textAlign: "left" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <span style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 600, fontSize: 15, color: "rgba(255,255,255,.55)" }}>Presented by</span>
          <img src={(window.__resources && window.__resources.newwaveLogo) || "../../../assets/newwave-logo-dark.png"} alt="New Wave Digital Marketing" style={{ height: 40 }} />
        </div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: "rgba(255,255,255,.4)" }}>© 2026 New Wave Digital Marketing. Results vary by market.</div>
      </BW>
    </footer>
  );
}

/* ---------------- ASSEMBLY ---------------- */
function ChallengeFunnel({ showPrice = true, urgent = true }) {
  const Top = window.LSCChallengeTop;
  return (
    <div style={{ background: "var(--white)" }}>
      <Top.Nav urgent={urgent} />
      <Top.Hero urgent={urgent} />
      <Top.VideoSection />
      <Top.AfterYouAccept />
      <Top.FiveDays />
      <IncludedSection />
      <GuaranteeSection />
      <OfferSection showPrice={showPrice} urgent={urgent} />
      <ProofSection />
      <FAQSection />
      <FinalCTA urgent={urgent} />
      <FunnelFooter />
    </div>
  );
}
window.ChallengeFunnel = ChallengeFunnel;
