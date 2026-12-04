import Link from "next/link";
import { redirect } from "next/navigation";
import { requireStaff } from "@/lib/auth/roles";

export const metadata = { title: "Admin workspace" };

export default async function AdminPage() {
  const access = await requireStaff();
  if (!access) redirect("/login?next=/admin");

  const roleLabels = access.roles.filter(role => role !== "customer").map(role => role.replaceAll("_"," "));
  const sections = [
    ["Website content","Manage pages, services, partner profiles and published information.","/admin/content"],
    ["Commerce","Review retail products, wholesale quote requests, orders and payment records.","/admin/commerce"],
    ["Learning Hub","Manage courses, modules, lessons, enrolments and learner progress.","/admin/learning"],
    ["Enquiries","Review and respond to contact and service enquiries.","/admin/enquiries"]
  ];

  return <section className="section-pad"><div className="shell"><span className="eyebrow">Wapgudys control centre</span><h1>Admin <em>workspace.</em></h1><p>Signed in as {access.user?.email}. Access is determined by your assigned server-side role.</p><p style={{textTransform:"capitalize",marginTop:8}}>Your role: {roleLabels.join(", ") || "No staff role"}</p><div className="division-grid" style={{marginTop:40}}>{sections.map(([title,description,href])=><article className="division-card" key={title}><div className="division-card-copy"><span className="eyebrow">Workspace</span><h3>{title}</h3><p>{description}</p><Link className="text-link" href={href}>Open section ↗</Link></div></article>)}</div></div></section>;
}
