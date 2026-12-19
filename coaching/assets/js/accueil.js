const el = id => document.getElementById(id)
const tips = {
  charges: el('tip').textContent,
  temps: 'Repère ton créneau le plus fragile et prépare une version de 25 minutes. Estime avec le simulateur le temps que tu pourrais préserver.',
  plan: 'Garde les mêmes exercices principaux pendant quatre semaines. Compare tes premières et dernières séries avant de changer de programme.',
  repas: 'Choisis un dîner que tu sais préparer rapidement. Note les ingrédients sur ta prochaine liste de courses et prévois une portion pour le lendemain.'
}
function advice() {
  el('tip').textContent = tips[document.querySelector('[name=frein]:checked').value]
}
el('xp-checks').addEventListener('change', advice)
function hours(minutes) {
  const rest = minutes % 60
  if (minutes < 60) return minutes + ' min'
  return Math.floor(minutes / 60) + ' h' + (rest ? ' ' + String(rest).padStart(2, '0') : '')
}
function update() {
  const total = 4 * Number(el('planned').value)
  el('missed').max = total
  const lost = Number(el('missed').value)
  const count = total - lost
  const mins = Number(el('duration').value)
  el('n1').textContent = total / 4
  el('n2').textContent = mins + ' min'
  el('n3').textContent = lost
  el('done').textContent = count + ' / ' + total
  el('rate').textContent = Math.round(count / total * 100) + ' %'
  el('xp-total').textContent = hours(count * mins)
  el('extra').textContent = hours(lost * Math.min(25, mins))
}
el('cout').addEventListener('input', update)
el('cout').addEventListener('reset', () => setTimeout(update, 0))
window.addEventListener('pageshow', () => { advice(); update() })
