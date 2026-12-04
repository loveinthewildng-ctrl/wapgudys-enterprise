"use client";

import { useState,type FormEvent } from "react";

export function EnquiryForm({initialSubject="",source="website"}:{initialSubject?:string;source?:"website"|"digital-service"|"contact"}) {
  const [name,setName]=useState(""); const [email,setEmail]=useState(""); const [phone,setPhone]=useState("");
  const [subject,setSubject]=useState(initialSubject); const [message,setMessage]=useState(""); const [website,setWebsite]=useState("");
  const [error,setError]=useState(""); const [success,setSuccess]=useState(false); const [loading,setLoading]=useState(false);
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();setError("");setSuccess(false);setLoading(true);
    try{
      const response=await fetch("/api/enquiries",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({name,email,phone,subject,message,source,website})});
      const data=await response.json();
      if(!response.ok) throw new Error(data.error||"Unable to submit your enquiry.");
      setSuccess(true);setName("");setEmail("");setPhone("");setSubject(initialSubject);setMessage("");
    }catch(err){setError(err instanceof Error?err.message:"Unable to submit your enquiry.");}
    finally{setLoading(false);}
  }
  return <form className="contact-form" onSubmit={submit}>
    <label>Your name<input required minLength={2} maxLength={120} autoComplete="name" value={name} onChange={e=>setName(e.target.value)}/></label>
    <label>Email address<input required type="email" autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)}/></label>
    <label>Phone number <span className="form-optional">Optional</span><input type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)}/></label>
    <label>What is this about?<input required minLength={3} maxLength={160} value={subject} onChange={e=>setSubject(e.target.value)} placeholder="e.g. Social media management"/></label>
    <label>Tell us more<textarea required minLength={10} maxLength={5000} rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="Share your goals, requirements or questions."/></label>
    <div className="form-honeypot" aria-hidden="true"><label>Leave this field empty<input tabIndex={-1} autoComplete="off" value={website} onChange={e=>setWebsite(e.target.value)}/></label></div>
    {error&&<p role="alert" className="form-error">{error}</p>}{success&&<p role="status" className="form-success">Thank you. Your enquiry has been received. Our team will review it and follow up using the contact details provided.</p>}
    <button className="button button-gold" type="submit" disabled={loading}>{loading?"Sending…":"Send enquiry"}</button>
  </form>;
}
