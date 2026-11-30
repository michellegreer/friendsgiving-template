import "server-only";
import {createClient} from "@supabase/supabase-js";
export function db() {
  const url=process.env.SUPABASE_URL;
  const key=process.env.SUPABASE_SECRET_KEY;
  if(!url||!key) throw new Error("Missing server-only Supabase configuration");
  return createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
}
export type Rsvp={guest_id:string;party_size:number;dish_id:string};
