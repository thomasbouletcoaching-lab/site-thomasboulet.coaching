create or replace function public.academy_test_complete(p_event text,p_order uuid,p_session text,p_amount integer,p_currency text,p_price text,p_intent text)
returns void language plpgsql set search_path = '' as $$
declare o public.academy_test_orders%rowtype;
begin
 select * into strict o from public.academy_test_orders where id=p_order;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(o.user_id::text||':'||o.product_id,0));
 select * into strict o from public.academy_test_orders where id=p_order for update;
 if coalesce(p_intent,'')='' or coalesce(p_session,'')='' or coalesce(p_event,'')='' or
    (o.stripe_payment_intent is not null and o.stripe_payment_intent<>p_intent) or
    exists(select 1 from public.academy_test_orders where stripe_payment_intent=p_intent and id<>o.id)
 then raise exception 'payment mismatch'; end if;
 if exists(select 1 from public.academy_test_events where id=p_event and order_id=o.id) then return; end if;
 if exists(select 1 from public.academy_test_events where id=p_event) then raise exception 'event mismatch'; end if;
 if o.status='refunded' then return; end if;
 perform public.academy_fulfill_test(p_event,p_order,p_session,p_amount,p_currency,p_price);
 update public.academy_test_orders set stripe_payment_intent=p_intent where id=o.id;
end $$;
create or replace function public.academy_test_refund(p_event text,p_intent text)
returns void language plpgsql set search_path = '' as $$
declare o public.academy_test_orders%rowtype; replacement uuid;
begin
 if coalesce(p_intent,'')='' or coalesce(p_event,'')='' then raise exception 'invalid refund'; end if;
 select * into strict o from public.academy_test_orders where stripe_payment_intent=p_intent;
 perform pg_catalog.pg_advisory_xact_lock(pg_catalog.hashtextextended(o.user_id::text||':'||o.product_id,0));
 select * into strict o from public.academy_test_orders where id=o.id for update;
 if exists(select 1 from public.academy_test_events where id=p_event and order_id=o.id) then return; end if;
 if exists(select 1 from public.academy_test_events where id=p_event) then raise exception 'event mismatch'; end if;
 update public.academy_test_orders set status='refunded' where id=o.id;
 select id into replacement from public.academy_test_orders where user_id=o.user_id and product_id=o.product_id and status='paid' order by created_at desc,id limit 1;
 if replacement is not null then
  insert into public.academy_test_entitlements(user_id,product_id,order_id) values(o.user_id,o.product_id,replacement)
  on conflict(user_id,product_id) do update set order_id=excluded.order_id;
 else
  delete from public.academy_test_entitlements where user_id=o.user_id and product_id=o.product_id;
 end if;
 insert into public.academy_test_events(id,order_id) values(p_event,o.id);
end $$;
create unique index if not exists academy_test_orders_unique_intent on public.academy_test_orders(stripe_payment_intent) where stripe_payment_intent is not null;
revoke execute on function public.academy_test_complete(text,uuid,text,integer,text,text,text),public.academy_test_refund(text,text) from public,anon,authenticated;
grant execute on function public.academy_test_complete(text,uuid,text,integer,text,text,text),public.academy_test_refund(text,text) to service_role;