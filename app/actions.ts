"use server";
import {revalidatePath} from "next/cache";
import {db} from "@/lib/supabase";
import {event} from "@/lib/event";
export type FormState={ok:boolean;error:string};
export async function submitRsvp(_:FormState,form:FormData):Promise<FormState> {
  const guestId=String(form.get("guestId")??"");
  const code=String(form.get("inviteCode")??"").trim();
  const dishId=String(form.get("dishId")??"");
  const sizeRaw=String(form.get("partySize")??"");
  const size=Number(sizeRaw);
  if(!event.guests.some(g=>g.id===guestId)||!event.dishes.some(d=>d.id===dishId)||
     !/^\d+$/.test(sizeRaw)||!Number.isSafeInteger(size)||size<1||size>20||
     !/^[a-f0-9]{64}$/.test(code)) return {ok:false,error:"Check the household, dish, party size and invitation code."};
  try {
    const {error}=await db().rpc("submit_rsvp_secure",{
      p_guest_id:guestId,p_invite_code:code,p_party_size:size,p_dish_id:dishId
    });
    if(error) {
      console.error("RSVP failed",error.code);
      return {ok:false,error:"Could not save. Check your invite code and dish availability."};
    }
  } catch {return {ok:false,error:"RSVP service unavailable."};}
  revalidatePath("/");
  return {ok:true,error:""};
}
