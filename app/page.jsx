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
              <span className="pulse" /> Available for AI data &amp; evaluation projects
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
                <Icon name="spark" size={16} /> Open to remote AI projects
              </span>
            </div>
          </div>

          <div className="hero-photo-wrap">
            <div className="hero-photo-ring">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt={profile.name} className="hero-photo" />
            </div>
            <div className="floating-chip chip-1">
              4+ yrs
              <small>Experience</small>
            </div>
            <div className="floating-chip chip-2">
              Mercor · AfterQuery
              <small>AI Platforms</small>
            </div>
            <div className="floating-chip chip-3">
              LLM Eval
              <small>Specialty</small>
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
            <h2 className="section-title">Turning raw data into reliable AI</h2>
            <p className="section-subtitle">
              I help teams build and evaluate AI systems with carefully annotated,
              high-quality data — combining analytical rigor with a sharp eye for detail.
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
            <h2 className="section-title">Featured projects</h2>
            <p className="section-subtitle">
              A snapshot of the AI annotation and evaluation work I&apos;ve delivered.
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
            <h2>Let&apos;s build better AI, together</h2>
            <p>
              Looking for someone meticulous about data quality and AI evaluation?
              I&apos;d love to hear about your project.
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
