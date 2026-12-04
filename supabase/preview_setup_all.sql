-- WAPGUDYS ENTERPRISE PREVIEW DATABASE SETUP
-- Apply ONLY to the dedicated new Supabase preview project.
-- This file combines migrations 0001-0006 in their required order.
-- Do not run against the existing production database.


-- ============================================================
-- SOURCE: supabase/migrations/0001_integrated_platform.sql
-- ============================================================

-- Wapgudys Enterprise integrated platform
-- Apply to a fresh Supabase project. Never expose service_role credentials to the browser.

create extension if not exists pgcrypto;

create type public.app_role as enum ('super_admin','content_admin','commerce_manager','learning_admin','instructor','customer_support','customer');
create type public.publish_state as enum ('draft','published','archived');
create type public.payment_status as enum ('pending','processing','paid','failed','rejected','refunded');
create type public.order_status as enum ('pending','confirmed','processing','fulfilled','cancelled','refunded');
create type public.enquiry_status as enum ('new','reviewing','responded','closed');
create type public.enrolment_status as enum ('active','completed','cancelled');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  phone text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'customer',
  created_at timestamptz not null default now(),
  primary key (user_id, role)
);

create or replace function public.has_role(required_roles public.app_role[])
returns boolean language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = any(required_roles)
  );
$$;

create or replace function public.is_staff()
returns boolean language sql stable security definer set search_path = public
as $$
  select public.has_role(array['super_admin','content_admin','commerce_manager','learning_admin','instructor','customer_support']::public.app_role[]);
$$;

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create table public.pages (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  summary text,
  body jsonb not null default '{}'::jsonb,
  status public.publish_state not null default 'draft',
  seo_title text,
  seo_description text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.services (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  category text not null,
  description text not null default '',
  deliverables jsonb not null default '[]'::jsonb,
  starting_price numeric(12,2),
  currency text not null default 'NGN',
  status public.publish_state not null default 'draft',
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.partners (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  relationship_label text,
  description text,
  website_url text,
  logo_url text,
  status public.publish_state not null default 'draft',
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.courses (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text,
  description text not null default '',
  learning_outcomes jsonb not null default '[]'::jsonb,
  level text,
  cover_url text,
  instructor_id uuid references auth.users(id) on delete set null,
  price numeric(12,2),
  currency text not null default 'NGN',
  status public.publish_state not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.course_modules (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  title text not null,
  description text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.lessons (
  id uuid primary key default gen_random_uuid(),
  module_id uuid not null references public.course_modules(id) on delete cascade,
  title text not null,
  content jsonb not null default '{}'::jsonb,
  media_url text,
  duration_minutes integer,
  is_preview boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table public.enrolments (
  id uuid primary key default gen_random_uuid(),
  course_id uuid not null references public.courses(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  status public.enrolment_status not null default 'active',
  enrolled_at timestamptz not null default now(),
  completed_at timestamptz,
  unique(course_id, student_id)
);

create table public.lesson_progress (
  id uuid primary key default gen_random_uuid(),
  lesson_id uuid not null references public.lessons(id) on delete cascade,
  student_id uuid not null references auth.users(id) on delete cascade,
  completed boolean not null default false,
  completed_at timestamptz,
  updated_at timestamptz not null default now(),
  unique(lesson_id, student_id)
);

create table public.wholesale_items (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  category text not null,
  description text,
  image_url text,
  unit_label text,
  status public.publish_state not null default 'draft',
  display_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.quote_requests (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  organisation text,
  delivery_location text,
  items jsonb not null default '[]'::jsonb,
  notes text,
  status public.enquiry_status not null default 'new',
  assigned_to uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.retail_products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  sku text unique,
  price numeric(12,2) not null check (price >= 0),
  currency text not null default 'NGN',
  inventory_quantity integer not null default 0 check (inventory_quantity >= 0),
  image_urls jsonb not null default '[]'::jsonb,
  status public.publish_state not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  order_number text not null unique,
  customer_id uuid not null references auth.users(id) on delete restrict,
  status public.order_status not null default 'pending',
  subtotal numeric(12,2) not null check (subtotal >= 0),
  delivery_fee numeric(12,2) not null default 0 check (delivery_fee >= 0),
  total numeric(12,2) not null check (total >= 0),
  currency text not null default 'NGN',
  delivery_address jsonb not null default '{}'::jsonb,
  customer_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.retail_products(id) on delete set null,
  product_name text not null,
  unit_price numeric(12,2) not null check (unit_price >= 0),
  quantity integer not null check (quantity > 0),
  line_total numeric(12,2) not null check (line_total >= 0)
);

create table public.payment_records (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references public.orders(id) on delete set null,
  customer_id uuid not null references auth.users(id) on delete restrict,
  provider text not null check (provider in ('paystack','flutterwave','bank_transfer')),
  provider_reference text unique,
  amount numeric(12,2) not null check (amount >= 0),
  currency text not null default 'NGN',
  status public.payment_status not null default 'pending',
  proof_url text,
  verified_by uuid references auth.users(id) on delete set null,
  verified_at timestamptz,
  provider_payload jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  customer_id uuid references auth.users(id) on delete set null,
  name text not null,
  email text not null,
  phone text,
  subject text not null,
  message text not null,
  source text not null default 'website',
  status public.enquiry_status not null default 'new',
  assigned_to uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.audit_logs (
  id bigint generated always as identity primary key,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id text,
  details jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create table public.app_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);

create index on public.user_roles(user_id);
create index on public.courses(status);
create index on public.enrolments(student_id, status);
create index on public.lesson_progress(student_id);
create index on public.quote_requests(status, created_at desc);
create index on public.orders(customer_id, created_at desc);
create index on public.payment_records(customer_id, status);
create index on public.enquiries(status, created_at desc);

-- Create a profile and least-privilege customer role for each new account.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public
as $$
begin
  insert into public.profiles(id, full_name, phone)
  values (new.id, coalesce(new.raw_user_meta_data->>'full_name',''), new.raw_user_meta_data->>'phone')
  on conflict (id) do nothing;
  insert into public.user_roles(user_id, role) values (new.id, 'customer')
  on conflict do nothing;
  return new;
end;
$$;
create trigger on_auth_user_created after insert on auth.users
for each row execute procedure public.handle_new_user();

-- Enable RLS on every application table.
do $$
declare t text;
begin
  foreach t in array array['profiles','user_roles','pages','services','partners','courses','course_modules','lessons','enrolments','lesson_progress','wholesale_items','quote_requests','retail_products','orders','order_items','payment_records','enquiries','audit_logs','app_settings']
  loop execute format('alter table public.%I enable row level security', t); end loop;
end $$;

create policy "profiles self or staff read" on public.profiles for select using (id = auth.uid() or public.is_staff());
create policy "profiles self update" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "roles self read" on public.user_roles for select using (user_id = auth.uid() or public.has_role(array['super_admin']::public.app_role[]));
create policy "super admin manages roles" on public.user_roles for all using (public.has_role(array['super_admin']::public.app_role[])) with check (public.has_role(array['super_admin']::public.app_role[]));

create policy "published pages public read" on public.pages for select using (status = 'published' or public.has_role(array['super_admin','content_admin']::public.app_role[]));
create policy "content staff manage pages" on public.pages for all using (public.has_role(array['super_admin','content_admin']::public.app_role[])) with check (public.has_role(array['super_admin','content_admin']::public.app_role[]));
create policy "published services public read" on public.services for select using (status = 'published' or public.is_staff());
create policy "staff manage services" on public.services for all using (public.has_role(array['super_admin','content_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','content_admin','commerce_manager']::public.app_role[]));
create policy "published partners public read" on public.partners for select using (status = 'published' or public.has_role(array['super_admin','content_admin']::public.app_role[]));
create policy "content staff manage partners" on public.partners for all using (public.has_role(array['super_admin','content_admin']::public.app_role[])) with check (public.has_role(array['super_admin','content_admin']::public.app_role[]));

create policy "published courses public read" on public.courses for select using (status = 'published' or public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));
create policy "learning staff manage courses" on public.courses for all using (public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[])) with check (public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));
create policy "modules visible for published course or staff" on public.course_modules for select using (exists(select 1 from public.courses c where c.id=course_id and c.status='published') or public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));
create policy "learning staff manage modules" on public.course_modules for all using (public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[])) with check (public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));
create policy "preview lessons or enrolled students or staff" on public.lessons for select using (
  is_preview
  or public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[])
  or exists(select 1 from public.course_modules m join public.enrolments e on e.course_id=m.course_id where m.id=module_id and e.student_id=auth.uid() and e.status in ('active','completed'))
);
create policy "learning staff manage lessons" on public.lessons for all using (public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[])) with check (public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));
create policy "students read own enrolments" on public.enrolments for select using (student_id=auth.uid() or public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));
create policy "learning admins manage enrolments" on public.enrolments for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[])) with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));
create policy "students manage own progress" on public.lesson_progress for all using (student_id=auth.uid() or public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[])) with check (student_id=auth.uid() or public.has_role(array['super_admin','learning_admin','instructor']::public.app_role[]));

