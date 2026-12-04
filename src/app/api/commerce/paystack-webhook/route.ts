import {NextResponse} from "next/server";
import {createHmac,timingSafeEqual} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
import {sendBusinessNotification} from "@/lib/notifications/email";
export async function POST(request:Request){
 const secret=process.env.PAYSTACK_SECRET_KEY,url=process.env.NEXT_PUBLIC_SUPABASE_URL,service=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!secret||!url||!service)return NextResponse.json({error:"Webhook is not configured."},{status:503});
 const raw=await request.text(),signature=request.headers.get("x-paystack-signature")||"",digest=createHmac("sha512",secret).update(raw).digest("hex");
 const a=Buffer.from(signature,"utf8"),b=Buffer.from(digest,"utf8");if(a.length!==b.length||!timingSafeEqual(a,b))return NextResponse.json({error:"Invalid signature."},{status:401});
 let event:any;try{event=JSON.parse(raw)}catch{return NextResponse.json({error:"Invalid payload."},{status:400})}
 if(!event?.data?.reference||!event?.event)return NextResponse.json({received:true});
 if(!["charge.success","charge.failed"].includes(event.event))return NextResponse.json({received:true});
 const reference=String(event.data.reference);
 const verify=await fetch("https://api.paystack.co/transaction/verify/"+encodeURIComponent(reference),{headers:{Authorization:"Bearer "+secret},cache:"no-store"});
 const verified=await verify.json();const successful=verify.ok&&verified.status&&verified.data?.status==="success"&&verified.data?.reference===reference;
 const supabase=createClient(url,service,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data:before}=await supabase.from("payment_records").select("status,amount,currency,orders(order_number)").eq("provider_reference",reference).eq("provider","paystack").maybeSingle();
 const {data:finalised,error}=await supabase.rpc("finalise_paystack_payment",{p_reference:reference,p_event_id:String(event.data.id||reference),p_success:successful,p_amount_kobo:Number(verified.data?.amount||0),p_currency:String(verified.data?.currency||""),p_payload:{event:event.event,verified_status:verified.data?.status||"unknown"}});
 if(error||finalised!==true)return NextResponse.json({error:"Payment record not ready for finalisation; retry webhook."},{status:500});
 if(successful&&before?.status==="pending"&&Number(verified.data?.amount)===Math.round(Number(before.amount)*100)&&verified.data?.currency===before.currency){const order=(before.orders as any)?.order_number||"Order";await sendBusinessNotification("Retail payment confirmed","Payment received for "+order+". Amount: "+before.amount+" "+before.currency+".");}
 return NextResponse.json({received:true});
}