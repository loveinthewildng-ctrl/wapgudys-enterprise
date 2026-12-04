"use client";
import {useState} from "react";
export function MarkLessonComplete({lessonId,completed}:{lessonId:string;completed:boolean}){
 const [done,setDone]=useState(completed);const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");
 async function update(){setBusy(true);setMessage("");try{const r=await fetch("/api/learning/progress",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({lessonId,completed:!done})});const result=await r.json();if(!r.ok)throw new Error(result.error||"Unable to update lesson progress.");setDone(!done);}catch(err){setMessage(err instanceof Error?err.message:"Unable to update progress.");}finally{setBusy(false);}}
 return <div className="lesson-progress-action"><button type="button" onClick={update} disabled={busy}>{busy?"Saving…":done?"Completed ✓":"Mark complete"}</button>{message&&<small role="alert">{message}</small>}</div>;
}