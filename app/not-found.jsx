import Link from "next/link";
import { Icon } from "@/components/Icons";

export const metadata = { title: "Page not found — Sneha Singh" };

export default function NotFound() {
  return (
    <section className="section" style={{ textAlign: "center", padding: "120px 0" }}>
      <div className="container">
        <h1 className="gradient-text" style={{ fontSize: "clamp(3rem, 12vw, 7rem)" }}>
          404
        </h1>
        <p className="lead" style={{ margin: "10px auto 28px" }}>
          The page you&apos;re looking for doesn&apos;t exist.
        </p>
        <Link href="/" className="btn btn-primary">
          Back home <Icon name="arrow" size={17} />
        </Link>
      </div>
    </section>
  );
}
