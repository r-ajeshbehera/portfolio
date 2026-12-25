import { me } from "../data/profile";
export default function robots() { return { rules: { userAgent: "*", allow: "/" }, sitemap: `${me.url}/sitemap.xml` }; }
