"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

interface Post {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  tag: string;
  readTime: string;
}

const TAG_COLORS: Record<string, string> = {
  "Market Entry": "#C8A96E",
  "K-Beauty Ops": "#8BA888",
  "Fulfillment Basics": "#8888A8",
  "LATAM Expansion": "#A88888",
};

export default function InsightsPage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [activeTag, setActiveTag] = useState("All");

  useEffect(() => {
    fetch("/api/posts").then(r => r.json()).then(setPosts);
  }, []);

  const tags = ["All", ...Array.from(new Set(posts.map(p => p.tag)))];
  const filtered = activeTag === "All" ? posts : posts.filter(p => p.tag === activeTag);

  return (
    <>
      <Nav />
      <main style={{ paddingTop: "7rem", minHeight: "100vh" }}>
        <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 2rem" }}>
          <div style={{ marginBottom: "4rem" }}>
            <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "0.75rem" }}>Insights</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2rem, 4vw, 3rem)", marginBottom: "1rem" }}>
              What brands learn<br />the hard way
            </h1>
            <p style={{ color: "#888880", maxWidth: "480px", lineHeight: 1.7 }}>
              Practical guides on entering Mexico — customs, compliance, fulfillment operations, and the gaps most logistics vendors don't tell you about.
            </p>
          </div>

          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "3rem", flexWrap: "wrap" }}>
            {tags.map(tag => (
              <button key={tag} onClick={() => setActiveTag(tag)} style={{
                padding: "0.35rem 0.9rem",
                border: `1px solid ${activeTag === tag ? "#C8A96E" : "#2A2A2A"}`,
                borderRadius: "2px",
                fontSize: "0.75rem",
                color: activeTag === tag ? "#C8A96E" : "#555",
                fontFamily: "'JetBrains Mono', monospace",
                letterSpacing: "0.06em",
                background: "transparent",
                cursor: "pointer",
                transition: "all 0.2s",
              }}>{tag}</button>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1.5px", background: "#2A2A2A", marginBottom: "6rem" }}>
            {filtered.map(post => (
              <Link key={post.slug} href={`/insights/${post.slug}`} style={{ background: "#0A0A0A", padding: "2rem", textDecoration: "none", display: "block" }}
                onMouseEnter={e => (e.currentTarget.style.background = "#111")}
                onMouseLeave={e => (e.currentTarget.style.background = "#0A0A0A")}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.25rem" }}>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: TAG_COLORS[post.tag] || "#C8A96E", textTransform: "uppercase", letterSpacing: "0.1em" }}>{post.tag}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#444" }}>{post.readTime}</span>
                </div>
                <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.15rem", color: "#F0EDE6", marginBottom: "0.75rem", lineHeight: 1.35 }}>{post.title}</h2>
                <p style={{ color: "#888880", fontSize: "0.85rem", lineHeight: 1.65, marginBottom: "1.5rem" }}>{post.excerpt}</p>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ color: "#C8A96E", fontSize: "0.8rem" }}>Read →</span>
                  <span style={{ color: "#333", fontSize: "0.75rem", fontFamily: "'JetBrains Mono', monospace" }}>
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
