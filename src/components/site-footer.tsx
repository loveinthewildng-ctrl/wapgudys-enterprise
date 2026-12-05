import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { company, divisions } from "@/data/site";

export function SiteFooter() {
  return <footer className="site-footer">
    <div className="shell footer-top">
      <div className="footer-brand"><span className="eyebrow">Wapgudys Enterprise</span><h2>Commerce with<br/><em>possibility.</em></h2><p>{company.tagline}</p><Link href="/contact" className="text-link">Start a conversation <ArrowUpRight size={16}/></Link></div>
      <div className="footer-column"><span className="footer-label">Explore</span><Link href="/about">About Wapgudys</Link><Link href="/partners">Partners & clients</Link><Link href="/contact">Contact</Link><Link href="/legal">Legal & policies</Link><Link href="/opportunities">Business opportunities</Link><Link href="/insights">News & insights</Link></div>
      <div className="footer-column"><span className="footer-label">Our divisions</span>{divisions.map(d=><Link key={d.slug} href={"/businesses/"+d.slug}>{d.title}</Link>)}</div>
      <div className="footer-column footer-contact"><span className="footer-label">Get in touch</span><a href={"mailto:"+company.email}><Mail size={15}/>{company.email}</a><a href={"tel:"+company.phone.replaceAll(" ","")}><Phone size={15}/>{company.phone}</a><span><MapPin size={15}/>{company.location}</span><span className="footer-label social-label">Social channels</span><a href="https://www.facebook.com/wapgudyscommunity" target="_blank" rel="noreferrer">Facebook <ArrowUpRight size={12}/></a><a href="https://www.instagram.com/wapgudyscommunity/" target="_blank" rel="noreferrer">Instagram <ArrowUpRight size={12}/></a><a href="https://x.com/wapgudyscommunity" target="_blank" rel="noreferrer">X <ArrowUpRight size={12}/></a><a href="https://www.tiktok.com/@wapgudyscommunity" target="_blank" rel="noreferrer">TikTok <ArrowUpRight size={12}/></a></div>
    </div>
    <div className="shell footer-bottom"><span>© {new Date().getFullYear()} Wapgudys Enterprise. All rights reserved.</span><span>Sole Proprietorship · Nigeria</span></div>
  </footer>;
}
