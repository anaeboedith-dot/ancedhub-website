create or replace function public.admin_setup_open()
returns boolean language sql stable security definer set search_path = '' as $$
  select not exists (select 1 from public.admin_users);
$$;
revoke all on function public.admin_setup_open() from public;
grant execute on function public.admin_setup_open() to anon, authenticated;
