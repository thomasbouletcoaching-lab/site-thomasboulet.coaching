/* Calculateur de 1RM : moyenne Epley + Brzycki, table des charges par zone */
(() => {
  const $ = (id) => document.getElementById(id);
  const ex = $("rm-ex"), kg = $("rm-kg"), reps = $("rm-reps"), pc = $("rm-pc"), pdc = document.querySelector(".rm-pdc");
  const round = (x) => Math.round(x / 2.5) * 2.5;
  const fmt = (x) => (Math.round(x * 10) / 10).toLocaleString("fr-FR");
  const ZONES = [
    { pct: 100, reps: "1", zone: "Maximum" }, { pct: 95, reps: "2", zone: "Force" }, { pct: 90, reps: "3-4", zone: "Force" },
    { pct: 85, reps: "5-6", zone: "Force" }, { pct: 80, reps: "7-8", zone: "Muscle" }, { pct: 75, reps: "9-10", zone: "Muscle" },
    { pct: 70, reps: "11-12", zone: "Muscle" }, { pct: 65, reps: "13-15", zone: "Endurance" }, { pct: 60, reps: "16-20", zone: "Endurance" },
    { pct: 50, reps: "20 +", zone: "Échauffement" },
  ];
  try { const q = new URLSearchParams(location.search); if (q.get("kg")) kg.value = q.get("kg"); if (q.get("r")) reps.value = q.get("r"); } catch (x) {}

  function calc() {
    const lest = ["Tractions lestées", "Dips lestés"].includes(ex.value);
    pdc.hidden = !lest;
    const w = parseFloat(String(kg.value).replace(",", ".")) || 0;
    const r = Math.min(15, Math.max(1, parseInt(reps.value, 10) || 1));
    const body = lest ? (parseFloat(String(pc.value).replace(",", ".")) || 0) : 0;
    const total = w + body;
    const rm = r === 1 ? total : (total * (1 + r / 30) + total * 36 / (37 - r)) / 2;
    $("rm-1rm").textContent = fmt(lest ? rm - body : rm);
    $("rm-note").textContent = (lest ? "Lest maximal estimé (poids de corps " + fmt(body) + " kg + lest). " : "") + (r > 10 ? "Au-delà de 10 répétitions, l'estimation devient moins précise." : "");
    $("rm-table").innerHTML = '<div class="rm-row rm-head"><span>% du 1RM</span><span>' + (lest ? "Lest" : "Charge") + '</span><span>Reps</span><span>Objectif</span></div>' +
      ZONES.map((z) => { const c = round(rm * z.pct / 100 - body); return `<div class="rm-row z-${z.zone === "Maximum" ? "max" : z.zone.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()}"><span>${z.pct} %</span><b>${lest && c <= 0 ? "Poids de corps" : fmt(Math.max(c, 0)) + " kg"}</b><span>${z.reps}</span><span>${z.zone}</span></div>`; }).join("");
  }
  [ex, kg, reps, pc].forEach((x) => x.addEventListener("input", calc));
  calc();
})();
