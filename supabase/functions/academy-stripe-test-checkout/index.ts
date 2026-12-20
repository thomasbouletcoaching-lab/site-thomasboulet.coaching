import Stripe from "npm:stripe@17.5.0";
import {createClient} from "npm:@supabase/supabase-js@2.49.4";
const handler=async(req:Request)=>{
if(req.method!=="POST")return new Response("Method",{status:405});
const key=Deno.env.get("STRIPE_TEST_SECRET_KEY")||"";
const returnUrl=Deno.env.get("ACADEMY_TEST_RETURN_URL")||"";
if(!/^(sk|rk)_test_/.test(key)||!returnUrl.startsWith("https://"))return new Response("Not configured",{status:503});
const token=req.headers.get("Authorization")?.replace(/^Bearer /,"");if(!token)return new Response("Unauthorized",{status:401});
try{const admin=createClient(Deno.env.get("SUPABASE_URL")!,JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS")||"{}").default||Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
const {data:{user},error:authError}=await admin.auth.getUser(token);if(authError||!user||user.is_anonymous||user.app_metadata?.academy_test!==true)return new Response("Forbidden",{status:403});
const {product_id,order_id}=await req.json();if(typeof order_id!=="string"||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(order_id))return new Response("Invalid request",{status:400});
const {data:p,error:pe}=await admin.from("academy_test_prices").select("*").eq("product_id",product_id).single();if(pe||!p)return new Response("Unknown product",{status:400});
const {error:ie}=await admin.from("academy_test_orders").upsert({id:order_id,user_id:user.id,product_id,amount:p.amount,currency:p.currency},{onConflict:"id",ignoreDuplicates:true});if(ie)throw ie;
const {data:o,error:oe}=await admin.from("academy_test_orders").select("*").eq("id",order_id).eq("user_id",user.id).single();if(oe||!o||o.product_id!==product_id||o.amount!==p.amount)return new Response("Mismatch",{status:409});
const stripe=new Stripe(key,{httpClient:Stripe.createFetchHttpClient()});
if(o.status!=="pending")return Response.json({status:o.status});
const session=o.stripe_session_id?await stripe.checkout.sessions.retrieve(o.stripe_session_id):await stripe.checkout.sessions.create({mode:"payment",line_items:[{price:p.stripe_price_id,quantity:1}],success_url:returnUrl,cancel_url:returnUrl,metadata:{academy_order_id:o.id},client_reference_id:o.id},{idempotencyKey:"academy-test-"+o.id});
if(session.livemode)return new Response("Forbidden",{status:403});
if(session.status==="expired")return Response.json({status:"expired",retry_with_new_order:true},{status:409});
if(session.status==="complete")return Response.json({status:"complete",await_server_confirmation:true});
if(session.status!=="open"||!session.url)return Response.json({status:"unavailable"},{status:409});
const {error:ue}=await admin.from("academy_test_orders").update({stripe_session_id:session.id}).eq("id",o.id).eq("user_id",user.id);if(ue)throw ue;
return Response.json({url:session.url,status:session.status});
}catch{return new Response("Retry",{status:500})}
};
Deno.serve(async req=>{const origin=req.headers.get('origin');const cors={'Access-Control-Allow-Origin':'https://thomasbouletcoaching-lab.github.io','Access-Control-Allow-Headers':'authorization, apikey, content-type, x-client-info','Access-Control-Allow-Methods':'POST, OPTIONS','Vary':'Origin'};if(origin&&origin!=='https://thomasbouletcoaching-lab.github.io')return new Response('Forbidden',{status:403});if(req.method==='OPTIONS')return new Response(null,{status:204,headers:cors});const res=await handler(req);const headers=new Headers(res.headers);for(const [k,v] of Object.entries(cors))headers.set(k,v);return new Response(res.body,{status:res.status,headers})});