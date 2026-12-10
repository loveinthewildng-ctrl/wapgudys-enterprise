import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, MapPin, Phone, Mail, MessageCircle, Zap } from "lucide-react";
import { TobyContactForm } from "@/components/toby-contact-form";
export const metadata: Metadata = {
  title: "Toby’s Electrical Engineering Concept",
  description: "Electrical installation, wiring, maintenance, inspection, lighting, emergency electrical services, inverter and AC installation in Lagos, Nigeria."
};
const services = [
  { title: "Electrical Installation & Wiring", detail: "Electrical installation and wiring services for residential and commercial requirements.", image: "service-installation", imageAlt: "Electrician working on a residential electrical distribution panel" },
  { title: "Electrical Maintenance & Inspection", detail: "Maintenance and inspection services to support safe, reliable electrical systems.", image: "service-maintenance", imageAlt: "Electrician testing an electrical distribution board during inspection" },
  { title: "Lighting Installation & Solutions", detail: "Lighting installation and solutions for functional and considered spaces.", image: "service-lighting", imageAlt: "Modern living room with layered LED ceiling lighting and chandelier" },
  { title: "Emergency Electrical Services", detail: "Electrical service support for urgent issues and unexpected faults.", image: "service-emergency", imageAlt: "Technician connecting a standby generator to a building electrical panel" },
  { title: "Inverter & AC Installation", detail: "Installation services for inverter systems and air-conditioning units.", image: "service-inverter", imageAlt: "Wall-mounted air conditioner and inverter power equipment" }
];
const phones = ["+234 708 583 5720","+234 915 915 0293"];
export default function TobysElectricalPage() {
  return <>
    <section className="toby-hero"><div className="shell toby-hero-inner">
      <Link href="/partners" className="toby-back"><ArrowLeft size={15}/> Back to partners</Link>
      <span className="eyebrow">Wapgudys Enterprise / Partner profile</span>
      <div className="toby-hero-copy"><span className="toby-mark"><Zap size={35}/></span><p className="toby-overline">Toby’s</p><h1>Electrical<br/><em>Engineering Concept.</em></h1><p className="toby-lead">Professional electrical service delivering safety, precision, and reliability.</p>
      <div className="toby-hero-actions"><a className="button button-gold" href="tel:+2347085835720"><Phone size={16}/> Call Toby’s Electrical</a><a className="button button-outline" href="#toby-enquiry">Request a service <ArrowUpRight size={16}/></a></div></div>
      <div className="toby-hero-foot"><span>Electrical services</span><span>Shogunle · Oshodi · Lagos</span></div>
    </div></section>
    <section className="section-pad toby-services"><div className="shell">
      <div className="toby-section-intro"><div><span className="eyebrow">What they do</span><h2>Electrical work.<br/><em>Handled with care.</em></h2></div><p>From installations and lighting to maintenance and inverter systems, Toby’s Electrical offers practical electrical services for customers in Lagos.</p></div>
      <div className="toby-service-grid">{services.map((service,index)=><article key={service.title} className="toby-service-card"><div className={`toby-service-photo ${service.image}`} role="img" aria-label={service.imageAlt}><span className="toby-service-number">0{index+1}</span></div><div className="toby-service-card-copy"><div className="toby-service-icon"><Zap size={18}/></div><h3>{service.title}</h3><p>{service.detail}</p><a href="#toby-enquiry">Enquire about this service <ArrowUpRight size={14}/></a></div></article>)}</div>
    </div></section>
    <section className="section-pad toby-contact-section" id="toby-enquiry"><div className="shell toby-contact-grid">
      <div className="toby-contact-copy"><span className="eyebrow">Get in touch</span><h2>Let’s discuss<br/><em>your electrical needs.</em></h2><p>Call directly for enquiries, or prepare an email with the form. Include the type of work and your location so the team can understand your request.</p>
      <div className="toby-contact-methods"><div><Phone size={18}/><span><small>Call either number</small>{phones.map(phone=><a key={phone} href={"tel:"+phone.replace(/\s/g,"")}>{phone}</a>)}</span></div><div><MessageCircle size={18}/><span><small>WhatsApp</small><a href="https://wa.me/2347085835720" target="_blank" rel="noreferrer">+234 708 583 5720</a></span></div><div><Mail size={18}/><span><small>Email</small><a href="mailto:lateefidowu09@gmail.com">lateefidowu09@gmail.com</a></span></div><div><MapPin size={18}/><span><small>Business address</small><strong>679, Agege Motor Road,<br/>Shogunle, Oshodi, Lagos</strong></span></div></div>
      </div>
      <div className="toby-form-panel"><span className="eyebrow">Service enquiry</span><h3>Send a message</h3><p>Complete the fields below to prepare an email to Toby’s Electrical.</p><TobyContactForm/></div>
    </div></section>
    <section className="toby-bottom-cta"><div className="shell"><div><span className="eyebrow">Need electrical assistance?</span><h2>Speak with Toby’s Electrical.</h2></div><a href="tel:+2347085835720" className="button button-gold"><Phone size={16}/> +234 708 583 5720</a></div></section>
  </>;
}
