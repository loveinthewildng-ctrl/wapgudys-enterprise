import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata: Metadata = { title: "Online Shop" };
export default function ShopPage() { return <section className="page-hero"><div className="shell"><span className="eyebrow">Online retail & e-commerce</span><h1>Discover what’s<br/><em>coming to the shop.</em></h1><p>Our retail catalogue and secure checkout are part of the integrated Wapgudys platform rebuild. This section will open for orders once products, stock, delivery and payment settings have been configured.</p><div className="hero-actions"><Link href="/contact" className="button button-gold">Ask about a product <ArrowUpRight size={17}/></Link><span className="coming-label">Retail catalogue in development</span></div></div></section>; }
