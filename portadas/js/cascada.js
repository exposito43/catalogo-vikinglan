// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// cascada.html · cascada.css: entrada del vidrio, contadores y puntero de luz con ondas de agua
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const caja = document.querySelector(".rv");

requestAnimationFrame(() => {
  caja.classList.add("in");
  caja.querySelectorAll("[data-n]").forEach(n => {
    const fin = +n.dataset.n, t0 = performance.now();
    if (quieto) { n.textContent = fin; return; }
    (function paso(t) {
      const p = Math.min((t - t0) / 1200, 1);
      n.textContent = Math.round(fin * (1 - (1 - p) ** 3));
      if (p < 1) requestAnimationFrame(paso);
    })(t0);
  });
});

if (!quieto && matchMedia("(pointer: fine)").matches) {
  document.documentElement.classList.add("cur");
  const luz = Object.assign(document.createElement("div"), { className: "luz" });
  const luna = Object.assign(document.createElement("div"), { className: "luna" });
  document.body.append(luz, luna);
  let x = 0, y = 0, lx = 0, ly = 0, f = 0;
  const seguir = () => {
    lx += (x - lx) * 0.14; ly += (y - ly) * 0.14;
    luz.style.transform = `translate(${lx}px,${ly}px)`;
    f = Math.abs(x - lx) + Math.abs(y - ly) > 0.5 ? requestAnimationFrame(seguir) : 0;
  };
  addEventListener("pointermove", e => {
    x = e.clientX; y = e.clientY;
    luna.style.transform = `translate(${x}px,${y}px)`;
    luna.classList.add("v");
    luna.classList.toggle("on", !!e.target.closest("a,button"));
    luz.classList.add("v");
    f ||= requestAnimationFrame(seguir);
  });
  document.addEventListener("mouseleave", () => luz.classList.remove("v"));
  addEventListener("pointerdown", e => {
    for (let i = 0; i < 2; i++) {
      const o = Object.assign(document.createElement("div"), { className: "onda" });
      o.style.cssText = `--x:${e.clientX}px;--y:${e.clientY}px`;
      o.addEventListener("animationend", () => o.remove());
      document.body.append(o);
    }
  });
}
