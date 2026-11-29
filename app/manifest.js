import { site } from "../data/site";
export default function manifest() {
  return {
    name: site.brand, short_name: site.short, description: site.description, start_url: "/", display: "standalone",
    background_color: "#ffffff", theme_color: "#0B1120",
    icons: [
      { src: "/brand/rbds-icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/brand/rbds-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
    ],
  };
}
