import {NextResponse} from "next/server";
import {z} from "zod";
import {createSupabaseServerClient} from "@/lib/supabase/server";
const schema=z.object({items:z.array(z.object({product_id:z.string().uuid(),quantity:z.number().int().min(1).max(99)})).min(1).max(30),address:z.object({full_name:z.string().trim().min(2).max(120),phone:z.string().trim().min(7).max(30),address_line:z.string().trim().min(5).max(240),city:z.string().trim().min(2).max(100),state:z.string().trim().min(2).max(100),country:z.string().trim().default("Nigeria")}),note:z.string().trim().max(1000).optional().default("")});
export async function POST(request:Request){
 const supabase=await createSupabaseServerClient();if(!supabase)return NextResponse.json({error:"Checkout is not configured."},{status:503});
 const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Sign in before checkout."},{status:401});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Check your cart and delivery details."},{status:400});
 const {data:created,error}=await supabase.rpc("create_retail_order",{p_customer_id:user.id,p_lines:parsed.data.items,p_address:parsed.data.address,p_note:parsed.data.note});
 if(error||!created?.[0])return NextResponse.json({error:"We could not create your order. Check stock and try again."},{status:409});
 const order=created[0];const secret=process.env.PAYSTACK_SECRET_KEY;if(!secret){await supabase.rpc("cancel_own_unpaid_order",{p_order_id:order.order_id});return NextResponse.json({error:"Online payment is not configured yet. Please contact Wapgudys for ordering assistance."},{status:503});}
 const reference="WPG_"+crypto.randomUUID().replaceAll("-","");
 const site=process.env.NEXT_PUBLIC_SITE_URL||new URL(request.url).origin;
 let payment:any;
 try{
  const response=await fetch("https://api.paystack.co/transaction/initialize",{method:"POST",headers:{Authorization:"Bearer "+secret,"Content-Type":"application/json"},body:JSON.stringify({email:user.email,amount:Math.round(Number(order.total)*100),currency:order.currency,reference,callback_url:site+"/shop/payment-return",metadata:{order_id:order.order_id,order_number:order.order_number,customer_id:user.id}}),cache:"no-store"});
  payment=await response.json();if(!response.ok||!payment.status||!payment.data?.authorization_url||payment.data?.reference!==reference||Number(payment.data?.amount)!==Math.round(Number(order.total)*100)||payment.data?.currency!==order.currency)throw new Error("Payment could not be started.");
 }catch{await supabase.rpc("cancel_own_unpaid_order",{p_order_id:order.order_id});return NextResponse.json({error:"Payment could not be started. Your stock reservation has been released; please try again."},{status:502});}
 const {error:recordError}=await supabase.rpc("record_paystack_initialisation",{p_order_id:order.order_id,p_reference:reference,p_amount:order.total,p_payload:{access_code:payment.data.access_code}});
 if(recordError){await supabase.rpc("cancel_own_unpaid_order",{p_order_id:order.order_id});return NextResponse.json({error:"We could not record the payment session. Please contact support before retrying."},{status:502});}
 return NextResponse.json({authorizationUrl:payment.data.authorization_url,orderNumber:order.order_number});
}