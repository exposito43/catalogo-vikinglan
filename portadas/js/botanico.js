// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// botanico.html · botanico.css: revelado, contadores y paralaje
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

function contar(caja) {
  caja.querySelectorAll("[data-n]").forEach(n => {
    const fin = +n.dataset.n, t0 = performance.now();
    if (quieto) { n.textContent = fin; return; }
    (function paso(t) {
      const p = Math.min((t - t0) / 1200, 1);
      n.textContent = Math.round(fin * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(paso);
    })(t0);
  });
}

const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  contar(e.target);
  io.unobserve(e.target);
}), { threshold: 0.3 });
document.querySelectorAll(".rv").forEach(el => io.observe(el));

if (!quieto) {
  const capas = [...document.querySelectorAll("[data-d]")];
  let f = 0, x = 0, y = 0;
  addEventListener("pointermove", e => {
    x = e.clientX / innerWidth - 0.5;
    y = e.clientY / innerHeight - 0.5;
    f ||= requestAnimationFrame(() => {
      f = 0;
      capas.forEach(c => { c.style.transform = `translate(${-x * c.dataset.d}px,${-y * c.dataset.d}px)`; });
    });
  });
}

// puntero: pétalos que caen
if (!quieto && matchMedia("(pointer: fine)").matches) {
  const cont = Object.assign(document.createElement("div"), { className: "petalos" });
  document.body.append(cont);
  let ult = 0;
  addEventListener("pointermove", e => {
    if (e.timeStamp - ult < 70 || cont.childElementCount > 40) return;
    ult = e.timeStamp;
    const p = document.createElement("i");
    p.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random() - 0.5) * 90}px;--r:${Math.random() * 360}deg`;
    p.addEventListener("animationend", () => p.remove());
    cont.append(p);
  });
}
