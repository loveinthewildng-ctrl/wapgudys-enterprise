import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { featuredServices, divisions } from "@/data/site";
export const metadata: Metadata = { title: "Digital Services" };
export default function DigitalServicesPage() { const division=divisions.find(d=>d.slug==="digital-services")!; return <><section className="page-hero"><div className="shell"><span className="eyebrow">Digital services</span><h1>Build your presence.<br/><em>Grow with intention.</em></h1><p>{division.description}</p></div></section><section className="section-pad"><div className="shell"><div className="service-catalogue">{featuredServices.map((s,i)=><article key={s.title}><span>0{i+1} / {s.category}</span><h2>{s.title}</h2><p>{s.text}</p><Link href={"/contact?service="+encodeURIComponent(s.title)} className="text-link">Enquire about this service <ArrowUpRight size={16}/></Link></article>)}</div></div></section></>; }