create policy "published wholesale items public read" on public.wholesale_items for select using (status='published' or public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "commerce staff manage wholesale" on public.wholesale_items for all using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "public can submit quote requests" on public.quote_requests for insert with check (customer_id is null or customer_id=auth.uid());
create policy "customer or commerce staff read quotes" on public.quote_requests for select using (customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));
create policy "commerce staff update quotes" on public.quote_requests for update using (public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));

create policy "published retail products public read" on public.retail_products for select using (status='published' or public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "commerce staff manage retail products" on public.retail_products for all using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "customers read own orders" on public.orders for select using (customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));
-- Order creation is server-only: validate inventory, totals and ownership in a trusted route before writing.
create policy "commerce staff update orders" on public.orders for update using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "customers read own order items" on public.order_items for select using (exists(select 1 from public.orders o where o.id=order_id and (o.customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]))));
-- Order item creation is server-only; clients cannot set trusted prices or quantities.
create policy "commerce staff manage order items" on public.order_items for all using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));

create policy "customers read own payments" on public.payment_records for select using (customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));
-- Payment initiation and bank-transfer proof registration are server-only operations.
create policy "commerce staff verify payments" on public.payment_records for update using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));

create policy "public can submit enquiries" on public.enquiries for insert with check (customer_id is null or customer_id=auth.uid());
create policy "customer or support read enquiries" on public.enquiries for select using (customer_id=auth.uid() or public.has_role(array['super_admin','content_admin','commerce_manager','customer_support']::public.app_role[]));
create policy "staff update enquiries" on public.enquiries for update using (public.has_role(array['super_admin','content_admin','commerce_manager','customer_support']::public.app_role[])) with check (public.has_role(array['super_admin','content_admin','commerce_manager','customer_support']::public.app_role[]));

