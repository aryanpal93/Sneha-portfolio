import { skillGroups, expertiseAreas } from "@/lib/data";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Skills — Sneha Singh" };

export default function Skills() {
  return (
    <>
      <PageHeader
        eyebrow="Toolkit"
        title="Skills & Expertise"
        subtitle="A broad, data-focused skill set spanning AI annotation, LLM evaluation, education and marketing."
      />

      <section className="section">
        <div className="container">
          <div className="grid-2">
            {skillGroups.map((g, idx) => (
              <Reveal key={g.category} delay={idx * 70} className="skill-group">
                <h3>{g.category}</h3>
                <div className="chips">
                  {g.skills.map((s) => (
                    <span key={s} className="chip">
                      {s}
                    </span>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <Reveal className="panel">
            <span className="eyebrow">At a glance</span>
            <h2 className="section-title" style={{ fontSize: "1.8rem" }}>
              Specialisation keywords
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
