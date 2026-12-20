// Accueil : orientation locale (aucun envoi, aucun stockage) et calcul du temps.
(function () {
  var PORTES = {
    corps: {
      titre: 'Corps Solide',
      texte: 'Tu n’as pas besoin d’un programme de plus. Le bilan BOUSSOLE t’aide à comprendre ce qui t’empêche de tenir, puis à repartir avec des premières actions adaptées à ta semaine réelle.',
      lien: 'coaching/diagnostic/boussole/', action: 'Faire mon bilan gratuit'
    },
    piano: {
      titre: 'Jouer librement',
      texte: 'Le blocage vient souvent d’un manque de repères, pas d’un manque de don. Le test de niveau t’indique quoi travailler pour accompagner un chant sans dépendre du tuto.',
      lien: 'piano/test/', action: 'Tester mon niveau'
    },
    foi: {
      titre: 'Ecclésia',
      texte: 'Ton identité ne se construit pas à la force du poignet : elle se restaure en Christ. Commence par trois questions sur un passage de Jacques, pour passer de la lecture à la pratique.',
      lien: 'ecclesia/', action: 'Essayer les 3 questions'
    }
  };
  var ORDRE = ['corps', 'piano', 'foi'];

  var box = document.getElementById('orientation');
  var cases = document.querySelectorAll('#affirmations input[type=checkbox]');
  if (box && cases.length) {
    var vide = box.innerHTML;
    var maj = function () {
      var n = { corps: 0, piano: 0, foi: 0 }, total = 0;
      cases.forEach(function (c) { if (c.checked) { n[c.dataset.u]++; total++; } });
      document.querySelectorAll('.door').forEach(function (d) { d.classList.remove('highlight'); });
      if (!total) { box.classList.remove('on'); box.innerHTML = vide; return; }
      var max = Math.max(n.corps, n.piano, n.foi);
      var choisies = ORDRE.filter(function (k) { return n[k] === max; });
      var autres = ORDRE.filter(function (k) { return n[k] > 0 && n[k] < max; });
      var html = '<p class="note">' + (choisies.length > 1
        ? 'Tes réponses touchent plusieurs domaines à égalité. Commence par celui qui te pèse le plus aujourd’hui.'
        : 'D’après tes réponses, commence ici :') + '</p>';
      choisies.forEach(function (k) {
        var p = PORTES[k];
        html += '<div class="r-door r-' + k + '"><h3>' + p.titre + '</h3><p>' + p.texte + '</p><a href="' + p.lien + '">' + p.action + ' →</a></div>';
        var porte = document.getElementById('porte-' + k);
        if (porte) porte.classList.add('highlight');
      });
      if (autres.length) {
        html += '<p class="note">Ensuite, si tu le souhaites : ' + autres.map(function (k) {
          return '<a href="#porte-' + k + '">' + PORTES[k].titre + '</a>';
        }).join(', ') + '.</p>';
      }
      box.classList.add('on');
      box.innerHTML = html;
    };
    cases.forEach(function (c) { c.addEventListener('change', maj); });
  }

  var r = document.getElementById('annees');
  if (r) {
    var out = document.getElementById('annees-val');
    var s = document.getElementById('c-semaines');
    var d = document.getElementById('c-dimanches');
    var fmt = function (x) { return String(x).replace('.', ','); };
    var calc = function () {
      var a = parseFloat(r.value) || 0, sem = Math.round(a * 52);
      out.textContent = a === 0 ? 'Moins de 6 mois' : fmt(a) + (a > 1 ? ' ans' : ' an');
      s.textContent = sem; d.textContent = sem;
      r.setAttribute('aria-valuetext', out.textContent + ', soit ' + sem + ' semaines');
    };
    r.addEventListener('input', calc); calc();
  }
})();
