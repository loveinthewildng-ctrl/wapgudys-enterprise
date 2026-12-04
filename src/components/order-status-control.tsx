"use client";
import {useState} from "react";
export function OrderStatusControl({orderId,status}:{orderId:string;status:string}){
 const [value,setValue]=useState(status==="confirmed"?"processing":status);const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");
 async function save(){setBusy(true);setMessage("");try{const r=await fetch("/api/admin/commerce/orders",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({orderId,status:value})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Update failed.");setMessage("Saved. Refresh to view the updated status.");}catch(e){setMessage(e instanceof Error?e.message:"Update failed.");}finally{setBusy(false);}}
 if(["fulfilled","cancelled","refunded"].includes(status))return null;
 return <div className="order-status-control"><select value={value} onChange={e=>setValue(e.target.value)}><option value="processing">Processing</option><option value="fulfilled">Fulfilled</option><option value="cancelled">Cancelled</option></select><button type="button" onClick={save} disabled={busy||value===status}>{busy?"Saving…":"Update status"}</button>{message&&<small role="status">{message}</small>}</div>;
}