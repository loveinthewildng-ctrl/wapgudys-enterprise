import {NextResponse} from "next/server";
export async function POST(){return NextResponse.json({error:"Online payments are disabled. Please use the manual bank transfer option at checkout."},{status:410});}
