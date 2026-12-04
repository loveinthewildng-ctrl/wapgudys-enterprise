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
