import "./globals.css";
import { me } from "../data/profile";

export const metadata = {
  metadataBase: new URL(me.url),
  title: "Rajesh Behera | Java Backend Developer",
  description: "Rajesh Behera, MCA student in Bhubaneswar building backends in Core Java, JDBC and MySQL. Open to entry-level software engineer roles from June 2027.",
  alternates: { canonical: "/" },
  openGraph: { title: "Rajesh Behera | Java Backend Developer", description: "Core Java, SQL and MySQL projects. Open to entry-level roles.", url: me.url, type: "profile", images: ["/images/profile.jpg"] },
};

export const viewport = { themeColor: "#f6f8fb" };

const ld = {
  "@context": "https://schema.org", "@type": "Person", name: me.name, jobTitle: "Java Backend Developer",
  url: me.url, email: `mailto:${me.email}`, image: `${me.url}/images/profile.jpg`,
  alumniOf: ["Silicon University, Bhubaneswar", "D.A.V. Autonomous College, Titilagarh"],
  address: { "@type": "PostalAddress", addressLocality: "Bhubaneswar", addressRegion: "Odisha", addressCountry: "IN" },
  sameAs: [me.linkedin, me.github],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@500;600&family=IBM+Plex+Sans:wght@400;500&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body><a className="skip-link" href="#main">Skip to content</a>{children}</body>
    </html>
  );
}
