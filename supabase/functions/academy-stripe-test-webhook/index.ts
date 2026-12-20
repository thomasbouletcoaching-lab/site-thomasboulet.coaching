import Stripe from "npm:stripe@17.5.0";
import {createClient} from "npm:@supabase/supabase-js@2.49.4";
Deno.serve(async req=>{
if(req.method!=="POST")return new Response("Method",{status:405});
const key=Deno.env.get("STRIPE_TEST_SECRET_KEY")||"", secret=Deno.env.get("STRIPE_TEST_WEBHOOK_SECRET")||"";
if(!/^(sk|rk)_test_/.test(key)||!secret.startsWith("whsec_"))return new Response("Not configured",{status:503});
const stripe=new Stripe(key,{httpClient:Stripe.createFetchHttpClient()});
let event;try{event=await stripe.webhooks.constructEventAsync(await req.text(),req.headers.get("stripe-signature")||"",secret,undefined,Stripe.createSubtleCryptoProvider())}catch{return new Response("Invalid signature",{status:400})}
if(event.livemode)return new Response("Live forbidden",{status:400});
if(event.type==="charge.refunded"){
const charge=event.data.object as Stripe.Charge;
if(!charge.refunded)return new Response("Partial refund requires review",{status:200});
const intent=typeof charge.payment_intent==="string"?charge.payment_intent:charge.payment_intent?.id;
if(!intent)return new Response("No intent",{status:400});
const admin=createClient(Deno.env.get("SUPABASE_URL")!,JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const {error}=await admin.rpc("academy_test_refund",{p_event:event.id,p_intent:intent});
return new Response(error?"Retry":"OK",{status:error?500:200});
}
if(!["checkout.session.completed","checkout.session.async_payment_succeeded"].includes(event.type))return new Response("Ignored");
try{const session=await stripe.checkout.sessions.retrieve(event.data.object.id,{expand:["line_items"]});
if(session.livemode||session.mode!=="payment"||session.payment_status!=="paid")return new Response("Not paid");
const order=session.metadata?.academy_order_id;if(!order)return new Response("Unrelated");
const lines=session.line_items;if(!lines||lines.has_more||lines.data.length!==1||lines.data[0].quantity!==1||!lines.data[0].price)return new Response("Invalid items",{status:400});
const admin=createClient(Deno.env.get("SUPABASE_URL")!,JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const {error}=await admin.rpc("academy_test_complete",{p_intent:typeof session.payment_intent==="string"?session.payment_intent:session.payment_intent?.id||"",p_event:event.id,p_order:order,p_session:session.id,p_amount:session.amount_total,p_currency:session.currency,p_price:lines.data[0].price.id});
if(error)return new Response("Fulfillment failed",{status:500});return new Response("OK");
}catch{return new Response("Retry",{status:500})}
});