// Crée une session Stripe Checkout pour un utilisateur authentifié.
// Mode test uniquement tant que STRIPE_MODE=test. La redirection de succès n'accorde aucun droit.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';

const cors = {
  'Access-Control-Allow-Origin': 'https://thomasbouletcoaching-lab.github.io',
  'Access-Control-Allow-Headers': 'authorization, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const json = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'content-type': 'application/json' } });

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
  if (req.method !== 'POST') return json({ error: 'method' }, 405);

  const url = Deno.env.get('SUPABASE_URL')!;
  const anon = Deno.env.get('SUPABASE_ANON_KEY')!;
  const service = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
  const stripeKey = Deno.env.get('STRIPE_SECRET_KEY')!;
  const mode = Deno.env.get('STRIPE_MODE') ?? 'test';
  const siteUrl = Deno.env.get('ACADEMY_SITE_URL') ?? 'https://thomasbouletcoaching-lab.github.io/site-thomasboulet.coaching';

  const auth = req.headers.get('authorization') ?? '';
  const userClient = createClient(url, anon, { global: { headers: { authorization: auth } } });
  const { data: u, error: ue } = await userClient.auth.getUser();
  if (ue || !u.user) return json({ error: 'unauthenticated' }, 401);

  const { product_code } = await req.json().catch(() => ({}));
  if (typeof product_code !== 'string') return json({ error: 'product_code' }, 400);

  const admin = createClient(url, service);
  const { data: price, error: pe } = await admin
    .from('academy_test_prices')
    .select('stripe_price_id, product_code, livemode')
    .eq('product_code', product_code)
    .maybeSingle();
  if (pe || !price) return json({ error: 'unknown_product' }, 404);
  if (price.livemode !== (mode === 'live')) return json({ error: 'mode_mismatch' }, 409);

  const body = new URLSearchParams({
    mode: 'payment',
    'line_items[0][price]': price.stripe_price_id,
    'line_items[0][quantity]': '1',
    client_reference_id: u.user.id,
    'metadata[user_id]': u.user.id,
    'metadata[product_code]': product_code,
    success_url: `${siteUrl}/academy/?paiement=merci`,
    cancel_url: `${siteUrl}/academy/?paiement=annule`,
    customer_email: u.user.email ?? '',
  });
  const r = await fetch('https://api.stripe.com/v1/checkout/sessions', {
    method: 'POST',
    headers: { authorization: `Bearer ${stripeKey}`, 'content-type': 'application/x-www-form-urlencoded' },
    body,
  });
  const s = await r.json();
  if (!r.ok) return json({ error: 'stripe' }, 502);

  await admin.from('academy_orders').insert({
    user_id: u.user.id, product_code, stripe_session_id: s.id,
    stripe_price_id: price.stripe_price_id, livemode: mode === 'live', status: 'pending',
  });
  return json({ url: s.url });
});
