"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";

const partnerImages = [
  ["Shelly’s Farm","https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=85","Farm and agricultural supply"],
  ["Awadaland Interior Ltd","https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85","Interior and hospitality spaces"],
  ["Master’s Pool","https://images.unsplash.com/photo-1576013551627-0cc20b96c2a7?auto=format&fit=crop&w=900&q=85","Pool and leisure"],
  ["Tiano Hotels","https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=85","Hospitality"],
  ["Toby’s Electrical","https://images.unsplash.com/photo-1621905251918-48416bd8575a?auto=format&fit=crop&w=900&q=85","Electrical services"]
];

export function HeroShowcase() {
  const [active, setActive] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setActive((value) => (value + 1) % 2), 6500);
    return () => window.clearInterval(timer);
  }, []);
  return <aside className="hero-showcase" aria-label="Wapgudys credentials and partner network">
    <div className="showcase-top"><span>WAPGUDYS / IN FOCUS</span><span>0{active+1} — 02</span></div>
    <div className="showcase-stage">
      <article className={active===0?"showcase-slide is-active":"showcase-slide"} aria-hidden={active!==0}>
        <div className="showcase-kicker"><span>01 / BUSINESS CREDENTIAL</span><span>OFFICIAL DOCUMENT</span></div>
        <div className="cac-preview"><iframe src="https://ibb.co/Xmf80yv" title="Wapgudys Enterprise CAC certificate preview" loading="lazy" referrerPolicy="no-referrer"/></div>
        <div className="showcase-caption"><strong>Registered in Nigeria.</strong><span>Corporate Affairs Commission · Business Name No. 9299776</span><a href="https://ibb.co/Xmf80yv" target="_blank" rel="noreferrer">View certificate <ExternalLink size={13}/></a></div>
      </article>
      <article className={active===1?"showcase-slide is-active":"showcase-slide"} aria-hidden={active!==1}>
        <div className="showcase-kicker"><span>02 / OUR PARTNERS</span><span>BUSINESS NETWORK</span></div>
        <div className="showcase-partners">{partnerImages.map(([name,src,alt])=><div key={name}><Image src={src} alt={alt} fill sizes="(max-width: 760px) 34vw, 18vw"/><b>{name}</b></div>)}</div>
        <div className="showcase-caption"><strong>Relationships that move business forward.</strong><span>Our partner references across commerce, services and hospitality.</span></div>
      </article>
    </div>
    <div className="showcase-controls"><button type="button" aria-label="Previous slide" onClick={()=>setActive(v=>(v+1)%2)}><ArrowLeft size={15}/></button><div><button type="button" aria-label="Show business credential" aria-pressed={active===0} className={active===0?"active":""} onClick={()=>setActive(0)}/><button type="button" aria-label="Show partner network" aria-pressed={active===1} className={active===1?"active":""} onClick={()=>setActive(1)}/></div><button type="button" aria-label="Next slide" onClick={()=>setActive(v=>(v+1)%2)}><ArrowRight size={15}/></button></div>
  </aside>;
}
