import Image from "next/image";
import Eligibility from "../components/Eligibility";
import { me, featured, more, skills, background } from "../data/profile";

const CODE = `public List<Student> getEligibleStudents(int driveId)
        throws SQLException {
    String sql = "SELECT s.* FROM student s JOIN drive d "
               + "ON s.cgpa >= d.min_cgpa "
               + "WHERE d.id = ? ORDER BY s.cgpa DESC";
    return findStudents(sql, driveId);
}`;

export default function Home() {
  return (
    <>
      <header className="nav">
        <div className="container nav-row">
          <a className="wordmark" href="#main">Rajesh Behera</a>
          <nav aria-label="Main" className="nav-links">
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#contact">Contact</a>
            <a className="key key--sm" href={me.resume} download>Resume</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero">
          <div className="container">
            <h1 className="hero-head">I build Java backends that hold.</h1>
            <p className="lead hero-line">I’m Rajesh Behera, an MCA student open to roles from June 2027.</p>
            <div className="actions">
              <a className="key key--primary" href={me.resume} download>Download resume</a>
              <a className="key" href={`mailto:${me.email}`}>Email me</a>
            </div>
          </div>
        </section>

        <section className="case" aria-labelledby="case-h">
          <div className="container">
            <div className="head-split">
              <h2 id="case-h">Placement Drive Tracker</h2>
              <p className="lead">As placement coordinator I checked eligibility in Excel. Now one query does it.</p>
            </div>
            <div className="case-grid">
              <div className="graphite code cut">
                <div className="code-bar"><span>PlacementService.java</span><a href="https://github.com/r-ajeshbehera/placement-drive-tracker">View on GitHub</a></div>
                <pre><code>{CODE}</code></pre>
                <p className="code-foot">Core Java, JDBC and MySQL. No framework: a console menu and a small REST server on the JDK’s own HttpServer.</p>
              </div>
              <Eligibility />
            </div>
          </div>
        </section>

        <section className="work" id="work" aria-labelledby="work-h">
          <div className="container">
            <h2 id="work-h">Things I have built</h2>
            <p className="lead">I build these with AI pair-programming while I learn Spring Boot. Each repo has its tests, Postman collection and docs. Open a project to see how it works.</p>
            <div className="work-grid">
              {featured.map((p) => (
                <a key={p.title} className="work-card cut" href={p.href}>
                  <div className="shot"><Image src={p.img} alt={p.alt} width={1600} height={1000} sizes="(max-width: 60rem) 100vw, 420px" /></div>
                  <h3>{p.title}</h3>
                  <p>{p.text}</p>
                  <p className="muted small">{p.stack}</p>
                  <p className="muted small">{p.status}</p>
                  <span className="small work-more">Read the case study →</span>
                </a>
              ))}
            </div>
            <ul className="index">
              {more.map((p) => (
                <li key={p.title}>
                  {p.href ? <a href={p.href}><span className="index-title">{p.title}</span></a> : <span className="index-title">{p.title}</span>}
                  <span className="index-note">{p.note}</span>
                  <span className="muted small">{p.kind} project</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="skills" id="skills" aria-labelledby="skills-h">
          <div className="container skills-grid">
            <div>
              <h2 id="skills-h">Where I stand</h2>
              <p className="lead">Honest levels, so the interview has no surprises.</p>
            </div>
            <table className="skill-table">
              <tbody>
                {skills.map((s) => (
                  <tr key={s.level}><th scope="row">{s.level}</th><td>{s.items}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="background" aria-labelledby="bg-h">
          <div className="container">
            <h2 id="bg-h">Education and roles</h2>
            <ul className="rows">
              {background.map((b) => (
                <li key={b.what}>
                  <h3>{b.href ? <a href={b.href}>{b.what}</a> : b.what}</h3>
                  <p className="muted">{b.when}</p>
                  <p>{b.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="container contact-grid">
            <div className="portrait cut"><Image src="/images/profile.jpg" alt="Rajesh Behera" width={842} height={1264} sizes="(max-width: 60rem) 60vw, 360px" /></div>
            <div>
              <h2 id="contact-h">Let’s talk</h2>
              <p className="lead">Based in {me.city}. Ready to relocate anywhere in India.</p>
              <a className="contact-mail" href={`mailto:${me.email}`}>{me.email}</a>
              <div className="actions">
                <a className="key" href={me.linkedin}>LinkedIn</a>
                <a className="key" href={me.github}>GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-mark">Rajesh Behera</p>
          <div className="footer-row">
            <p className="muted small">I also run <a href={me.studio}>RB Digital Studio</a>, building websites for local businesses.</p>
            <p className="muted small">© 2026 Rajesh Behera · <a href="/privacy">Privacy</a></p>
          </div>
        </div>
      </footer>
    </>
  );
}
