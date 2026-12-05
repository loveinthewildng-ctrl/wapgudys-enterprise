"use client";
import {useState} from "react";
export function BankTransferReview({paymentId}:{paymentId:string}){
 const [busy,setBusy]=useState(false);const [message,setMessage]=useState("");
 async function decide(approve:boolean){setBusy(true);setMessage("");try{const r=await fetch("/api/admin/commerce/bank-transfer",{method:"PATCH",headers:{"Content-Type":"application/json"},body:JSON.stringify({paymentId,approve})});const d=await r.json();if(!r.ok)throw new Error(d.error||"Could not update payment.");setMessage(approve?"Verified. Refresh to update the order.":"Rejected and stock released. Refresh to update the order.");}catch(e){setMessage(e instanceof Error?e.message:"Could not update payment.");}finally{setBusy(false);}}
 return <div className="order-status-control"><button type="button" disabled={busy} onClick={()=>decide(true)}>Verify transfer</button><button type="button" disabled={busy} onClick={()=>decide(false)}>Reject proof</button>{message&&<small role="status">{message}</small>}</div>;
}