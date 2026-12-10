"use client";
import { useState, type FormEvent } from "react";
const recipient = "lateefidowu09@gmail.com";
export function TobyContactForm() {
  const [sent,setSent] = useState(false);
  function submit(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = "Website enquiry for Toby’s Electrical";
    const body = [
      "Name: "+data.get("name"),
      "Email: "+data.get("email"),
      "Phone: "+data.get("phone"),
      "Service required: "+data.get("service"),
      "",
      "Message:",
      data.get("message")
    ].join("\n");
    window.location.href = "mailto:"+recipient+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);
    setSent(true);
  }
  return <form className="contact-form toby-contact-form" onSubmit={submit}>
    <label>Full name<input name="name" required minLength={2} maxLength={120} autoComplete="name" placeholder="Your name"/></label>
    <label>Email address<input name="email" type="email" required autoComplete="email" placeholder="you@example.com"/></label>
    <label>Phone number<input name="phone" type="tel" required autoComplete="tel" placeholder="+234…"/></label>
    <label>Service required<select name="service" defaultValue="" required><option value="" disabled>Select a service</option><option>Electrical installation & wiring</option><option>Electrical maintenance & inspection</option><option>Lighting installation & solutions</option><option>Emergency electrical services</option><option>Inverter & AC installation</option><option>Other enquiry</option></select></label>
    <label>How can Toby’s Electrical help?<textarea name="message" required minLength={10} maxLength={4000} rows={5} placeholder="Briefly describe the work, location and preferred time…"/></label>
    {sent&&<p className="form-success" role="status">Your email app should open with your enquiry prepared. Please send the email there to complete your request. If it does not open, email {recipient} directly.</p>}
    <button className="button button-gold" type="submit">Prepare email enquiry <span aria-hidden="true">↗</span></button>
    <p className="toby-form-note">This form opens your email application; it does not submit or store your details on this website.</p>
  </form>;
}
