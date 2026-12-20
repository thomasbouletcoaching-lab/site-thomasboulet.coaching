// Fige le moteur BOUSSOLE (calculate, report, safeAnswers, coachText) contre des réponses fictives.
// Usage : node tests/boussole-moteur.mjs [--ecrire]  (--ecrire régénère la référence)
import fs from 'node:fs';
const html = fs.readFileSync(new URL('../coaching/diagnostic/boussole/index.html', import.meta.url), 'utf8');
const debut = html.indexOf('"use strict";const questions=');
const fin = html.indexOf('/*UI*/') > 0 ? html.indexOf('/*UI*/') : html.indexOf('let answers={},step=0;');
if (debut < 0 || fin < 0) throw new Error('moteur introuvable');
const moteur = new Function(html.slice(debut, fin) + ';return {questions,mapping,calculate,report,safeAnswers,coachText,actions,selectOption,exclusive};')();
const { questions, mapping, calculate, report, safeAnswers, coachText, actions, selectOption, exclusive } = moteur;
let graine = 7; const alea = () => (graine = (graine * 16807) % 2147483647) / 2147483647;
const cas = [{}];
for (let n = 0; n < 15; n++) {
  const a = {};
  for (const q of questions) {
    if (alea() < 0.12) continue;
    const k = q.multi ? 1 + Math.floor(alea() * 3) : 1;
    let r = [];
    for (let j = 0; j < k; j++) r = selectOption(r, Math.floor(alea() * q.options.length), q.multi, exclusive[q.id] || []);
    a[q.id] = r;
  }
  cas.push(a);
}
const sortie = cas.map(a => { const s = calculate(questions, mapping, a), r = report(s, a, questions), c = safeAnswers(a, questions); return { s, r, t: coachText(c, questions, calculate(questions, mapping, c), report(calculate(questions, mapping, c), c, questions), actions) }; });
const ref = new URL('./boussole-moteur.ref.json', import.meta.url);
if (process.argv.includes('--ecrire')) { fs.writeFileSync(ref, JSON.stringify(sortie)); console.log('référence écrite'); }
else {
  const attendu = JSON.parse(fs.readFileSync(ref, 'utf8'));
  let ok = 0; sortie.forEach((x, i) => { if (JSON.stringify(x) !== JSON.stringify(attendu[i])) throw new Error('écart sur le cas ' + i); ok++; });
  if (questions.length !== 30) throw new Error('30 questions attendues');
  console.log(ok + ' cas identiques au moteur de référence (30 questions)');
}
