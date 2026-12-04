import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { requireStaff, type AppRole } from "@/lib/auth/roles";

const sections: Record<string,{title:string; roles:AppRole[]}> = {
  content: { title:"Website content", roles:["super_admin","content_admin"] },
  commerce: { title:"Commerce management", roles:["super_admin","commerce_manager"] },
  learning: { title:"Learning Hub management", roles:["super_admin","learning_admin","instructor"] },
  enquiries: { title:"Enquiry management", roles:["super_admin","content_admin","commerce_manager","customer_support"] }
};

export default async function AdminSectionPage({params}:{params:Promise<{section:string}>}) {
  const {section}=await params;
  const config=sections[section];
  if(!config) notFound();
  const access=await requireStaff(config.roles);
  if(!access) redirect("/login?next=/admin/"+section);
  return <section className="section-pad"><div className="shell"><span className="eyebrow">Authorised workspace</span><h1>{config.title}</h1><p>This workspace is connected to the role model. The data-management interface will be enabled after the Supabase project is configured and the database migration is applied.</p><p style={{marginTop:24}}><Link className="text-link" href="/admin">← Back to admin workspace</Link></p></div></section>;
}
