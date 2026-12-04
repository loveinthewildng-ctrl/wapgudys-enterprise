type Props = { eyebrow: string; title: string; text?: string; light?: boolean };
export function SectionHeading({ eyebrow, title, text, light = false }: Props) {
  return <div className={light ? "section-heading light" : "section-heading"}>
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}
  </div>;
}
