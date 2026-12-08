"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { profile, navLinks } from "@/lib/data";
import { Icon } from "./Icons";

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <nav className="nav">
      <div className="nav-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-badge">{profile.initials}</span>
          <span>
            <span className="brand-name">{profile.name}</span>
            <br />
            <span className="brand-role">AI Data Annotator &amp; LLM Evaluator</span>
          </span>
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "✕" : "☰"}
        </button>

        <div className={`nav-links ${open ? "open" : ""}`}>
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className={`nav-link ${pathname === l.href ? "active" : ""}`}
              onClick={() => setOpen(false)}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={profile.resume}
            download
            className="btn btn-primary nav-cta"
          >
            <Icon name="download" size={17} />
            Resume
          </a>
        </div>
      </div>
    </nav>
  );
}
