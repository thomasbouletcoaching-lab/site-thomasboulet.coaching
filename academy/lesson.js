export function renderLesson(root,content){
const add=(tag,t,p=root)=>{const e=document.createElement(tag);e.textContent=t;p.append(e);return e};
if(!content||typeof content.student_text!=='string'||!content.student_text.trim()){add('p','Édition élève en préparation.');return false}
const clean=t=>t.replace(/<\/?b>/g,'').replace(/<br\s*\/?>/gi,'\n');
function blocks(parent,value){
 const doc=parent.ownerDocument;
 const lines=clean(value).split('\n').map(l=>l.trim());
 const cells=l=>l.slice(1,-1).split('|').map(v=>v.trim());
 const row=l=>l?.startsWith('|')&&l.endsWith('|');
 for(let i=0;i<lines.length;i++){
  const l=lines[i];if(!l)continue;
  if(row(l)&&row(lines[i+1])&&cells(lines[i+1]).every(c=>/^:?-{3,}:?$/.test(c))){
   const table=doc.createElement('table');
   table.style.cssText='width:100%;border-collapse:collapse;overflow-wrap:anywhere;font-size:0.93em;margin:1em 0';
   const header=cells(l);
   function putRow(group,fields,head=false){
    const tr=group.insertRow();tr.style.breakInside='avoid';
    for(const text of fields){
     const cell=doc.createElement(head?'th':'td');if(head)cell.scope='col';
     cell.textContent=text;cell.style.cssText='border:1px solid #999;padding:0.45em;text-align:left;vertical-align:top';
     tr.append(cell);
    }
   }
   putRow(table.createTHead(),header,true);const body=table.createTBody();i++;
   while(row(lines[i+1])&&cells(lines[i+1]).length===header.length)putRow(body,cells(lines[++i]));
   parent.append(table);continue;
  }
  const h=l.match(/^#{1,6}\s+(.+)/);
  const el=doc.createElement(h?'h3':'p');el.textContent=h?h[1]:l;parent.append(el);
 }
}
blocks(root,content.student_text);
for(const [title,key] of [['À toi de pratiquer','exercises'],['Correction expliquée','corrections'],['À retenir','memo'],['Si tu bloques','remediation'],['Critères de réussite','criteria']]){const items=content[key];if(!Array.isArray(items)||!items.length)continue;const box=add('details','');box.className='lesson-section';if(key==='exercises')box.open=true;add('summary',title,box);for(const item of items)if(typeof item==='string')blocks(box,item)}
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
   blocks(doc.body,item);if(key==='exercises')line('p','Ma réponse').className='answer';
  }
 }
 page.focus();page.print();
};
return true}
