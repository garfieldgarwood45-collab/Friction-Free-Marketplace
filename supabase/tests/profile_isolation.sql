-- psql -v ON_ERROR_STOP=1 -f supabase/tests/profile_isolation.sql

\echo 'profile isolation'

do $$
declare
  profile_id_attribute smallint;
  public_profile_columns name[];
  profile_view_options text[];
begin
  if not (select relrowsecurity from pg_class where oid = 'public.profiles'::regclass) then
    raise exception 'FAIL: profiles row-level security must be enabled';
  end if;

  select attnum
  into profile_id_attribute
  from pg_attribute
  where attrelid = 'public.profiles'::regclass
    and attname = 'user_id'
    and not attisdropped;

  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.profiles'::regclass
      and contype = 'p'
      and conkey = array[profile_id_attribute]::smallint[]
  ) then
    raise exception 'FAIL: profiles must have exactly one row per user_id';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'profiles_owner_or_admin_read'
      and cmd = 'SELECT'
      and lower(qual) like '%user_id = auth.uid()%'
      and lower(qual) like '%current_user_is_admin()%'
  ) then
    raise exception 'FAIL: direct profile reads must be limited to the owner or an admin';
  end if;

  if exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and cmd in ('SELECT', 'ALL')
      and policyname <> 'profiles_owner_or_admin_read'
  ) then
    raise exception 'FAIL: unexpected profile read policy may bypass owner isolation';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'profiles_self_insert'
      and cmd = 'INSERT'
      and lower(with_check) like '%user_id = auth.uid()%'
  ) then
    raise exception 'FAIL: profile inserts must be scoped to the authenticated user';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'profiles_self_update'
      and cmd = 'UPDATE'
      and lower(qual) like '%user_id = auth.uid()%'
      and lower(qual) like '%current_user_is_admin()%'
      and lower(with_check) like '%user_id = auth.uid()%'
      and lower(with_check) like '%current_user_is_admin()%'
  ) then
    raise exception 'FAIL: profile updates must be scoped to the owner or an admin';
  end if;

  if not exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and policyname = 'profiles_self_delete'
      and cmd = 'DELETE'
      and lower(qual) like '%user_id = auth.uid()%'
      and lower(qual) like '%current_user_is_admin()%'
  ) then
    raise exception 'FAIL: profile deletes must be scoped to the owner or an admin';
  end if;

  if exists (
    select 1
    from pg_policies
    where schemaname = 'public'
      and tablename = 'profiles'
      and cmd in ('INSERT', 'UPDATE', 'DELETE', 'ALL')
      and policyname not in ('profiles_self_insert', 'profiles_self_update', 'profiles_self_delete')
  ) then
    raise exception 'FAIL: unexpected profile write policy may bypass owner isolation';
  end if;

  select array_agg(attname::name order by attnum)
  into public_profile_columns
  from pg_attribute
  where attrelid = 'public.public_profiles'::regclass
    and attnum > 0
    and not attisdropped;

  if public_profile_columns <> array[
    'user_id', 'display_name', 'username', 'bio', 'avatar_url', 'banner_url',
    'location_label', 'website_url', 'seller_headline', 'response_time_minutes', 'created_at'
  ]::name[] then
    raise exception 'FAIL: public_profiles must expose only the approved public profile fields';
  end if;

  select reloptions
  into profile_view_options
  from pg_class
  where oid = 'public.public_profiles'::regclass;

  if profile_view_options is null or not ('security_barrier=true' = any(profile_view_options)) then
    raise exception 'FAIL: public_profiles must retain its security barrier';
  end if;

  raise notice 'PASS: profiles are owner-isolated with a restricted public projection';
end $$;