/*
 * COPYRIGHT (C) 2026 - VIKINGLAN
 * Autor: Yulieser Expósito Herrera
 * Teléfono: 663 676 331
 * Email: yeh.es43@proton.me
 * Todos los derechos reservados. Uso bajo estándares de código limpio.
 */

// Hoja imprimible: rótulo, pie, formato y márgenes. Pareja de hoja.css; la cargan todos los diagramas
// Formato: [ancho, alto, margen, margen de encuadernación (agujeros a ~12 mm del borde), cuerpo en pt]
const FORMATOS = { A4: [210, 297, 10, 20, 11], A5: [148, 210, 8, 18, 9], A6: [105, 148, 6, 15, 7], A7: [74, 105, 5, 12, 6], B5: [176, 250, 9, 20, 10] };
let formato = "A4";
let horizontal = true;

const hoja = document.querySelector(".hoja");
hoja.insertAdjacentHTML("afterbegin", `<header class="rotulo"><b>${document.title}</b></header>`);
hoja.insertAdjacentHTML("beforeend", `
  <footer class="pie">
    <span>© 2026 Yulieser Expósito Herrera · VikingLAN</span>
    <span id="formato"></span>
    <span>${new Date().toLocaleDateString("es-ES")}</span>
  </footer>`);
document.body.insertAdjacentHTML("afterbegin", `
  <nav class="barra">
    ${Object.keys(FORMATOS).map(f => `<button type="button" data-formato="${f}">${f}</button>`).join("")}
    <button type="button" id="giro"></button>
    <button type="button" id="imprimir">Imprimir</button>
  </nav>`);
const pagina = document.head.appendChild(document.createElement("style"));

function aplicar() {
  const [a, l, m, mi, fs] = FORMATOS[formato];
  const w = horizontal ? l : a;
  const h = horizontal ? a : l;
  const raiz = document.documentElement.style;
  raiz.setProperty("--w", w + "mm");
  raiz.setProperty("--h", h + "mm");
  raiz.setProperty("--m", m + "mm");
  raiz.setProperty("--mi", mi + "mm");
  raiz.setProperty("--fs", fs + "pt");
  pagina.textContent = `@page { size: ${formato} ${horizontal ? "landscape" : "portrait"}; margin: 0; }`;
  hoja.style.zoom = Math.min(1, (innerWidth - 32) / (w * 96 / 25.4));
  document.getElementById("formato").textContent = `${formato} ${horizontal ? "horizontal" : "vertical"}`;
  document.getElementById("giro").textContent = horizontal ? "Poner vertical" : "Poner horizontal";
  document.querySelectorAll("[data-formato]").forEach(b => b.classList.toggle("activo", b.dataset.formato === formato));
}

document.querySelectorAll("[data-formato]").forEach(b => b.onclick = () => { formato = b.dataset.formato; aplicar(); });
document.getElementById("giro").onclick = () => { horizontal = !horizontal; aplicar(); };
document.getElementById("imprimir").onclick = () => window.print();
addEventListener("resize", aplicar);
aplicar();
