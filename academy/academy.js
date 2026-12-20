import {mountLessonTool} from './lesson-tools.js';
import {renderLesson} from './lesson.js';
import {createClient} from './vendor/supabase-js-2.49.4.esm.js';
const fromEmail=['invite','recovery'].includes(new URLSearchParams(location.hash.slice(1)).get('type'));
const db=createClient('https://hmlqgnrlqlxxinktkylx.supabase.co','sb_publishable_oge2FEX1WSJe-vaR7WCjCQ_TSb6nVAf');
const $=id=>document.getElementById(id),u=new URLSearchParams(location.search).get('univers'), universe=['corps','piano','ecclesia'].includes(u)?u:'corps';
const names={corps:'CORPS SOLIDE',piano:'JOUER LIBREMENT',ecclesia:'UNE FOI QUI SE VIT'};
$('brand').textContent=names[universe];document.documentElement.style.setProperty('--accent',{corps:'#b34b13',piano:'#2a5594',ecclesia:'#80601c'}[universe]);$('manifest').href=universe+'.webmanifest';
let user=null, epoch=0, initialized=false;const status=t=>$('status').textContent=t;
function button(label,fn,parent){const b=document.createElement('button');b.type='button';b.textContent=label;b.onclick=fn;parent.append(b);return b}
async function load(session){const next=session?.user??null;if(initialized&&next?.id===user?.id)return;initialized=true;const token=++epoch;user=next;resetAccountView();$('sandbox-orders')?.remove();clearPractice();$('login').hidden=!!user;$('logout').hidden=!user;$('workspace').hidden=!user;for(const id of ['products','modules','lesson'])$(id).replaceChildren();if(!user){status('Connecte-toi pour retrouver tes formations.');return}const {data,error}=await db.from('academy_products').select('id,title').eq('universe',universe);if(token!==epoch)return;if(error){status('Impossible de charger les formations.');return}status(data.length?'Choisis ton parcours.':'Aucun parcours disponible pour ce compte. Si un achat a été confirmé, contacte le support avec sa référence.');for(const p of data)button(p.title,()=>modules(p.id),$('products'));if(next.app_metadata?.academy_test===true)mountTestCheckout();
const admin=await db.rpc('is_academy_admin');
if(user?.id===next.id&&admin.data===true)studioLink.hidden=false;}
async function modules(id){const token=++epoch;status('Chargement du parcours…');$('modules').replaceChildren();$('lesson').replaceChildren();const {data,error}=await db.from('academy_modules').select('id,title,position').eq('product_id',id).order('position');if(token!==epoch)return;if(error){status('Chargement impossible.');return}const p=await db.from('academy_progress').select('lesson_id,status').eq('user_id',user.id);if(token!==epoch)return;const done=new Map((p.data??[]).map(x=>[x.lesson_id,x.status]));let total=0,completed=0;const dashboard=document.createElement('section');dashboard.className='course-dashboard';$('modules').append(dashboard);for(const [mi,m] of data.entries()){const group=document.createElement('details');group.className='module-group';group.open=mi===0;const h=document.createElement('summary');h.textContent='Module '+(mi+1)+' — '+m.title.replace(/^Module\s+\d+\s*[:—–-]?\s*/i,'');group.append(h);$('modules').append(group);const r=await db.from('academy_lessons').select('id,title,position').eq('module_id',m.id).order('position');if(token!==epoch)return;if(r.error){status('Chargement impossible.');return}for(const [li,l] of r.data.entries()){total++;const st=done.get(l.id);if(st==='completed')completed++;const b=button((st==='completed'?'✓ ':st==='practiced'?'◐ ':'○ ')+ (mi+1)+'.'+(li+1)+' — '+l.title,()=>lesson(l.id),group);b.dataset.lesson=l.id;b.dataset.number=(mi+1)+'.'+(li+1);b.classList.add('lesson-nav')}}const title=document.createElement('strong');title.textContent=completed+' / '+total+' leçons terminées';const bar=document.createElement('progress');bar.max=Math.max(total,1);bar.value=completed;bar.setAttribute('aria-label','Progression du parcours');dashboard.append(title,bar);if(p.error)title.textContent='Progression indisponible';status(total?'Choisis une leçon.':'Aucune leçon disponible actuellement.');const resources=await db.from('academy_resources').select('title,object_path,kind').eq('product_id',id).order('title');if(token!==epoch)return;const box=document.createElement('section');$('modules').append(box);const heading=document.createElement('h3');heading.textContent='Bibliothèque du parcours';box.append(heading);if(resources.error||!resources.data?.length){const msg=document.createElement('p');msg.textContent=resources.error?'La bibliothèque est momentanément inaccessible.':'Aucune ressource disponible actuellement.';box.append(msg);return}for(const r of resources.data)button(r.title,async()=>{const t=epoch;const file=await db.storage.from('academy-resources').download(r.object_path);if(t!==epoch)return;if(file.error){status('Ressource indisponible.');return}const url=URL.createObjectURL(file.data);const link=document.createElement('a');link.href=url;link.download=r.object_path.split('/').pop();link.click();setTimeout(()=>URL.revokeObjectURL(url),60000)},box);}
async function lesson(id){const token=++epoch;status('Chargement de la leçon…');const {data,error}=await db.from('academy_lessons').select('id,title,student_content').eq('id',id).single();if(token!==epoch)return;if(error){status('Leçon indisponible.');return}const a=$('lesson');a.replaceChildren();const h=document.createElement('h2');h.textContent=data.title;h.tabIndex=-1;a.append(h);for(const b of $('modules').querySelectorAll('[data-lesson]'))b.dataset.lesson===id?(b.setAttribute('aria-current','step'),b.closest('details').open=true):b.removeAttribute('aria-current');const progress=document.createElement('p');progress.setAttribute('role','status');a.append(progress);const saved=await db.from('academy_progress').select('status').eq('lesson_id',id).eq('user_id',user.id).maybeSingle();if(token!==epoch)return;progress.textContent=saved.data?.status==='completed'?'Déjà terminé':saved.data?.status==='practiced'?'Déjà pratiqué':'À pratiquer';status('Leçon ouverte.');h.focus({preventScroll:true});h.scrollIntoView({block:'start'});if(!renderLesson(a,data.student_content))return;mountLessonTool(a,id);const practiceLink=button('Ouvrir mon atelier de pratique',()=>{$('tools').scrollIntoView({block:'start'});$('tools').focus()},a);practiceLink.className='practice-link';for(const [label,s] of [['Marquer comme pratiqué','practiced'],['Marquer comme terminé','completed']])button(label,async()=>{if(!user||token!==epoch)return;const uid=user.id;for(const b of a.querySelectorAll('.save-progress'))b.disabled=true;const r=await db.from('academy_progress').upsert({user_id:uid,lesson_id:id,status:s,updated_at:new Date().toISOString()});if(token!==epoch||uid!==user?.id)return;for(const b of a.querySelectorAll('.save-progress'))b.disabled=false;status(r.error?'Progression non enregistrée.':'Progression enregistrée.');if(!r.error){progress.textContent=s==='completed'?'Terminé':'Pratiqué';const nav=[...$('modules').querySelectorAll('[data-lesson]')].find(b=>b.dataset.lesson===id);if(nav)nav.textContent=(s==='completed'?'✓ ':'◐ ')+nav.dataset.number+' — '+data.title;const bar=$('modules').querySelector('progress');const title=$('modules').querySelector('.course-dashboard strong');if(bar&&title){bar.value=$('modules').querySelectorAll('.lesson-nav').length? [...$('modules').querySelectorAll('.lesson-nav')].filter(b=>b.textContent.startsWith('✓ ')).length:0;title.textContent=bar.value+' / '+$('modules').querySelectorAll('.lesson-nav').length+' leçons terminées'}}},a).className='save-progress';const nav=[...$('modules').querySelectorAll('[data-lesson]')],idx=nav.findIndex(b=>b.dataset.lesson===id);if(idx>0)button('Leçon précédente',()=>lesson(nav[idx-1].dataset.lesson),a);if(idx>=0&&idx<nav.length-1)button('Leçon suivante',()=>lesson(nav[idx+1].dataset.lesson),a)}
$('login').onsubmit=async e=>{e.preventDefault();if(signup.disabled)return;const b=$('login').querySelector('button');b.disabled=true;status('Connexion…');try{const r=await db.auth.signInWithPassword({email:$('email').value.trim(),password:$('password').value});if(r.error)status('Connexion impossible. Vérifie tes identifiants ou ta connexion.');else await load(r.data.session)}catch{status('Connexion impossible. Vérifie ta connexion.')}finally{$('password').value='';b.disabled=false}};$('logout').onclick=async()=>{const r=await db.auth.signOut({scope:'local'});if(r.error){status('Déconnexion impossible. Réessaie avant de quitter cet appareil.');return}await load(null)};db.auth.onAuthStateChange((_event,session)=>{setTimeout(()=>load(session).catch(()=>status('Données indisponibles. Vérifie ta connexion.')),0)});db.auth.getSession().then(r=>{if(r.error){status('Session indisponible. Connecte-toi à nouveau.');return}return load(r.data.session)}).catch(()=>status('Session indisponible. Vérifie ta connexion.'));
import {mountPractice} from './practice.js';let cleanupPractice;function clearPractice(){cleanupPractice?.();$('practice').replaceChildren();cleanupPractice=mountPractice($('practice'),universe);}
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});

