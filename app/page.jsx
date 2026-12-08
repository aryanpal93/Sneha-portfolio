import Link from "next/link";
import { profile, stats, highlights, projects } from "@/lib/data";
import { Icon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import TypingRole from "@/components/TypingRole";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <span className="hero-badge">
              <span className="pulse" /> Open to EdTech &amp; teaching opportunities
            </span>
            <h1>
              Hi, I&apos;m <span className="gradient-text">Sneha Singh</span>
            </h1>
            <TypingRole />
            <p className="hero-desc">{profile.summary}</p>
            <div className="hero-actions">
              <Link href="/projects" className="btn btn-primary">
                View My Work <Icon name="arrow" size={17} />
              </Link>
              <a href={profile.resume} download className="btn btn-ghost">
                <Icon name="download" size={17} /> Download Resume
              </a>
            </div>
            <div className="hero-meta">
              <span>
                <Icon name="pin" size={16} /> {profile.location}
              </span>
              <span>
                <Icon name="spark" size={16} /> Open to remote EdTech roles
              </span>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <div className="hero-photo-ring">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt={profile.name} className="hero-photo" />
            </div>
            <div className="floating-chip chip-1">
              🎓 Educator
              <small>Careerfixx</small>
            </div>
            <div className="floating-chip chip-2">
              📚 Biology &amp; Science
              <small>Subject Background</small>
            </div>
            <div className="floating-chip chip-3">
              🤖 AI + EdTech
              <small>Focus</small>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="section-sm">
        <div className="container">
          <div className="stats">
            {stats.map((s, idx) => (
              <Reveal key={s.label} delay={idx * 80} className="stat-card">
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="section">
        <div className="container">
          <Reveal>
            <span className="eyebrow">What I Do</span>
            <h2 className="section-title">Making learning simple and meaningful</h2>
            <p className="section-subtitle">
              I help learners understand better and help EdTech teams keep their content
              accurate — combining teaching experience with AI evaluation skills.
            </p>
          </Reveal>
          <div className="grid-4" style={{ marginTop: 40 }}>
            {highlights.map((h, idx) => (
              <Reveal key={h.title} delay={idx * 90} className="card">
                <div className="card-icon">
                  <Icon name={h.icon} size={24} />
                </div>
                <h3>{h.title}</h3>
                <p>{h.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Selected Work</span>
            <h2 className="section-title">Education projects</h2>
            <p className="section-subtitle">
              A snapshot of my teaching and learning-content work.
            </p>
          </Reveal>
          <div className="grid-2" style={{ marginTop: 40 }}>
            {projects.slice(0, 2).map((p, idx) => (
              <Reveal key={p.no} delay={idx * 100} className="project-card">
                <span className="project-no">{p.no}</span>
                <h3>{p.title}</h3>
                <div className="project-tags">
                  {p.tags.map((t) => (
                    <span key={t} className="project-tag">
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="bullet-list">
                  {p.points.slice(0, 3).map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 36 }}>
            <Link href="/projects" className="btn btn-ghost">
              See all projects <Icon name="arrow" size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="cta">
            <h2>Let&apos;s build better learning, together</h2>
            <p>
              Looking for an educator who understands both students and AI?
              I&apos;d love to hear from you.
            </p>
            <div className="cta-actions">
              <Link href="/contact" className="btn btn-primary">
                Get in touch <Icon name="arrow" size={17} />
              </Link>
              <a href={profile.resume} download className="btn btn-ghost">
                <Icon name="download" size={17} /> Download Resume
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
