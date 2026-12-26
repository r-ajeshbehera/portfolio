import { me } from "../data/profile";
import { projects } from "../data/projects";
export default function sitemap() {
  return [
    { url: me.url, lastModified: new Date("2026-12-26"), priority: 1 },
    { url: `${me.url}/privacy`, lastModified: new Date("2026-12-26"), priority: 0.2 },
    ...projects.map((p) => ({ url: `${me.url}/projects/${p.slug}`, lastModified: new Date("2026-12-26"), priority: 0.8 })),
  ];
}