function mountTestCheckout(){
 const box=document.createElement('section');box.id='sandbox-orders';box.className='card';const owner=user.id;const h=document.createElement('h2');h.textContent='Paiement de test';box.append(h);
 const note=document.createElement('p');note.textContent='Environnement de test réservé aux comptes autorisés. Aucun débit réel.';box.append(note);
 const offers=[['reprendre','Reprendre',79],['fonder','Fonder',297],['piano-fondations','Fondations piano',79],['piano-accompagnement','Accompagnement piano',297],['foi-fondements','Fondements',79],['foi-incarner','Incarner',297],['accompagnement-premium','TEMPLE 12 semaines',1200]];
 for(const [id,title,amount] of offers){let orderId=null;button(title+' · '+amount+' € test',async e=>{const b=e.currentTarget;b.disabled=true;try{orderId??=crypto.randomUUID();const {data:session}=await db.auth.getSession();if(session.session?.user?.id!==owner||user?.id!==owner||!box.isConnected)throw Error();const {data,error}=await db.functions.invoke('academy-stripe-test-checkout',{body:{product_id:id,order_id:orderId}});if(error){let detail;try{detail=await error.context?.json()}catch{}if(detail?.status==='expired'&&detail.retry_with_new_order===true){orderId=null;status('Session expirée. Clique de nouveau pour ouvrir un nouveau paiement test.');return}throw Error()}if(data?.status==='complete'||data?.status==='paid'){status('Paiement test en cours de vérification serveur. Aucun accès accordé par cette redirection.');return}if(!data?.url)throw Error();const url=new URL(data.url);if(url.protocol!=='https:'||url.hostname!=='checkout.stripe.com')throw Error();if(user?.id===owner&&box.isConnected)location.assign(url.href)}catch{status('Paiement test indisponible. Réessaie ou contacte le support.')}finally{b.disabled=false}},box)}
 $('workspace').prepend(box);
}

