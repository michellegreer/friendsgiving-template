import {event} from "@/lib/event";
import {db} from "@/lib/supabase";
import {session} from "@/lib/session";
import {Gate,RsvpForm} from "./RsvpForm";
import {logout} from "./actions";
import Image from "next/image";
export const dynamic="force-dynamic";
type Rsvp={guest_id:string;party_size:number;dish_id:string;extra:string;comment:string};
export default async function Page(){
 if(!event.title||!event.date||!event.time||!event.address||!event.guests.length||!event.dishes.length)return <main><h1>Friendsgiving</h1><p>This invitation has not been configured yet.</p></main>;
 const id=await session(),guest=event.guests.find(g=>g.id===id);if(!guest)return <Gate/>;
 let rows:Rsvp[]=[];try{const {data,error}=await db().from("rsvps").select("guest_id,party_size,dish_id,extra,comment").order("updated_at");if(error)throw error;rows=(data??[]) as Rsvp[];}catch{return <main><p>Unable to load RSVPs.</p><form action={logout}><button>Sign out</button></form></main>;}
 const current=rows.find(r=>r.guest_id===id),dishes=event.dishes.map(d=>({id:d.id,name:d.name,available:d.slots-rows.filter(r=>r.dish_id===d.id&&r.guest_id!==id).length}));
 return <main><h1>{event.title} 🦃</h1><section className="event"><div><p className="when">{event.date} @ {event.time}</p><p><a href={"https://maps.google.com/?q="+encodeURIComponent(event.address)}>{event.address}</a></p><p>Hosted by {event.hosts}. {event.welcome}</p></div><Image src="/friendsgiving.svg" alt="Illustration of a Thanksgiving table" width={680} height={380}/></section>
 <section className="rsvp"><p className="ask">Pick a dish to bring.</p><RsvpForm name={guest.name} dishes={dishes} current={current}/></section>
 <section className="coming"><h2>People coming</h2>{rows.length===0?<p>No one yet. Be the first!</p>:<ul>{rows.map(r=><li key={r.guest_id}><strong>{event.guests.find(g=>g.id===r.guest_id)?.name??"Guest"}</strong> <span className="count">({r.party_size})</span><div>{event.dishes.find(d=>d.id===r.dish_id)?.name}{r.extra?" + "+r.extra:""}</div>{r.comment&&<p className="comment">“{r.comment}”</p>}</li>)}</ul>}<p className="total">Total coming: <strong>{rows.reduce((n,r)=>n+r.party_size,0)}</strong></p></section><form action={logout}><button>Sign out</button></form></main>;
}