import type { MetadataRoute } from "next";
import { policiesPageData } from "./[slug]/policiesPageData";
import { articles, SITE_URL } from "./blogs/components/pagedata";
import { roomsPageData } from "./rooms/[slug]/roomsPageData";

const STATIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
  priority: number;
}> = [
  { path: "/", changeFrequency: "weekly", priority: 1.0 },
  { path: "/about-us/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/rooms/", changeFrequency: "weekly", priority: 0.9 },
  { path: "/restobar/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/meetings-and-events/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/pet-welcoming/", changeFrequency: "monthly", priority: 0.8 },
  { path: "/gallery/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/nearby-places/", changeFrequency: "monthly", priority: 0.7 },
  { path: "/blogs/", changeFrequency: "weekly", priority: 0.8 },
  { path: "/contact-us/", changeFrequency: "monthly", priority: 0.8 },
];

function parseDateOrNow(value?: string): Date {
  if (!value) return new Date();
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

/** Generates the XML sitemap for Arkaya Mukteshwar across static, room, blog, and policy pages. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map(
    ({ path, changeFrequency, priority }) => ({
      url: `${SITE_URL}${path}`,
      lastModified: now,
      changeFrequency,
      priority,
    })
  );

  const roomEntries: MetadataRoute.Sitemap = roomsPageData.map((room) => ({
    url: `${SITE_URL}/rooms/${room.slug}/`,
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = articles.map((article) => ({
    url: `${SITE_URL}/blogs/${article.slug}/`,
    lastModified: parseDateOrNow(article.publishedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const policyEntries: MetadataRoute.Sitemap = policiesPageData.map((policy) => ({
    url: `${SITE_URL}/${policy.slug}/`,
    lastModified: now,
    changeFrequency: "yearly",
    priority: 0.3,
  }));

  return [...staticEntries, ...roomEntries, ...blogEntries, ...policyEntries];
}
