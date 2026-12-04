import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { company } from "@/data/site";
import { EnquiryForm } from "@/components/enquiry-form";
export const metadata: Metadata = { title: "Contact" };
export default async function ContactPage({searchParams}:{searchParams:Promise<{service?:string;category?:string}>}) {
 const params=await searchParams;
 const initialSubject=params.service?("Service enquiry: "+params.service):params.category?("Wholesale enquiry: "+params.category):"";
 return <><section className="page-hero"><div className="shell"><span className="eyebrow">Contact Wapgudys</span><h1>Let’s start<br/><em>a conversation.</em></h1><p>Tell us what you are looking for, what you are building or how you would like to work together.</p></div></section><section className="section-pad"><div className="shell contact-layout"><div><span className="eyebrow">Reach the enterprise</span><h2>We’re ready<br/><em>to hear from you.</em></h2><div className="contact-items"><a href={"mailto:"+company.email}><Mail/><span><small>Email</small>{company.email}</span><ArrowUpRight/></a><a href={"tel:"+company.phone.replaceAll(" ","")}><Phone/><span><small>Phone</small>{company.phone}</span><ArrowUpRight/></a><div><MapPin/><span><small>Location</small>{company.location}</span></div></div><div className="contact-message"><h3>Prefer WhatsApp?</h3><p>Send a direct message to our team for a quick conversation.</p><a className="button button-gold" href={"https://wa.me/"+company.whatsapp} target="_blank" rel="noreferrer">Message on WhatsApp <ArrowUpRight size={17}/></a></div></div><div className="contact-form-panel"><span className="eyebrow">Send an enquiry</span><h3>How can we help?</h3><p>Complete the form and our team will follow up using the details you provide.</p><EnquiryForm initialSubject={initialSubject} source={params.service?"digital-service":"contact"}/></div></div></section></>;
}