create policy "admins read audit logs" on public.audit_logs for select using (public.has_role(array['super_admin']::public.app_role[]));
create policy "staff insert audit logs" on public.audit_logs for insert with check (public.is_staff());
create policy "staff read app settings" on public.app_settings for select using (public.has_role(array['super_admin','content_admin','commerce_manager','learning_admin']::public.app_role[]));
create policy "super admin manage settings" on public.app_settings for all using (public.has_role(array['super_admin']::public.app_role[])) with check (public.has_role(array['super_admin']::public.app_role[]));

-- Keep updated_at consistent on mutable records.
do $$
declare t text;
begin
  foreach t in array array['profiles','pages','services','partners','courses','lesson_progress','quote_requests','retail_products','orders','payment_records','enquiries','app_settings']
  loop
    execute format('create trigger %I before update on public.%I for each row execute procedure public.set_updated_at()', 'set_'||t||'_updated_at', t);
  end loop;
end $$;



-- ============================================================
-- SOURCE: supabase/migrations/0002_learning_access_hardening.sql
-- ============================================================

-- Learning Hub access hardening and instructor scoping.
-- Apply after 0001_integrated_platform.sql.

drop policy if exists "learning staff manage courses" on public.courses;
drop policy if exists "modules visible for published course or staff" on public.course_modules;
drop policy if exists "learning staff manage modules" on public.course_modules;
drop policy if exists "preview lessons or enrolled students or staff" on public.lessons;
drop policy if exists "learning staff manage lessons" on public.lessons;
drop policy if exists "students manage own progress" on public.lesson_progress;
drop policy if exists "learning admins manage enrolments" on public.enrolments;

-- Learning administrators own course authoring and enrolment administration.
create policy "learning admins manage courses" on public.courses
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));

-- Instructors can manage only courses assigned to their account.
create policy "instructors manage assigned courses" on public.courses
for update using (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
with check (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]));

create policy "modules visible to published courses or authorised staff" on public.course_modules
for select using (
  exists(select 1 from public.courses c where c.id=course_id and c.status='published')
  or public.has_role(array['super_admin','learning_admin']::public.app_role[])
  or exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
);
create policy "learning admins manage modules" on public.course_modules
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));
create policy "instructors manage modules for assigned courses" on public.course_modules
for all using (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid())
) with check (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid())
);

create policy "preview or enrolled lessons or authorised staff" on public.lessons
for select using (
  (is_preview and exists(
    select 1 from public.course_modules m join public.courses c on c.id=m.course_id
    where m.id=module_id and c.status='published'
  ))
  or public.has_role(array['super_admin','learning_admin']::public.app_role[])
  or exists(
    select 1 from public.course_modules m join public.courses c on c.id=m.course_id
    where m.id=module_id and c.instructor_id=auth.uid()
      and public.has_role(array['instructor']::public.app_role[])
  )
  or exists(
    select 1 from public.course_modules m join public.enrolments e on e.course_id=m.course_id
    where m.id=module_id and e.student_id=auth.uid() and e.status in ('active','completed')
  )
);
create policy "learning admins manage lessons" on public.lessons
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));
create policy "instructors manage lessons for assigned courses" on public.lessons
for all using (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.course_modules m join public.courses c on c.id=m.course_id where m.id=module_id and c.instructor_id=auth.uid())
) with check (
  public.has_role(array['instructor']::public.app_role[])
  and exists(select 1 from public.course_modules m join public.courses c on c.id=m.course_id where m.id=module_id and c.instructor_id=auth.uid())
);

create policy "learning admins manage enrolments" on public.enrolments
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));

-- A learner may record progress only against lessons in a course they are enrolled in.
create policy "students manage enrolled lesson progress" on public.lesson_progress
for all using (
  student_id=auth.uid()
  and exists(
    select 1 from public.lessons l
    join public.course_modules m on m.id=l.module_id
    join public.enrolments e on e.course_id=m.course_id
    where l.id=lesson_id and e.student_id=auth.uid() and e.status in ('active','completed')
  )
) with check (
  student_id=auth.uid()
  and exists(
    select 1 from public.lessons l
    join public.course_modules m on m.id=l.module_id
    join public.enrolments e on e.course_id=m.course_id
    where l.id=lesson_id and e.student_id=auth.uid() and e.status in ('active','completed')
  )
);
create policy "learning staff read and manage progress" on public.lesson_progress
for all using (public.has_role(array['super_admin','learning_admin']::public.app_role[]))
with check (public.has_role(array['super_admin','learning_admin']::public.app_role[]));

-- Additional instructor visibility boundaries for learner records.
drop policy if exists "published courses public read" on public.courses;
create policy "published or assigned courses visible" on public.courses for select using (
 status='published'
 or public.has_role(array['super_admin','learning_admin']::public.app_role[])
 or (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
);
drop policy if exists "students read own enrolments" on public.enrolments;
create policy "students and learning admins read enrolments" on public.enrolments for select using (
 student_id=auth.uid() or public.has_role(array['super_admin','learning_admin']::public.app_role[])
);
create policy "instructors read assigned course enrolments" on public.enrolments for select using (
 public.has_role(array['instructor']::public.app_role[])
 and exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid())
);
create policy "instructors read progress for assigned courses" on public.lesson_progress for select using (
 public.has_role(array['instructor']::public.app_role[])
 and exists(select 1 from public.lessons l join public.course_modules m on m.id=l.module_id join public.courses c on c.id=m.course_id where l.id=lesson_id and c.instructor_id=auth.uid())
);

