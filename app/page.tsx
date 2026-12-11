import { site, skills, projects, experience } from '@/data/content';

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: site.name,
    jobTitle: site.role,
    url: site.url,
    email: `mailto:${site.email}`,
    sameAs: [site.linkedin, site.github],
    knowsAbout: skills.flatMap((s) => s.items),
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a className="skip" href="#main">Skip to content</a>
      <header className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#top">{site.name}</a>
          <nav aria-label="Main">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="main">
        <section className="hero wrap" id="top">
          <p className="eyebrow">{site.role} · {site.availability}</p>
          <h1>{site.headline}</h1>
          <p className="lead">{site.intro}</p>
          <div className="cta">
            <a className="btn primary" href={`mailto:${site.email}`}>Get in touch</a>
            <a className="btn" href={site.cv}>Download CV</a>
            <a className="btn ghost" href={site.github} rel="noopener">GitHub</a>
            <a className="btn ghost" href={site.linkedin} rel="noopener">LinkedIn</a>
          </div>
        </section>

        <section className="wrap" id="projects" aria-labelledby="h-projects">
          <h2 id="h-projects">Selected work</h2>
          <ul className="grid">
            {projects.map((p) => (
              <li className="card" key={p.title}>
                <p className="kind">{p.kind}</p>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <ul className="tags" aria-label="Technologies">
                  {p.tags.map((t) => <li key={t}>{t}</li>)}
                </ul>
                {(p.live || p.repo) && (
                  <p className="links">
                    {p.live && <a href={p.live} rel="noopener">Live</a>}
                    {p.repo && <a href={p.repo} rel="noopener">Code</a>}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="wrap" id="skills" aria-labelledby="h-skills">
          <h2 id="h-skills">Skills</h2>
          <div className="skills">
            {skills.map((g) => (
              <div key={g.group}>
                <h3>{g.group}</h3>
                <ul className="tags">{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
              </div>
            ))}
          </div>
        </section>

        <section className="wrap" id="experience" aria-labelledby="h-exp">
          <h2 id="h-exp">Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role + e.period}>
                <div className="t-head">
                  <h3>{e.role} <span>· {e.company}</span></h3>
                  <p className="period">{e.period}</p>
                </div>
                <ul>{e.points.map((x) => <li key={x}>{x}</li>)}</ul>
              </li>
            ))}
          </ol>
        </section>

        <section className="wrap contact" id="contact" aria-labelledby="h-contact">
          <h2 id="h-contact">Let&apos;s work together</h2>
          <p className="lead">Looking for a frontend role, or need a web app, Telegram Mini App or automation for your business?</p>
          <p>
            <a className="btn primary" href={`mailto:${site.email}`}>{site.email}</a>
            <a className="btn" href={site.telegram} rel="noopener">Telegram</a>
          </p>
        </section>
      </main>

      <footer className="wrap foot">© {new Date().getFullYear()} {site.name}</footer>
    </>
  );
}
