// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// contenido.js: licencia, botones de etiqueta y vehículo por la ruta · ../index.html · ../css/contenido.css
// B · constantes
const VENCE = "2027-06-27";
const ICONOS = ["#v-avion", "#v-heli", "#v-kayak", "#v-hiker"];
const PARADAS = { rw: [610, 1280, 1650, 2290, 2650], rn: [590, 1330, 1760, 2200, 2590] };
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
let actual = 0, corriendo = false;
// A · licencia VikingLAN: días que quedan hasta VENCE
const diasLicencia = () => Math.ceil((Date.parse(VENCE) - Date.now()) / 864e5);
// D · funciones
let reloj = 0;
const cerrar = () => document.querySelectorAll(".et").forEach((a) => {
  a.querySelectorAll(".chips button").forEach((x) => x.setAttribute("aria-pressed", "false"));
  a.querySelector(".det").textContent = "Toca una opción.";
});
const pulsar = (e) => {
  const b = e.target.closest(".chips button");
  const abre = b && b.getAttribute("aria-pressed") !== "true";
  clearTimeout(reloj);
  cerrar();
  if (!abre) return;
  const art = b.closest(".et");
  b.setAttribute("aria-pressed", "true");
  art.querySelector(".det").textContent = art.dataset[b.dataset.k];
  reloj = setTimeout(cerrar, 8000);
};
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
  try {
    const m = medir();
    actual = quieto ? m.destino : actual + (m.destino - actual) * 0.14;
    const p = m.ruta.getPointAtLength(actual);
    m.veh.setAttribute("transform", `translate(${p.x.toFixed(1)} ${p.y.toFixed(1)})`);
    m.veh.querySelector("use").setAttribute("href", ICONOS[m.paradas.slice(1, 4).filter((v) => p.y >= v).length]);
    corriendo = Math.abs(m.destino - actual) > 0.5;
  } catch (err) {
    corriendo = false;
    console.error("vehículo:", err.message);
  }
  if (corriendo) requestAnimationFrame(mover);
};
const arrancar = () => { if (!corriendo) { corriendo = true; requestAnimationFrame(mover); } };
// E · condiciones: licencia vencida bloquea la página; vigente muestra el contador
const dias = diasLicencia();
const lics = document.querySelectorAll(".lic");
const rotular = (t) => lics.forEach((e) => { e.textContent = t; });
if (dias > 0) {
  rotular(`Licencia: ${dias} ${dias === 1 ? "día" : "días"}`);
  // C · inicialización
  document.addEventListener("click", pulsar);
  addEventListener("scroll", arrancar, { passive: true });
  addEventListener("resize", arrancar);
  arrancar();
} else {
  rotular("Licencia vencida");
  document.body.classList.add("vencida");
}
// F · cierre: quita los oyentes al salir
addEventListener("pagehide", () => {
  document.removeEventListener("click", pulsar);
  clearTimeout(reloj);
  removeEventListener("scroll", arrancar);
  removeEventListener("resize", arrancar);
});
