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
