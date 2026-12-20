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

  var BESOINS = {
    corps: 'Mon corps : tenir une pratique et retrouver de l’énergie',
    piano: 'Ma musique : servir librement au piano',
    foi: 'Ma foi : mon identité, ma vie intérieure et ma marche avec Dieu'
  };
  var box = document.getElementById('orientation');
  var prio = document.getElementById('priorite');
  var opts = document.getElementById('p-opts');
  var cases = document.querySelectorAll('#affirmations input[type=checkbox]');
  if (box && cases.length) {
    var vide = box.innerHTML, choix = null;
    var porteHtml = function (k) {
      var p = PORTES[k];
      return '<div class="r-door r-' + k + '"><h3>' + p.titre + '</h3><p>' + p.texte + '</p><a href="' + p.lien + '">' + p.action + ' →</a></div>';
    };
    var surligner = function (k) {
      document.querySelectorAll('.door').forEach(function (d) { d.classList.toggle('highlight', d.id === 'porte-' + k); });
    };
    var rendre = function (domaines) {
      if (!domaines.length) { box.classList.remove('on'); box.innerHTML = vide; surligner(null); return; }
      var k = domaines.length === 1 ? domaines[0] : choix;
      if (!k) {
        box.classList.add('on');
        box.innerHTML = '<p class="note">Tes réponses touchent ' + domaines.length + ' domaines. Chacun compte autant : choisis ci-dessus celui qui te pèse le plus aujourd’hui.</p>';
        surligner(null); return;
      }
      var autres = domaines.filter(function (d) { return d !== k; });
      var html = '<p class="note">' + (domaines.length === 1 ? 'D’après tes réponses, commence ici :' : 'Puisque c’est ta priorité, commence ici :') + '</p>' + porteHtml(k);
      if (autres.length) html += '<p class="note">Tu pourras ensuite regarder : ' + autres.map(function (d) { return '<a href="#porte-' + d + '">' + PORTES[d].titre + '</a>'; }).join(', ') + '.</p>';
      box.classList.add('on'); box.innerHTML = html; surligner(k);
    };
    var maj = function () {
      var domaines = ORDRE.filter(function (k) {
        return Array.prototype.some.call(cases, function (c) { return c.checked && c.dataset.u === k; });
      });
      if (choix && domaines.indexOf(choix) < 0) choix = null;
      if (prio && opts) {
        prio.hidden = domaines.length < 2;
        opts.innerHTML = domaines.map(function (k) {
          return '<label><input type="radio" name="priorite" value="' + k + '"' + (choix === k ? ' checked' : '') + '><span>' + BESOINS[k] + '</span></label>';
        }).join('');
        opts.querySelectorAll('input').forEach(function (i) {
          i.addEventListener('change', function () { choix = i.value; rendre(domaines); });
        });
      }
      rendre(domaines);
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