const loginForm=$('login');
const signIn=loginForm.querySelector('button');
const signup=button('Créer mon compte',async()=>{
  if(!loginForm.reportValidity()||signIn.disabled)return;
  signup.disabled=signIn.disabled=true;
  status('Création du compte…');
  try{
    const {data,error}=await db.auth.signUp({email:$('email').value.trim(),password:$('password').value});
    if(error){status('Création impossible. Vérifie ton adresse et ton mot de passe ou contacte le support.');return}
    if(data.session)await load(data.session);
    else status('Si ton inscription est acceptée, confirme ton adresse depuis le message reçu puis connecte-toi ici. Si tu as déjà un compte, connecte-toi directement.');
  }catch{status('Connexion indisponible. Réessaie plus tard.')}
  finally{$('password').value='';signup.disabled=signIn.disabled=false}
},loginForm);
signIn.after(signup);

const studioLink=document.createElement('a');
studioLink.href='./studio/';
studioLink.textContent='Ouvrir mon Studio administrateur';
studioLink.hidden=true;
$('workspace').before(studioLink);
const security=document.createElement('details');
const caption=document.createElement('summary');
caption.textContent='Définir ou modifier mon mot de passe';
security.append(caption);
const change=document.createElement('form');
function passwordInput(label){
 const wrap=document.createElement('label');
 wrap.textContent=label;
 const field=document.createElement('input');
 field.type='password';field.autocomplete='new-password';field.required=true;field.minLength=12;
 wrap.append(field);change.append(wrap);return field;
}
const first=passwordInput('Nouveau mot de passe (12 caractères minimum)');
const again=passwordInput('Confirme ton nouveau mot de passe');
const submit=document.createElement('button');
submit.textContent='Enregistrer le mot de passe';
const feedback=document.createElement('p');feedback.setAttribute('role','status');
change.append(submit,feedback);security.append(change);
security.hidden=true;
$('workspace').before(security);
let promptPassword=fromEmail;
function resetAccountView(){
 studioLink.hidden=true;security.hidden=!user;security.open=!!user&&promptPassword;
 if(user)promptPassword=false;
 change.reset();feedback.textContent='';
}
change.onsubmit=async e=>{
 e.preventDefault();
 if(!user||submit.disabled)return;
 if(first.value!==again.value){feedback.textContent='Les deux mots de passe diffèrent.';return}
 const owner=user.id;submit.disabled=true;
 try{
  const {data,error}=await db.auth.updateUser({password:first.value});
  if(user?.id!==owner)return;
  if(error||data?.user?.id!==owner)throw Error();
  change.reset();feedback.textContent='Mot de passe enregistré. Tu peux te reconnecter avec ce mot de passe.';
 }catch{if(user?.id===owner)feedback.textContent='Modification impossible. Demande un nouveau lien de connexion ou vérifie ton mot de passe.'}
 finally{submit.disabled=false}
};
button('Mot de passe oublié ou à créer',async e=>{
 const email=$('email');
 if(!email.reportValidity())return;
 const control=e.currentTarget;control.disabled=true;
 try{
  const {error}=await db.auth.resetPasswordForEmail(email.value.trim(),{redirectTo:new URL('./',location.href).href});
  if(error)throw Error();
  if(!user)status('Si ton compte existe, ouvre le lien reçu par e-mail puis choisis ton mot de passe dans cet espace.');
 }catch{if(!user)status('Envoi impossible. Attends un moment avant de réessayer ou contacte le support.')}
 finally{control.disabled=false}
},loginForm);
