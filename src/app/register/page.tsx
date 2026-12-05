"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [name,setName]=useState("");
  const [email,setEmail]=useState("");
  const [phone,setPhone]=useState("");
  const [password,setPassword]=useState("");
  const [message,setMessage]=useState("");
  const [error,setError]=useState("");
  const [loading,setLoading]=useState(false);

  async function register(event:FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setMessage(""); setLoading(true);
    try {
      const supabase=createSupabaseBrowserClient();
      const {data,error:authError}=await supabase.auth.signUp({
        email,password,
        options:{data:{full_name:name,phone},emailRedirectTo:window.location.origin+"/login"}
      });
      if(authError) throw authError;
      if(data.session) window.location.assign("/account");
      else setMessage("Your account request has been received. Check your email for the confirmation link before signing in.");
    } catch(err) {
      setError(err instanceof Error?err.message:"Unable to create your account. Please try again.");
    } finally {setLoading(false);}
  }

  return <section className="section-pad"><div className="shell" style={{maxWidth:560}}><span className="eyebrow">Create your Wapgudys account</span><h1 style={{fontSize:"clamp(2.5rem,6vw,4rem)"}}>A better way to <em>stay connected.</em></h1><p>Create an account to keep your learning, enquiries and future orders together.</p><form onSubmit={register} className="contact-form" style={{marginTop:32}}><label>Full name<input autoComplete="name" required value={name} onChange={e=>setName(e.target.value)} /></label><label>Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Phone number<input type="tel" autoComplete="tel" value={phone} onChange={e=>setPhone(e.target.value)} /></label><label>Password<input type="password" autoComplete="new-password" minLength={8} required value={password} onChange={e=>setPassword(e.target.value)} /></label>{error&&<p role="alert" style={{color:"#b42318"}}>{error}</p>}{message&&<p role="status">{message}</p>}<button className="button button-gold" type="submit" disabled={loading}>{loading?"Creating account…":"Create account"}</button><p>Already registered? <Link href="/login" className="text-link">Sign in</Link></p></form></div></section>;
}
