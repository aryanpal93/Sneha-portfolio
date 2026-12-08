import { projects, projectDomains } from "@/lib/data";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Projects — Sneha Singh" };

export default function Projects() {
  return (
    <>
      <PageHeader
        eyebrow="Portfolio"
        title="Projects"
        subtitle="Hands-on AI annotation, LLM evaluation and research work — each focused on accuracy and quality."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {projects.map((p, idx) => (
              <Reveal key={p.no} delay={idx * 90} className="project-card">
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
                  {p.points.map((pt, i) => (
                    <li key={i}>{pt}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="panel">
            <span className="eyebrow">Project domain expertise</span>
            <h2 className="section-title" style={{ fontSize: "1.8rem" }}>
              Domains I&apos;ve worked across
            </h2>
            <div className="tag-cloud" style={{ marginTop: 20 }}>
              {projectDomains.map((d) => (
                <span key={d} className="chip">
                  {d}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
