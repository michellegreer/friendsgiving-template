"use client";
import {useActionState} from "react";
import {event} from "@/lib/event";
import {submitRsvp,type FormState} from "./actions";
const initial:FormState={ok:false,error:""};
export function RsvpForm({taken}:{taken:Record<string,number>}) {
 const [state,action,pending]=useActionState(submitRsvp,initial);
 return <form className="form" action={action}>
  <label>Your household<select name="guestId" required defaultValue="">
   <option value="" disabled>Select household</option>
   {event.guests.map(g=><option key={g.id} value={g.id}>{g.name}</option>)}
  </select></label>
  <label>Private invitation code<input name="inviteCode" type="password" autoComplete="off" minLength={64} maxLength={64} required /></label>
  <label>Number attending<input name="partySize" type="number" min={1} max={20} defaultValue={2} required /></label>
  <label>Dish<select name="dishId" required defaultValue="">
   <option value="" disabled>Choose dish</option>
   {event.dishes.map(d=><option key={d.id} value={d.id} disabled={(taken[d.id]??0)>=d.slots}>{d.name} ({Math.max(0,d.slots-(taken[d.id]??0))} available)</option>)}
  </select></label>
  <button disabled={pending} type="submit">{pending?"Saving…":"Save RSVP"}</button>
  {state.error&&<p role="alert" className="error">{state.error}</p>}
  {state.ok&&<p role="status" className="success">RSVP saved!</p>}
 </form>;
}
