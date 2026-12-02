-- Notifications: one explicit event per form, sent to the n8n webhook in private.app_config.
-- Replaces the table triggers, which fired twice for bookings and before cost figures were saved.

drop trigger if exists leads_notify on public.leads;
drop trigger if exists bookings_notify on public.bookings;
drop function if exists private.notify_webhook();

alter table public.bookings add column if not exists visitor_timezone text not null default '';

insert into private.app_config (key, value)
values ('webhook_key', replace(gen_random_uuid()::text || gen_random_uuid()::text, '-', ''))
on conflict (key) do nothing;

create or replace function private.safe_zone(p_zone text)
returns text language sql stable set search_path = '' as $$
  select coalesce((select name from pg_catalog.pg_timezone_names where name = p_zone limit 1), 'Asia/Qatar');
$$;

create or replace function private.emit(p_event text, p_data jsonb)
returns void language plpgsql security definer set search_path = '' as $$
declare
  v_url text;
  v_key text;
begin
  select value into v_url from private.app_config where key = 'notify_webhook_url';
  if v_url is null or v_url = '' then return; end if;
  select value into v_key from private.app_config where key = 'webhook_key';
  perform net.http_post(
    url := v_url,
    body := jsonb_build_object(
      'event', p_event,
      'sent_at', now(),
      'alerts_email', coalesce((select value->>'alerts_email' from public.site_settings where key = 'contact'), ''),
      'data', p_data),
    headers := jsonb_build_object('Content-Type', 'application/json', 'X-Ancedhub-Key', coalesce(v_key, '')));
end; $$;

create or replace function private.lead_json(p_id uuid)
returns jsonb language sql stable security definer set search_path = '' as $$
  select jsonb_build_object('id', l.id, 'name', l.name, 'business', l.business, 'email', l.email,
    'phone', l.phone, 'business_type', l.business_type, 'source', l.source, 'stage', l.stage,
    'cost_monthly', l.cost_monthly, 'cost_currency', l.cost_currency, 'cost_inputs', l.cost_inputs)
  from public.leads l where l.id = p_id;
$$;

-- Message form
create or replace function public.submit_lead(
  p_name text, p_business text, p_email text, p_phone text, p_type text, p_message text,
  p_source text default 'Website form', p_website text default ''
) returns uuid language plpgsql security definer set search_path = '' as $$
declare v_id uuid;
begin
  if coalesce(p_website, '') <> '' then return gen_random_uuid(); end if; -- spam trap
  if p_source not in ('Website form', 'Cost check') then p_source := 'Website form'; end if;
  v_id := private.upsert_lead(p_name, p_business, p_email, p_phone, p_type, p_message, p_source);
  perform private.emit('message', private.lead_json(v_id) || jsonb_build_object('message', private.clean(p_message, 2000)));
  return v_id;
end; $$;

-- Cost calculator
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
  perform private.emit('cost_check', private.lead_json(v_id) || jsonb_build_object(
    'staff_monthly', round(p_hours * p_rate * 4), 'lost_monthly', round(p_lost * p_sale * 4), 'total_monthly', v_total));
  return jsonb_build_object('ok', true, 'monthly', v_total);
end; $$;

-- Booking (adds the visitor's time zone)
drop function if exists public.book_review(text, text, text, text, text, text, timestamptz, text);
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
  if p_starts_at < now() + interval '2 hours' then raise exception 'Please choose a later time.'; end if;
  if p_starts_at > now() + interval '60 days' then raise exception 'Please choose a time within the next two months.'; end if;
  if not private.slot_is_open(p_starts_at) then raise exception 'That time is not available. Please choose another.'; end if;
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

-- Newsletter (alert only for genuinely new subscribers)
create or replace function public.subscribe(p_email text, p_website text default '')
returns boolean language plpgsql security definer set search_path = '' as $$
declare
  v_email text := lower(private.clean(p_email, 200));
  v_new int;
begin
  if coalesce(p_website, '') <> '' then return true; end if;
  if v_email !~ '^[^@\s]+@[^@\s]+\.[^@\s]+$' then raise exception 'Please enter a valid email address.'; end if;
  insert into public.subscribers (email) values (v_email) on conflict do nothing;
  get diagnostics v_new = row_count;
  if v_new > 0 then perform private.emit('subscriber', jsonb_build_object('email', v_email)); end if;
  return true;
end; $$;

-- Called by n8n after the calendar event exists: stores the Meet link and confirms the booking.
create or replace function public.confirm_booking(p_booking uuid, p_link text, p_key text)
returns boolean language plpgsql security definer set search_path = '' as $$
declare v_key text;
begin
  select value into v_key from private.app_config where key = 'webhook_key';
  if v_key is null or p_key is distinct from v_key then raise exception 'Not allowed.'; end if;
  update public.bookings set meeting_link = private.clean(p_link, 300), status = 'Confirmed'
  where id = p_booking and status = 'Pending';
  return found;
end; $$;

revoke all on function public.submit_lead, public.submit_cost_check, public.book_review, public.subscribe, public.confirm_booking from public;
grant execute on function public.submit_lead, public.submit_cost_check, public.book_review, public.subscribe, public.confirm_booking to anon, authenticated;
revoke all on all functions in schema private from public, anon, authenticated;
