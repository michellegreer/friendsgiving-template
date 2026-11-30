"use client";
import {useActionState} from "react";
import {login,submitRsvp,type FormState} from "./actions";
const initial:FormState={ok:false,error:""};
export function Gate(){const [s,a,p]=useActionState(login,initial);return <main><h1>You're invited! 🦃</h1><form className="form" action={a}><label className="field">Private invitation code<input name="code" type="password" required minLength={64} maxLength={64}/></label><button disabled={p}>Open invitation</button>{s.error&&<p role="alert">{s.error}</p>}</form></main>;}
export function RsvpForm({name,dishes,current}:{name:string;dishes:{id:string;name:string;available:number}[];current?:{party_size:number;dish_id:string;extra:string;comment:string}}){
 const [s,a,p]=useActionState(submitRsvp,initial);
 return <form className="form" action={a}><label className="field"><span>Your name</span><select value={name} disabled><option>{name}</option></select></label>
 <label className="field"><span>How many coming?</span><input name="partySize" type="number" min={1} max={30} required defaultValue={current?.party_size??2}/></label>
 <label className="field"><span>What are you bringing?</span><select name="dishId" required defaultValue={current?.dish_id??""}><option value="" disabled>Select a dish</option>{dishes.flatMap(d=>Array.from({length:Math.max(0,d.available)},(_,i)=><option value={d.id} key={d.id+"-"+i}>{d.name}</option>))}</select></label>
 <label className="field"><span>Anything else you want to bring?</span><input name="extra" maxLength={200} defaultValue={current?.extra} placeholder="Optional"/></label>
 <label className="field wide"><span>Questions or comments?</span><textarea name="comment" rows={3} maxLength={500} defaultValue={current?.comment} placeholder="Optional — visible to invited guests"/></label>
 <button disabled={p}>{p?"Saving…":"Submit"}</button>{s.error&&<p className="error" role="alert">{s.error}</p>}{s.ok&&<p className="thanks" role="status">Thanks! You're on the list below.</p>}</form>;
}