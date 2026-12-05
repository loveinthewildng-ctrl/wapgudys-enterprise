import Link from "next/link";
import Image from "next/image";
import {notFound} from "next/navigation";
import {createSupabaseServerClient} from "@/lib/supabase/server";
import {plannedCourses} from "@/data/planned-courses";

export default async function CourseDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const supabase=await createSupabaseServerClient();
 const planned=plannedCourses.find((course)=>course.slug===slug);
 let c:any=null;
 let mods:any[]=[];
 if(supabase){
   const {data}=await supabase.from("courses").select("id,slug,title,subtitle,description,learning_outcomes,level,cover_url,price,currency").eq("slug",slug).eq("status","published").maybeSingle();
   c=data;
   if(c){const {data:moduleData}=await supabase.from("course_modules").select("id,title,description,sort_order").eq("course_id",c.id).order("sort_order");mods=moduleData||[];}
 }
 if(!c&&!planned)notFound();

 if(!c&&planned){
   return <>
    <section className="page-hero"><div className="shell"><span className="eyebrow">Wapgudys Learning Hub / {planned.number}</span><h1>{planned.title}</h1><p>{planned.short}</p><span className="coming-label">{planned.level} · Suggested duration {planned.duration}</span></div></section>
    <section className="shell planned-course-cover"><Image src={planned.image} alt={planned.title} fill sizes="100vw"/></section>
    <section className="section-pad"><div className="shell"><p className="course-enrol-note" role="status">Learning sessions are temporarily under maintenance. This outline is for information only; contact us for availability and updates.</p>
      <div className="course-detail-grid">
       <div><span className="eyebrow">Course introduction</span><h2>Learn it. Practise it. Put it to work.</h2><p>{planned.intro}</p><div className="planned-course-audience"><span className="eyebrow">Who this is for</span><p>{planned.audience}</p></div></div>
       <div><span className="eyebrow">Learning outcomes</span><h2>What you will work towards.</h2><ul className="course-outcomes">{planned.outcomes.map((item,i)=><li key={i}>{item}</li>)}</ul></div>
      </div>
      <div className="planned-course-modules"><span className="eyebrow">Course outline</span><h2>A clear path from basics to application.</h2><div className="course-modules">{planned.modules.map((module,i)=><article key={module}><span>MODULE 0{i+1}</span><h3>{module}</h3></article>)}</div></div>
      <div className="planned-course-exercise"><div><span className="eyebrow">Sample learning activity</span><h2>Put the ideas into practice.</h2><p>{planned.exercise}</p><small>EXPECTED PRACTICAL OUTPUT</small><strong>{planned.output}</strong></div><div className="planned-course-sheet"><span>WAPGUDYS LEARNING HUB</span><strong>{planned.title}</strong><p>{planned.short}</p><small>LEARN · CREATE · APPLY</small></div></div>
      <section className="planned-course-pricing"><div className="section-heading"><span className="eyebrow">Learning options</span><h2>Choose how you want to learn.</h2><p>These are indicative introductory prices from the previous course catalogue, not a live payment offer. Course availability, delivery format, dates and final inclusions must be confirmed before enrolment.</p></div><div className="course-price-grid">
       <article><span>OPTION 01</span><h3>Self-paced</h3><strong>{planned.selfPacedPrice}</strong><p>For independent learners who prefer to study at their own pace.</p><ul><li>Structured course modules</li><li>Practical exercises and sample tasks</li><li>Reusable learning resources</li><li>Study at your own pace</li></ul></article>
       <article className="course-price-featured"><span>OPTION 02 / SUPPORTED</span><h3>Guided learning</h3><strong>{planned.guidedPrice}</strong><p>For learners who want additional direction and feedback.</p><ul><li>Everything in self-paced</li><li>Guided learning sessions</li><li>Practical task feedback</li><li>Structured learning check-ins</li></ul></article>
      </div></section>
      <div className="course-cta"><div><span className="eyebrow">Course enquiry</span><h2>Interested in this learning path?</h2><p>Contact the Learning Hub team to confirm availability, delivery and enrolment requirements.</p></div><Link className="button button-gold" href={`/contact?service=${encodeURIComponent("Learning Hub — "+planned.title)}`}>Enquire about this course ↗</Link></div>
    </div></section>
   </>;
 }

 const outcomes=Array.isArray(c.learning_outcomes)?c.learning_outcomes as string[]:[];
 return <><section className="page-hero"><div className="shell"><span className="eyebrow">Wapgudys Learning Hub / Course</span><h1>{c.title}</h1>{c.subtitle&&<p>{c.subtitle}</p>}<p>{c.description}</p><span className="coming-label">{c.level||"Course"} · {c.price!==null?new Intl.NumberFormat("en-NG",{style:"currency",currency:c.currency||"NGN"}).format(c.price):"Enrolment details on request"}</span></div></section>{c.cover_url&&<section className="shell course-detail-cover"><Image src={c.cover_url} alt="" fill sizes="100vw"/></section>}<section className="section-pad"><div className="shell"><p className="course-enrol-note" role="status">Student learning sessions are temporarily under maintenance. Course information remains available, but online lessons cannot currently be accessed.</p></div><div className="shell course-detail-grid"><div><span className="eyebrow">Learning outcomes</span><h2>What you’ll work towards.</h2>{outcomes.length?<ul className="course-outcomes">{outcomes.map((o,i)=><li key={i}>{o}</li>)}</ul>:<p>Learning outcomes will be published with the course outline.</p>}</div><div><span className="eyebrow">Course outline</span><h2>What’s inside.</h2>{mods.length?<div className="course-modules">{mods.map((m:any,i:number)=><article key={m.id}><span>MODULE 0{i+1}</span><h3>{m.title}</h3>{m.description&&<p>{m.description}</p>}</article>)}</div>:<p>The course outline is being prepared.</p>}<p className="course-enrol-note">Enrolment is not yet available online. Contact the Learning Hub team for current availability and enrolment requirements.</p><Link className="button button-gold" href={`/contact?service=${encodeURIComponent("Learning Hub — "+c.title)}`}>Enquire about this course ↗</Link></div></div></section></>;
}
