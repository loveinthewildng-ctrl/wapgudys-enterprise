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