-- Preserve course-room access for already enrolled learners if a course is later unpublished.
drop policy if exists "published or assigned courses visible" on public.courses;
create policy "published assigned or enrolled courses visible" on public.courses for select using (
 status='published'
 or public.has_role(array['super_admin','learning_admin']::public.app_role[])
 or (instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 or exists(select 1 from public.enrolments e where e.course_id=id and e.student_id=auth.uid() and e.status in ('active','completed'))
);
drop policy if exists "modules visible to published courses or authorised staff" on public.course_modules;
create policy "modules visible to published enrolled or authorised users" on public.course_modules for select using (
 exists(select 1 from public.courses c where c.id=course_id and c.status='published')
 or public.has_role(array['super_admin','learning_admin']::public.app_role[])
 or exists(select 1 from public.courses c where c.id=course_id and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 or exists(select 1 from public.enrolments e where e.course_id=course_id and e.student_id=auth.uid() and e.status in ('active','completed'))
);



-- ============================================================
-- SOURCE: supabase/migrations/0003_retail_checkout_payments.sql
-- ============================================================

-- Commerce foundation: atomic checkout, inventory reservation and verified payment finalisation.
create table if not exists public.payment_webhook_events(
 provider text not null,
 event_id text not null,
 received_at timestamptz not null default now(),
 primary key(provider,event_id)
);
alter table public.payment_webhook_events enable row level security;

create or replace function public.create_retail_order(
 p_customer_id uuid,
 p_lines jsonb,
 p_address jsonb,
 p_note text default null
) returns table(order_id uuid,order_number text,subtotal numeric,total numeric,currency text)
language plpgsql security definer set search_path=public
as $$
declare line jsonb; product_row public.retail_products%rowtype; qty integer; calc numeric(12,2):=0; new_order uuid; new_number text; curr text:='NGN';
begin
 if auth.uid() is null or auth.uid()<>p_customer_id then raise exception 'Authentication required'; end if;
 if jsonb_typeof(p_lines)<>'array' or jsonb_array_length(p_lines)<1 or jsonb_array_length(p_lines)>30 then raise exception 'Invalid cart'; end if;
 for line in select value from jsonb_array_elements(p_lines) loop
  if coalesce(line->>'product_id','') !~* '^[0-9a-f-]{36}$' then raise exception 'Invalid product'; end if;
  if coalesce(line->>'quantity','') !~ '^[1-9][0-9]{0,2}$' then raise exception 'Invalid quantity'; end if;
  qty:=(line->>'quantity')::integer;
  select * into product_row from public.retail_products where id=(line->>'product_id')::uuid and status='published' for update;
  if not found then raise exception 'A product is unavailable'; end if;
  if product_row.inventory_quantity<qty then raise exception 'Insufficient stock for %',product_row.name; end if;
  if product_row.currency<>curr then raise exception 'Mixed currencies are not supported'; end if;
  calc:=calc+(product_row.price*qty);
 end loop;
 for line in select value from jsonb_array_elements(p_lines) loop
  qty:=(line->>'quantity')::integer;
  update public.retail_products set inventory_quantity=inventory_quantity-qty where id=(line->>'product_id')::uuid;
 end loop;
 new_order:=gen_random_uuid();new_number:='WPG-'||to_char(now(),'YYMMDD')||'-'||upper(substr(replace(new_order::text,'-',''),1,8));
 insert into public.orders(id,order_number,customer_id,status,subtotal,delivery_fee,total,currency,delivery_address,customer_note)
 values(new_order,new_number,p_customer_id,'pending',calc,0,calc,curr,coalesce(p_address,'{}'::jsonb),nullif(p_note,''));
 for line in select value from jsonb_array_elements(p_lines) loop
  qty:=(line->>'quantity')::integer;
  select * into product_row from public.retail_products where id=(line->>'product_id')::uuid;
  insert into public.order_items(order_id,product_id,product_name,unit_price,quantity,line_total)
  values(new_order,product_row.id,product_row.name,product_row.price,qty,product_row.price*qty);
 end loop;
 return query select new_order,new_number,calc,calc,curr;
end $$;
revoke all on function public.create_retail_order(uuid,jsonb,jsonb,text) from public;
grant execute on function public.create_retail_order(uuid,jsonb,jsonb,text) to authenticated;

create or replace function public.record_paystack_initialisation(p_order_id uuid,p_reference text,p_amount numeric,p_payload jsonb default '{}'::jsonb)
returns uuid language plpgsql security definer set search_path=public as $$
declare o public.orders%rowtype; new_id uuid;
begin
 select * into o from public.orders where id=p_order_id and customer_id=auth.uid() and status='pending' for update;
 if not found then raise exception 'Order not available'; end if;
 if p_amount<>o.total or p_reference is null or length(p_reference)>120 then raise exception 'Payment amount or reference invalid'; end if;
 insert into public.payment_records(order_id,customer_id,provider,provider_reference,amount,currency,status,provider_payload)
 values(o.id,o.customer_id,'paystack',p_reference,p_amount,o.currency,'pending',coalesce(p_payload,'{}'::jsonb)) returning id into new_id;
 return new_id;
end $$;
revoke all on function public.record_paystack_initialisation(uuid,text,numeric,jsonb) from public;
grant execute on function public.record_paystack_initialisation(uuid,text,numeric,jsonb) to authenticated;

create or replace function public.finalise_paystack_payment(p_reference text,p_event_id text,p_success boolean,p_payload jsonb default '{}'::jsonb)
returns boolean language plpgsql security definer set search_path=public as $$
declare pay public.payment_records%rowtype; item record;
begin
 if p_reference is null or p_event_id is null then raise exception 'Missing payment reference'; end if;
 insert into public.payment_webhook_events(provider,event_id) values('paystack',p_event_id) on conflict do nothing;
 if not found then return true; end if;
 select * into pay from public.payment_records where provider='paystack' and provider_reference=p_reference for update;
 if not found then return false; end if;
 if pay.status='paid' then return true; end if;
 if p_success then
  update public.payment_records set status='paid',provider_payload=coalesce(p_payload,'{}'::jsonb),updated_at=now() where id=pay.id;
  update public.orders set status='confirmed',updated_at=now() where id=pay.order_id and status='pending';
 else
  update public.payment_records set status='failed',provider_payload=coalesce(p_payload,'{}'::jsonb),updated_at=now() where id=pay.id and status='pending';
  if found then
   for item in select product_id,quantity from public.order_items where order_id=pay.order_id and product_id is not null loop
    update public.retail_products set inventory_quantity=inventory_quantity+item.quantity where id=item.product_id;
   end loop;
   update public.orders set status='cancelled',updated_at=now() where id=pay.order_id and status='pending';
  end if;
 end if;
 return true;
end $$;
revoke all on function public.finalise_paystack_payment(text,text,boolean,jsonb) from public,anon,authenticated;
grant execute on function public.finalise_paystack_payment(text,text,boolean,jsonb) to service_role;

create or replace function public.expire_unpaid_order(p_order_id uuid)
returns boolean language plpgsql security definer set search_path=public as $$
declare o public.orders%rowtype; item record;
begin
 select * into o from public.orders where id=p_order_id and status='pending' for update;
 if not found then return false; end if;
 if exists(select 1 from public.payment_records where order_id=o.id and status='paid') then return false; end if;
 for item in select product_id,quantity from public.order_items where order_id=o.id and product_id is not null loop
  update public.retail_products set inventory_quantity=inventory_quantity+item.quantity where id=item.product_id;
 end loop;
 update public.orders set status='cancelled',updated_at=now() where id=o.id;
 update public.payment_records set status='failed',updated_at=now() where order_id=o.id and status='pending';
 return true;
end $$;
revoke all on function public.expire_unpaid_order(uuid) from public,anon,authenticated;
grant execute on function public.expire_unpaid_order(uuid) to service_role;

create or replace function public.cancel_own_unpaid_order(p_order_id uuid)
returns boolean language plpgsql security definer set search_path=public as $$
declare o public.orders%rowtype; item record;
begin
 select * into o from public.orders where id=p_order_id and customer_id=auth.uid() and status='pending' for update;
 if not found then return false; end if;
 if exists(select 1 from public.payment_records where order_id=o.id and status='paid') then return false; end if;
 for item in select product_id,quantity from public.order_items where order_id=o.id and product_id is not null loop
  update public.retail_products set inventory_quantity=inventory_quantity+item.quantity where id=item.product_id;
 end loop;
 update public.orders set status='cancelled',updated_at=now() where id=o.id;
 return true;
end $$;
revoke all on function public.cancel_own_unpaid_order(uuid) from public,anon;
grant execute on function public.cancel_own_unpaid_order(uuid) to authenticated;

-- Reject duplicate product lines to prevent bypassing aggregate stock checks.
create or replace function public.create_retail_order(
 p_customer_id uuid,p_lines jsonb,p_address jsonb,p_note text default null
) returns table(order_id uuid,order_number text,subtotal numeric,total numeric,currency text)
language plpgsql security definer set search_path=public as $$
declare line jsonb; product_row public.retail_products%rowtype; qty integer; calc numeric(12,2):=0; new_order uuid; new_number text; curr text:='NGN';
begin
 if auth.uid() is null or auth.uid()<>p_customer_id then raise exception 'Authentication required'; end if;
 if jsonb_typeof(p_lines)<>'array' or jsonb_array_length(p_lines)<1 or jsonb_array_length(p_lines)>30 then raise exception 'Invalid cart'; end if;
 if exists(select 1 from jsonb_to_recordset(p_lines) as x(product_id uuid,quantity integer) group by product_id having count(*)>1) then raise exception 'Duplicate product lines'; end if;
 for line in select value from jsonb_array_elements(p_lines) loop
  if coalesce(line->>'product_id','') !~* '^[0-9a-f-]{36}$' or coalesce(line->>'quantity','') !~ '^[1-9][0-9]{0,2}$' then raise exception 'Invalid cart line'; end if;
  qty:=(line->>'quantity')::integer;
  select * into product_row from public.retail_products where id=(line->>'product_id')::uuid and status='published' for update;
  if not found then raise exception 'A product is unavailable'; end if;
  if product_row.inventory_quantity<qty then raise exception 'Insufficient stock'; end if;
  if product_row.currency<>curr then raise exception 'Unsupported product currency'; end if;
  calc:=calc+(product_row.price*qty);
 end loop;
 for line in select value from jsonb_array_elements(p_lines) loop
  qty:=(line->>'quantity')::integer;
  update public.retail_products set inventory_quantity=inventory_quantity-qty where id=(line->>'product_id')::uuid;
 end loop;
 new_order:=gen_random_uuid();new_number:='WPG-'||to_char(now(),'YYMMDD')||'-'||upper(substr(replace(new_order::text,'-',''),1,8));
 insert into public.orders(id,order_number,customer_id,status,subtotal,delivery_fee,total,currency,delivery_address,customer_note)
 values(new_order,new_number,p_customer_id,'pending',calc,0,calc,curr,coalesce(p_address,'{}'::jsonb),nullif(p_note,''));
 for line in select value from jsonb_array_elements(p_lines) loop
  qty:=(line->>'quantity')::integer;select * into product_row from public.retail_products where id=(line->>'product_id')::uuid;
  insert into public.order_items(order_id,product_id,product_name,unit_price,quantity,line_total) values(new_order,product_row.id,product_row.name,product_row.price,qty,product_row.price*qty);
 end loop;
 return query select new_order,new_number,calc,calc,curr;
end $$;
revoke all on function public.create_retail_order(uuid,jsonb,jsonb,text) from public;
grant execute on function public.create_retail_order(uuid,jsonb,jsonb,text) to authenticated;

drop function if exists public.finalise_paystack_payment(text,text,boolean,jsonb);
create function public.finalise_paystack_payment(p_reference text,p_event_id text,p_success boolean,p_amount_kobo bigint,p_currency text,p_payload jsonb default '{}'::jsonb)
returns boolean language plpgsql security definer set search_path=public as $$
declare pay public.payment_records%rowtype; item record; valid_amount boolean;
begin
 if p_reference is null or p_event_id is null then raise exception 'Missing payment reference'; end if;
 select * into pay from public.payment_records where provider='paystack' and provider_reference=p_reference for update;
 if not found then return false; end if;
 if pay.status='paid' then return true; end if;
 valid_amount:=p_amount_kobo=round(pay.amount*100)::bigint and upper(coalesce(p_currency,''))=upper(pay.currency);
 insert into public.payment_webhook_events(provider,event_id) values('paystack',p_event_id) on conflict do nothing;
 if not found then return true; end if;
 if p_success and valid_amount then
  update public.payment_records set status='paid',provider_payload=coalesce(p_payload,'{}'::jsonb),updated_at=now() where id=pay.id;
  update public.orders set status='confirmed',updated_at=now() where id=pay.order_id and status='pending';
 else
  update public.payment_records set status=case when p_success then 'rejected'::public.payment_status else 'failed'::public.payment_status end,provider_payload=coalesce(p_payload,'{}'::jsonb),updated_at=now() where id=pay.id and status='pending';
  if found then
   for item in select product_id,quantity from public.order_items where order_id=pay.order_id and product_id is not null loop
    update public.retail_products set inventory_quantity=inventory_quantity+item.quantity where id=item.product_id;
   end loop;
   update public.orders set status='cancelled',updated_at=now() where id=pay.order_id and status='pending';
  end if;
 end if;
 return true;
end $$;
revoke all on function public.finalise_paystack_payment(text,text,boolean,bigint,text,jsonb) from public,anon,authenticated;
grant execute on function public.finalise_paystack_payment(text,text,boolean,bigint,text,jsonb) to service_role;

-- Database-backed public form throttling. The HMAC key is generated server-side.
create table if not exists public.public_rate_limits(
 rate_key text not null,
 bucket_start timestamptz not null,
 hit_count integer not null default 0,
 primary key(rate_key,bucket_start)
);
alter table public.public_rate_limits enable row level security;
create or replace function public.consume_public_rate_limit(p_key text,p_max_hits integer,p_window_seconds integer)
returns boolean language plpgsql security definer set search_path=public as $$
declare bucket timestamptz:=to_timestamp(floor(extract(epoch from now())/greatest(p_window_seconds,1))*greatest(p_window_seconds,1));
 hits integer;
begin
 if length(p_key)<32 or length(p_key)>128 or p_max_hits<1 or p_window_seconds<1 then return false; end if;
 insert into public.public_rate_limits(rate_key,bucket_start,hit_count) values(p_key,bucket,1)
 on conflict(rate_key,bucket_start) do update set hit_count=public.public_rate_limits.hit_count+1
 returning hit_count into hits;
 return hits<=p_max_hits;
end $$;
revoke all on function public.consume_public_rate_limit(text,integer,integer) from public,anon,authenticated;
grant execute on function public.consume_public_rate_limit(text,integer,integer) to service_role;

create or replace function public.cancel_unpaid_order_by_staff(p_order_id uuid)
returns boolean language plpgsql security definer set search_path=public as $$
declare o public.orders%rowtype; item record;
begin
 if not public.has_role(array['super_admin','commerce_manager']::public.app_role[]) then raise exception 'Commerce staff access required'; end if;
 select * into o from public.orders where id=p_order_id and status in ('pending','confirmed') for update;
 if not found then return false; end if;
 if exists(select 1 from public.payment_records where order_id=o.id and status='paid') then raise exception 'A paid order requires a separately verified refund'; end if;
 for item in select product_id,quantity from public.order_items where order_id=o.id and product_id is not null loop
  update public.retail_products set inventory_quantity=inventory_quantity+item.quantity where id=item.product_id;
 end loop;
 update public.payment_records set status='rejected',updated_at=now() where order_id=o.id and status='pending';
 update public.orders set status='cancelled',updated_at=now() where id=o.id;
 return true;
end $$;
revoke all on function public.cancel_unpaid_order_by_staff(uuid) from public,anon;
grant execute on function public.cancel_unpaid_order_by_staff(uuid) to authenticated;



-- ============================================================
-- SOURCE: supabase/migrations/0004_manual_bank_transfer.sql
-- ============================================================

-- Manual bank transfer: business-controlled instructions, private proof uploads and staff verification.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('payment-proofs','payment-proofs',false,5242880,array['image/jpeg','image/png','application/pdf'])
on conflict(id) do update set public=false,file_size_limit=5242880,allowed_mime_types=excluded.allowed_mime_types;

create policy "customers upload own bank transfer proof" on storage.objects for insert to authenticated
with check(bucket_id='payment-proofs' and (storage.foldername(name))[1]=auth.uid()::text);
create policy "customers and commerce staff read payment proof" on storage.objects for select to authenticated
using(bucket_id='payment-proofs' and ((storage.foldername(name))[1]=auth.uid()::text or public.has_role(array['super_admin','commerce_manager']::public.app_role[])));

create or replace function public.get_bank_transfer_instructions()
returns jsonb language sql stable security definer set search_path=public as $$
 select case when coalesce((value->>'enabled')::boolean,false) then value else null end
 from public.app_settings where key='bank_transfer_instructions';
$$;
revoke all on function public.get_bank_transfer_instructions() from public;
grant execute on function public.get_bank_transfer_instructions() to anon,authenticated;

create or replace function public.record_bank_transfer_payment(p_order_id uuid,p_proof_path text,p_reference text)
returns uuid language plpgsql security definer set search_path=public as $$
declare o public.orders%rowtype; payment_id uuid;
begin
 if auth.uid() is null then raise exception 'Authentication required'; end if;
 select * into o from public.orders where id=p_order_id and customer_id=auth.uid() and status='pending' for update;
 if not found then raise exception 'Order not available'; end if;
 if p_proof_path not like auth.uid()::text||'/'||o.id::text||'/%' then raise exception 'Invalid proof path'; end if;
 if exists(select 1 from public.payment_records where order_id=o.id and status in ('pending','paid')) then raise exception 'Payment record already exists'; end if;
 insert into public.payment_records(order_id,customer_id,provider,provider_reference,amount,currency,status,proof_url)
 values(o.id,auth.uid(),'bank_transfer',p_reference,o.total,o.currency,'pending',p_proof_path)
 returning id into payment_id;
 return payment_id;
end $$;
revoke all on function public.record_bank_transfer_payment(uuid,text,text) from public,anon;
grant execute on function public.record_bank_transfer_payment(uuid,text,text) to authenticated;

create or replace function public.verify_bank_transfer(p_payment_id uuid,p_approve boolean)
returns boolean language plpgsql security definer set search_path=public as $$
declare p public.payment_records%rowtype; item record;
begin
 if not public.has_role(array['super_admin','commerce_manager']::public.app_role[]) then raise exception 'Commerce staff access required'; end if;
 select * into p from public.payment_records where id=p_payment_id and provider='bank_transfer' and status='pending' for update;
 if not found then return false; end if;
 if p_approve then
  update public.payment_records set status='paid',verified_by=auth.uid(),verified_at=now(),updated_at=now() where id=p.id;
  update public.orders set status='confirmed',updated_at=now() where id=p.order_id and status='pending';
 else
  update public.payment_records set status='rejected',verified_by=auth.uid(),verified_at=now(),updated_at=now() where id=p.id;
  for item in select product_id,quantity from public.order_items where order_id=p.order_id and product_id is not null loop
   update public.retail_products set inventory_quantity=inventory_quantity+item.quantity where id=item.product_id;
  end loop;
  update public.orders set status='cancelled',updated_at=now() where id=p.order_id and status='pending';
 end if;
 insert into public.audit_logs(actor_id,action,entity_type,entity_id,details)
 values(auth.uid(),case when p_approve then 'bank_transfer_verified' else 'bank_transfer_rejected' end,'payment',p.id::text,jsonb_build_object('order_id',p.order_id));
 return true;
end $$;
revoke all on function public.verify_bank_transfer(uuid,boolean) from public,anon;
grant execute on function public.verify_bank_transfer(uuid,boolean) to authenticated;

create or replace function public.get_bank_transfer_instructions()
returns jsonb language sql stable security definer set search_path=public as $$
 select case
  when coalesce((value->>'enabled')::boolean,false)
   and length(trim(coalesce(value->>'bank_name','')))>0
   and length(trim(coalesce(value->>'account_name','')))>0
   and length(trim(coalesce(value->>'account_number','')))>0
  then value else null end
 from public.app_settings where key='bank_transfer_instructions';
$$;
revoke all on function public.get_bank_transfer_instructions() from public;
grant execute on function public.get_bank_transfer_instructions() to anon,authenticated;



-- ============================================================
-- SOURCE: supabase/migrations/0005_learning_admin_tools.sql
-- ============================================================

-- Learning administration RPCs. Public self-enrolment remains disabled.
create or replace function public.create_learning_course(
 p_title text,p_slug text,p_subtitle text,p_description text,p_outcomes jsonb,p_level text,p_cover_url text,p_price numeric,p_currency text,p_instructor_id uuid,p_status public.publish_state
) returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid;
begin
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[]) then raise exception 'Learning administrator access required'; end if;
 if p_instructor_id is not null and not exists(select 1 from public.user_roles where user_id=p_instructor_id and role='instructor') then raise exception 'Assigned user does not have instructor role'; end if;
 if p_price is not null and p_price<0 then raise exception 'Invalid course price'; end if;
 insert into public.courses(title,slug,subtitle,description,learning_outcomes,level,cover_url,price,currency,instructor_id,status)
 values(trim(p_title),lower(trim(p_slug)),nullif(trim(p_subtitle),''),coalesce(p_description,''),coalesce(p_outcomes,'[]'::jsonb),nullif(trim(p_level),''),nullif(trim(p_cover_url),''),p_price,coalesce(p_currency,'NGN'),p_instructor_id,p_status)
 returning id into new_id;
 return new_id;
end $$;
revoke all on function public.create_learning_course(text,text,text,text,jsonb,text,text,numeric,text,uuid,public.publish_state) from public,anon;
grant execute on function public.create_learning_course(text,text,text,text,jsonb,text,text,numeric,text,uuid,public.publish_state) to authenticated;

create or replace function public.create_course_module(p_course_id uuid,p_title text,p_description text,p_sort_order integer default 0)
returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid;
begin
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[])
  and not exists(select 1 from public.courses c where c.id=p_course_id and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 then raise exception 'Course authorisation required'; end if;
 insert into public.course_modules(course_id,title,description,sort_order) values(p_course_id,trim(p_title),nullif(trim(p_description),''),p_sort_order) returning id into new_id;
 return new_id;
end $$;
revoke all on function public.create_course_module(uuid,text,text,integer) from public,anon;
grant execute on function public.create_course_module(uuid,text,text,integer) to authenticated;

create or replace function public.create_course_lesson(p_module_id uuid,p_title text,p_content jsonb,p_media_url text,p_duration integer,p_is_preview boolean,p_sort_order integer default 0)
returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid; cid uuid;
begin
 select course_id into cid from public.course_modules where id=p_module_id;
 if cid is null then raise exception 'Module not found'; end if;
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[])
  and not exists(select 1 from public.courses c where c.id=cid and c.instructor_id=auth.uid() and public.has_role(array['instructor']::public.app_role[]))
 then raise exception 'Course authorisation required'; end if;
 if p_duration is not null and (p_duration<1 or p_duration>1440) then raise exception 'Invalid lesson duration'; end if;
 insert into public.lessons(module_id,title,content,media_url,duration_minutes,is_preview,sort_order)
 values(p_module_id,trim(p_title),coalesce(p_content,'{}'::jsonb),nullif(trim(p_media_url),''),p_duration,coalesce(p_is_preview,false),p_sort_order)
 returning id into new_id;
 return new_id;
