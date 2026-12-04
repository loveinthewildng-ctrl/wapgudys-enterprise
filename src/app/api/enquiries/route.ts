import {NextResponse} from "next/server";
import {createClient} from "@supabase/supabase-js";
import {z} from "zod";
import {allowPublicSubmission} from "@/lib/security/rate-limit";
import {sendBusinessNotification} from "@/lib/notifications/email";
const schema=z.object({name:z.string().trim().min(2).max(120),email:z.string().trim().email().max(254),phone:z.string().trim().max(40).optional().default(""),subject:z.string().trim().min(3).max(160),message:z.string().trim().min(10).max(5000),source:z.enum(["website","digital-service","contact"]).default("website"),website:z.string().max(0).optional()});
export async function POST(request:Request){
 let payload:unknown;try{payload=await request.json()}catch{return NextResponse.json({error:"Please submit a valid form."},{status:400})}
 const parsed=schema.safeParse(payload);if(!parsed.success)return NextResponse.json({error:"Please check the details and try again."},{status:400});
 if(parsed.data.website)return NextResponse.json({ok:true});
 if(!await allowPublicSubmission(request,"enquiry",5,900))return NextResponse.json({error:"Submission limit reached or enquiry service is being configured. Please email wapgudysenterprise@gmail.com."},{status:429});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!key)return NextResponse.json({error:"The enquiry service is being configured. Please email wapgudysenterprise@gmail.com."},{status:503});
 const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {error}=await supabase.from("enquiries").insert({name:parsed.data.name,email:parsed.data.email,phone:parsed.data.phone||null,subject:parsed.data.subject,message:parsed.data.message,source:parsed.data.source,customer_id:null});
 if(error)return NextResponse.json({error:"We could not save your enquiry. Please email wapgudysenterprise@gmail.com."},{status:502});
 await sendBusinessNotification("New website enquiry: "+parsed.data.subject,"From: "+parsed.data.name+" <"+parsed.data.email+">\nPhone: "+parsed.data.phone+"\n\n"+parsed.data.message);\n return NextResponse.json({ok:true});
}