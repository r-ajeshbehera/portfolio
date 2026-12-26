import "./globals.css";
import { Familjen_Grotesk, IBM_Plex_Sans, JetBrains_Mono } from "next/font/google";
import { me } from "../data/profile";

// Search engine ownership tags. Set these in the hosting dashboard (Environment variables), then redeploy:
// NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION = the content="..." value from Google Search Console (HTML tag method)
// NEXT_PUBLIC_BING_SITE_VERIFICATION   = the content="..." value from Bing Webmaster Tools (meta tag method)
const verification = {
  ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ? { google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION } : {}),
  ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } } : {}),
};

// Fonts are downloaded at build time and served from this site, so visitors' browsers never contact Google.
const display = Familjen_Grotesk({ subsets: ["latin"], weight: ["500", "600"], display: "swap", variable: "--nf-display" });
const body = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--nf-body" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], display: "swap", variable: "--nf-mono" });

const isPreview = process.env.VERCEL_ENV === "preview";

export const metadata = {
  ...(isPreview ? { robots: { index: false, follow: false } } : {}),
  ...(Object.keys(verification).length ? { verification } : {}),
  metadataBase: new URL(me.url),
  title: { default: "Rajesh Behera | MCA Student and Java Backend Developer", template: "%s | Rajesh Behera" },
  description: "Rajesh Behera, MCA student in Bhubaneswar building backends in Core Java, JDBC and MySQL. Open to entry-level software engineer roles from June 2027.",
  alternates: { canonical: "/" },
  openGraph: { title: "Rajesh Behera | MCA Student and Java Backend Developer", description: "Core Java, SQL and MySQL projects. Open to entry-level roles.", url: me.url, type: "profile", images: ["/images/profile.jpg"] },
};

export const viewport = { themeColor: "#f6f8fb" };

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person", "@id": `${me.url}/#person`, name: me.name,
      jobTitle: "MCA student",
      description: "MCA student at Silicon University, Bhubaneswar, building Java backends with Spring Boot, SQL and MySQL. Open to entry-level software engineer roles from June 2027. Founder of RB Digital Studio.",
      url: me.url, email: `mailto:${me.email}`, image: `${me.url}/images/profile.jpg`,
      affiliation: { "@type": "CollegeOrUniversity", name: "Silicon University, Bhubaneswar" },
      alumniOf: { "@type": "CollegeOrUniversity", name: "D.A.V. Autonomous College, Titilagarh" },
      knowsAbout: ["Java", "Object-oriented programming", "SQL", "MySQL", "JDBC", "Spring Boot", "REST APIs"],
      knowsLanguage: ["English", "Hindi", "Odia"],
      address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
      sameAs: [me.linkedin, me.github],
    },
    { "@type": "ProfilePage", "@id": `${me.url}/#profile`, url: me.url, name: "Rajesh Behera", mainEntity: { "@id": `${me.url}/#person` }, inLanguage: "en-IN" },
    { "@type": "WebSite", "@id": `${me.url}/#website`, url: me.url, name: "Rajesh Behera", publisher: { "@id": `${me.url}/#person` } },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      </head>
      <body><a className="skip-link" href="#main">Skip to content</a>{children}</body>
    </html>
  );
}
