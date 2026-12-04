import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight, MoveUpRight } from "lucide-react";
import { divisions, featuredServices, learningTracks, wholesaleCategories, company } from "@/data/site";
import { SectionHeading } from "@/components/section-heading";
import { DivisionCard } from "@/components/division-card";
import { HeroShowcase } from "@/components/hero-showcase";

export default function HomePage() {
  return <>
    <section className="hero">
      <div className="hero-backdrop" />
      <div className="hero-orbit orbit-one" /><div className="hero-orbit orbit-two" />
      <div className="shell hero-content">
        <div className="hero-layout">
          <div className="hero-copy">
            <span className="eyebrow">A diversified Nigerian enterprise · Abuja, Nigeria</span>
            <h1>We connect<br /><em>ideas to impact.</em></h1>
            <div className="hero-bottom">
              <p>{company.tagline} We bring commerce, creativity and digital capability together to help people and businesses move forward.</p>
              <div className="hero-actions"><Link href="/businesses" className="button button-gold">Explore our divisions <ArrowUpRight size={17} /></Link><Link href="/about" className="button button-quiet">Discover Wapgudys</Link></div>
            </div>
          </div>
          <HeroShowcase />
        </div>
      </div>
      <div className="hero-index"><span>01 — 05</span><span>Commerce / Creativity / Possibility</span></div>
      <a href="#discover" className="scroll-cue"><ArrowDown size={15} /> Scroll to discover</a>
    </section>

    <section className="intro-section section-pad" id="discover">
      <div className="shell intro-grid">
        <div><span className="eyebrow">Discover Wapgudys</span><h2>One enterprise.<br /><em>Multiple possibilities.</em></h2></div>
        <div className="intro-copy"><p className="intro-lead">Wapgudys Enterprise is a Nigerian-owned business built around a simple idea: connect people to useful products, services and opportunities.</p><p>From digital strategy and creative services to learning, retail and wholesale distribution, our work spans different needs while staying grounded in reliability, thoughtful service and practical value.</p><Link href="/about" className="text-link">More about the enterprise <ArrowUpRight size={16} /></Link></div>
      </div>
      <div className="shell stats-strip"><div><strong>05</strong><span>Business divisions</span></div><div><strong>01</strong><span>Connected enterprise</span></div><div><strong>FCT</strong><span>Abuja, Nigeria</span></div><div><strong>∞</strong><span>Room to create value</span></div></div>
    </section>

    <section className="divisions-section section-pad">
      <div className="shell"><SectionHeading eyebrow="What we do" title="A connected portfolio of business." text="Explore the divisions that make up Wapgudys Enterprise. Each serves a distinct need, connected by one commitment to practical value and dependable service." />
        <div className="division-grid">{divisions.map(d => <DivisionCard key={d.slug} division={d} />)}</div>
      </div>
    </section>

    <section className="services-feature section-pad">
      <div className="shell services-layout">
        <div className="services-intro"><span className="eyebrow">Digital services</span><h2>Make your next<br /><em>move digital.</em></h2><p>Practical digital solutions for brands, businesses and people ready to build a clearer, stronger online presence.</p><Link href="/digital-services" className="button button-outline">Explore digital services <ArrowUpRight size={17} /></Link></div>
        <div className="service-list">{featuredServices.map((s, i) => <Link href="/digital-services" className="service-row" key={s.title}><span className="service-no">0{i+1}</span><div><span>{s.category}</span><h3>{s.title}</h3><p>{s.text}</p></div><MoveUpRight size={20} /></Link>)}</div>
      </div>
    </section>

    <section className="learning-feature section-pad">
      <div className="shell learning-panel">
        <div className="learning-visual"><Image src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1400&q=88" alt="Abstract artificial intelligence visual" fill sizes="(max-width: 800px) 100vw, 50vw" /></div>
        <div className="learning-copy"><span className="eyebrow">Wapgudys Learning Hub</span><h2>Learn skills.<br /><em>Build what’s next.</em></h2><p>Practical learning pathways in AI, digital marketing, content creation and online entrepreneurship—designed to turn curiosity into useful capability.</p><div className="track-tags">{learningTracks.slice(0,4).map(t => <span key={t.title}>{t.title}</span>)}</div><Link href="/learning-hub" className="button button-gold">Explore the Learning Hub <ArrowUpRight size={17} /></Link></div>
      </div>
    </section>

    <section className="wholesale-section section-pad">
      <div className="shell"><div className="wholesale-heading"><SectionHeading eyebrow="Wholesale & distribution" title="Supply that starts with a conversation." text="A growing range of product categories for trade buyers, retailers, food businesses and organisations. Availability and specifications are confirmed for each enquiry." /><Link href="/wholesale" className="text-link">View all categories <ArrowUpRight size={16} /></Link></div>
        <div className="category-grid">{wholesaleCategories.slice(0,4).map((c) => <Link href="/wholesale" className="category-card" key={c.title}><div className="category-image"><Image src={c.image} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" /></div><div><h3>{c.title}</h3><p>{c.text}</p><span>Make an enquiry <ArrowUpRight size={14} /></span></div></Link>)}</div>
      </div>
    </section>

    <section className="closing-cta"><div className="shell cta-inner"><span className="eyebrow">Let’s build something useful</span><h2>Have a need?<br /><em>Let’s talk about it.</em></h2><Link href="/contact" className="button button-gold">Contact Wapgudys <ArrowUpRight size={17} /></Link></div></section>
  </>;
}
