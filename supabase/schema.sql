-- Run in a NEW Supabase project. No anonymous table permissions.
create extension if not exists pgcrypto with schema extensions;
create table public.guests(id text primary key,name text not null,invite_code_hash text not null);
create table public.dishes(id text primary key,name text not null,slots integer not null check(slots between 1 and 100));
create table public.rsvps(guest_id text primary key references public.guests(id) on delete cascade,party_size integer not null check(party_size between 1 and 20),dish_id text not null references public.dishes(id),updated_at timestamptz not null default now());
alter table public.guests enable row level security;
alter table public.dishes enable row level security;
alter table public.rsvps enable row level security;
revoke all on public.guests, public.dishes, public.rsvps from anon, authenticated;
create or replace function public.submit_rsvp_secure(p_guest_id text,p_invite_code text,p_party_size integer,p_dish_id text)
returns void language plpgsql security definer set search_path='' as $$
declare v_hash text;v_slots integer;v_taken integer;
begin
 if p_invite_code !~ '^[a-f0-9]{64}$' then raise exception 'invalid code';end if;
 select invite_code_hash into v_hash from public.guests where id=p_guest_id;
 if v_hash is null or encode(extensions.digest(p_invite_code,'sha256'),'hex')<>v_hash then raise exception 'invalid code';end if;
 if p_party_size is null or p_party_size<1 or p_party_size>20 then raise exception 'invalid party';end if;
 perform pg_catalog.pg_advisory_xact_lock(987654321);
 select slots into v_slots from public.dishes where id=p_dish_id;
 if v_slots is null then raise exception 'invalid dish';end if;
 select count(*) into v_taken from public.rsvps where dish_id=p_dish_id and guest_id<>p_guest_id;
 if v_taken>=v_slots then raise exception 'dish taken';end if;
 insert into public.rsvps(guest_id,party_size,dish_id,updated_at) values(p_guest_id,p_party_size,p_dish_id,now())
 on conflict(guest_id) do update set party_size=excluded.party_size,dish_id=excluded.dish_id,updated_at=now();
end;
$$;
revoke all on function public.submit_rsvp_secure(text,text,integer,text) from public,anon,authenticated;
grant execute on function public.submit_rsvp_secure(text,text,integer,text) to service_role;
