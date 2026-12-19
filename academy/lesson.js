export function renderLesson(root,content){
const add=(tag,t,p=root)=>{const e=document.createElement(tag);e.textContent=t;p.append(e);return e};
if(!content||typeof content.student_text!=='string'||!content.student_text.trim()){add('p','Édition élève en préparation.');return false}
const clean=t=>t.replace(/<\/?b>/g,'').replace(/<br\s*\/?>/gi,'\n');
for(const line of clean(content.student_text).split('\n')){if(!line.trim())continue;const h=line.match(/^#{1,6}\s+(.+)/);add(h?'h3':'p',h?h[1]:line)}
for(const [title,key] of [['À toi de pratiquer','exercises'],['Correction expliquée','corrections'],['À retenir','memo'],['Si tu bloques','remediation'],['Critères de réussite','criteria']]){const items=content[key];if(!Array.isArray(items)||!items.length)continue;const box=add('details','');box.className='lesson-section';if(key==='exercises')box.open=true;add('summary',title,box);for(const item of items)if(typeof item==='string')for(const line of clean(item).split('\n'))if(line.trim())add('p',line,box)}
const label=add('label','Mon brouillon personnel (non sauvegardé)');const notes=add('textarea','',label);notes.rows=5;const b=add('button','Effacer le brouillon');b.type='button';b.onclick=()=>{notes.value=''};
return true}
