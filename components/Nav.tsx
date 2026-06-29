"use client";
import { useState, useEffect } from "react";
import Link from "next/link";

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        padding: "0 2rem",
        height: "64px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        background: scrolled ? "rgba(10,10,10,0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid #2A2A2A" : "none",
        transition: "all 0.3s ease",
      }}
    >
      <Link href="/" style={{ textDecoration: "none" }}>
        <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.25rem", color: "#F0EDE6", letterSpacing: "0.02em" }}>
          GLOW <span style={{ color: "#C8A96E" }}>LOGISTICS</span>
        </span>
      </Link>

      {/* Desktop nav */}
      <div style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="desktop-nav">
        {[
          { label: "Services", href: "/#services" },
          { label: "How It Works", href: "/#how-it-works" },
          { label: "Insights", href: "/insights" },
          { label: "About", href: "/#about" },
        ].map((item) => (
          <Link key={item.label} href={item.href} style={{ color: "#888880", fontSize: "0.875rem", textDecoration: "none", letterSpacing: "0.04em", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#F0EDE6")}
            onMouseLeave={e => (e.currentTarget.style.color = "#888880")}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/#contact" style={{
          background: "#C8A96E",
          color: "#0A0A0A",
          padding: "0.5rem 1.25rem",
          borderRadius: "2px",
          fontSize: "0.8rem",
          fontWeight: 600,
          letterSpacing: "0.08em",
          textDecoration: "none",
          textTransform: "uppercase",
        }}>
          Get a Quote
        </Link>
      </div>

      {/* Mobile hamburger */}
      <button onClick={() => setMenuOpen(!menuOpen)} style={{ display: "none", background: "none", border: "none", color: "#F0EDE6", cursor: "pointer", fontSize: "1.5rem" }} className="mobile-menu-btn">
        {menuOpen ? "✕" : "☰"}
      </button>

      {menuOpen && (
        <div style={{
          position: "fixed", top: "64px", left: 0, right: 0,
          background: "#0A0A0A", borderBottom: "1px solid #2A2A2A",
          padding: "1.5rem 2rem", display: "flex", flexDirection: "column", gap: "1.25rem"
        }}>
          {[
            { label: "Services", href: "/#services" },
            { label: "How It Works", href: "/#how-it-works" },
            { label: "Insights", href: "/insights" },
            { label: "About", href: "/#about" },
            { label: "Get a Quote →", href: "/#contact" },
          ].map((item) => (
            <Link key={item.label} href={item.href} onClick={() => setMenuOpen(false)}
              style={{ color: "#F0EDE6", textDecoration: "none", fontSize: "1rem" }}>
              {item.label}
            </Link>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
