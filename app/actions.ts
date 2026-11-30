"use server";
import {revalidatePath} from "next/cache";
import {createHash} from "node:crypto";
import {db} from "@/lib/supabase";
import {event} from "@/lib/event";
import {session,loginSession,logoutSession} from "@/lib/session";
export type FormState={ok:boolean;error:string};
export async function login(_:FormState,form:FormData):Promise<FormState>{
 const code=String(form.get("code")??"").trim();
 if(!/^[a-f0-9]{64}$/.test(code))return {ok:false,error:"Check your invitation code."};
 try{const {data,error}=await db().from("guests").select("id").eq("invite_code_hash",createHash("sha256").update(code).digest("hex")).maybeSingle();
 if(error||!data)return {ok:false,error:"Check your invitation code."};
 await loginSession(data.id);revalidatePath("/");return {ok:true,error:""};}catch{return {ok:false,error:"Unable to sign in."};}
}
export async function logout(){await logoutSession();revalidatePath("/");}
export async function submitRsvp(_:FormState,form:FormData):Promise<FormState>{
 const id=await session(),dish=String(form.get("dishId")??""),raw=String(form.get("partySize")??""),size=Number(raw),extra=String(form.get("extra")??"").trim(),comment=String(form.get("comment")??"").trim();
 if(!id||!event.guests.some(g=>g.id===id)||!event.dishes.some(d=>d.id===dish)||!/^\d+$/.test(raw)||!Number.isSafeInteger(size)||size<1||size>30||extra.length>200||comment.length>500)return {ok:false,error:"Check your entries or sign in again."};
 try{const {error}=await db().rpc("save_authenticated_rsvp",{p_guest_id:id,p_party_size:size,p_dish_id:dish,p_extra:extra,p_comment:comment});if(error)return {ok:false,error:"Could not save. Your dish may already be taken."};}catch{return {ok:false,error:"RSVP unavailable."};}
 revalidatePath("/");return {ok:true,error:""};
}