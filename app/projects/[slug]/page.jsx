import Image from "next/image";
import { notFound } from "next/navigation";
import { me } from "../../../data/profile";
import { projects, projectBySlug } from "../../../data/projects";

export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) return {};
  const title = `${p.title}: ${p.tagline.replace(/\.$/, "")}`;
  return {
    title,
    description: p.summary,
    alternates: { canonical: `/projects/${p.slug}` },
    openGraph: { title, description: p.summary, url: `/projects/${p.slug}`, type: "article", images: [{ url: p.shots[0].src }] },
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const url = `${me.url}/projects/${p.slug}`;
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareSourceCode",
        "@id": `${url}#code`,
        name: p.title,
        description: p.summary,
        codeRepository: p.repo,
        programmingLanguage: ["Java", "TypeScript", "SQL"],
        author: { "@id": `${me.url}/#person` },
        url,
        image: `${me.url}${p.shots[0].src}`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Rajesh Behera", item: me.url },
          { "@type": "ListItem", position: 2, name: "Projects", item: `${me.url}/#work` },
          { "@type": "ListItem", position: 3, name: p.title, item: url },
        ],
      },
    ],
  };
  const others = projects.filter((x) => x.slug !== p.slug);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="nav">
        <div className="container nav-row">
          <a className="wordmark" href="/">Rajesh Behera</a>
          <nav aria-label="Main" className="nav-links">
            <a href="/#work">Work</a>
            <a href="/#skills">Skills</a>
            <a href="/#contact">Contact</a>
            <a className="key key--sm" href={me.resume} download>Resume</a>
          </nav>
        </div>
      </header>

      <main id="main" className="pd">
        <section className="pd-hero">
          <div className="container">
            <nav aria-label="Breadcrumb" className="pd-crumbs muted small">
              <a href="/">Home</a> <span aria-hidden="true">/</span> <a href="/#work">Projects</a> <span aria-hidden="true">/</span> <span aria-current="page">{p.title}</span>
            </nav>
            <h1 className="pd-title">{p.title}</h1>
            <p className="lead pd-tagline">{p.tagline}</p>
            <div className="actions">
              <a className="key key--primary" href={p.repo}>View code on GitHub</a>
              <a className="key" href={`mailto:${me.email}?subject=${encodeURIComponent(`About ${p.title}`)}`}>Ask me about it</a>
            </div>
          </div>
        </section>

        <section className="pd-sec">
          <div className="container pd-split">
            <div>
              <h2 className="pd-h">What it does</h2>
              <p className="pd-body">{p.summary}</p>
            </div>
            <dl className="pd-facts cut">
              {p.facts.map(([k, v]) => (
                <div key={k}><dt className="muted small">{k}</dt><dd>{v}</dd></div>
              ))}
            </dl>
          </div>
        </section>

        <section className="pd-sec">
          <div className="container">
            <figure className="pd-shot cut">
              <Image src={p.shots[0].src} alt={p.shots[0].alt} width={p.shots[0].w} height={p.shots[0].h} sizes="(max-width: 72rem) 100vw, 1100px" priority />
              <figcaption className="muted small">{p.shots[0].alt}. Screenshot from the running Docker build, demo data.</figcaption>
            </figure>
          </div>
        </section>

        <section className="pd-sec">
          <div className="container pd-split">
            <h2 className="pd-h">Key features</h2>
            <ul className="pd-list">
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        </section>

        <section className="pd-sec">
          <div className="container pd-split">
            <h2 className="pd-h">How it is built</h2>
            <div>
              <div className="graphite code cut pd-arch">
                <div className="code-bar"><span>Architecture</span></div>
                <pre><code>{p.architecture}</code></pre>
              </div>
              <dl className="pd-stack">
                {p.stack.map(([k, v]) => (
                  <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        <section className="pd-sec">
          <div className="container pd-shots">
            {p.shots.slice(1).map((s) => (
              <figure key={s.src} className="pd-shot cut">
                <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(max-width: 60rem) 100vw, 540px" />
                <figcaption className="muted small">{s.alt}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="pd-sec">
          <div className="container pd-split">
            <h2 className="pd-h">Honest limitations</h2>
            <ul className="pd-list">
              {p.limitations.map((f) => <li key={f}>{f}</li>)}
            </ul>
          </div>
        </section>

        <section className="pd-sec pd-next">
          <div className="container pd-split">
            <div>
              <h2 className="pd-h">How I built it</h2>
              <p className="pd-body">I built this with AI pair-programming while learning Spring Boot, and I use it to study how a real backend fits together. The README, API docs, ER diagram, tests and Postman collection are all in the repo, and I am happy to talk through how it works.</p>
              <div className="actions">
                <a className="key key--primary" href={p.repo}>Read the README</a>
                <a className="key" href={me.resume} download>Download resume</a>
              </div>
            </div>
            <div>
              <h2 className="pd-h">Other projects</h2>
              <ul className="index pd-index">
                {others.map((o) => (
                  <li key={o.slug}><a href={`/projects/${o.slug}`}><span className="index-title">{o.title}</span></a><span className="index-note">{o.tagline}</span></li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-mark">Rajesh Behera</p>
          <div className="footer-row">
            <p className="muted small">I also run <a href={me.studio}>RB Digital Studio</a>, building websites for local businesses.</p>
            <p className="muted small">© 2026 Rajesh Behera</p>
          </div>
        </div>
      </footer>
    </>
  );
}
