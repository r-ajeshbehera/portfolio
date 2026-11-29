import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "./globals.css";
import Script from "next/script";
import Header from "../components/Header";
import Footer from "../components/Footer";
import Reveal from "../components/Reveal";
import MobileBar from "../components/MobileBar";
import Tilt from "../components/Tilt";
import { JsonLd } from "../components/Blocks";
import { site, services, liveStudioSocial } from "../data/site";

const title = `${site.brand} | Web Development, SEO & Automation in Bhubaneswar`;
const gaId = process.env.NEXT_PUBLIC_GA_ID;

export const metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s | ${site.brand}` },
  description: site.description,
  keywords: ["RB Digital Studio", "RBDS", "website design Bhubaneswar", "web development Odisha", "SEO services Bhubaneswar", "small business website India", "business automation", "Google Sheets dashboard", "website maintenance"],
  authors: [{ name: site.founder }],
  creator: site.founder,
  openGraph: { title, description: site.description, url: site.url, siteName: site.brand, type: "website", locale: "en_IN" },
  twitter: { card: "summary_large_image", title, description: site.description },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: false },
  alternates: { canonical: "/", types: { "application/rss+xml": [{ url: "/feed.xml", title: `${site.brand} — Insights` }] } },
  ...(process.env.NEXT_PUBLIC_GSC_VERIFICATION ? { verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION } } : {}),
};

export const viewport = { width: "device-width", initialScale: 1, themeColor: "#0B1120" };

const orgLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.brand,
      alternateName: [site.short, site.legacyBrand],
      slogan: site.tagline,
      description: site.description,
      url: site.url,
      logo: `${site.url}/brand/rbds-icon-512.png`,
      email: site.email,
      ...(site.phone ? { telephone: site.phone } : {}),
      founder: { "@id": `${site.url}/#founder` },
      address: { "@type": "PostalAddress", addressLocality: site.city, addressRegion: site.region, addressCountry: "IN" },
      areaServed: [{ "@type": "City", name: "Bhubaneswar" }, { "@type": "State", name: "Odisha" }, { "@type": "Country", name: "India" }],
      knowsLanguage: ["en", "hi", "or"],
      ...(liveStudioSocial.length ? { sameAs: liveStudioSocial.map((s) => s.url) } : {}),
      hasOfferCatalog: {
        "@type": "OfferCatalog", name: "Digital services",
        itemListElement: services.filter((s) => s.status !== "coming").map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, url: `${site.url}/services/${s.slug}` } })),
      },
    },
    { "@type": "Person", "@id": `${site.url}/#founder`, name: site.founder, jobTitle: "Founder", worksFor: { "@id": `${site.url}/#organization` }, url: `${site.url}/about`, sameAs: Object.values(site.social) },
    { "@type": "WebSite", "@id": `${site.url}/#website`, url: site.url, name: site.brand, alternateName: site.short, publisher: { "@id": `${site.url}/#organization` }, inLanguage: "en-IN" },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body>
        <a className="skip" href="#main">Skip to content</a>
        <JsonLd data={orgLd} />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Reveal />
        <MobileBar />
        <Tilt />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">{`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${gaId}');`}</Script>
          </>
        )}
      </body>
    </html>
  );
}
