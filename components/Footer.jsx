import Link from "next/link";
import { profile, navLinks } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <div>
          <p style={{ color: "var(--text)", fontWeight: 600, marginBottom: 4 }}>
            {profile.name}
          </p>
          <p>© {new Date().getFullYear()} · Built with Next.js, React &amp; Node.js</p>
        </div>
        <div className="footer-links">
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
          <a href={profile.resume} download>
            Download Resume
          </a>
        </div>
      </div>
    </footer>
  );
}
