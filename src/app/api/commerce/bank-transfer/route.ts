import {NextResponse} from "next/server";
import {z} from "zod";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {sendBusinessNotification} from "@/lib/notifications/email";
const schema=z.object({items:z.array(z.object({product_id:z.string().uuid(),quantity:z.number().int().min(1).max(99)})).min(1).max(30),address:z.object({full_name:z.string().trim().min(2).max(120),phone:z.string().trim().min(7).max(30),address_line:z.string().trim().min(5).max(240),city:z.string().trim().min(2).max(100),state:z.string().trim().min(2).max(100),country:z.string().trim().default("Nigeria")}),note:z.string().trim().max(1000).optional().default(""),transferReference:z.string().trim().min(4).max(120)});
export async function POST(request:Request){
 const supabase=await createSupabaseServerClient();if(!supabase)return NextResponse.json({error:"Checkout is not configured."},{status:503});
 const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Sign in before checkout."},{status:401});
 const form=await request.formData();let formPayload:unknown;try{formPayload={items:JSON.parse(String(form.get("items")||"null")),address:JSON.parse(String(form.get("address")||"null")),note:String(form.get("note")||""),transferReference:String(form.get("transferReference")||"")};}catch{return NextResponse.json({error:"Invalid basket or delivery details."},{status:400});}const parsed=schema.safeParse(formPayload);
 if(!parsed.success)return NextResponse.json({error:"Check your basket and delivery details."},{status:400});
 const proof=form.get("proof");if(!(proof instanceof File)||proof.size<1||proof.size>5*1024*1024||!["image/jpeg","image/png","application/pdf"].includes(proof.type))return NextResponse.json({error:"Upload a JPG, PNG or PDF payment receipt up to 5 MB."},{status:400});
 const {data:instructions}=await supabase.rpc("get_bank_transfer_instructions");if(!instructions?.enabled)return NextResponse.json({error:"Manual bank transfer is temporarily unavailable. Please contact Wapgudys Enterprise."},{status:409});
 const {data:created,error}=await supabase.rpc("create_retail_order",{p_customer_id:user.id,p_lines:parsed.data.items,p_address:parsed.data.address,p_note:parsed.data.note});
 if(error||!created?.[0])return NextResponse.json({error:"We could not create your order. Check stock and try again."},{status:409});
 const order=created[0],extension=proof.type==="application/pdf"?"pdf":proof.type==="image/png"?"png":"jpg",path=user.id+"/"+order.order_id+"/"+crypto.randomUUID()+"."+extension;
 const {error:uploadError}=await supabase.storage.from("payment-proofs").upload(path,proof,{contentType:proof.type,upsert:false});
 if(uploadError){await supabase.rpc("cancel_own_unpaid_order",{p_order_id:order.order_id});return NextResponse.json({error:"We could not store the transfer receipt. Your stock reservation has been released."},{status:502});}
 const {error:recordError}=await supabase.rpc("record_bank_transfer_payment",{p_order_id:order.order_id,p_proof_path:path,p_reference:parsed.data.transferReference});
 if(recordError){await supabase.rpc("cancel_own_unpaid_order",{p_order_id:order.order_id});return NextResponse.json({error:"We could not register the transfer receipt. Please contact support."},{status:502});}
 await sendBusinessNotification("Bank transfer receipt submitted","Order: "+order.order_number+"\nCustomer: "+user.email+"\nAmount: "+order.total+" "+order.currency+"\nReview the proof in Admin → Commerce.");
 return NextResponse.json({ok:true,orderNumber:order.order_number});
}