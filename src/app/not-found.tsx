import Link from "next/link";
import { ArrowLeft } from "lucide-react";
export default function NotFound() {
  return <section className="page-hero"><div className="shell"><span className="eyebrow">404 / Page not found</span><h1>This page isn’t<br/><em>where it should be.</em></h1><p>The page may have moved or the address may be incorrect. Return to the Wapgudys homepage to continue exploring.</p><Link href="/" className="button button-gold" style={{marginTop:28}}><ArrowLeft size={16}/> Back to homepage</Link></div></section>;
}
