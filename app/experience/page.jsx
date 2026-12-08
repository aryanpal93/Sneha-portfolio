import { experience } from "@/lib/data";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Experience — Sneha Singh" };

export default function Experience() {
  return (
    <>
      <PageHeader
        eyebrow="Career journey"
        title="Professional Experience"
        subtitle="4+ years across EdTech teaching, AI data annotation, LLM evaluation, and digital marketing & sales."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 1200 }}>
          <div className="timeline">
            {experience.map((e, idx) => (
              <Reveal key={e.company} delay={idx * 80} className="tl-item">
                <span className="tl-dot" />
                <div className="tl-head">
                  <span className="tl-role">{e.role}</span>
                  {e.period && <span className="tl-period">{e.period}</span>}
                </div>
                <div className="tl-company">
                  {e.company} <span>· {e.meta}</span>
                </div>
                <ul className="bullet-list">
                  {e.points.map((p, i) => (
                    <li key={i}>{p}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
