import { getPost, getAllPosts } from "@/lib/posts";
import { notFound } from "next/navigation";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Link from "next/link";

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map(p => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: `${post.title} | Glow Logistics`,
    description: post.excerpt,
  };
}

function renderMarkdown(content: string): string {
  return content
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^## (.+)$/gm, '<h2>$1</h2>')
    .replace(/^# (.+)$/gm, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/```[\w]*\n([\s\S]*?)```/g, '<pre><code>$1</code></pre>')
    .replace(/^\[(.+?)\]\((.+?)\)$/gm, '<a href="$2">$1</a>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .replace(/^---$/gm, '<hr style="border-color:#2A2A2A;margin:2rem 0"/>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    .replace(/^(?!<[hupolicd]|<pre|<hr|<blockquote)(.+)$/gm, '<p>$1</p>')
    .replace(/<p><\/p>/g, '')
    .replace(/^> (.+)$/gm, '<blockquote>$1</blockquote>');
}

const TAG_COLORS: Record<string, string> = {
  "Market Entry": "#C8A96E",
  "K-Beauty Ops": "#8BA888",
  "Fulfillment Basics": "#8888A8",
  "LATAM Expansion": "#A88888",
};

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const allPosts = getAllPosts();
  const related = allPosts.filter(p => p.slug !== slug && p.tag === post.tag).slice(0, 2);

  return (
    <>
      <Nav />
      <main style={{ paddingTop: "7rem", minHeight: "100vh" }}>
        {/* Header */}
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 2rem 4rem" }}>
          <Link href="/insights" style={{ color: "#888880", fontSize: "0.8rem", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: "0.4rem", marginBottom: "2.5rem" }}>
            ← All Insights
          </Link>

          <div style={{ display: "flex", gap: "1rem", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap" }}>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: TAG_COLORS[post.tag] || "#C8A96E", textTransform: "uppercase", letterSpacing: "0.1em", border: `1px solid ${TAG_COLORS[post.tag] || "#C8A96E"}22`, padding: "0.25rem 0.6rem", borderRadius: "2px" }}>{post.tag}</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#444" }}>{post.readTime} read</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#444" }}>
              {new Date(post.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
            </span>
          </div>

          <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.2, marginBottom: "1.5rem" }}>{post.title}</h1>
          <p style={{ color: "#888880", fontSize: "1rem", lineHeight: 1.7, paddingBottom: "2rem", borderBottom: "1px solid #1E1E1E" }}>{post.excerpt}</p>

          {/* Article body */}
          <div className="prose-glow" style={{ marginTop: "2.5rem" }}
            dangerouslySetInnerHTML={{ __html: renderMarkdown(post.content) }} />

          {/* CTA */}
          <div style={{ marginTop: "4rem", padding: "2rem", background: "#0F0F0F", border: "1px solid #2A2A2A", borderRadius: "2px" }}>
            <p style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.1rem", marginBottom: "0.5rem" }}>Planning your Mexico entry?</p>
            <p style={{ color: "#888880", fontSize: "0.875rem", marginBottom: "1.25rem", lineHeight: 1.6 }}>
              Get a realistic assessment — timelines, costs, and what to prepare. No sales pitch.
            </p>
            <Link href="/#contact" style={{ background: "#C8A96E", color: "#0A0A0A", padding: "0.6rem 1.5rem", borderRadius: "2px", fontWeight: 700, fontSize: "0.8rem", letterSpacing: "0.06em", textTransform: "uppercase", textDecoration: "none", display: "inline-block" }}>
              Get a Quote
            </Link>
          </div>

          {/* Related posts */}
          {related.length > 0 && (
            <div style={{ marginTop: "4rem" }}>
              <p style={{ color: "#C8A96E", fontSize: "0.75rem", letterSpacing: "0.12em", textTransform: "uppercase", marginBottom: "1.5rem" }}>Related</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "1.5px", background: "#2A2A2A" }}>
                {related.map(r => (
                  <Link key={r.slug} href={`/insights/${r.slug}`} style={{ background: "#0A0A0A", padding: "1.5rem", textDecoration: "none", display: "block" }}
                    onMouseEnter={e => (e.currentTarget.style.background = "#111")}
                    onMouseLeave={e => (e.currentTarget.style.background = "#0A0A0A")}
                  >
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "0.65rem", color: "#C8A96E" }}>{r.tag}</span>
                    <h3 style={{ fontFamily: "'Playfair Display', serif", fontSize: "1rem", color: "#F0EDE6", margin: "0.5rem 0", lineHeight: 1.35 }}>{r.title}</h3>
                    <span style={{ color: "#C8A96E", fontSize: "0.75rem" }}>Read →</span>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
