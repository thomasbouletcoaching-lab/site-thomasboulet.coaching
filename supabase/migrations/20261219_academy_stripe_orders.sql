-- À déployer par ChatGPT sur le projet Academy (hmlqgnrlqlxxinktkylx).
-- Ne pas exécuter sur tb-coaching app (xtapitojdvicgcaygeqj).
-- Hypothèse à vérifier : academy_admins possède une colonne user_id (uuid).

create table if not exists public.academy_orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete restrict,
  product_code text not null,
  stripe_session_id text unique,
  stripe_price_id text,
  stripe_payment_intent text,
  amount_total integer,
  currency text,
  livemode boolean not null default false,
  status text not null default 'pending' check (status in ('pending','paid','failed','refunded','canceled')),
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create table if not exists public.academy_stripe_events (
  event_id text primary key,
  event_type text not null,
  received_at timestamptz not null default now()
);

alter table public.academy_orders enable row level security;
alter table public.academy_stripe_events enable row level security;

-- Un élève ne lit que ses propres commandes. Aucune écriture côté client.
drop policy if exists academy_orders_select_own on public.academy_orders;
create policy academy_orders_select_own on public.academy_orders
  for select to authenticated using (user_id = auth.uid());

-- Pas de politique pour academy_stripe_events : accès uniquement via service_role (webhook).

-- Vérification admin côté serveur (aucune confiance dans le navigateur).
create or replace function public.is_academy_admin()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.academy_admins a where a.user_id = auth.uid());
$$;
revoke all on function public.is_academy_admin() from public;
grant execute on function public.is_academy_admin() to authenticated;

-- Fonctions d'attribution et de révocation : à écrire par ChatGPT sur le schéma réel des droits
-- (les noms ci-dessous sont appelés par les webhooks et doivent exister avant leur déploiement).
-- create or replace function public.academy_apply_paid_order(p_order_id uuid) returns void ...
-- create or replace function public.academy_revoke_order(p_order_id uuid) returns void ...
