# Glow Logistics — glowlogistics.mx

Next.js 15 website for Glow Logistics SA de CV.
K-Beauty fulfillment operator based in Mexico City.

## Stack
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- MDX blog via gray-matter
- Deployed on Vercel

## Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## Adding a New Blog Post

1. Create a new `.md` file in `/content/insights/`
2. Add frontmatter:

```markdown
---
title: "Your Post Title"
excerpt: "Short description shown in cards."
date: "2025-02-15"
tag: "Market Entry"   # Market Entry | K-Beauty Ops | Fulfillment Basics | LATAM Expansion
readTime: "5 min"
---

Post body in Markdown...
```

3. Push to GitHub → Vercel auto-deploys.

## Deploy

Push to `main` branch. Vercel detects Next.js and deploys automatically.
Set custom domain in Vercel dashboard → musamx.net or glowlogistics.mx.
