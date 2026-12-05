import {NextResponse} from "next/server";
import {z} from "zod";
import {getCurrentUserAndRoles} from "@/lib/auth/roles";
const schema=z.object({paymentId:z.string().uuid(),approve:z.boolean()});
export async function PATCH(request:Request){
 const {supabase,user,roles}=await getCurrentUserAndRoles();if(!supabase||!user)return NextResponse.json({error:"Sign in required."},{status:401});if(!roles.some(r=>["super_admin","commerce_manager"].includes(r)))return NextResponse.json({error:"Commerce staff access required."},{status:403});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid payment decision."},{status:400});
 const {data,error}=await supabase.rpc("verify_bank_transfer",{p_payment_id:parsed.data.paymentId,p_approve:parsed.data.approve});if(error||!data)return NextResponse.json({error:"This transfer could not be verified. It may already have been reviewed."},{status:409});
 return NextResponse.json({ok:true});
}