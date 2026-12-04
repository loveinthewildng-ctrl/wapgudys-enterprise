"use client";
import {useState} from "react";
export function LearningModuleForm({courseId}:{courseId:string}){
 const [title,setTitle]=useState("");const [description,setDescription]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const r=await fetch("/api/admin/learning/modules",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({courseId,title,description,sortOrder:0})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not add module.");setTitle("");setDescription("");setMessage("Module added. Refresh to add lessons.");}catch(e){setMessage(e instanceof Error?e.message:"Could not add module.");}finally{setBusy(false);}}
 return <form className="inline-admin-form" onSubmit={submit}><input required placeholder="New module title" value={title} onChange={e=>setTitle(e.target.value)}/><input placeholder="Short description" value={description} onChange={e=>setDescription(e.target.value)}/><button type="submit" disabled={busy}>{busy?"Adding…":"Add module"}</button>{message&&<small>{message}</small>}</form>;
}