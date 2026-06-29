"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

const FLOW_STEPS = [
  { code: "KR → MX", label: "Korea Departure" },
  { code: "ICN / GMP", label: "Air Freight" },
  { code: "MEX Customs", label: "IOR Clearance" },
  { code: "CDMX WH", label: "Glow Warehouse" },
  { code: "Pick & Pack", label: "Order Fulfilled" },
  { code: "Last Mile", label: "Delivered in Mexico" },
];

function HeroFlow() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setActive(p => (p + 1) % FLOW_STEPS.length), 1800);
    return () => clearInterval(t);
  }, []);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "0", flexWrap: "wrap", justifyContent: "center", margin: "3rem 0 2rem" }}>
      {FLOW_STEPS.map((step, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center" }}>
          <div style={{
            padding: "0.5rem 1rem",
            border: `1px solid ${i === active ? "#C8A96E" : "#2A2A2A"}`,
            borderRadius: "2px",
            transition: "all 0.4s ease",
            background: i === active ? "rgba(200,169,110,0.08)" : "transparent",
          }}>
            <div style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "0.75rem",
              color: i === active ? "#C8A96E" : "#555",
              fontWeight: 500,
              transition: "color 0.4s",
            }}>{step.code}</div>
            <div style={{
              fontSize: "0.65rem",
              color: i === active ? "#888880" : "#333",
              marginTop: "2px",
              transition: "color 0.4s",
            }}>{step.label}</div>
          </div>
          {i < FLOW_STEPS.length - 1 && (
            <div style={{ width: "24px", height: "1px", background: "#2A2A2A", position: "relative" }}>
              <div style={{
                position: "absolute", top: "-4px", right: 0,
                color: "#333", fontSize: "0.6rem",
              }}>▶</div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

const SERVICES = [
  {
    icon: "📋",
    title: "IOR / Customs Clearance",
    desc: "Your Korean brand doesn't need a Mexican entity. We act as Importer of Record — your goods enter Mexico under our fiscal registration. No COFEPRIS surprises.",
    note: "Most Korean brands get stuck here. We don't.",
  },
  {
    icon: "🏭",
    title: "Bonded Warehousing",
    desc: "Mexico City facility with FEFO inventory management, lot tracking, and real-time visibility via our proprietary WMS. Beauty-grade handling as standard.",
    note: "Expiry date management built in — not optional.",
  },
  {
    icon: "📦",
    title: "Pick, Pack & Kitting",
    desc: "Per-SKU accuracy tracking. Custom packaging, gift sets, influencer kits — all handled. We maintain written SLA targets, not verbal promises.",
    note: "99.5% accuracy SLA. In writing.",
  },
  {
    icon: "🚚",
    title: "Last-Mile Delivery",
    desc: "Multi-carrier network across Mexico. Amazon MX, Mercado Libre, Shopify DTC, and B2B retailer fulfillment — from the same inventory pool.",
    note: "1–3 days CDMX. 3–6 days national.",
  },
  {
    icon: "↩️",
    title: "Returns Management",
    desc: "Returns in Mexico are complex. We handle COFEPRIS-compliant inspection, restocking decisions, and disposal — with full documentation trail.",
    note: "Most 3PLs in Mexico treat this as an afterthought.",
  },
  {
    icon: "🔗",
    title: "OMS Integration",
    desc: "Our proprietary OMS connects your sales channels to our warehouse. Orders flow in, status flows out — no manual exports, no spreadsheet reconciliations.",
    note: "Shopify, WooCommerce, direct API available.",
  },
];

const STEPS = [
  { n: "01", title: "Consult & Plan", body: "We map your SKUs, volume, and channel mix. If you're pre-launch, we'll tell you what's realistic — not what you want to hear. Timeline, duties, COFEPRIS requirements — all on the table." },
  { n: "02", title: "Korea → Mexico Transit", body: "Air freight from ICN/GMP. Typical transit: 5–8 days to Mexico City. We coordinate with your Korean freight agent or handle origin logistics directly." },
  { n: "03", title: "IOR Customs Clearance", body: "Goods arrive at MEX or AICM. We clear under our IOR registration. Typical clearance: 2–5 business days. We handle COFEPRIS labeling compliance review before shipment." },
  { n: "04", title: "Inbound & Quality Check", body: "Products received at our CDMX warehouse. Every unit counted, condition verified, lot numbers and expiry dates logged. Discrepancies documented and reported within 24h." },
  { n: "05", title: "Order Fulfillment", body: "Orders from any channel land in our OMS. Picked, packed, labeled. SLA: same-day processing for orders received before 2pm. You get real-time stock visibility — always." },
  { n: "06", title: "Delivery & Reporting", body: "Multi-carrier dispatch. Tracking pushed to your channel automatically. Monthly performance reports: accuracy rate, on-time delivery, return rate, inventory reconciliation." },
];

const POSTS = [
  { slug: "cofepris-labeling-mistakes", tag: "Market Entry", title: "3 Reasons Korean Cosmetics Get Held at Mexico Customs", excerpt: "COFEPRIS labeling requirements catch most Korean brands off guard. Here's what actually happens — and what prevents it." },
  { slug: "ior-explained", tag: "K-Beauty Ops", title: "What IOR Really Means for Your Brand in Mexico", excerpt: "Importer of Record isn't just paperwork. It determines who's liable, how duties are calculated, and whether your products can be sold legally." },
  { slug: "fulfillment-sla-guide", tag: "Fulfillment Basics", title: "Reading a Mexico Fulfillment Quote: The Hidden Cost Items", excerpt: "Volumetric weight, COD fees, return handling, peak surcharges — what vendors list and what they don't." },
];

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        {/* HERO */}
        <section style={{ minHeight: "100vh", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "8rem 2rem 4rem", position: "relative", overflow: "hidden" }}>
          <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse at 50% 40%, rgba(200,169,110,0.06) 0%, transparent 65%)", pointerEvents: "none" }} />
          <div style={{ position: "relative", maxWidth: "900px" }}>
            <div style={{ display: "inline-block", border: "1px solid #2A2A2A", padding: "0.3rem 0.9rem", borderRadius: "2px", marginBottom: "2rem" }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "#C8A96E", letterSpacing: "0.12em", textTransform: "uppercase" }}>Mexico City · GLOW LOGISTICS SA DE CV</span>
            </div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.5rem, 6vw, 4.5rem)", lineHeight: 1.15, fontWeight: 700, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>
              Your K-Beauty brand,<br />
              <span style={{ color: "#C8A96E", fontStyle: "italic" }}>selling in Mexico.</span>
            </h1>
            <p style={{ fontSize: "1.1rem", color: "#888880", maxWidth: "560px", margin: "0 auto 2.5rem", lineHeight: 1.7 }}>
              End-to-end fulfillment operated from Mexico City. IOR, warehousing, and last-mile delivery — without you needing a Mexican entity.
            </p>
            <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
              <Link href="#contact" style={{ background: "#C8A96E", color: "#0A0A0A", padding: "0.875rem 2rem", borderRadius: "2px", fontWeight: 700, fontSize: "0.875rem", letterSpacing: "0.06em", textTransform: "uppercase", textDecoration: "none" }}>
                Get a Quote
              </Link>
              <Link href="#how-it-works" style={{ border: "1px solid #2A2A2A", color: "#F0EDE6", padding: "0.875rem 2rem", borderRadius: "2px", fontWeight: 400, fontSize: "0.875rem", textDecoration: "none" }}>
                See How It Works
              </Link>
            </div>
            <HeroFlow />
            <div style={{ display: "flex", gap: "3rem", justifyContent: "center", marginTop: "1rem", flexWrap: "wrap" }}>
              {[["99.5%", "Accuracy SLA"], ["2–5 days", "Customs clearance"], ["CDMX", "Based & operated"]].map(([val, lbl]) => (
                <div key={lbl} style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "1.25rem", color: "#C8A96E", fontWeight: 500 }}>{val}</div>
                  <div style={{ fontSize: "0.75rem", color: "#555", marginTop: "0.2rem" }}>{lbl}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* REALITY CHECK BANNER */}
        <section style={{ background: "#0F0F0F", borderTop: "1px solid #1E1E1E", borderBottom: "1px solid #1E1E1E", padding: "2rem" }}>
          <div style={{ maxWidth: "900px", margin: "0 auto", display: "flex", gap: "1rem", alignItems: "flex-start" }}>
            <div style={{ color: "#C8A96E", fontSize: "1.25rem", marginTop: "0.1rem", flexShrink: 0 }}>⚠</div>
            <div>
              <p style={{ fontSize: "0.875rem", color: "#888880", lineHeight: 1.7 }}>
                <strong style={{ color: "#F0EDE6" }}>What most Korean brands don't know before entering Mexico:</strong>{" "}
                COFEPRIS requires Spanish labeling with specific font sizes and mandatory fields before your product can be sold — not just cleared through customs. Most shipments that get delayed aren't stopped by duties. They're stopped by a missing "Fabricado en Corea del Sur" or an incorrect ingredient list format. We catch these before your goods leave Korea.
              </p>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section id="services" style={{ padding: "6rem 2rem", maxWidth: "1100px", margin: "0 auto" }}>
          <div style={{ marginBottom: "3.5rem" }}>
            <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>What We Do</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", lineHeight: 1.2 }}>
              Built for beauty.<br />Operated in Mexico.
            </h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: "1.5px", background: "#2A2A2A" }}>
            {SERVICES.map((s) => (
              <div key={s.title} style={{ background: "#0A0A0A", padding: "2rem", transition: "background 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#111")}
                onMouseLeave={e => (e.currentTarget.style.background = "#0A0A0A")}
              >
                <div style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>{s.icon}</div>
                <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.75rem" }}>{s.title}</h3>
                <p style={{ color: "#888880", fontSize: "0.875rem", lineHeight: 1.7, marginBottom: "1rem" }}>{s.desc}</p>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "#C8A96E" }}>→ {s.note}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how-it-works" style={{ padding: "6rem 2rem", background: "#0A0A0A", borderTop: "1px solid #1E1E1E" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <div style={{ marginBottom: "3.5rem" }}>
              <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>The Process</p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>Korea to Mexican doorstep — what actually happens</h2>
            </div>
            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", left: "1.6rem", top: 0, bottom: 0, width: "1px", background: "#1E1E1E" }} />
              {STEPS.map((step, i) => (
                <div key={i} style={{ display: "flex", gap: "2rem", marginBottom: "3rem", position: "relative" }}>
                  <div style={{ width: "3.2rem", height: "3.2rem", border: "1px solid #C8A96E", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, background: "#0A0A0A", position: "relative", zIndex: 1 }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.7rem", color: "#C8A96E" }}>{step.n}</span>
                  </div>
                  <div style={{ paddingTop: "0.5rem" }}>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>{step.title}</h3>
                    <p style={{ color: "#888880", fontSize: "0.875rem", lineHeight: 1.75 }}>{step.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* INSIGHTS PREVIEW */}
        <section id="insights" style={{ padding: "6rem 2rem" }}>
          <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "3rem", flexWrap: "wrap", gap: "1rem" }}>
              <div>
                <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Insights</p>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)" }}>What brands learn the hard way</h2>
              </div>
              <Link href="/insights" style={{ color: "#C8A96E", fontSize: "0.875rem", textDecoration: "none", borderBottom: "1px solid #C8A96E", paddingBottom: "2px" }}>All articles →</Link>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "1.5px", background: "#2A2A2A" }}>
              {POSTS.map((post) => (
                <Link key={post.slug} href={`/insights/${post.slug}`} style={{ background: "#0A0A0A", padding: "2rem", textDecoration: "none", display: "block", transition: "background 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.background = "#111")}
                  onMouseLeave={e => (e.currentTarget.style.background = "#0A0A0A")}
                >
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#C8A96E", textTransform: "uppercase", letterSpacing: "0.1em" }}>{post.tag}</span>
                  <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", color: "#F0EDE6", margin: "0.75rem 0", lineHeight: 1.35 }}>{post.title}</h3>
                  <p style={{ color: "#888880", fontSize: "0.85rem", lineHeight: 1.65 }}>{post.excerpt}</p>
                  <p style={{ color: "#C8A96E", fontSize: "0.8rem", marginTop: "1.5rem" }}>Read →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" style={{ padding: "6rem 2rem", background: "#0A0A0A", borderTop: "1px solid #1E1E1E" }}>
          <div style={{ maxWidth: "800px", margin: "0 auto" }}>
            <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>About</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginBottom: "2rem" }}>We are the operator, not the middleman</h2>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "3rem" }}>
              <div>
                <p style={{ color: "#888880", fontSize: "0.9rem", lineHeight: 1.8, marginBottom: "1.25rem" }}>
                  Glow Logistics is a direct warehouse operator and fulfillment provider based in Mexico City. We own and run our facility — we don't subcontract your inventory to a third party.
                </p>
                <p style={{ color: "#888880", fontSize: "0.9rem", lineHeight: 1.8 }}>
                  We specialize in Korean beauty and consumer goods because that's the category where logistics gaps are most expensive. COFEPRIS compliance, Spanish labeling, and IOR structure are our core competency — not an add-on service.
                </p>
              </div>
              <div style={{ borderLeft: "1px solid #1E1E1E", paddingLeft: "3rem" }}>
                {[
                  ["Korean-speaking team", "Bilingual ops and client support"],
                  ["Mexico City operation", "Vallejo logistics district, CDMX"],
                  ["Proprietary WMS/OMS", "Built for beauty-sector inventory"],
                  ["LATAM vision", "Hub-and-spoke expansion across LatAm"],
                ].map(([title, sub]) => (
                  <div key={title} style={{ marginBottom: "1.5rem" }}>
                    <p style={{ fontSize: "0.875rem", fontWeight: 600, color: "#F0EDE6" }}>{title}</p>
                    <p style={{ fontSize: "0.8rem", color: "#555", marginTop: "0.2rem" }}>{sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" style={{ padding: "6rem 2rem" }}>
          <div style={{ maxWidth: "600px", margin: "0 auto", textAlign: "center" }}>
            <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Get Started</p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 3vw, 2.5rem)", marginBottom: "1rem" }}>Ready to enter Mexico?</h2>
            <p style={{ color: "#888880", fontSize: "0.9rem", marginBottom: "3rem", lineHeight: 1.7 }}>
              Tell us about your brand and we'll come back with a realistic assessment — timelines, costs, and what to prepare. No sales pitch, no obligation.
            </p>
            <form style={{ display: "flex", flexDirection: "column", gap: "1rem", textAlign: "left" }}
              onSubmit={e => { e.preventDefault(); alert("Thank you — we'll be in touch within 1 business day."); }}>
              {[
                { name: "brand", label: "Brand Name", placeholder: "e.g. SKIN1004" },
                { name: "email", label: "Email", placeholder: "name@company.com" },
                { name: "volume", label: "Monthly Order Volume (est.)", placeholder: "e.g. 500–2,000 orders/month" },
                { name: "channel", label: "Target Sales Channel", placeholder: "e.g. Amazon MX, Mercado Libre, own store" },
              ].map(field => (
                <div key={field.name}>
                  <label style={{ fontSize: "0.75rem", color: "#888880", letterSpacing: "0.06em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>{field.label}</label>
                  <input name={field.name} placeholder={field.placeholder} style={{ width: "100%", background: "#0F0F0F", border: "1px solid #2A2A2A", borderRadius: "2px", padding: "0.75rem 1rem", color: "#F0EDE6", fontSize: "0.875rem", outline: "none" }}
                    onFocus={e => (e.target.style.borderColor = "#C8A96E")}
                    onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
                </div>
              ))}
              <div>
                <label style={{ fontSize: "0.75rem", color: "#888880", letterSpacing: "0.06em", textTransform: "uppercase", display: "block", marginBottom: "0.4rem" }}>Anything else we should know?</label>
                <textarea rows={3} style={{ width: "100%", background: "#0F0F0F", border: "1px solid #2A2A2A", borderRadius: "2px", padding: "0.75rem 1rem", color: "#F0EDE6", fontSize: "0.875rem", outline: "none", resize: "vertical" }}
                  onFocus={e => (e.target.style.borderColor = "#C8A96E")}
                  onBlur={e => (e.target.style.borderColor = "#2A2A2A")} />
              </div>
              <button type="submit" style={{ background: "#C8A96E", color: "#0A0A0A", padding: "0.9rem", borderRadius: "2px", fontWeight: 700, fontSize: "0.875rem", letterSpacing: "0.08em", textTransform: "uppercase", border: "none", cursor: "pointer", marginTop: "0.5rem", transition: "opacity 0.2s" }}
                onMouseEnter={e => (e.currentTarget.style.opacity = "0.85")}
                onMouseLeave={e => (e.currentTarget.style.opacity = "1")}>
                Send Inquiry
              </button>
            </form>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
