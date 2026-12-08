"use client";

import { useState } from "react";
import { profile } from "@/lib/data";
import { Icon } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import PageHeader from "@/components/PageHeader";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState({ state: "idle", msg: "" });

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    setStatus({ state: "loading", msg: "" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        setStatus({ state: "ok", msg: data.message });
        setForm({ name: "", email: "", message: "" });
      } else {
        setStatus({ state: "err", msg: data.message || "Something went wrong." });
      }
    } catch {
      setStatus({ state: "err", msg: "Network error. Please try again." });
    }
  }

  const info = [
    { icon: "pin", label: "Location", value: profile.location, href: null },
    { icon: "spark", label: "Availability", value: "Open to remote EdTech roles", href: null },
    { icon: "mail", label: "Best way to reach me", value: "Use the form →", href: null },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Say hello"
        title="Get In Touch"
        subtitle="Have a teaching role, EdTech project, or collaboration in mind? Send a message — I'll get back to you soon."
      />

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            <Reveal>
              <h3 style={{ marginBottom: 18 }}>Contact details</h3>
              {info.map((c) => {
                const Inner = (
                  <>
                    <span className="ci-icon">
                      <Icon name={c.icon} size={20} />
                    </span>
                    <span>
                      <small>{c.label}</small>
                      <strong>{c.value}</strong>
                    </span>
                  </>
                );
                return c.href ? (
                  <a key={c.label} href={c.href} className="contact-info-card">
                    {Inner}
                  </a>
                ) : (
                  <div key={c.label} className="contact-info-card">
                    {Inner}
                  </div>
                );
              })}

              <a
                href={profile.resume}
                download
                className="btn btn-primary"
                style={{ marginTop: 10 }}
              >
                <Icon name="download" size={17} /> Download Resume
              </a>
            </Reveal>

            <Reveal delay={120}>
              <form className="form" onSubmit={onSubmit}>
                <div className="field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={update}
                    placeholder="Jane Doe"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="email">Your Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={update}
                    placeholder="jane@company.com"
                    required
                  />
                </div>
                <div className="field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={update}
                    placeholder="Tell me about your project or role…"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.state === "loading"}
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  {status.state === "loading" ? "Sending…" : "Send Message"}
                  {status.state !== "loading" && <Icon name="arrow" size={17} />}
                </button>

                {status.state === "ok" && (
                  <p className="form-note ok">{status.msg}</p>
                )}
                {status.state === "err" && (
                  <p className="form-note err">{status.msg}</p>
                )}
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
