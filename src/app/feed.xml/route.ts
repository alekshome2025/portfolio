import { NextResponse } from "next/server";

export const dynamic = "force-static";

const siteUrl = "https://portfolio-eosin-eight-60.vercel.app";
const authorName = "Alex";
const authorEmail = "alekshome2022@gmail.com";

// TODO: Replace with actual blog posts from MDX files
const posts = [
  {
    title: "Как я перенёс Python/Tkinter на Next.js + FastAPI",
    description: "Полный разбор миграции Camera Scanner v3.22 с десктопа в веб: архитектура, трудности, результаты.",
    pubDate: new Date("2025-01-15"),
    slug: "camera-scanner-migration",
  },
  {
    title: "DEFIN prompt engineering: от теории к продакшену",
    description: "Как 7-частная формула DEFIN помогает писать промпты, которые работают стабильно на GPT-4o, Claude 3.5 и локальных моделях.",
    pubDate: new Date("2025-02-20"),
    slug: "defin-prompt-engineering",
  },
  {
    title: "RBAC + Audit Log на NextAuth v5 + Prisma Middleware",
    description: "Реализация ролевой модели доступа и полного аудита действий пользователей без боли.",
    pubDate: new Date("2025-03-10"),
    slug: "rbac-audit-log-nextauth-prisma",
  },
];

function formatDate(date: Date): string {
  return date.toUTCString();
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

export async function GET() {
  const itemsXml = posts
    .map((post) => `
    <item>
      <title>${escapeXml(post.title)}</title>
      <description>${escapeXml(post.description)}</description>
      <link>${siteUrl}/blog/${post.slug}</link>
      <guid isPermaLink="true">${siteUrl}/blog/${post.slug}</guid>
      <pubDate>${formatDate(post.pubDate)}</pubDate>
      <author>${authorEmail} (${authorName})</author>
    </item>
  `)
    .join("");

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Portfolio — Full Stack Developer Blog</title>
    <description>Статьи про Next.js, Python, FastAPI, AI интеграции, архитектуру и качество кода.</description>
    <link>${siteUrl}</link>
    <atom:link href="${siteUrl}/feed.xml" rel="self" type="application/rss+xml" />
    <language>ru</language>
    <copyright>Copyright © ${new Date().getFullYear()} ${authorName}. All rights reserved.</copyright>
    <lastBuildDate>${formatDate(new Date())}</lastBuildDate>
    ${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rssXml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}