import {NextResponse} from "next/server";
import {createClient} from "@supabase/supabase-js";
import {z} from "zod";
import {allowPublicSubmission} from "@/lib/security/rate-limit";
import {sendBusinessNotification} from "@/lib/notifications/email";
const schema=z.object({name:z.string().trim().min(2).max(120),email:z.string().trim().email().max(254),phone:z.string().trim().max(40).optional().default(""),organisation:z.string().trim().max(160).optional().default(""),delivery_location:z.string().trim().min(2).max(240),items:z.array(z.object({product:z.string().trim().min(2).max(120),quantity:z.string().trim().min(1).max(80)})).min(1).max(15),notes:z.string().trim().max(3000).optional().default(""),website:z.string().max(0).optional()});
export async function POST(request:Request){
 let payload:unknown;try{payload=await request.json()}catch{return NextResponse.json({error:"Please submit a valid form."},{status:400})}
 const parsed=schema.safeParse(payload);if(!parsed.success)return NextResponse.json({error:"Please complete the required fields and try again."},{status:400});
 if(parsed.data.website)return NextResponse.json({ok:true});
 if(!await allowPublicSubmission(request,"wholesale-quote",4,900))return NextResponse.json({error:"Submission limit reached or quotation service is being configured. Please email wapgudysenterprise@gmail.com."},{status:429});
 const url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;if(!url||!key)return NextResponse.json({error:"The quotation service is being configured. Please email wapgudysenterprise@gmail.com."},{status:503});
 const supabase=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {error}=await supabase.from("quote_requests").insert({name:parsed.data.name,email:parsed.data.email,phone:parsed.data.phone||null,organisation:parsed.data.organisation||null,delivery_location:parsed.data.delivery_location,items:parsed.data.items,notes:parsed.data.notes||null,customer_id:null});
 if(error)return NextResponse.json({error:"We could not save your request. Please email wapgudysenterprise@gmail.com."},{status:502});
 await sendBusinessNotification("New wholesale quotation request","From: "+parsed.data.name+" <"+parsed.data.email+">\nOrganisation: "+parsed.data.organisation+"\nDelivery: "+parsed.data.delivery_location+"\nItems: "+JSON.stringify(parsed.data.items)+"\nNotes: "+parsed.data.notes);\n return NextResponse.json({ok:true});
}