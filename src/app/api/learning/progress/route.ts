import {NextResponse} from "next/server";
import {z} from "zod";
import {createSupabaseServerClient} from "@/lib/supabase/server";
const schema=z.object({lessonId:z.string().uuid(),completed:z.boolean()});
export async function POST(request:Request){
 const supabase=await createSupabaseServerClient();if(!supabase)return NextResponse.json({error:"Learning platform is not configured."},{status:503});
 const {data:{user}}=await supabase.auth.getUser();if(!user)return NextResponse.json({error:"Please sign in to update lesson progress."},{status:401});
 const parsed=schema.safeParse(await request.json().catch(()=>null));if(!parsed.success)return NextResponse.json({error:"Invalid lesson progress request."},{status:400});
 const {lessonId,completed}=parsed.data;const {data:lesson}=await supabase.from("lessons").select("id,course_modules!inner(course_id)").eq("id",lessonId).maybeSingle();if(!lesson)return NextResponse.json({error:"Lesson not found."},{status:404});
 const moduleRelation=lesson.course_modules as unknown as {course_id:string};const {data:enrolment}=await supabase.from("enrolments").select("id").eq("course_id",moduleRelation.course_id).eq("student_id",user.id).in("status",["active","completed"]).maybeSingle();if(!enrolment)return NextResponse.json({error:"An active course enrolment is required."},{status:403});
 const {error}=await supabase.from("lesson_progress").upsert({lesson_id:lessonId,student_id:user.id,completed,completed_at:completed?new Date().toISOString():null,updated_at:new Date().toISOString()},{onConflict:"lesson_id,student_id"});if(error)return NextResponse.json({error:"Unable to save progress. Please try again."},{status:400});return NextResponse.json({ok:true});
}