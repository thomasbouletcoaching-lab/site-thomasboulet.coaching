const steps = [...document.querySelectorAll('.step')]
const buttons = [...document.querySelectorAll('.tabs button')]
const next = document.querySelector('#next')
let index = 0

function display(i, focus = false) {
  index = i
  steps.forEach((step, n) => {
    step.hidden = n !== i
    buttons[n].setAttribute('aria-pressed', n === i)
  })
  next.textContent = ['Comprendre le passage', 'Choisir une action', 'Voir le guide gratuit'][i]
  if (focus) buttons[i].focus()
}

buttons.forEach((button, i) => button.onclick = () => display(i))
next.onclick = () => {
  if (index === 2) location.assign('ressources/guide-biblique/')
  else display(index + 1, true)
}
document.querySelector('#erase').onclick = () => {
  if (!confirm('Effacer les notes des trois questions ?')) return
  document.querySelectorAll('#atelier textarea').forEach(field => { field.value = '' })
  document.querySelectorAll('#atelier details').forEach(detail => { detail.open = false })
  display(0, true)
}
display(0)
document.querySelectorAll('.tabs,.controls').forEach(group => { group.hidden = false })
