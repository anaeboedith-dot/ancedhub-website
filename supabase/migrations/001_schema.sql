-- Ancedhub Digital website: schema, security and public functions

create schema if not exists private;
revoke all on schema private from anon, authenticated;

create table private.app_config (
  key text primary key,
  value text
);

-- Content -----------------------------------------------------------------

create table public.site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  title text not null check (length(title) between 3 and 200),
  excerpt text not null default '',
  category text not null default 'Guides',
  body text not null default '',
  read_minutes int not null default 5 check (read_minutes between 1 and 60),
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  name text not null,
  business_type text not null default '',
  kind text not null check (kind in ('Automation', 'Helpdesk', 'Website', 'Online store', 'Software')),
  summary text not null default '',
  result text not null default '',
  body text not null default '',
  image_url text,
  link_url text,
  is_demo boolean not null default false,
  sort int not null default 100,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.testimonials (
  id uuid primary key default gen_random_uuid(),
  quote text not null,
  author text not null,
  role text not null default '',
  company text not null default '',
  status text not null default 'pending' check (status in ('pending', 'published')),
  created_at timestamptz not null default now()
);

-- Leads and bookings ------------------------------------------------------

create table public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  name text not null,
  business text not null default '',
  email text not null,
  phone text not null default '',
  business_type text not null default '',
  message text not null default '',
  source text not null default 'Website form'
    check (source in ('Website form', 'Book a review', 'Cost check', 'Newsletter', 'Webinar', 'LinkedIn', 'WhatsApp', 'Referral', 'Other')),
  stage text not null default 'New'
    check (stage in ('New', 'Contacted', 'Review booked', 'Proposal sent', 'Won', 'Lost')),
  cost_monthly numeric,
  cost_currency text not null default '',
  cost_inputs jsonb,
  notes text not null default ''
);
create index leads_created_idx on public.leads (created_at desc);
create index leads_email_idx on public.leads (lower(email));

create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid not null references public.leads (id) on delete cascade,
  starts_at timestamptz not null,
  duration_min int not null default 30,
  status text not null default 'Pending'
    check (status in ('Pending', 'Confirmed', 'Completed', 'Cancelled', 'No-show')),
  meeting_link text not null default ''
);
create unique index bookings_slot_unique on public.bookings (starts_at) where status <> 'Cancelled';
create index bookings_lead_idx on public.bookings (lead_id);

create table public.subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  created_at timestamptz not null default now()
);
create unique index subscribers_email_unique on public.subscribers (lower(email));

create table public.admin_users (
  user_id uuid primary key references auth.users (id) on delete cascade,
  email text not null,
  role text not null default 'owner' check (role in ('owner', 'editor')),
  created_at timestamptz not null default now()
);

-- Helpers -----------------------------------------------------------------

create or replace function public.is_admin()
returns boolean
language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.admin_users a where a.user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

create or replace function private.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end; $$;

create trigger posts_touch before update on public.posts for each row execute function private.touch_updated_at();
create trigger cases_touch before update on public.case_studies for each row execute function private.touch_updated_at();
create trigger leads_touch before update on public.leads for each row execute function private.touch_updated_at();

-- Row level security ------------------------------------------------------

alter table public.site_settings enable row level security;
alter table public.posts enable row level security;
alter table public.case_studies enable row level security;
alter table public.testimonials enable row level security;
alter table public.leads enable row level security;
alter table public.bookings enable row level security;
alter table public.subscribers enable row level security;
alter table public.admin_users enable row level security;

create policy settings_read on public.site_settings for select to anon, authenticated using (true);
create policy settings_admin on public.site_settings for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy posts_read on public.posts for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
create policy posts_admin on public.posts for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy cases_read on public.case_studies for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
create policy cases_admin on public.case_studies for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy testimonials_read on public.testimonials for select to anon, authenticated using (status = 'published' or (select public.is_admin()));
create policy testimonials_admin on public.testimonials for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));

create policy leads_admin on public.leads for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy bookings_admin on public.bookings for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy subscribers_admin on public.subscribers for all to authenticated using ((select public.is_admin())) with check ((select public.is_admin()));
create policy admin_users_read on public.admin_users for select to authenticated using ((select public.is_admin()));

-- Availability and slots --------------------------------------------------

-- Returns true when a slot start (any time zone) falls inside the bookable hours.
create or replace function private.slot_is_open(p_start timestamptz)
returns boolean language plpgsql stable set search_path = '' as $$
declare
  cfg jsonb;
  tz text;
  local_ts timestamp;
  dow int;
  t time;
  slot_min int;
  b jsonb;
