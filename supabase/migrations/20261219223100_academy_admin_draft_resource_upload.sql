create policy academy_admin_catalog_products on public.academy_products for select to authenticated using ((select public.is_academy_admin()));
create policy academy_admin_catalog_resources on public.academy_resources for select to authenticated using ((select public.is_academy_admin()));
create policy academy_admin_draft_resource_read on storage.objects for select to authenticated using (
 bucket_id='academy-resources' and (select public.is_academy_admin()) and exists(select 1 from public.academy_resources r join public.academy_products p on p.id=r.product_id where r.object_path=objects.name and not p.published and not r.ready)
);
create policy academy_admin_draft_resource_insert on storage.objects for insert to authenticated with check (
 bucket_id='academy-resources' and (select public.is_academy_admin()) and exists(select 1 from public.academy_resources r join public.academy_products p on p.id=r.product_id where r.object_path=objects.name and not p.published and not r.ready)
);
