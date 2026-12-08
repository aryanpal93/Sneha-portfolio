import Link from "next/link";
import { profile, highlights, expertiseAreas } from "@/lib/data";
import { Icon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "About — Sneha Singh" };

export default function About() {
  return (
    <>
      <PageHeader
        eyebrow="Get to know me"
        title="About Me"
        subtitle="A detail-obsessed AI professional bridging data quality, evaluation and education."
      />

      <section className="section">
        <div className="container">
          <div className="hero-grid" style={{ alignItems: "flex-start" }}>
            <Reveal>
              <div className="hero-photo-wrap">
                <div className="hero-photo-ring" style={{ width: "min(320px, 80vw)" }}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={profile.photo} alt={profile.name} className="hero-photo" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <span className="eyebrow">Who I am</span>
              <h2 className="section-title">Hi, I&apos;m Sneha 👋</h2>
              <p className="lead" style={{ marginBottom: 18 }}>
                {profile.summary}
              </p>
              <p className="lead">{profile.summaryExtended}</p>

              <div
                style={{
                  display: "flex",
                  gap: 14,
                  flexWrap: "wrap",
                  marginTop: 28,
                }}
              >
                <a href={profile.resume} download className="btn btn-primary">
                  <Icon name="download" size={17} /> Download Resume
                </a>
                <Link href="/contact" className="btn btn-ghost">
                  Contact Me <Icon name="arrow" size={17} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Quick facts */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="grid-2">
            <Reveal className="panel">
              <h3 style={{ marginBottom: 18 }}>Quick Facts</h3>
              <ul className="bullet-list">
                <li>Based in {profile.location}</li>
                <li>4+ years combined professional experience</li>
                <li>Worked with AI platforms: Mercor &amp; AfterQuery</li>
                <li>Specialises in annotation, LLM evaluation &amp; data QA</li>
                <li>Pursuing a Master&apos;s in Biotechnology</li>
                <li>Languages: {profile.languages.join(", ")}</li>
              </ul>
            </Reveal>

            <Reveal delay={120} className="panel">
              <h3 style={{ marginBottom: 18 }}>How I Work</h3>
              <ul className="bullet-list">
                <li>Follow complex guidelines precisely and consistently</li>
                <li>Prioritise accuracy, clarity and quality in every task</li>
                <li>Catch inconsistencies others miss through careful review</li>
                <li>Communicate feedback clearly to improve AI outputs</li>
                <li>Balance speed with dependable, high-quality results</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal>
            <span className="eyebrow">Core strengths</span>
            <h2 className="section-title">What sets me apart</h2>
          </Reveal>
          <div className="grid-4" style={{ marginTop: 36 }}>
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

      {/* Expertise cloud */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="panel">
            <span className="eyebrow">Targeted areas of expertise</span>
            <h2 className="section-title" style={{ fontSize: "1.8rem" }}>
              Where I add value
            </h2>
            <div className="tag-cloud" style={{ marginTop: 20 }}>
              {expertiseAreas.map((a) => (
                <span key={a} className="chip">
                  {a}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
