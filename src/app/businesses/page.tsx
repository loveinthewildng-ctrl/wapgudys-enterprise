import type { Metadata } from "next";
import { divisions } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";
import { DivisionCard } from "@/components/division-card";
export const metadata: Metadata = { title: "Business Divisions" };
export default function BusinessesPage() { return <><section className="page-hero"><div className="shell"><span className="eyebrow">Our business divisions</span><h1>Different needs.<br /><em>One enterprise.</em></h1><p>Explore the commercial areas through which Wapgudys Enterprise serves customers, businesses and partners.</p></div></section><section className="section-pad"><div className="shell"><SectionHeading eyebrow="Explore the portfolio" title="Five areas of activity."/><div className="division-grid">{divisions.map(d=><DivisionCard key={d.slug} division={d}/>)}</div></div></section></>; }
