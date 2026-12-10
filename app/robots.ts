import type { MetadataRoute } from "next";

const isPreview = process.env.VERCEL_ENV === "preview";

export default function robots(): MetadataRoute.Robots {
  if (isPreview) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://product-dev.advanc3dinc.com/sitemap.xml",
    host: "https://product-dev.advanc3dinc.com",
  };
}
