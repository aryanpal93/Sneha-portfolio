export default function PageHeader({ eyebrow, title, subtitle }) {
  return (
    <header className="page-head">
      <div className="container">
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1 className="gradient-text">{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </header>
  );
}
