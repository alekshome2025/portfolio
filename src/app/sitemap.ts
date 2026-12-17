import { MetadataRoute } from "next";

export const dynamic = "force-static";

const baseUrl = "https://portfolio-eosin-eight-60.vercel.app";

const staticRoutes = [
  "",
  "/projects",
  "/about",
  "/contact",
];

const projectSlugs = [
  "camera-scanner",
  "ai-prompt-lab",
  "admin-dashboard",
  "fiber-optic-generator",
  "android-tv-optimizer",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticUrls = staticRoutes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.8,
  }));

  const projectUrls = projectSlugs.map((slug) => ({
    url: `${baseUrl}/projects/${slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticUrls, ...projectUrls];
}