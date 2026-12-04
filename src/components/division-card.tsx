import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Division = { number: string; slug: string; title: string; label: string; description: string; image: string };
export function DivisionCard({ division }: { division: Division }) {
  return <Link className="division-card" href={"/businesses/" + division.slug}>
    <div className="division-image"><Image src={division.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" /></div>
    <div className="division-meta"><span>{division.number} / BUSINESS DIVISION</span><ArrowUpRight size={18} /></div>
    <h3>{division.title}</h3><p>{division.description}</p><span className="division-label">{division.label}</span>
  </Link>;
}
