import { me } from "../data/profile";
export default function sitemap() { return [{ url: me.url, lastModified: new Date(), priority: 1 }]; }
