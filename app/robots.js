import { me } from "../data/profile";

// Vercel sets VERCEL_ENV to "production" or "preview". Preview deployments stay out of search results.
const isPreview = process.env.VERCEL_ENV === "preview";

export default function robots() {
  if (isPreview) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${me.url}/sitemap.xml` };
}
