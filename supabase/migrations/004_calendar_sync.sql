-- Calendar sync: the website now respects everything on edith@ancedhubdigital.com.
-- The database asks n8n for busy times ("calendar_sync" event). n8n reads Google Calendar and
-- posts back start and end times only, never titles or guests, through sync_calendar_busy().
-- Booking standard: 30-minute calls, 10-minute gap, 4 hours' notice, up to 14 days ahead.

create table if not exists private.calendar_busy (
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  primary key (starts_at, ends_at),
  check (ends_at > starts_at)
);

create table if not exists private.calendar_sync_state (
  id boolean primary key default true check (id),
  requested_at timestamptz,
  synced_at timestamptz
);
insert into private.calendar_sync_state (id) values (true) on conflict (id) do nothing;

alter table private.calendar_busy enable row level security;
alter table private.calendar_sync_state enable row level security;

-- Asks n8n for fresh busy times, at most once every 5 minutes unless forced.
create or replace function private.request_calendar_sync(p_force boolean default false)
returns void language plpgsql security definer set search_path = '' as $$
begin
  update private.calendar_sync_state set requested_at = now()
  where id and (p_force or requested_at is null or requested_at < now() - interval '5 minutes');
  if found then
    perform private.emit('calendar_sync', jsonb_build_object('from', now() - interval '1 hour', 'to', now() + interval '22 days'));
  end if;
exception when others then
  raise warning 'calendar sync request failed: %', sqlerrm; -- never block a visitor
end; $$;

-- Called by n8n with the busy times it read. Replaces the stored list in one go.
create or replace function public.sync_calendar_busy(p_key text, p_busy jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare v_key text; v_count integer;
begin
  select value into v_key from private.app_config where key = 'webhook_key';
  if v_key is null or p_key is distinct from v_key then raise exception 'Not allowed.'; end if;
  if p_busy is null or jsonb_typeof(p_busy) <> 'array' then raise exception 'No busy times received.'; end if;
  delete from private.calendar_busy where true;
  insert into private.calendar_busy (starts_at, ends_at)
  select distinct (b->>'start')::timestamptz, (b->>'end')::timestamptz
  from jsonb_array_elements(p_busy) b
  where (b->>'end')::timestamptz > (b->>'start')::timestamptz;
  get diagnostics v_count = row_count;
  update private.calendar_sync_state set synced_at = now() where id;
  return v_count;
end; $$;

-- True when a 30-minute call at p_start would touch a calendar event or another booking,
-- including the 10-minute gap on either side.
create or replace function private.slot_is_busy(p_start timestamptz)
returns boolean language sql stable set search_path = '' as $$
  select exists (
    select 1 from private.calendar_busy c
    where p_start < c.ends_at + interval '10 minutes' and p_start + interval '40 minutes' > c.starts_at
  ) or exists (
    select 1 from public.bookings b
    where b.status <> 'Cancelled'
      and p_start < b.starts_at + make_interval(mins => b.duration_min + 10)
      and p_start + interval '40 minutes' > b.starts_at
  );
$$;

-- Slot starts the site must hide. Also asks for a fresh calendar read when someone is looking.
drop function if exists public.taken_slots(timestamptz, timestamptz);
create function public.taken_slots(p_from timestamptz, p_to timestamptz)
returns setof timestamptz language plpgsql volatile security definer set search_path = '' as $$
begin
  perform private.request_calendar_sync();
  return query
    select g from generate_series(
      date_trunc('hour', p_from), least(p_to, p_from + interval '60 days'), interval '30 minutes') g
    where private.slot_is_busy(g)
    order by 1;
end; $$;

create or replace function public.book_review(
  p_name text, p_business text, p_email text, p_phone text, p_type text, p_message text,
  p_starts_at timestamptz, p_website text default '', p_timezone text default ''
) returns jsonb language plpgsql security definer set search_path = '' as $$
declare
  v_lead uuid;
  v_booking uuid;
  v_zone text := private.safe_zone(private.clean(p_timezone, 64));
begin
  if coalesce(p_website, '') <> '' then return jsonb_build_object('ok', true); end if;
  -- The page offers times from 4 hours ahead. The extra hour lets a visitor finish the form.
  if p_starts_at < now() + interval '3 hours' then raise exception 'Please choose a later time.'; end if;
  if p_starts_at > now() + interval '21 days' then raise exception 'Please choose a time within the next two weeks.'; end if;
  if not private.slot_is_open(p_starts_at) then raise exception 'That time is not available. Please choose another.'; end if;
  perform pg_advisory_xact_lock(hashtext('ancedhub_booking'));
  if private.slot_is_busy(p_starts_at) then raise exception 'That time is not available. Please choose another.'; end if;
  v_lead := private.upsert_lead(p_name, p_business, p_email, p_phone, p_type, p_message, 'Book a review');
  if exists (select 1 from public.bookings where lead_id = v_lead and status in ('Pending', 'Confirmed') and starts_at > now()) then
    raise exception 'You already have a review booked. Reply to your confirmation email to change it.';
  end if;
  begin
    insert into public.bookings (lead_id, starts_at, visitor_timezone) values (v_lead, p_starts_at, v_zone) returning id into v_booking;
  exception when unique_violation then
    raise exception 'Someone just booked that time. Please choose another.';
  end;
  update public.leads set stage = 'Review booked' where id = v_lead and stage in ('New', 'Contacted');
  perform private.emit('booking', private.lead_json(v_lead) || jsonb_build_object(
    'message', private.clean(p_message, 2000),
    'booking_id', v_booking,
    'starts_at', p_starts_at,
    'ends_at', p_starts_at + interval '30 minutes',
    'visitor_timezone', v_zone,
    'starts_visitor', to_char(p_starts_at at time zone v_zone, 'FMDay FMDD FMMonth YYYY, FMHH12:MI am'),
    'starts_qatar', to_char(p_starts_at at time zone 'Asia/Qatar', 'FMDay FMDD FMMonth YYYY, FMHH12:MI am')));
  return jsonb_build_object('ok', true, 'booking_id', v_booking);
end; $$;

revoke all on function private.request_calendar_sync(boolean), private.slot_is_busy(timestamptz) from public;
revoke all on function public.sync_calendar_busy(text, jsonb), public.taken_slots(timestamptz, timestamptz) from public;
grant execute on function public.sync_calendar_busy(text, jsonb) to anon;
grant execute on function public.taken_slots(timestamptz, timestamptz) to anon, authenticated, service_role;

-- Hourly refresh, so the list is recent even when nobody has opened the site.
create extension if not exists pg_cron;
select cron.schedule('calendar-busy-hourly', '7 * * * *', 'select private.request_calendar_sync(true)');
