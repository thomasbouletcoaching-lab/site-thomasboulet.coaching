/* Interactions des pages de vente.
   - Clavier interactif (JOUER LIBREMENT) : le son est généré par le navigateur, rien n'est enregistré.
   - Lecture guidée en trois temps (ECCLÉSIA) : onglets accessibles au clavier. */
(function () {
  'use strict';

  var root = document.querySelector('[data-piano]');
  if (root) {
    var board = root.querySelector('.pk-board');
    var WHITE = [['C', 60], ['D', 62], ['E', 64], ['F', 65], ['G', 67], ['A', 69], ['B', 71],
                 ['C', 72], ['D', 74], ['E', 76], ['F', 77], ['G', 79], ['A', 81], ['B', 83]];
    // Touche noire placée après la blanche d'index i.
    var BLACK = { 0: 61, 1: 63, 3: 66, 4: 68, 5: 70, 7: 73, 8: 75, 10: 78, 11: 80, 12: 82 };
    var els = {};
    var ctx = null;
    var timers = [];
    var progressing = false;
    var CHORDS = {
      C:  { notes: [60, 64, 67], label: 'Do majeur' },
      G:  { notes: [67, 71, 74], label: 'Sol majeur' },
      Am: { notes: [69, 72, 76], label: 'La mineur' },
      F:  { notes: [65, 69, 72], label: 'Fa majeur' }
    };
    var PROG = ['C', 'G', 'Am', 'F'];

    function key(m, cls, txt, left) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = cls;
      b.dataset.m = m;
      b.setAttribute('aria-label', txt);
      if (left) b.style.left = left;
      return b;
    }

    WHITE.forEach(function (w, i) {
      var b = key(w[1], 'pk-w', w[0] + (w[1] < 72 ? ' (octave 4)' : ' (octave 5)'), null);
      b.textContent = w[0];
      board.appendChild(b);
      els[w[1]] = b;
    });
    Object.keys(BLACK).forEach(function (i) {
      var m = BLACK[i];
      var pos = 'calc(12px + (100% - 24px) * ' + ((Number(i) + 1) / 14) + ')';
      var b = key(m, 'pk-b', 'Dièse ou bémol, touche noire', pos);
      board.appendChild(b);
      els[m] = b;
    });

    function audio() {
      if (!ctx) {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) ctx = new AC();
      }
      if (ctx && ctx.state === 'suspended') ctx.resume();
      return ctx;
    }

    function tone(m, delay, dur) {
      var c = audio();
      if (!c) return;
      var t = c.currentTime + delay;
      var o = c.createOscillator();
      var g = c.createGain();
      o.type = 'triangle';
      o.frequency.value = 440 * Math.pow(2, (m - 69) / 12);
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.22, t + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g);
      g.connect(c.destination);
      o.start(t);
      o.stop(t + dur + 0.05);
    }

    function clearLit() {
      Object.keys(els).forEach(function (m) { els[m].classList.remove('is-on'); });
    }

    function light(notes) {
      clearLit();
      notes.forEach(function (m) { if (els[m]) els[m].classList.add('is-on'); });
    }

    function stopProgression() {
      timers.forEach(clearTimeout);
      timers = [];
      progressing = false;
      var p = root.querySelector('[data-prog]');
      if (p) p.textContent = 'Jouer la progression I–V–vi–IV';
    }

    // Touches : son et éclairage pendant l'appui.
    board.addEventListener('pointerdown', function (e) {
      var k = e.target.closest('.pk-w, .pk-b');
      if (!k) return;
      var m = Number(k.dataset.m);
      tone(m, 0, 1.2);
      k.classList.add('is-on');
      setTimeout(function () { k.classList.remove('is-on'); }, 380);
    });

    // Accords : boutons à bascule, notes éclairées et jouées ensemble.
    root.querySelectorAll('[data-chord]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        stopProgression();
        var id = btn.dataset.chord;
        var on = btn.getAttribute('aria-pressed') !== 'true';
        root.querySelectorAll('[data-chord]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        if (!on) { clearLit(); return; }
        btn.setAttribute('aria-pressed', 'true');
        light(CHORDS[id].notes);
        CHORDS[id].notes.forEach(function (m, i) { tone(m, i * 0.03, 2.2); });
      });
    });

    // Progression I–V–vi–IV en do majeur, un accord par temps.
    var prog = root.querySelector('[data-prog]');
    if (prog) {
      prog.addEventListener('click', function () {
        if (progressing) { stopProgression(); clearLit(); return; }
        progressing = true;
        prog.textContent = 'Arrêter';
        root.querySelectorAll('[data-chord]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
        PROG.forEach(function (id, i) {
          timers.push(setTimeout(function () {
            light(CHORDS[id].notes);
            CHORDS[id].notes.forEach(function (m, j) { tone(m, j * 0.03, 1.0); });
          }, i * 1100));
        });
        timers.push(setTimeout(function () { stopProgression(); clearLit(); }, PROG.length * 1100 + 600));
      });
    }

    var clear = root.querySelector('[data-clear]');
    if (clear) clear.addEventListener('click', function () {
      stopProgression();
      clearLit();
      root.querySelectorAll('[data-chord]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
    });
  }

  // Lecture guidée en trois temps (ECCLÉSIA).
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-tabs] [role="tab"]'));
  var panels = Array.prototype.slice.call(document.querySelectorAll('[data-tabs] [role="tabpanel"]'));
  function select(i) {
    tabs.forEach(function (t, j) {
      t.setAttribute('aria-selected', String(i === j));
      t.tabIndex = i === j ? 0 : -1;
    });
    panels.forEach(function (p, j) { p.hidden = i !== j; });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { select(i); });
    t.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
      tabs[n].focus();
      select(n);
    });
  });
})();
