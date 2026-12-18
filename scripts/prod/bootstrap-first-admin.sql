-- One-time first-admin bootstrap for a fresh production deployment.
-- Replace the value below with the exact email used for the owner's Google sign-in.
-- Run as the Supabase SQL Editor project owner after that account has signed in
-- once and its email is verified. This intentionally cannot create an auth user.

begin;

do $$
declare
  owner_email text := lower(trim('REPLACE_WITH_OWNER_GOOGLE_EMAIL'));
  owner_id uuid;
begin
  if owner_email = '' or owner_email = 'replace_with_owner_google_email' then
    raise exception 'Set owner_email to the verified owner Google account before running this bootstrap.';
  end if;

  select id
    into owner_id
    from auth.users
   where lower(email) = owner_email
     and email_confirmed_at is not null;

  if owner_id is null then
    raise exception 'No verified Supabase Auth account exists for %. Sign in with Google once, then rerun.', owner_email;
  end if;

  perform set_config('app.allow_privileged_user_update', 'on', true);

  update public.users
     set role = 'super_admin'::public.user_role,
         metadata = coalesce(metadata, '{}'::jsonb) || jsonb_build_object('admin_bootstrap', 'first_owner'),
         updated_at = now()
   where id = owner_id
     and status = 'active'::public.user_status;

  if not found then
    raise exception 'The verified Auth account has no active marketplace user row. Check the auth provisioning trigger and account status before retrying.';
  end if;
end;
$$;

commit;
