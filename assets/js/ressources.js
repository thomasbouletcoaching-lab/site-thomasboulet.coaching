/* Bibliothèque de ressources : filtres par univers et domaine, ouverture par ?r=mot-clé */
(() => {
  const data = JSON.parse(document.getElementById("cat").textContent);
  const grid = document.getElementById("grid"), dom = document.getElementById("dom"), count = document.getElementById("count");
  const chips = [...document.querySelectorAll(".chip")];
  const esc = window.TBesc;
  const LAB = { coaching: "Coaching", ecclesia: "Ecclesia", piano: "Piano" };
  const COL = { coaching: "var(--orange)", ecclesia: "var(--ecc)", piano: "var(--piano)" };
  const q = new URLSearchParams(location.search);
  let u = ["coaching", "ecclesia", "piano"].includes(q.get("u")) ? q.get("u") : "tout";

  function fillDomains() {
    const list = [...new Set(data.filter((d) => u === "tout" || d.univers === u).map((d) => d.domaine))];
    const cur = dom.value;
    dom.innerHTML = '<option value="">Tous les domaines</option>' + list.map((d) => `<option${d === cur ? " selected" : ""}>${esc(d)}</option>`).join("");
    if (!list.includes(cur)) dom.value = "";
  }

  function render() {
    chips.forEach((c) => c.setAttribute("aria-pressed", c.dataset.u === u));
    const items = data.filter((d) => (u === "tout" || d.univers === u) && (!dom.value || d.domaine === dom.value));
    if (u === "piano" && !items.length) {
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1"><h3>Les ressources piano arrivent.</h3><p class="mt-s">Inscris-toi pour être prévenu de la sortie de la formation.</p><button type="button" class="btn btn-ink mt" id="wp">Rejoindre la liste d'attente <span class="ar">→</span></button></div>`;
      document.getElementById("wp").onclick = () => TBopen({ slug: "attente-piano", titre: "Formation piano à l'oreille", kicker: "Liste d'attente", texte: "Je te préviens dès l'ouverture, avant tout le monde.", bouton: "Me prévenir " });
      count.textContent = "";
      return;
    }
    count.textContent = items.length + (items.length > 1 ? " ressources" : " ressource");
    grid.innerHTML = items.map((d) => `
      <button type="button" class="res" style="--c:${COL[d.univers]}" data-slug="${esc(d.slug)}">
        <span class="meta"><span class="u">${LAB[d.univers]}</span><span class="dom">${esc(d.domaine)}</span></span>
        <h3>${esc(d.titre)}</h3>
        <p>Pour toi si : ${esc(d.probleme.charAt(0).toLowerCase() + d.probleme.slice(1))}.</p>
        <span class="get">Lire gratuitement →</span>
      </button>`).join("") || '<p class="empty">Aucune ressource ici pour le moment.</p>';
  }

  function open(slug) {
    const d = data.find((x) => x.slug === slug);
    if (!d) return;
    TBopen({ slug: d.slug, titre: d.titre, lien: d.lien, kicker: LAB[d.univers] + " · gratuit" });
  }

  chips.forEach((c) => c.addEventListener("click", () => {
    u = c.dataset.u; fillDomains(); render();
    const url = new URL(location.href); u === "tout" ? url.searchParams.delete("u") : url.searchParams.set("u", u); url.searchParams.delete("r");
    history.replaceState(null, "", url);
  }));
  dom.addEventListener("change", render);
  grid.addEventListener("click", (e) => { const b = e.target.closest(".res"); if (b) open(b.dataset.slug); });

  fillDomains(); render();
  const r = (q.get("r") || "").toLowerCase();
  if (r) {
    const d = data.find((x) => x.slug === r);
    if (d) { u = d.univers; fillDomains(); render(); const card = [...grid.querySelectorAll(".res")].find(b=>b.dataset.slug===r); if(card){card.focus();card.scrollIntoView({block:"center"});} }
  }
})();
