import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://divanshu.doctunes.io";
  
  const pages = [
    { path: "", changeFrequency: "daily" as const, priority: 1.0 },
    { path: "/docs", changeFrequency: "weekly" as const, priority: 0.9 },
    { path: "/docs/quickstart", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/docs/architecture", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/docs/cli", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/docs/configuration", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/docs/deployment", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/docs/security", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/api-reference", changeFrequency: "weekly" as const, priority: 0.85 },
    { path: "/playground", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/pricing", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/showcase", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/starters", changeFrequency: "weekly" as const, priority: 0.8 },
    { path: "/blog", changeFrequency: "weekly" as const, priority: 0.75 },
    { path: "/changelog", changeFrequency: "weekly" as const, priority: 0.7 },
    { path: "/integrations", changeFrequency: "weekly" as const, priority: 0.75 },
    { path: "/faq", changeFrequency: "weekly" as const, priority: 0.7 },
    { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/contact", changeFrequency: "monthly" as const, priority: 0.7 },
    { path: "/privacy", changeFrequency: "monthly" as const, priority: 0.6 },
  ];

  const languages = ["fr", "hi", "de"];

  return pages.map(({ path, changeFrequency, priority }) => {
    const alternatesLanguages: Record<string, string> = {
      "x-default": `${baseUrl}${path}`,
    };

    languages.forEach((lang) => {
      alternatesLanguages[lang] = `https://${lang}.divanshu.doctunes.io${path}`;
    });

    return {
      url: `${baseUrl}${path}`,
      lastModified: new Date("2026-09-21T14:00:00.000Z"),
      changeFrequency,
      priority,
      alternates: {
        languages: alternatesLanguages,
      },
    };
  });
}
