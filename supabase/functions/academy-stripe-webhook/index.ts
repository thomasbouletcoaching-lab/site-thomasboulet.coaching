// Webhook Stripe : signature vérifiée, idempotent, droits accordés seulement après paiement confirmé.
import { createClient } from 'npm:@supabase/supabase-js@2.49.4';

const enc = new TextEncoder();

async function verify(payload: string, header: string, secret: string, toleranceSec = 300): Promise<boolean> {
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]));
  const t = Number(parts['t']);
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || sigs.length === 0) return false;
  if (Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const key = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  const mac = await crypto.subtle.sign('HMAC', key, enc.encode(`${t}.${payload}`));
  const hex = [...new Uint8Array(mac)].map((b) => b.toString(16).padStart(2, '0')).join('');
  return sigs.some((s) => s.length === hex.length && s === hex);
}

Deno.serve(async (req) => {
  if (req.method !== 'POST') return new Response('method', { status: 405 });
  const secret = Deno.env.get('STRIPE_WEBHOOK_SECRET')!;
  const mode = Deno.env.get('STRIPE_MODE') ?? 'test';
  const payload = await req.text();
  const sig = req.headers.get('stripe-signature') ?? '';
  if (!(await verify(payload, sig, secret))) return new Response('bad signature', { status: 400 });

  const event = JSON.parse(payload);
  if (event.livemode !== (mode === 'live')) return new Response('mode mismatch', { status: 200 });

  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  // Idempotence : un événement déjà traité ne rejoue rien.
  const { error: dup } = await admin.from('academy_stripe_events').insert({ event_id: event.id, event_type: event.type });
  if (dup) return new Response('already processed', { status: 200 });

  if (event.type === 'checkout.session.completed') {
    const s = event.data.object;
    if (s.payment_status !== 'paid') return new Response('not paid', { status: 200 });
    const { data: order } = await admin.from('academy_orders').select('*').eq('stripe_session_id', s.id).maybeSingle();
    if (!order) return new Response('unknown order', { status: 200 });
    if (s.metadata?.user_id !== order.user_id || s.metadata?.product_code !== order.product_code) {
      return new Response('metadata mismatch', { status: 200 });
    }
    await admin.from('academy_orders').update({ status: 'paid', paid_at: new Date().toISOString(), amount_total: s.amount_total, currency: s.currency, stripe_payment_intent: s.payment_intent }).eq('id', order.id);
    // Attribution des droits : fonction à définir par ChatGPT sur le schéma existant des droits.
    const { error } = await admin.rpc('academy_apply_paid_order', { p_order_id: order.id });
    if (error) return new Response('grant failed', { status: 500 });
  }

  if (event.type === 'charge.refunded' || event.type === 'checkout.session.async_payment_failed') {
    // Remboursement ou échec : on retire les droits via la même fonction de révocation.
    const pi = event.data.object.payment_intent ?? event.data.object.id;
    const { data: order } = await admin.from('academy_orders').select('id').eq('stripe_payment_intent', pi).maybeSingle();
    if (order) {
      await admin.from('academy_orders').update({ status: event.type === 'charge.refunded' ? 'refunded' : 'failed' }).eq('id', order.id);
      await admin.rpc('academy_revoke_order', { p_order_id: order.id });
    }
  }
  return new Response('ok', { status: 200 });
});