begin
  select value into cfg from public.site_settings where key = 'availability';
  if cfg is null then return false; end if;
  tz := coalesce(cfg->>'timezone', 'Asia/Qatar');
  slot_min := coalesce((cfg->>'slot_minutes')::int, 30);
  local_ts := p_start at time zone tz;
  dow := extract(dow from local_ts)::int;
  t := local_ts::time;
  if extract(second from t) <> 0 or (extract(minute from t)::int % slot_min) <> 0 then return false; end if;
  if t < (cfg->>'day_start')::time or t + make_interval(mins => slot_min) > (cfg->>'day_end')::time then return false; end if;
  for b in select * from jsonb_array_elements(coalesce(cfg->'blocks', '[]'::jsonb)) loop
    if (b->>'day')::int = dow
       and t < (b->>'to')::time
       and t + make_interval(mins => slot_min) > (b->>'from')::time then
      return false;
    end if;
  end loop;
  return true;
end; $$;

create or replace function public.taken_slots(p_from timestamptz, p_to timestamptz)
returns setof timestamptz language sql stable security definer set search_path = '' as $$
  select b.starts_at from public.bookings b
  where b.status <> 'Cancelled' and b.starts_at >= p_from and b.starts_at < p_to
  order by 1;
$$;

-- Public write functions --------------------------------------------------

create or replace function private.clean(p text, p_max int)
returns text language sql immutable set search_path = '' as $$
  select left(btrim(coalesce(p, '')), p_max);
$$;

create or replace function private.upsert_lead(
  p_name text, p_business text, p_email text, p_phone text, p_type text, p_message text, p_source text
) returns uuid language plpgsql security definer set search_path = '' as $$
declare
  v_email text := lower(private.clean(p_email, 200));
  v_id uuid;
  v_recent int;
begin
  if private.clean(p_name, 120) = '' then raise exception 'Please enter your name.'; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Please enter a valid email address.'; end if;

  select count(*) into v_recent from public.leads
  where lower(email) = v_email and created_at > now() - interval '1 hour';
  if v_recent >= 5 then raise exception 'Too many requests. Please try again later.'; end if;

  select id into v_id from public.leads
  where lower(email) = v_email and stage not in ('Won', 'Lost') and created_at > now() - interval '60 days'
  order by created_at desc limit 1;

  if v_id is null then
    insert into public.leads (name, business, email, phone, business_type, message, source)
    values (private.clean(p_name, 120), private.clean(p_business, 160), v_email, private.clean(p_phone, 40),
            private.clean(p_type, 80), private.clean(p_message, 2000), p_source)
    returning id into v_id;
  else
    update public.leads set
      name = coalesce(nullif(private.clean(p_name, 120), ''), name),
      business = coalesce(nullif(private.clean(p_business, 160), ''), business),
      phone = coalesce(nullif(private.clean(p_phone, 40), ''), phone),
      business_type = coalesce(nullif(private.clean(p_type, 80), ''), business_type),
      message = case when private.clean(p_message, 2000) = '' then message
                     when message = '' then private.clean(p_message, 2000)
                     else message || E'\n\n' || private.clean(p_message, 2000) end
    where id = v_id;
  end if;
  return v_id;
end; $$;

create or replace function public.submit_lead(
  p_name text, p_business text, p_email text, p_phone text, p_type text, p_message text,
  p_source text default 'Website form', p_website text default ''
) returns uuid language plpgsql security definer set search_path = '' as $$
begin
  if coalesce(p_website, '') <> '' then return gen_random_uuid(); end if; -- spam trap
  if p_source not in ('Website form', 'Cost check') then p_source := 'Website form'; end if;
  return private.upsert_lead(p_name, p_business, p_email, p_phone, p_type, p_message, p_source);
end; $$;

