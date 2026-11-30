import { randomBytes, createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
const guests=JSON.parse(readFileSync('event-input.json','utf8')).guests;
if(!Array.isArray(guests)||!guests.length)throw Error('Guest list required');
const quote=s=>"'"+String(s).replaceAll("'","''")+"'";
const rows=guests.map(g=>{
 if(!/^[a-z0-9-]+$/.test(g.id))throw Error('Invalid ID');
 const code=randomBytes(32).toString('hex');
 const hash=createHash('sha256').update(code).digest('hex');
 return {id:g.id,name:g.name,code,hash};
});
writeFileSync('private-invites.json',JSON.stringify(rows.map(({id,name,code})=>({id,name,code})),null,2)+'\n',{mode:0o600});
writeFileSync('private-guests.sql',rows.map(({id,name,hash})=>'insert into public.guests(id,name,invite_code_hash) values ('+[id,name,hash].map(quote).join(',')+') on conflict(id) do update set name=excluded.name,invite_code_hash=excluded.invite_code_hash;').join('\n')+'\n',{mode:0o600});
console.log('Created private files. Do not commit them. Run private-guests.sql in Supabase.');