end $$;
revoke all on function public.create_course_lesson(uuid,text,jsonb,text,integer,boolean,integer) from public,anon;
grant execute on function public.create_course_lesson(uuid,text,jsonb,text,integer,boolean,integer) to authenticated;

create or replace function public.approve_course_enrolment(p_course_id uuid,p_student_id uuid,p_payment_verified boolean,p_note text)
returns uuid language plpgsql security definer set search_path=public as $$
declare new_id uuid; course_price numeric;
begin
 if not public.has_role(array['super_admin','learning_admin']::public.app_role[]) then raise exception 'Learning administrator access required'; end if;
 if not p_payment_verified then raise exception 'Payment or free-course eligibility must be verified'; end if;
 select price into course_price from public.courses where id=p_course_id and status='published';
 if not found then raise exception 'Published course not found'; end if;
 if not exists(select 1 from auth.users where id=p_student_id) then raise exception 'Student account not found'; end if;
 insert into public.enrolments(course_id,student_id,status)
 values(p_course_id,p_student_id,'active')
 on conflict(course_id,student_id) do update set status='active',completed_at=null
 returning id into new_id;
 insert into public.audit_logs(actor_id,action,entity_type,entity_id,details)
 values(auth.uid(),'course_enrolment_approved','enrolment',new_id::text,jsonb_build_object('course_id',p_course_id,'student_id',p_student_id,'course_price',course_price,'staff_note',left(coalesce(p_note,''),500)));
 return new_id;
end $$;
revoke all on function public.approve_course_enrolment(uuid,uuid,boolean,text) from public,anon;
grant execute on function public.approve_course_enrolment(uuid,uuid,boolean,text) to authenticated;



-- ============================================================
-- SOURCE: supabase/migrations/0006_manual_payment_only.sql
-- ============================================================

-- Wapgudys Enterprise: manual bank transfer only.
-- No online payment gateway is configured or required.
alter table public.payment_records alter column provider set default 'bank_transfer';
alter table public.payment_records
  add constraint payment_records_manual_transfer_only
  check (provider = 'bank_transfer') not valid;

insert into public.app_settings(key,value)
values (
  'bank_transfer_instructions',
  jsonb_build_object(
    'enabled', true,
    'bank_name', 'Moniepoint MFB',
    'account_name', 'WAPGUDYS ENTERPRISE',
    'account_number', '7040358980',
    'account_type', 'Business',
    'instructions', 'Enter the transaction reference shown by your banking app and upload your transfer receipt when submitting the order. Your order remains pending until Wapgudys staff independently confirm the funds have been received.'
  )
)
on conflict (key) do update set value = excluded.value;
