import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Partners & Clients" };
const network = ["Shelly’s Farm","Awadaland Interior Ltd","Master’s Pool","Tiano Hotels","Toby’s Electrical"];
const clients = ["Little Einstein Montessori Academy","iTeach Africa Initiative","Blockmay ICT Limited","Oxygen Club & Lounge","Dee’s Real Estate Property","Nellalink","PrTimes"];
export default function PartnersPage() {
  return <><section className="page-hero"><div className="shell"><span className="eyebrow">Our network</span><h1>Better connections.<br/><em>Stronger possibilities.</em></h1><p>Organisations and commercial relationships referenced in the existing Wapgudys website. Individual profiles and approved brand assets are being verified for the rebuilt platform.</p></div></section>
  <section className="section-pad"><div className="shell"><div className="partner-note">These names are carried forward from the existing website. This listing does not imply an endorsement or a specific current contract. Logos, profile descriptions and relationship details will be added only after the corresponding assets and information are confirmed.</div>
  <div className="section-heading"><span className="eyebrow">Partner network</span><h2>Business relationships.</h2></div><div className="partner-list">{network.map((n,i)=><div key={n} className={n==="Toby’s Electrical"?"partner-featured":""}><span>0{i+1}</span><h3>{n}</h3>{n==="Toby’s Electrical"?<><small>Electrical installation, maintenance & engineering services</small><Link href="/partners/tobys-electrical" className="text-link">View partner profile <ArrowUpRight size={15}/></Link></>:<small>Profile and brand asset verification pending</small>}</div>)}</div>
  <div className="section-heading"><span className="eyebrow">Trusted clients</span><h2>Businesses & organisations.</h2></div><div className="partner-list">{clients.map((n,i)=><div key={n}><span>{String(i+1).padStart(2,"0")}</span><h3>{n}</h3><small>Client reference carried forward from existing site</small></div>)}</div>
  <Link href="/contact" className="text-link">Discuss a partnership <ArrowUpRight size={16}/></Link></div></section></>;
}
