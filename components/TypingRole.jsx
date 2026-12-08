"use client";

import { useEffect, useState } from "react";

const ROLES = [
  "AI Data Annotator",
  "LLM Evaluator",
  "Generative AI Enthusiast",
  "Data Quality Specialist",
  "EdTech Professional",
];

export default function TypingRole() {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[i];
    let timer;
    if (!deleting && text === current) {
      timer = setTimeout(() => setDeleting(true), 1600);
    } else if (deleting && text === "") {
      setDeleting(false);
      setI((p) => (p + 1) % ROLES.length);
    } else {
      timer = setTimeout(() => {
        setText((prev) =>
          deleting ? current.slice(0, prev.length - 1) : current.slice(0, prev.length + 1)
        );
      }, deleting ? 45 : 85);
    }
    return () => clearTimeout(timer);
  }, [text, deleting, i]);

  return (
    <span className="hero-role">
      I&apos;m an{" "}
      <span className="gradient-text" style={{ fontWeight: 700 }}>
        {text}
      </span>
      <span style={{ color: "var(--accent)", fontWeight: 700 }}>|</span>
    </span>
  );
}
