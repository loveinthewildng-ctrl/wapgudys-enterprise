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
create policy "public can submit quote requests" on public.quote_requests for insert with check (true);
create policy "customer or commerce staff read quotes" on public.quote_requests for select using (customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));
create policy "commerce staff update quotes" on public.quote_requests for update using (public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));

create policy "published retail products public read" on public.retail_products for select using (status='published' or public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "commerce staff manage retail products" on public.retail_products for all using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "customers read own orders" on public.orders for select using (customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));
create policy "customers create own orders" on public.orders for insert with check (customer_id=auth.uid());
create policy "commerce staff update orders" on public.orders for update using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));
create policy "customers read own order items" on public.order_items for select using (exists(select 1 from public.orders o where o.id=order_id and (o.customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]))));
create policy "customers create own order items" on public.order_items for insert with check (exists(select 1 from public.orders o where o.id=order_id and o.customer_id=auth.uid()));
create policy "commerce staff manage order items" on public.order_items for all using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));

create policy "customers read own payments" on public.payment_records for select using (customer_id=auth.uid() or public.has_role(array['super_admin','commerce_manager','customer_support']::public.app_role[]));
create policy "customers submit pending payment" on public.payment_records for insert with check (customer_id=auth.uid() and status='pending');
create policy "commerce staff verify payments" on public.payment_records for update using (public.has_role(array['super_admin','commerce_manager']::public.app_role[])) with check (public.has_role(array['super_admin','commerce_manager']::public.app_role[]));

create policy "public can submit enquiries" on public.enquiries for insert with check (true);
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