create or replace function public.submit_cost_check(
  p_name text, p_email text, p_business text, p_currency text,
  p_hours numeric, p_rate numeric, p_lost numeric, p_sale numeric, p_website text default ''
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_id uuid;
  v_total numeric;
begin
  if coalesce(p_website, '') <> '' then return jsonb_build_object('ok', true); end if;
  if least(p_hours, p_rate, p_lost, p_sale) < 0 or greatest(p_hours, p_rate, p_lost, p_sale) > 100000000 then
    raise exception 'Please check the numbers you entered.';
  end if;
  v_total := round((p_hours * p_rate + p_lost * p_sale) * 4);
  v_id := private.upsert_lead(p_name, p_business, p_email, '', '', '', 'Cost check');
  update public.leads set
    cost_monthly = v_total,
    cost_currency = upper(private.clean(p_currency, 3)),
    cost_inputs = jsonb_build_object('hours_per_week', p_hours, 'cost_per_hour', p_rate, 'lost_per_week', p_lost, 'average_sale', p_sale)
  where id = v_id;
  return jsonb_build_object('ok', true, 'monthly', v_total);
end; $$;

create or replace function public.book_review(
  p_name text, p_business text, p_email text, p_phone text, p_type text, p_message text,
  p_starts_at timestamptz, p_website text default ''
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_lead uuid;
  v_booking uuid;
begin
  if coalesce(p_website, '') <> '' then return jsonb_build_object('ok', true); end if;
  if p_starts_at < now() + interval '2 hours' then raise exception 'Please choose a later time.'; end if;
  if p_starts_at > now() + interval '60 days' then raise exception 'Please choose a time within the next two months.'; end if;
  if not private.slot_is_open(p_starts_at) then raise exception 'That time is not available. Please choose another.'; end if;
  v_lead := private.upsert_lead(p_name, p_business, p_email, p_phone, p_type, p_message, 'Book a review');
  if exists (select 1 from public.bookings where lead_id = v_lead and status in ('Pending', 'Confirmed') and starts_at > now()) then
    raise exception 'You already have a review booked. Reply to your confirmation email to change it.';
  end if;
  begin
    insert into public.bookings (lead_id, starts_at) values (v_lead, p_starts_at) returning id into v_booking;
  exception when unique_violation then
    raise exception 'Someone just booked that time. Please choose another.';
  end;
  update public.leads set stage = 'Review booked' where id = v_lead and stage in ('New', 'Contacted');
  return jsonb_build_object('ok', true, 'booking_id', v_booking);
end; $$;

create or replace function public.subscribe(p_email text, p_website text default '')
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_email text := lower(private.clean(p_email, 200));
begin
  if coalesce(p_website, '') <> '' then return true; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Please enter a valid email address.'; end if;
  insert into public.subscribers (email) values (v_email) on conflict do nothing;
  return true;
end; $$;

revoke all on function public.submit_lead, public.submit_cost_check, public.book_review, public.subscribe, public.taken_slots from public;
grant execute on function public.submit_lead, public.submit_cost_check, public.book_review, public.subscribe, public.taken_slots to anon, authenticated;
revoke all on all functions in schema private from public, anon, authenticated;

-- Notifications (Zapier or any webhook, set in private.app_config) -------

create extension if not exists pg_net with schema extensions;

create or replace function private.notify_webhook()
returns trigger language plpgsql security definer set search_path = '' as $$
declare
  v_url text;
  v_payload jsonb;
begin
  select value into v_url from private.app_config where key = 'notify_webhook_url';
  if v_url is null or v_url = '' then return new; end if;
  if tg_table_name = 'leads' then
    v_payload := jsonb_build_object('event', 'new_lead', 'lead', to_jsonb(new));
  else
    v_payload := jsonb_build_object('event', 'new_booking', 'booking', to_jsonb(new),
      'starts_at_qatar', to_char(new.starts_at at time zone 'Asia/Qatar', 'Dy DD Mon YYYY, HH12:MI am'),
      'lead', (select to_jsonb(l) from public.leads l where l.id = new.lead_id));
  end if;
  perform net.http_post(url := v_url, body := v_payload, headers := '{"Content-Type": "application/json"}'::jsonb);
  return new;
end; $$;

create trigger leads_notify after insert on public.leads for each row execute function private.notify_webhook();
create trigger bookings_notify after insert on public.bookings for each row execute function private.notify_webhook();

-- First admin account -----------------------------------------------------
-- Any confirmed auth user whose email is in private.app_config 'admin_emails' becomes an owner.

create or replace function private.grant_admin()
returns trigger language plpgsql security definer set search_path = '' as $$
declare v_list text;
begin
  select value into v_list from private.app_config where key = 'admin_emails';
  if new.email_confirmed_at is not null
     and v_list is not null
     and lower(new.email) = any (string_to_array(lower(replace(v_list, ' ', '')), ',')) then
    insert into public.admin_users (user_id, email) values (new.id, lower(new.email)) on conflict do nothing;
  end if;
  return new;
end; $$;

create trigger on_auth_user_admin after insert or update of email_confirmed_at on auth.users
for each row execute function private.grant_admin();

-- Storage for images ------------------------------------------------------

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 5242880, array['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml'])
on conflict (id) do nothing;

create policy media_admin_insert on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_update on storage.objects for update to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));
create policy media_admin_delete on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (select public.is_admin()));

-- Settings ----------------------------------------------------------------

insert into private.app_config (key, value) values
  ('admin_emails', 'edith@ancedhubdigital.com'),
  ('notify_webhook_url', '');

insert into public.site_settings (key, value) values
  ('stats', '[{"value":"30","label":"automations built"},{"value":"16","label":"helpdesks launched"},{"value":"6+","label":"online stores built"},{"value":"100+","label":"team members trained"}]'),
  ('contact', '{"email":"hello@ancedhub.com","whatsapp":"https://wa.link/h8sp3k","linkedin":"https://www.linkedin.com/company/ancedhub","alerts_email":"edith@ancedhubdigital.com"}'),
  ('availability', '{"timezone":"Asia/Qatar","day_start":"08:00","day_end":"23:00","slot_minutes":30,"blocks":[{"day":0,"from":"08:00","to":"17:30"},{"day":1,"from":"10:00","to":"17:30"},{"day":3,"from":"17:00","to":"19:00"},{"day":5,"from":"18:00","to":"20:00"}]}');
