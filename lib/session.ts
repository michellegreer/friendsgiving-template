import "server-only";
import {cookies} from "next/headers";
import {createHmac,timingSafeEqual} from "node:crypto";
const key="friendsgiving_session";
function sign(v:string){const s=process.env.SESSION_SECRET;if(!s||s.length<32)throw Error("Missing session secret");return createHmac("sha256",s).update(v).digest("hex");}
export async function session(){const t=(await cookies()).get(key)?.value;if(!t)return null;const [id,exp,sig]=t.split(".");if(!id||!exp||!sig||!Number.isFinite(+exp)||+exp<Date.now())return null;try{const a=Buffer.from(sig),b=Buffer.from(sign(id+"."+exp));return a.length===b.length&&timingSafeEqual(a,b)?id:null;}catch{return null;}}
export async function loginSession(id:string){const v=id+"."+(Date.now()+86400000);(await cookies()).set(key,v+"."+sign(v),{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:86400});}
export async function logoutSession(){(await cookies()).delete(key);}
