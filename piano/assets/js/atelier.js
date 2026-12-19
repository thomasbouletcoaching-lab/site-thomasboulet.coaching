const $ = id => document.getElementById(id)
const names = 'Do Ré♭ Ré Mi♭ Mi Fa Fa♯ Sol La♭ La Si♭ Si'.split(' ')
const scales = [
 'Do Ré Mi Fa Sol La Si','Ré♭ Mi♭ Fa Sol♭ La♭ Si♭ Do','Ré Mi Fa♯ Sol La Si Do♯',
 'Mi♭ Fa Sol La♭ Si♭ Do Ré','Mi Fa♯ Sol♯ La Si Do♯ Ré♯','Fa Sol La Si♭ Do Ré Mi',
 'Fa♯ Sol♯ La♯ Si Do♯ Ré♯ Mi♯','Sol La Si Do Ré Mi Fa♯','La♭ Si♭ Do Ré♭ Mi♭ Fa Sol',
 'La Si Do♯ Ré Mi Fa♯ Sol♯','Si♭ Do Ré Mi♭ Fa Sol La','Si Do♯ Ré♯ Mi Fa♯ Sol♯ La♯'
]
const degrees = [0,4,5,3]
const offsets = [0,2,4,5,7,9,11]
let ctx, timer, bus, current = 0
function audio() {
 try {
  ctx ??= new (window.AudioContext || window.webkitAudioContext)()
  if (ctx.state !== 'running') ctx.resume()
  return true
 } catch {
  $('status').textContent = 'Son indisponible. Tu peux suivre les notes sur le clavier.'
  return false
 }
}
function sound(notes) {
 if (!audio()) return
 bus?.disconnect()
 bus = ctx.createGain()
 bus.connect(ctx.destination)
 const t = ctx.currentTime
 for (const n of notes) {
  const osc = ctx.createOscillator(), gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.value = 440 * 2 ** ((n - 9) / 12)
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(0.13,t+0.016)
  gain.gain.exponentialRampToValueAtTime(0.0001,t+2)
  osc.connect(gain).connect(bus)
  osc.start(t)
  osc.stop(t+2)
 }
}
function stop() {
 clearTimeout(timer)
 bus?.disconnect()
 $('play').textContent = 'Écouter la grille'
 $('status').textContent = '4 temps par accord · Son activé au toucher'
}
function selectChord(i, listen=true) {
 current = i
 const degree = degrees[i], key = +$('key').value
 const root = (key + offsets[degree]) % 12
 const notes = [root, root + (degree===5 ? 3 : 4), root+7]
 $('notes').textContent = [0,2,4].map(d=>scales[key].split(' ')[(degree+d)%7]).join(' · ')
 Array.from($('keys').children).forEach((el,n)=>el.classList.toggle('lit',notes.includes(n)))
 Array.from($('chords').children).forEach((el,j)=>el.setAttribute('aria-pressed',j===i))
 if (listen) sound(notes)
}
names.forEach((name,i)=>$('key').add(new Option(name,i)))
function transpose() {
 stop()
 const scale = scales[+$('key').value].split(' ')
 $('chords').replaceChildren()
 degrees.forEach((d,i)=>{
  const button = document.createElement('button')
  button.innerHTML = '<span>'+['I','V','vi','IV'][i]+'</span>'+scale[d]+(d===5?'m':'')
  button.onclick = ()=>{stop(); selectChord(i)}
  $('chords').append(button)
 })
 selectChord(current,false)
}
let white = 0
for(let n=0;n<24;n++) {
 const button = document.createElement('button')
 const black = !offsets.includes(n%12)
 button.classList.toggle('black',black)
 button.style.left = (white-(black?0.31:0))*100/14+'%'
 button.style.width = (black?0.62:1)*100/14+'%'
 button.setAttribute('aria-label',names[n%12]+' octave '+(4+Math.floor(n/12)))
 button.onclick = ()=>{stop();sound([n])}
 $('keys').append(button)
 if(!black) white++
}
$('key').onchange = transpose
$('tempo').oninput = ()=>{$('speed').textContent = $('tempo').value+' BPM'}
$('show').onclick = ()=>{
 const hidden = $('notes').hidden = !$('notes').hidden
 $('show').setAttribute('aria-expanded',!hidden)
 $('show').textContent = hidden?'Révéler les notes':'Masquer les notes'
}
$('play').onclick = ()=>{
 if ($('play').textContent==='Arrêter') return stop()
 if (!audio()) return
 $('play').textContent='Arrêter'
 function beat(i) {
  if(i===16) return stop()
  if(i%4===0) selectChord(i/4)
  $('status').textContent='Accord '+(1+Math.floor(i/4))+' sur 4 · Temps '+(1+i%4)
  timer=setTimeout(()=>beat(i+1),60000/+$('tempo').value)
 }
 beat(0)
}
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
transpose()

const questions = [
 ['Retrouves-tu tous les do sans repère écrit ?', 'Fondations','Cherche les groupes de deux touches noires. Joue la touche blanche juste à gauche de chacun, puis refais le trajet les yeux sur le clavier.'],
 ['Peux-tu jouer Do, Sol, La mineur et Fa de mémoire ?', 'Fondations','Révèle les notes de Do et de Sol. Alterne ces accords trois fois, puis masque les notes et recommence.'],
 ['Peux-tu changer d’accord tous les quatre temps sans ralentir ?', 'Accompagnement','Règle le tempo à 60 BPM. Joue seulement les basses sur le premier temps, puis ajoute les accords à droite.'],
 ['Retrouves-tu les basses d’un refrain à l’oreille ?', 'Oreille','Écoute la grille sans regarder. Chante la première note de chaque accord, puis vérifie au clavier.'],
 ['Sais-tu rejouer une grille en sol quand tu l’as apprise en do ?', 'Oreille','Pars de sol et cherche les degrés I, V, vi et IV. Vérifie en sélectionnant Sol dans l’atelier.']
]
const answers = []
function quiz(focus=true) {
 const i=answers.length, q=$('quiz')
 const first=answers.indexOf(false)
 const result=questions[first] || ['', 'Enrichissement','Joue la grille une fois en accords tenus et une fois en arpèges. Enregistre les deux versions et compare la régularité.']
 q.innerHTML = i<5 ?
  '<div class="tag">Question '+(i+1)+' / 5</div><progress max="5" value="'+i+'"></progress><h3 tabindex="-1">'+questions[i][0]+'</h3><button id="yes">Oui, seul</button><button id="no">Pas encore</button>' :
  '<div class="tag">Ton point de départ</div><h3 tabindex="-1">'+result[1]+'</h3><p>'+result[2]+'</p><p><a href="#pratique">Revenir au clavier ↑</a></p>'
 if(i<5) {
  $('yes').onclick=()=>{answers.push(true);quiz()}
  $('no').onclick=()=>{answers.push(false);quiz()}
 }
 if(i){
  const back=document.createElement('button')
  back.textContent=i===5?'Recommencer':'Question précédente'
  back.onclick=()=>{answers.length=i===5?0:i-1;quiz()}
  q.append(back)
 }
 if(focus) q.querySelector('h3').focus()
}
quiz(false)
