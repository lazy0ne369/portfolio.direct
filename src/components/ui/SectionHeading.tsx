interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <header className="section-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-head__title">{title}</h2>
      {description ? <p className="section-head__desc">{description}</p> : null}
    </header>
  );
}
