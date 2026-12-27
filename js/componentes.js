// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// componentes.js: genera los menús y anima números y extras · ../html/componentes.html · ../css/componentes.css
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
let sonar = true, ac;
const beep = f => {
  if (!sonar) return;
  ac ??= new AudioContext();
  const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
  o.frequency.value = f;
  g.gain.setValueAtTime(.001, t); g.gain.exponentialRampToValueAtTime(.08, t + .01); g.gain.exponentialRampToValueAtTime(.001, t + .12);
  o.connect(g).connect(ac.destination); o.start(); o.stop(t + .13);
};
const sb = document.getElementById("sonido");
sb.onclick = () => { sonar = !sonar; sb.setAttribute("aria-pressed", sonar); sb.textContent = `Sonido de toque: ${sonar ? "sí" : "no"}`; };

// menús: [estilo, nombre, acento, fondo, radio]
const menus = [
  ["lente", "Lente de hielo", "#8ee2fe", "#0b2a3d", "999px"],
  ["salto", "Salto de lima", "#d5fc53", "#16240a", "999px"],
  ["muesca", "Muesca ámbar", "#f9d297", "#2b1a08", "22px"],
  ["nombre", "Nombre rosa", "#f8a6c6", "#2c0b1c", "999px"],
  ["subrayado", "Subrayado violeta", "#caa1fd", "#170a2e", "14px"],
  ["burbuja", "Burbuja turquesa", "#72f2f1", "#04252a", "999px"],
  ["luz", "Riel de luz coral", "#fd775c", "#2d0a0a", "18px"],
  ["hud", "Marco HUD azul", "#4d8dff", "#050f33", "6px"],
];
const iconos = [["i-in", "Inicio"], ["i-gr", "Piezas"], ["i-ms", "Avisos"], ["i-us", "Perfil"]];
const barra = (d, o) => `<div class="nav ${o}" data-d="${d}"><i class="ind"><u></u></i>${iconos.map(([i, n], k) => `<button type="button" data-n="${n}" aria-label="${n}"${k ? "" : ' aria-current="true"'}><svg><use href="#${i}"/></svg></button>`).join("")}</div>`;
const rm = document.getElementById("rm");
rm.innerHTML = menus.map(([d, n], k) => `<article class="m"><h3>M${k + 1} · ${n}</h3><div class="par-nav">${barra(d, "h")}${barra(d, "v")}</div></article>`).join("");
rm.querySelectorAll(".m").forEach((m, k) => ["a", "b", "r"].forEach((v, j) => m.style.setProperty(`--${v}`, menus[k][j + 2])));
document.querySelectorAll(".nav").forEach(n => {
  const bs = [...n.querySelectorAll("button")], ind = n.querySelector(".ind");
  bs.forEach((b, i) => b.onclick = () => {
    bs.forEach(x => x.removeAttribute("aria-current"));
    b.setAttribute("aria-current", "true");
    n.style.setProperty("--i", i);
    ind.classList.remove("b"); void ind.offsetWidth; ind.classList.add("b");
    beep(440 + i * 110);
  });
});

// números: contador, odómetro y entrada
const cuenta = el => {
  const fin = +el.dataset.n, t0 = performance.now();
  if (quieto) { el.textContent = fin; return; }
  (function paso(t) {
    const p = Math.min((t - t0) / 1400, 1);
    el.textContent = Math.round(fin * (1 - (1 - p) ** 3));
    if (p < 1) requestAnimationFrame(paso);
  })(t0);
};
document.querySelectorAll(".odo").forEach(el => el.replaceChildren(...[...el.dataset.n].map(() => {
  const i = document.createElement("i"), d = document.createElement("div");
  d.replaceChildren(...[..."0123456789"].map(n => Object.assign(document.createElement("span"), { textContent: n })));
  i.append(d); return i;
})));
const gira = el => el.querySelectorAll("i div").forEach((d, k) => {
  d.style.transitionDelay = quieto ? "0s" : `${k * .15}s`;
  d.style.transform = `translateY(-${el.dataset.n[k]}em)`;
});
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  io.unobserve(e.target);
  e.target.classList.add("in");
  e.target.querySelectorAll(".num").forEach(cuenta);
  e.target.querySelectorAll(".odo").forEach(gira);
}), { threshold: .4 });
document.querySelectorAll(".n").forEach(n => io.observe(n));

// extras: brillo que sigue, inclinación e interruptor
const x2 = document.querySelector(".x2"), glow = x2.querySelector(".glow");
x2.addEventListener("pointermove", e => { const r = x2.getBoundingClientRect(); glow.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`; });
const x3 = document.querySelector(".x3");
if (!quieto) {
  x3.addEventListener("pointermove", e => {
    const r = x3.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    x3.style.transform = `perspective(700px) rotateX(${-y * 16}deg) rotateY(${x * 16}deg)`;
  });
  x3.addEventListener("pointerleave", () => x3.style.transform = "");
}
const x4 = document.querySelector(".x4");
x4.onclick = () => { const on = x4.getAttribute("aria-checked") !== "true"; x4.setAttribute("aria-checked", on); beep(on ? 660 : 440); };
