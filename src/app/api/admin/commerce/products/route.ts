import {NextResponse} from "next/server";
import {z} from "zod";
import {getCurrentUserAndRoles} from "@/lib/auth/roles";
const schema=z.object({name:z.string().trim().min(2).max(140),slug:z.string().trim().min(2).max(160).regex(/^[a-z0-9-]+$/),description:z.string().trim().max(3000).optional(),sku:z.string().trim().max(80).optional(),price:z.number().finite().min(0),currency:z.enum(["NGN","USD","GBP"]).default("NGN"),inventory_quantity:z.number().int().min(0).max(100000),image_urls:z.array(z.string().url().max(1000)).max(8),status:z.enum(["draft","published","archived"])});
export async function POST(request:Request){
 const {supabase,user,roles}=await getCurrentUserAndRoles();if(!supabase||!user)return NextResponse.json({error:"Sign in required."},{status:401});if(!roles.some(r=>["super_admin","commerce_manager"].includes(r)))return NextResponse.json({error:"Commerce staff access required."},{status:403});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Check product details, price, stock and image URLs."},{status:400});
 const d=parsed.data;const {data,error}=await supabase.from("retail_products").insert({name:d.name,slug:d.slug,description:d.description||null,sku:d.sku||null,price:d.price,currency:d.currency,inventory_quantity:d.inventory_quantity,image_urls:d.image_urls,status:d.status}).select("id").single();
 if(error)return NextResponse.json({error:error.code==="23505"?"That product slug or SKU already exists.":"Could not save the product."},{status:400});return NextResponse.json({ok:true,id:data.id});
}