import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { requireStaff, type AppRole } from "@/lib/auth/roles";

const sections: Record<string,{title:string; roles:AppRole[]}> = {
  content: { title:"Website content", roles:["super_admin","content_admin"] },
  commerce: { title:"Commerce management", roles:["super_admin","commerce_manager"] },
  learning: { title:"Learning Hub management", roles:["super_admin","learning_admin","instructor"] },
  enquiries: { title:"Enquiry management", roles:["super_admin","content_admin","commerce_manager","customer_support"] }
};

type RecordItem={id:string;name?:string;email?:string;subject?:string;message?:string;status?:string;created_at?:string;delivery_location?:string;organisation?:string;items?:unknown;title?:string;category?:string;description?:string};

export default async function AdminSectionPage({params}:{params:Promise<{section:string}>}) {
  const {section}=await params;
  const config=sections[section];
  if(!config) notFound();
  const access=await requireStaff(config.roles);
  if(!access) redirect("/login?next=/admin/"+section);
  const supabase=access.supabase!;
  let records:RecordItem[]=[];
  let notice="";
  if(section==="enquiries"){
    const {data,error}=await supabase.from("enquiries").select("id,name,email,subject,message,status,created_at").order("created_at",{ascending:false}).limit(50);
    records=(data??[]) as RecordItem[]; if(error) notice="Could not load enquiries. Check that the Supabase migration has been applied.";
  }else if(section==="commerce"){
    const {data,error}=await supabase.from("quote_requests").select("id,name,email,organisation,delivery_location,items,notes,status,created_at").order("created_at",{ascending:false}).limit(50);
    records=(data??[]) as RecordItem[]; if(error) notice="Could not load wholesale quotations. Check the Supabase migration and staff role.";
  }else if(section==="content"){
    const {data,error}=await supabase.from("services").select("id,title,category,description,status,created_at").order("sort_order",{ascending:true}).limit(50);
    records=(data??[]) as RecordItem[]; if(error) notice="Could not load services. Check the Supabase migration.";
  }

  return <section className="section-pad"><div className="shell"><span className="eyebrow">Authorised workspace</span><h1>{config.title}</h1><p>Signed in as {access.user?.email}. Records are loaded using your assigned staff permissions.</p>{notice&&<p role="status" className="form-error" style={{marginTop:24}}>{notice}</p>}
    {section==="learning"?<p style={{marginTop:28}}>Course, lesson and enrolment management will be connected in the Learning Hub milestone.</p>:<div className="staff-records">{records.length===0&&!notice&&<p>No records to display yet.</p>}{records.map(record=><article className="staff-record" key={record.id}><div className="staff-record-head"><div><h3>{record.subject||record.title||record.name||"Record"}</h3><p>{record.email||record.category||record.organisation||""}</p></div><span className="record-status">{record.status||"received"}</span></div>{record.message&&<p>{record.message}</p>}{record.delivery_location&&<p>Delivery: {record.delivery_location}</p>}{record.items&&<p>Requested items: {JSON.stringify(record.items)}</p>}{record.description&&<p>{record.description}</p>}<small>{record.created_at?new Date(record.created_at).toLocaleString("en-NG"):""}</small></article>)}</div>}
    <p style={{marginTop:28}}><Link className="text-link" href="/admin">← Back to admin workspace</Link></p>
  </div></section>;
}
