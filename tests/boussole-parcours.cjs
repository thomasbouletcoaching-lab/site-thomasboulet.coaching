// Recette navigateur du bilan : node tests/boussole-parcours.cjs [a|skip|safety] [largeur] (serveur local sur :8080, dossier parent du dépôt)
const { chromium } = require('playwright');
const scen = process.argv[2]||'a', W=+(process.argv[3]||390);
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:W,height:844},isMobile:W<800,hasTouch:W<800});
const errs=[];p.on('pageerror',e=>errs.push(e.message));p.on('response',r=>{if(r.status()>=400)errs.push(r.status()+' '+r.url())});
await p.goto('http://localhost:8080/site-thomasboulet.coaching/coaching/diagnostic/boussole/',{waitUntil:'networkidle'});
if(scen==='a') await p.screenshot({path:`/tmp/b-welcome-${W}.png`,fullPage:true});
await p.click('button.start');
let n=0, maxSW=0, transitions=0;
for(let guard=0;guard<80;guard++){
  maxSW=Math.max(maxSW,await p.evaluate(()=>document.documentElement.scrollWidth));
  if(await p.locator('.results').count()) break;
  if(await p.locator('.transition').count()){ transitions++; if(scen==='a'&&transitions===2){await p.waitForTimeout(400); await p.screenshot({path:`/tmp/b-trans-${W}.png`}); } await p.click('.transition .primary'); continue;}
  n++;
  const opts=p.locator('.option'); const k=await opts.count();
  if(scen==='skip'){ await p.click('text=Passer cette question'); continue;}
  if(n===1){ await p.click('.nav .primary'); const e=await p.locator('.error').innerText(); if(!e) errs.push('pas de message erreur'); }
  const idx = scen==='a' ? (n%k) : (scen==='safety' ? (k-1) : 0);
  await opts.nth(idx).click();
  if(scen==='safety' && (await p.locator('legend').innerText()).startsWith('Quelles situations')) { await opts.nth(16).click(); await opts.nth(9).click(); }
  if(scen==='a'&&n===5) await p.screenshot({path:`/tmp/b-q-${W}.png`});
  await p.click('.nav .primary');
}
await p.waitForTimeout(1200);
const res=await p.evaluate(()=>({h:document.querySelector('h1')?.textContent,prio:[...document.querySelectorAll('.prio h3')].map(e=>e.textContent),safety:!!document.querySelector('.safety'),offer:!!document.querySelector('.offer'),missing:[...document.querySelectorAll('.missing')].map(e=>e.textContent.slice(0,60)),axes:[...document.querySelectorAll('.axe .val')].map(e=>e.textContent),sw:document.documentElement.scrollWidth}));
console.log(scen,W,'questions',n,'transitions',transitions,'maxSW',maxSW,JSON.stringify(res),errs.join('|'));
await p.screenshot({path:`/tmp/b-res-${scen}-${W}.png`,fullPage:true});
// synthèse
await p.click('text=Préparer ma synthèse'); const t=await p.locator('#coach-preview textarea').inputValue(); console.log('synthèse lignes',t.split('\n').length, /Q22|repos/i.test(t)?'(contient repos?)':'');
await b.close();})();
