const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('diagnostic/corps/index.html','utf8');
let values={}, listeners={},nodes={};
class Node {constructor(){this.children=[];this.hidden=true;this.value='';this.textContent=''}append(...x){this.children.push(...x)}replaceChildren(){this.children=[]}scrollIntoView(){}addEventListener(e,cb){listeners[e]=cb}}
const f=new Node(),r=new Node(),d=new Node(),field=new Node();const doc={querySelector:s=>({'#bilan':f,'#resultats':r,'#rep':d}[s]),querySelectorAll:s=>[field],createElement:()=>new Node()};const FormData=class{get(n){return values[n]??''}};
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:doc,FormData});
const submit=()=>listeners.submit({preventDefault(){}});
for(let i=1;i<=12;i++)values['q'+i]='4';submit();assert.equal(r.hidden,false);assert.equal(d.children.length,12);assert.equal(d.children[1].textContent,'8 / 8');
values.q1='0';values.q2='1';values.q3='';submit();assert.equal(d.children[1].textContent,'1 / 8');assert.equal(d.children[3].textContent,'Non renseigné');assert.equal(d.children[11].textContent,'8 / 8');
field.value='privé';listeners.reset();assert.equal(r.hidden,true);assert.equal(field.value,'');assert.equal(d.children.length,0);assert(!html.match(/fetch\(|localStorage|sessionStorage|name="email"/));
for(const [p,needle] of [['jesus/index.html','Luc 15'],['ressources/guide-biblique/index.html','Jacques 1'],['ressources/placement-piano/index.html','Corrigé']])assert(fs.readFileSync(p,'utf8').includes(needle),p);
const academy=fs.readFileSync('academy/academy.js','utf8');const sw=fs.readFileSync('academy/sw.js','utf8');
assert(!academy.includes('innerHTML'));assert(sw.includes('u.origin!==self.location.origin'));assert(!sw.includes('student_content'));
const js=fs.readFileSync('assets/js/site.js','utf8');assert(js.includes('Lire sans inscription'));assert(js.includes('if (!body.consent_tel) body.telephone = ""'));
const piano=fs.readFileSync('assets/js/test-piano.js','utf8');assert(!piano.includes('setItem("tb_test_piano"'));
console.log('PASS TEMPLE : 12 questions, 6 résultats, 8/8, 1/8, question passée, effacement des réponses, aucune collecte; 3 ressources lisibles; garde-fous statiques academy + ressources + piano.');
