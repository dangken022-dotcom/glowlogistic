import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ borderTop: "1px solid #2A2A2A", padding: "3rem 2rem 2rem", marginTop: "6rem" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr", gap: "3rem", marginBottom: "3rem" }}>
          <div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "1rem" }}>
              GLOW <span style={{ color: "#C8A96E" }}>LOGISTICS</span>
            </div>
            <p style={{ color: "#888880", fontSize: "0.875rem", lineHeight: 1.7, maxWidth: "280px" }}>
              End-to-end fulfillment for Korean beauty brands entering the Mexican market. Operated from Mexico City.
            </p>
            <p style={{ color: "#555", fontSize: "0.75rem", marginTop: "1rem", fontFamily: "'JetBrains Mono', monospace" }}>
              GLOW LOGISTICS SA DE CV
            </p>
          </div>
          <div>
            <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Services</p>
            {["IOR / Customs Clearance", "Warehousing", "Pick & Pack", "Last-Mile Delivery", "Returns Management"].map(s => (
              <p key={s} style={{ color: "#888880", fontSize: "0.875rem", marginBottom: "0.5rem" }}>{s}</p>
            ))}
          </div>
          <div>
            <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.1em", textTransform: "uppercase", marginBottom: "1rem" }}>Company</p>
            {[
              { label: "Insights", href: "/insights" },
              { label: "About", href: "/#about" },
              { label: "Contact", href: "/#contact" },
            ].map(item => (
              <Link key={item.label} href={item.href} style={{ display: "block", color: "#888880", fontSize: "0.875rem", marginBottom: "0.5rem", textDecoration: "none" }}>{item.label}</Link>
            ))}
          </div>
        </div>
        <div style={{ borderTop: "1px solid #1E1E1E", paddingTop: "1.5rem", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ color: "#555", fontSize: "0.75rem" }}>© 2025 Glow Logistics SA de CV. Mexico City.</p>
          <p style={{ color: "#555", fontSize: "0.75rem" }}>Built for K-Beauty brands entering LATAM.</p>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          footer > div > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
