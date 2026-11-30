import {event} from "@/lib/event";
import {db,type Rsvp} from "@/lib/supabase";
import {RsvpForm} from "./RsvpForm";
export const dynamic="force-dynamic";
export default async function Home() {
  let rsvps:Rsvp[]=[];
  let failed=false;
  try {
    const {data,error}=await db().from("rsvps").select("guest_id,party_size,dish_id");
    if(error)throw error;
    rsvps=(data??[]) as Rsvp[];
  } catch {failed=true;}
  const taken:Record<string,number>={};
  for(const r of rsvps)taken[r.dish_id]=(taken[r.dish_id]??0)+1;
  return <main>
    <header><p className="eyebrow">YOU'RE INVITED</p><h1>{event.title}</h1><p className="intro">{event.welcome}</p></header>
    <section className="details">
      <div><h2>When</h2><p>{event.date} at {event.time}</p></div>
      <div><h2>Where</h2><p>{event.address}</p></div>
      <div><h2>Hosts</h2><p>{event.hosts}</p></div>
    </section>
    <section><h2>Claim a dish</h2><p>Enter the invitation code your host shared privately.</p>
      {failed?<p role="alert">RSVPs temporarily unavailable.</p>:<RsvpForm taken={taken}/>}
    </section>
    <section><h2>Dish signups</h2><ul>{event.dishes.map(d=><li key={d.id}>{d.name}: {taken[d.id]??0} / {d.slots} claimed</li>)}</ul>
      <p>{rsvps.reduce((n,r)=>n+r.party_size,0)} expected guests.</p>
      <p className="muted">Individual RSVPs and invitation codes are private.</p>
    </section>
    <footer>Friendsgiving template · Next.js + Supabase</footer>
  </main>;
}
