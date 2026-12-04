import Link from "next/link";
import { redirect } from "next/navigation";
import { getCurrentUserAndRoles } from "@/lib/auth/roles";
import { SignOutButton } from "@/components/sign-out-button";

export const metadata={title:"My account"};

export default async function AccountPage() {
  const {supabase,user,roles}=await getCurrentUserAndRoles();
  if(!supabase) return <section className="section-pad"><div className="shell"><h1>Account setup <em>pending.</em></h1><p>Wapgudys account access will be available after the Supabase preview project is configured.</p></div></section>;
  if(!user) redirect("/login?next=/account");

  const {data:profile}=await supabase.from("profiles").select("full_name,phone").eq("id",user.id).maybeSingle();
  const tiles=[
    ["My learning","Your courses, enrolments and lesson progress.","/account/learning"],
    ["My orders","Retail orders and fulfilment updates.","/account/orders"],
    ["My enquiries","Service requests and wholesale quotations.","/contact"],
    ["Account details","Your contact information and account settings.","/account"]
  ];
  return <section className="section-pad"><div className="shell"><div style={{display:"flex",justifyContent:"space-between",gap:20,alignItems:"center",flexWrap:"wrap"}}><div><span className="eyebrow">Your Wapgudys account</span><h1 style={{fontSize:"clamp(2.5rem,6vw,4rem)"}}>Good to have you <em>here.</em></h1><p>{profile?.full_name||user.email} · {user.email}</p></div><SignOutButton /></div><div className="division-grid" style={{marginTop:48}}>{tiles.map(([title,description,href])=><article className="division-card" key={title}><div className="division-card-copy"><span className="eyebrow">Account</span><h3>{title}</h3><p>{description}</p><Link href={href} className="text-link">Explore ↗</Link></div></article>)}</div>{roles.some(role=>role!=="customer")&&<p style={{marginTop:35}}><Link className="text-link" href="/admin">Open staff workspace ↗</Link></p>}</div></section>;
}
