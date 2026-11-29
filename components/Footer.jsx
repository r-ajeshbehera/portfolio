import Link from "next/link";
import Icon from "./Icon";
import BackToTop from "./BackToTop";
import Image from "next/image";
import { site, services, liveStudioSocial } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="ftr">
      <div className="container ftr-top">
        <div className="ftr-brand">
          <Link href="/" className="ftr-logo" aria-label={`${site.brand} — home`}><Image src="/brand/rbds-logo-full-dark.png" alt={`${site.brand} — ${site.tagline}`} width={636} height={374} sizes="220px" /></Link>
          <p>{site.positioning} Founded by {site.founder} in {site.location}, working with businesses across India.</p>
          <p className="ftr-areas">Serving Bhubaneswar, Cuttack, Puri, Odisha and clients across India — online.</p>
          {liveStudioSocial.length > 0 && (
            <div className="ftr-social" aria-label={`${site.brand} on social media`}>
              {liveStudioSocial.map((s) => <a key={s.platform} href={s.url} target="_blank" rel="noopener noreferrer" aria-label={`${site.brand} on ${s.platform}`}><Icon name={s.icon} size={18} /></a>)}
            </div>
          )}
          <p className="ftr-founder">Founder profiles:{" "}
            <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>{" · "}
            <a href={site.social.github} target="_blank" rel="noopener noreferrer">GitHub</a>{" · "}
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          </p>
        </div>
        <div>
          <h2>Services</h2>
          <ul>{services.filter((s) => s.status !== "coming").map((s) => <li key={s.slug}><Link href={`/services/${s.slug}`}>{s.title}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Studio</h2>
          <ul>
            <li><Link href="/about">About</Link></li>
            <li><Link href="/work">Work</Link></li>
            <li><Link href="/demos">Live demos</Link></li>
            <li><Link href="/process">Process</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/industries">Industries</Link></li>
            <li><Link href="/blog">Insights</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul className="ftr-contact">
            <li><Icon name="mail" size={18} /><a href={`mailto:${site.email}`}>{site.email}</a></li>
            {site.phone && <li><Icon name="phone" size={18} /><a href={`tel:${site.phone.replace(/\s/g, "")}`}>{site.phone}</a></li>}
            <li><Icon name="pin" size={18} /><span>{site.location}</span></li>
            <li><Icon name="clock" size={18} /><span>{site.hours}</span></li>
          </ul>
          <Link href="/contact" className="btn btn-primary btn-sm">Start a project <Icon name="arrow" size={16} /></Link>
        </div>
      </div>
      <div className="container ftr-big" aria-hidden="true">{site.marketingLine}</div>
      <div className="container ftr-bottom">
        <span>© {year} {site.brand} ({site.short}). All rights reserved.</span>
        <span className="ftr-legal">
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/accessibility">Accessibility</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </span>
      </div>
      <BackToTop />
    </footer>
  );
}
