import { MetadataRoute } from "next";

// Update SITE_URL once a custom domain is connected
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://iwanttoretiretoday.com";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
