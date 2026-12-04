"use client";

import { useState } from "react";
import Link from "next/link";
import {useSearchParams} from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const searchParams=useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function signIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      const supabase = createSupabaseBrowserClient();
      const { error: authError } = await supabase.auth.signInWithPassword({ email, password });
      if (authError) throw authError;
      const next=searchParams.get("next");\n      window.location.assign(next && next.startsWith("/") && !next.startsWith("//") ? next : "/account");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return <section className="section-pad"><div className="shell" style={{maxWidth:560}}><span className="eyebrow">Wapgudys account</span><h1 style={{fontSize:"clamp(2.5rem,6vw,4rem)"}}>Welcome <em>back.</em></h1><p>Sign in to access your account and authorised workspace.</p><form onSubmit={signIn} className="contact-form" style={{marginTop:32}}><label>Email address<input type="email" autoComplete="email" required value={email} onChange={e=>setEmail(e.target.value)} /></label><label>Password<input type="password" autoComplete="current-password" required value={password} onChange={e=>setPassword(e.target.value)} /></label>{error && <p role="alert" style={{color:"#b42318"}}>{error}</p>}<button className="button button-gold" type="submit" disabled={loading}>{loading?"Signing in…":"Sign in"}</button><p>New to Wapgudys? <Link href="/register" className="text-link">Create an account</Link></p><p><Link href="/contact" className="text-link">Need help accessing your account?</Link></p></form></div></section>;
}
