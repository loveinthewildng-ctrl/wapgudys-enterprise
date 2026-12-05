import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { divisions, company } from "@/data/site";
export function generateStaticParams() { return divisions.map(d => ({ slug: d.slug })); }
export async function generateMetadata({ params }: { params: Promise<{slug:string}> }): Promise<Metadata> { const {slug}=await params; const item=divisions.find(d=>d.slug===slug); return { title: item?.title ?? "Business Division", description: item?.description }; }
export default async function DivisionPage({ params }: { params: Promise<{slug:string}> }) {
  const {slug}=await params; const item=divisions.find(d=>d.slug===slug); if(!item) notFound();
  return <><section className="division-hero"><div className="division-hero-image"><Image src={item.image} alt="" fill priority sizes="100vw"/></div><div className="division-hero-overlay"/><div className="shell division-hero-content"><span className="eyebrow">{item.number} / Wapgudys Enterprise</span><h1>{item.title}</h1><p>{item.description}</p><Link href="/contact" className="button button-gold">Discuss your requirements <ArrowUpRight size={17}/></Link></div></section>
  <section className="section-pad"><div className="shell story-grid"><div><span className="eyebrow">What this division covers</span><h2>Practical solutions.<br/><em>Clear next steps.</em></h2></div><div className="detail-list">{item.details.map((d)=><div key={d}><Check size={17}/><span>{d}</span></div>)}</div></div></section>
  <section className="section-pad muted-section"><div className="shell division-enquiry"><div><span className="eyebrow">Start a conversation</span><h2>Tell us what<br/><em>you have in mind.</em></h2><p>Share the service, product or commercial requirement you would like to discuss. Our team can review the details and advise on the next step.</p></div><div className="enquiry-card"><span>Contact the enterprise</span><a href={"mailto:"+company.email+"?subject="+encodeURIComponent("Enquiry: "+item.title)}>{company.email}<ArrowUpRight size={16}/></a><a href={"https://wa.me/"+company.whatsapp+"?text="+encodeURIComponent("Hello Wapgudys Enterprise, I would like to enquire about "+item.title+".") } target="_blank" rel="noreferrer">Continue on WhatsApp<ArrowUpRight size={16}/></a><Link href="/contact">View contact details<ArrowUpRight size={16}/></Link></div></div></section></>;
}
