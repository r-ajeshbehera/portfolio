import { me } from "../../data/profile";

export const metadata = {
  title: "Privacy",
  description: "How this portfolio handles visitor information: no cookies, no analytics, no forms.",
  alternates: { canonical: "/privacy" },
};

export default function Privacy() {
  return (
    <>
      <header className="nav">
        <div className="container nav-row">
          <a className="wordmark" href="/">Rajesh Behera</a>
          <nav aria-label="Main" className="nav-links">
            <a href="/#work">Work</a>
            <a href="/#contact">Contact</a>
          </nav>
        </div>
      </header>
      <main id="main" className="pd">
        <section className="pd-hero">
          <div className="container" style={{ maxWidth: "46rem" }}>
            <h1>Privacy</h1>
            <p className="muted">Last updated 26 December 2026</p>
            <h2>What this site collects</h2>
            <p>Nothing directly. This portfolio has no contact form, no sign-up, no cookies, no analytics and no advertising. The fonts are served from this site, so your browser does not contact Google or any other third party to show these pages.</p>
            <h2>Hosting</h2>
            <p>The site is hosted on Vercel. Like any web host, Vercel receives technical request data (such as your IP address and browser type) to deliver pages and protect the service. I do not use that data to identify visitors. Vercel&apos;s own privacy policy explains how it handles it.</p>
            <h2>If you email me</h2>
            <p>If you write to <a href={`mailto:${me.email}`}>{me.email}</a>, I use your message only to reply, for example about a job opportunity or a project. I do not add you to any mailing list. You can ask me to delete our email conversation at any time.</p>
            <h2>Links to other sites</h2>
            <p>Links to GitHub, LinkedIn and RB Digital Studio take you to sites with their own privacy policies.</p>
            <p><a href="/">Back to the portfolio</a></p>
          </div>
        </section>
      </main>
    </>
  );
}
