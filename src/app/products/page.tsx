import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Product Categories" };
const categories=[
  ["Household & Everyday","Practical goods for everyday use.","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85"],
  ["Lifestyle & Utility","Useful products for personal and home routines.","https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1200&q=85"],
  ["Office & Business Supplies","Items that support workspaces and business operations.","https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85"],
  ["Technology Accessories","Accessories and supporting technology products.","https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85"],
  ["Digital Guides & Resources","Downloadable educational resources and practical guides.","https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=1200&q=85"],
  ["Online Courses","Structured learning products and digital training.","https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=85"]
];
export default function ProductsPage(){return <><section className="page-hero"><div className="shell"><span className="eyebrow">Products & categories</span><h1>Useful products<br/><em>for everyday business.</em></h1><p>Explore the categories Wapgudys Enterprise is positioned to trade in, alongside digital educational resources and learning products.</p></div></section><section className="section-pad"><div className="shell"><div className="category-grid category-grid-wide">{categories.map((c,i)=><article className="category-card" key={c[0]}><div className="category-image"><Image src={c[2]} alt="" fill sizes="(max-width: 700px) 100vw, 33vw"/></div><div><span>Category 0{i+1}</span><h3>{c[0]}</h3><p>{c[1]}</p><Link href={"/contact?category="+encodeURIComponent(c[0])}>Enquire about category <ArrowUpRight size={14}/></Link></div></article>)}</div><div className="partner-note">These are product categories, not a live inventory. Product availability, pricing, specifications and fulfilment are confirmed individually. Online checkout will be introduced when the retail operation is ready.</div></div></section></>;}
