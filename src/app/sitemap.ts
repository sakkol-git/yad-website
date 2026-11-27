import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://yadkh.org").replace(/\/+$/, "");

  const routes = [
    { path: "", priority: 1.0, changeFrequency: "weekly" as const },
    { path: "/programs", priority: 0.9, changeFrequency: "weekly" as const },
    { path: "/about", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/about/governance", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/about/team/resident", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/about/team/alumni", priority: 0.5, changeFrequency: "monthly" as const },
    { path: "/about/financials", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/programs/dltc", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/programs/community-schools", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/programs/porridge-for-hope", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/news", priority: 0.6, changeFrequency: "weekly" as const },
    { path: "/report", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/services/homestay", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/get-involved/volunteer", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/donate/flow", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/apply", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/impact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/get-involved", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/contact", priority: 0.8, changeFrequency: "monthly" as const },
    { path: "/donate", priority: 0.9, changeFrequency: "monthly" as const },
    { path: "/event", priority: 0.7, changeFrequency: "weekly" as const },
    { path: "/donors", priority: 0.6, changeFrequency: "monthly" as const },
    { path: "/partner", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/services", priority: 0.7, changeFrequency: "monthly" as const },
    { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
    { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
