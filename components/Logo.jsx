import Link from "next/link";
import Image from "next/image";
import { site } from "../data/site";

// Official RBDS wordmark + brand name. `tone="light"` for dark backgrounds.
// Source files: /public/brand (from the RBDS brand kit). Never stretch or recolour.
export default function Logo({ tone = "dark", className = "" }) {
  const src = tone === "light" ? "/brand/rbds-wordmark-light.png" : "/brand/rbds-wordmark-dark.png";
  return (
    <Link href="/" className={`logo logo-${tone} ${className}`} aria-label={`${site.brand} — home`}>
      <Image src={src} alt="" width={756} height={214} className="logo-wm" priority={tone === "dark"} />
      <span className="logo-name" aria-hidden="true">RB Digital Studio</span>
    </Link>
  );
}
