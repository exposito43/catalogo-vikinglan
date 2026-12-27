// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// contenido.js: botones de comida y hospedaje, y vehículo que recorre la ruta con el scroll · ../html/fondos.html · ../css/contenido.css
document.addEventListener("click", (e) => {
  const b = e.target.closest(".chips button");
  if (!b) return;
  const art = b.closest(".et");
  art.querySelectorAll(".chips button").forEach((x) => x.setAttribute("aria-pressed", x === b));
  art.querySelector(".det").textContent = art.dataset[b.dataset.k];
});
const ICONOS = ["#v-avion", "#v-heli", "#v-kayak", "#v-hiker"];
const PARADAS = { rw: [610, 1280, 1650, 2290, 2650], rn: [590, 1330, 1930, 2460, 2630] };
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
let actual = 0, corriendo = false;
const medir = () => {
  const estrecho = matchMedia("(max-width: 899px)").matches;
  const id = estrecho ? "rn" : "rw";
  const svg = document.querySelector(estrecho ? ".fondo.est" : ".fondo.anc");
  const ruta = document.getElementById(id);
  const r = svg.getBoundingClientRect();
  const [ini, , , , fin] = PARADAS[id];
  const t = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
  const y = ini + (fin - ini) * t;
  let lo = 0, hi = ruta.getTotalLength();
  for (let i = 0; i < 24; i++) {
    const mid = (lo + hi) / 2;
    if (ruta.getPointAtLength(mid).y < y) lo = mid; else hi = mid;
  }
  return { ruta, veh: svg.querySelector(".veh"), paradas: PARADAS[id], destino: lo };
};
const mover = () => {
  const m = medir();
  actual = quieto ? m.destino : actual + (m.destino - actual) * 0.14;
  const p = m.ruta.getPointAtLength(actual);
  m.veh.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
  m.veh.querySelector("use").setAttribute("href", ICONOS[m.paradas.slice(1, 4).filter((v) => p.y >= v).length]);
  corriendo = Math.abs(m.destino - actual) > 0.5;
  if (corriendo) requestAnimationFrame(mover);
};
const arrancar = () => { if (!corriendo) { corriendo = true; requestAnimationFrame(mover); } };
addEventListener("scroll", arrancar, { passive: true });
addEventListener("resize", arrancar);
arrancar();
