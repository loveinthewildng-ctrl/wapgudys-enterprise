import "server-only";
export async function sendBusinessNotification(subject:string,text:string){
 const key=process.env.RESEND_API_KEY,from=process.env.RESEND_FROM_EMAIL;
 if(!key||!from)return false;
 try{const response=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+key,"Content-Type":"application/json"},body:JSON.stringify({from,to:["wapgudysenterprise@gmail.com"],subject,text}),cache:"no-store"});return response.ok;}catch{return false;}
}