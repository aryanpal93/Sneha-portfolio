import { education } from "@/lib/data";
import { Icon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";

export const metadata = { title: "Education — Sneha Singh" };

export default function Education() {
  return (
    <>
      <PageHeader
        eyebrow="Academic background"
        title="Education"
        subtitle="A strong foundation in life sciences and biotechnology, supporting analytical and research-driven work."
      />

      <section className="section">
        <div className="container" style={{ maxWidth: 1200 }}>
          <div style={{ display: "grid", gap: 24 }}>
            {education.map((e, idx) => (
              <Reveal key={e.degree} delay={idx * 100} className="card">
                <div
                  style={{
                    display: "flex",
                    gap: 18,
                    alignItems: "flex-start",
                    flexWrap: "wrap",
                  }}
                >
                  <div className="card-icon" style={{ marginBottom: 0 }}>
                    <Icon name="cap" size={24} />
                  </div>
                  <div style={{ flex: 1, minWidth: 240 }}>
                    <div className="tl-head">
                      <h3 style={{ fontSize: "1.25rem" }}>{e.degree}</h3>
                      <span className="tl-period">{e.period}</span>
                    </div>
                    <p
                      style={{
                        color: "var(--accent-2)",
                        fontWeight: 600,
                        marginTop: 4,
                      }}
                    >
                      {e.school}
                    </p>
                    <p
                      style={{
                        color: "var(--faint)",
                        fontSize: "0.82rem",
                        margin: "14px 0 10px",
                        textTransform: "uppercase",
                        letterSpacing: "0.08em",
                      }}
                    >
                      Relevant Coursework
                    </p>
                    <div className="chips">
                      {e.coursework.map((c) => (
                        <span key={c} className="chip">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
