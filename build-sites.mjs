// node build-sites.mjs <nouveau-dossier>  — chaque sous-dossier est publiable séparément
import {readFileSync as read,writeFileSync as write, mkdirSync as mkdir,cpSync as copy} from 'node:fs'
import {join,dirname,resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
process.chdir(dirname(fileURLToPath(import.meta.url)))
if(!process.argv[2]) throw Error('Indiquer un nouveau dossier de sortie')
const dest=resolve(process.argv[2])
mkdir(dest)
const sites=[
 ['coaching','Corps Solide','diagnostic/corps','Faire mon bilan gratuit','Tu reprends la salle chaque lundi et tu perds le rythme au premier imprévu ?','On choisit une séance que tu peux maintenir même pendant une semaine chargée.','Quel créneau peux-tu vraiment protéger cette semaine ?','#ff995f','#101522','#592912'],
 ['piano','Jouer librement','piano/test','Tester mon niveau','Tu connais les accords, mais tu perds le fil quand le chanteur change de tonalité ?','On repère le geste ou l’exercice d’oreille à travailler sur ton prochain chant.','Quel chant aimerais-tu accompagner sans tutoriel ?','#91c5ff','#081628','#173b75'],
 ['ecclesia','Ecclésia','ressources/guide-biblique','Lire le guide biblique','Tu refermes ta Bible sans savoir comment appliquer ce que tu viens de lire ?','On choisit un passage et une question pour guider ta prochaine lecture.','Quel passage aimerais-tu mieux comprendre ?','#f3cb69','#191410','#503519']
]
const legal=['mentions-legales','confidentialite','cgv']
for(const [id,name,free,cta,problem,action,question,color,night,glow] of sites){
 const root=join(dest,id)
 mkdir(root)
 const banner={coaching:'temple-atmosphere',piano:'univers-piano-couverture',ecclesia:'univers-foi-couverture'}[id]
 for(const width of [640,1100]){
  const asset='assets/img/'+banner+'-'+width+'.webp'
  copy(asset,join(root,asset))
 }
 const put=(path,content)=>{const file=join(root,path);mkdir(dirname(file),{recursive:true});write(file,content)}
 for(const dir of ['css','js','fonts'])copy('assets/'+dir,join(root,'assets',dir),{recursive:true})
 put('assets/js/simulateur.js',read('assets/js/simulateur.js','utf8').replaceAll('../diagnostic/corps/','diagnostic/corps/').replaceAll('../ressources/','ressources/guide-biblique/').replaceAll('"test/"','"piano/test/"'))
 if(id==='piano')put('assets/js/test-piano.js',read('assets/js/test-piano.js','utf8').replace('href="../">La formation','href="../../">La formation'))
 put('assets/css/marque.css',`
 body,body[data-page=appel]{--light:${color};--night:${night};--glow:${glow};font-family:"Instrument Sans",system-ui,sans-serif}
 .call-hero .call-k,.pitch .eyebrow{color:${color}}
 .brand,.legal-links{background:${night};color:white;padding:16px max(5%,calc((100% - 1120px)/2));display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
 .brand a,.legal-links a{color:inherit;text-decoration:none;font:600 15px/1.35 system-ui}
 .brand a:first-child{font-weight:800;letter-spacing:-.04em;font-size:20px}
 .brand a:last-child{border:1px solid ${color};border-radius:12px;padding:12px 16px;color:${color}}
 .brand a:hover,.legal-links a:hover{text-decoration:underline}
 .legal-links{justify-content:center;gap:20px;padding-block:36px 100px}
 .spot{text-align:center;background:${night};color:white;padding:54px 22px}
 .spot h2,.spot p{max-width:48ch;margin:0 auto 20px}
 .spot h2{max-width:26ch}
 .spot a{display:inline-block;background:${color};color:#111827!important;padding:16px 24px;border-radius:14px;text-decoration:none;font-weight:700}
 .spot video{max-width:100%;width:770px;border-radius:18px}
 .spot[hidden]{display:none}
 @media(max-width:480px){.brand a:first-child{font-size:17px}.brand a:last-child{font-size:14px;padding:12px}}
 `)
 for(const route of [id,free,'appel',...legal,...(id==='piano'?['ressources/placement-piano']:[])]){
 const home=route===id, call=route==='appel', level=route.split('/').length
 const up=home?'':'../'.repeat(level),prefix='../'.repeat(level)
 let html=read(route+'/index.html','utf8')
 const link=call?up+free+'/':up+'appel/'
 const header=`<header class="brand"><a href="${up||'./'}">${name}</a><a href="${link}">${call?cta:'Appel gratuit'}</a></header>`
 const footer='<footer class="legal-links">'+legal.map((l,i)=>`<a href="${up+l}/">${['Mentions légales','Confidentialité','CGV'][i]}</a>`).join('')+'</footer>'
 html=html.replace(/<header[\s\S]*?(?=<main)/,header+'\n').replace(/<footer[\s\S]*?<\/footer>/,footer)
 .replace(/<link rel="canonical"[^>]*>|<meta property="og:(?:url|image[^"]*)"[^>]*>/g,'')
 .replace('</head>',`<link rel="stylesheet" href="${up}assets/css/marque.css"></head>`)
 .replaceAll(prefix+'assets/',up+'assets/')
 .replaceAll('href="'+prefix+id+'/"','href="'+(up||'./')+'"')
 .replace(/<a [^>]*href="(?:\.\.\/)+mon-histoire\/"[^>]*>.*?<\/a>/g,'')
 .replace(/<a [^>]*href="(?:\.\.\/)+ressources\/(?:\?[^"]*)?"[^>]*>.*?<\/a>/g,`<a class="xcta" href="${up+free}/">${cta}</a>`)
 if(home){
 html=html.replace(/href="\.\.\/(diagnostic|ressources|appel|confidentialite)\//g,'href="$1/')
 .replaceAll('href="bilan/"','href="appel/"').replaceAll('30 minutes offertes','15 minutes offertes').replaceAll('30 min →','15 min →')
 .replace('class="pitch"','class="pitch"').replace('</section>',`</section><section class="spot" data-vsl="${id}" hidden><video controls playsinline preload="none" aria-label="Présentation de ${name}"></video></section>`)
 .replace('</main>',`<section class="spot"><h2>${problem}</h2><p>${action}</p><a href="appel/">Réserver mon appel gratuit · 15 min →</a></section></main>`)
 }
 if(call)html=html.replace('Appel découverte avec Thomas Boulet',name+' · Thomas Boulet').replace('Dis-moi ce que tu veux changer et ce que tu as déjà essayé. Je te recommande une action adaptée à ta semaine, même si tu peux la faire seul.',action).replace(/<details><summary>Dois-je déjà savoir.*?<\/details>/,`<details><summary>Comment préparer mon appel ?</summary><p>${question} Réfléchis à cette question avant qu’on se parle.</p></details>`).replace('<title>','<title>'+name+' · ')
 if(home)html=html.replaceAll('href="test/"','href="piano/test/"')
 if(route==='piano/test')html=html.replace('href="../"','href="../../"')
 for(const [,asset] of html.matchAll(/assets\/(img\/[\w.-]+)/g))copy('assets/'+asset,join(root,'assets',asset))
 put(home?'index.html':route+'/index.html',html)
 }
}
