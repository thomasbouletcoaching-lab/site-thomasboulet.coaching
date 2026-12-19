export function mountLessonTool(root,id){
const el=(tag,t,p)=>{const e=document.createElement(tag);e.textContent=t;p.append(e);return e};
const panel=el('section','',root);panel.className='lesson-tool';el('h3','Application immédiate',panel);
const output=el('p','',panel);output.setAttribute('role','status');
const input=(label,type='text',value='')=>{const l=el('label',label,panel),i=el('input','',l);i.type=type;i.value=value;return i};
const action=(t,fn)=>{const b=el('button',t,panel);b.type='button';b.onclick=fn;return b};
if(id.startsWith('piano-')){
const notes=['Do','Do♯','Ré','Mi♭','Mi','Fa','Fa♯','Sol','La♭','La','Si♭','Si'];const l=el('label','Tonalité de travail',panel),sel=el('select','',l);notes.forEach((n,i)=>{const o=el('option',n,sel);o.value=i});
const bpm=input('Tempo de pratique','number','60');bpm.min=30;bpm.max=220;
const pattern=id.startsWith('piano-1.1')?[0,2,4,5,7]:id.startsWith('piano-1.2')?[0,12]:id.startsWith('piano-1.3')?[0,2,4,5,7,9,11,12]:id.startsWith('piano-1.4')?[0,4,7]:[0,7,9,5];
let ctx;action('Écouter le motif original',async()=>{if(!bpm.checkValidity()||!bpm.value)return;try{ctx??=new AudioContext();await ctx.resume();const step=60/+bpm.value;pattern.forEach((v,i)=>{const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime+.05+i*step;o.frequency.value=440*2**((60+ +sel.value+v-69)/12);g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.001,t+step*.8);o.connect(g).connect(ctx.destination);o.start(t);o.stop(t+step*.8)});output.textContent='Motif : '+pattern.map(v=>notes[(+sel.value+v)%12]).join(' – ')+' · noms enharmoniques simplifiés.'}catch{output.textContent='Audio indisponible sur cet appareil.'}});el('p','Exercice complémentaire : reproduis le motif, puis change de tonalité. Il ne remplace pas la dictée évaluée.',panel);
}else if(id.startsWith('foi-')){
const ref=input('Référence biblique');const obs=input('Observation du texte'),interp=input('Interprétation dans son contexte'),app=input('Application proportionnée');action('Vérifier ma fiche',()=>{output.textContent=[ref,obs,interp,app].every(i=>i.value.trim())?'Les quatre champs sont renseignés. Compare maintenant au corrigé et vérifie le contexte : ceci ne valide pas ton interprétation.':'Complète les champs manquants.'});action('Effacer',()=>{[ref,obs,interp,app].forEach(i=>i.value='');output.textContent=''});el('p','Brouillon local temporaire, non transmis. Aucun score de foi.',panel);
}else{
const plan=input('Action prévue'),fallback=input('Version minimale réaliste'),when=input('Créneau prévu');action('Vérifier mon plan',()=>{output.textContent=[plan,fallback,when].every(i=>i.value.trim())?'Plan renseigné. Vérifie sa faisabilité et les critères de la leçon.':'Précise une action, un créneau et une alternative.'});el('p','Ne compense pas une séance manquée par une charge excessive. En cas de douleur, adapte ou demande un avis qualifié.',panel);
}
}