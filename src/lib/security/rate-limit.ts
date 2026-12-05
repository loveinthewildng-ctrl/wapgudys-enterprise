import "server-only";
import {createHmac} from "node:crypto";
import {createClient} from "@supabase/supabase-js";
export async function allowPublicSubmission(request:Request,scope:string,maxHits:number,windowSeconds:number){
 const secret=process.env.RATE_LIMIT_SECRET,url=process.env.NEXT_PUBLIC_SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!secret||!url||!key)return false;
 const forwarded=request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
 const ip=forwarded||request.headers.get("x-real-ip")||"unknown";
 const digest=createHmac("sha256",secret).update(scope+":"+ip).digest("hex");
 const client=createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
 const {data,error}=await client.rpc("consume_public_rate_limit",{p_key:digest,p_max_hits:maxHits,p_window_seconds:windowSeconds});
 return !error&&data===true;
}