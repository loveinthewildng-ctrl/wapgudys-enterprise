import type {Metadata} from "next";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {ShopCatalogue,type ShopProduct} from "@/components/shop-catalogue";
export const metadata:Metadata={title:"Online Shop"};
export default async function ShopPage(){
 const supabase=await createSupabaseServerClient();let products:ShopProduct[]=[];let configured=false;let bankDetails:any=null;
 if(supabase){const {data:bank}=await supabase.rpc("get_bank_transfer_instructions");bankDetails=bank?.enabled?bank:null;const {data,error}=await supabase.from("retail_products").select("id,slug,name,description,price,currency,inventory_quantity,image_urls").eq("status","published").gt("inventory_quantity",0).order("created_at",{ascending:false});if(!error&&data){products=data as ShopProduct[];configured=true;}}
 return <><section className="page-hero"><div className="shell"><span className="eyebrow">Online retail & e-commerce</span><h1>Thoughtful finds.<br/><em>Simple shopping.</em></h1><p>Browse products published by Wapgudys Enterprise. Stock and checkout availability are shown from the configured store catalogue.</p><span className="coming-label">{configured?"Store catalogue":"Retail catalogue being configured"}</span></div></section><section className="section-pad"><div className="shell"><ShopCatalogue products={products} bankDetails={bankDetails}/>{!configured&&<p className="partner-note">Online ordering will open when product records, stock and payment settings are configured. Contact us for current product enquiries.</p>}</div></section></>;
}