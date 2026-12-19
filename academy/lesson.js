export function renderLesson(root,content){
const add=(tag,t,p=root)=>{const e=document.createElement(tag);e.textContent=t;p.append(e);return e};
if(!content||typeof content.student_text!=='string'||!content.student_text.trim()){add('p','Édition élève en préparation.');return false}
const clean=t=>t.replace(/<\/?b>/g,'').replace(/<br\s*\/?>/gi,'\n');
for(const line of clean(content.student_text).split('\n')){if(!line.trim())continue;const h=line.match(/^#{1,6}\s+(.+)/);add(h?'h3':'p',h?h[1]:line)}
for(const [title,key] of [['À toi de pratiquer','exercises'],['Correction expliquée','corrections'],['À retenir','memo'],['Si tu bloques','remediation'],['Critères de réussite','criteria']]){const items=content[key];if(!Array.isArray(items)||!items.length)continue;const box=add('details','');box.className='lesson-section';if(key==='exercises')box.open=true;add('summary',title,box);for(const item of items)if(typeof item==='string')for(const line of clean(item).split('\n'))if(line.trim())add('p',line,box)}
const label=add('label','Mon brouillon personnel (non sauvegardé)');const notes=add('textarea','',label);notes.rows=5;const b=add('button','Effacer le brouillon');b.type='button';b.onclick=()=>{notes.value=''};
const print=add('button','Imprimer ma fiche ou enregistrer en PDF');print.type='button';
print.onclick=()=>{
 const page=window.open('','_blank');
 if(!page){add('p','Autorise les fenêtres de ce site pour imprimer ta fiche.');return}
 page.opener=null;
 const doc=page.document;
 const title=root.querySelector('h2')?.textContent||'Ma leçon';
 doc.title=title;doc.documentElement.lang='fr';
 const style=doc.createElement('style');
 style.textContent='@page{margin:18mm}body{max-width:740px;margin:auto;font:11pt/1.5 system-ui;color:#172237;padding:12px}h1,h2{break-after:avoid;line-height:1.2}h2{font-size:15pt;border-top:2px solid #aa5020;padding-top:12px;margin-top:24px}p{white-space:pre-wrap;overflow-wrap:anywhere}.answer{border-bottom:1px solid #aaa;min-height:75px}.key{break-before:page}@media print{button{display:none}}';
 doc.head.append(style);
 function line(tag,txt){const el=doc.createElement(tag);el.textContent=txt;doc.body.append(el);return el}
 line('button','Imprimer / PDF').onclick=()=>page.print();
 line('p','THOMAS BOULET   /   FICHE DE PRATIQUE');
 line('h1',title);
 line('p','Date __________________    Prochaine révision __________________');
 for(const [key,name] of [['memo','À retenir'],['exercises','À toi de pratiquer'],['criteria','Vérifie ton travail'],['corrections','Corrigés'],['remediation','Pour retravailler cette leçon']]){
  if(!Array.isArray(content[key]))continue;
  if(key==='criteria')line('p',notes.value||'Mes observations').className='answer';
  const heading=line('h2',name);if(key==='corrections')heading.className='key';
  for(const item of content[key])if(typeof item==='string'){
   line('p',clean(item));if(key==='exercises')line('p','Ma réponse').className='answer';
  }
 }
 page.focus();page.print();
};
return true}
