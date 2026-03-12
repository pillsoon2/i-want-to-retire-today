import { MetadataRoute } from "next";

// Update SITE_URL once a custom domain is connected
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://iwanttoretiretoday.com";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE_URL,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
