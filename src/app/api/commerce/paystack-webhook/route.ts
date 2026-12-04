import {NextResponse} from "next/server";
export async function POST(){return NextResponse.json({received:false,error:"Online payment webhooks are disabled for Wapgudys Enterprise."},{status:410});}
