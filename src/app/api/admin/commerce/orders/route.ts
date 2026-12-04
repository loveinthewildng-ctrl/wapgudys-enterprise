import {NextResponse} from "next/server";
import {z} from "zod";
import {getCurrentUserAndRoles} from "@/lib/auth/roles";
const schema=z.object({orderId:z.string().uuid(),status:z.enum(["processing","fulfilled","cancelled"])});
export async function PATCH(request:Request){
 const {supabase,user,roles}=await getCurrentUserAndRoles();if(!supabase||!user)return NextResponse.json({error:"Sign in required."},{status:401});if(!roles.some(r=>["super_admin","commerce_manager"].includes(r)))return NextResponse.json({error:"Commerce staff access required."},{status:403});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid order update."},{status:400});
 const {data:order}=await supabase.from("orders").select("id,status").eq("id",parsed.data.orderId).maybeSingle();if(!order)return NextResponse.json({error:"Order not found."},{status:404});
 if(order.status==="refunded"||order.status==="fulfilled"||order.status==="cancelled")return NextResponse.json({error:"This order is closed and cannot be changed here."},{status:409});
 if(parsed.data.status==="processing"||parsed.data.status==="fulfilled"){
  const {data:paid}=await supabase.from("payment_records").select("id").eq("order_id",order.id).eq("status","paid").maybeSingle();
  if(!paid)return NextResponse.json({error:"A verified payment is required before processing or fulfilment."},{status:409});
 }
 const {error}=await supabase.from("orders").update({status:parsed.data.status}).eq("id",order.id);if(error)return NextResponse.json({error:"Could not update order."},{status:400});
 await supabase.from("audit_logs").insert({actor_id:user.id,action:"order_status_updated",entity_type:"order",entity_id:order.id,details:{from:order.status,to:parsed.data.status}});
 return NextResponse.json({ok:true});
}