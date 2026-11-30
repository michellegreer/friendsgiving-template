-- Run in a NEW Supabase project. No anonymous table permissions.
create extension if not exists pgcrypto with schema extensions;
create table public.guests(id text primary key,name text not null,invite_code_hash text not null unique);
create table public.dishes(id text primary key,name text not null,slots integer not null check(slots between 1 and 100));
create table public.rsvps(guest_id text primary key references public.guests(id) on delete cascade,party_size integer not null check(party_size between 1 and 30),dish_id text not null references public.dishes(id),extra text not null default '' check(char_length(extra)<=200),comment text not null default '' check(char_length(comment)<=500),updated_at timestamptz not null default now());
alter table public.guests enable row level security;
alter table public.dishes enable row level security;
alter table public.rsvps enable row level security;
revoke all on public.guests, public.dishes, public.rsvps from anon, authenticated;

create or replace function public.save_authenticated_rsvp(p_guest_id text,p_party_size integer,p_dish_id text,p_extra text,p_comment text)
returns void language plpgsql security definer set search_path='' as $$
declare v_slots integer;v_taken integer;
begin
 if p_party_size is null or p_party_size<1 or p_party_size>30 or char_length(p_extra)>200 or char_length(p_comment)>500 then raise exception 'invalid';end if;
 perform pg_catalog.pg_advisory_xact_lock(987654321);
 select slots into v_slots from public.dishes where id=p_dish_id;
 if v_slots is null then raise exception 'invalid dish';end if;
 select count(*) into v_taken from public.rsvps where dish_id=p_dish_id and guest_id<>p_guest_id;
 if v_taken>=v_slots then raise exception 'dish taken';end if;
 insert into public.rsvps(guest_id,party_size,dish_id,extra,comment,updated_at) values(p_guest_id,p_party_size,p_dish_id,p_extra,p_comment,now())
 on conflict(guest_id) do update set party_size=excluded.party_size,dish_id=excluded.dish_id,extra=excluded.extra,comment=excluded.comment,updated_at=now();
end;
$$;
revoke all on function public.save_authenticated_rsvp(text,integer,text,text,text) from public,anon,authenticated;
grant execute on function public.save_authenticated_rsvp(text,integer,text,text,text) to service_role;
