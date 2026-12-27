// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// panel.html · panel.css: entrada escalonada y contadores
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.querySelectorAll(".rv").forEach((el, i) => {
  const mostrar = () => {
    el.classList.add("in");
    el.querySelectorAll("[data-n]").forEach(n => {
      const fin = +n.dataset.n, t0 = performance.now();
      if (quieto) { n.textContent = fin; return; }
      (function paso(t) {
        const p = Math.min((t - t0) / 1200, 1);
        n.textContent = Math.round(fin * (1 - (1 - p) ** 3));
        if (p < 1) requestAnimationFrame(paso);
      })(t0);
    });
  };
  quieto ? mostrar() : setTimeout(mostrar, 120 * i);
});

// puntero: punto con aro que lo persigue y tinta al pulsar
if (!quieto && matchMedia("(pointer: fine)").matches) {
  document.documentElement.classList.add("cur");
  const punto = Object.assign(document.createElement("div"), { className: "punto" });
  const aro = Object.assign(document.createElement("div"), { className: "aro" });
  document.body.append(aro, punto);
  let x = 0, y = 0, ax = 0, ay = 0, f = 0;
  const seguir = () => {
    ax += (x - ax) * 0.18; ay += (y - ay) * 0.18;
    aro.style.transform = `translate(${ax}px,${ay}px)`;
    f = Math.abs(x - ax) + Math.abs(y - ay) > 0.5 ? requestAnimationFrame(seguir) : 0;
  };
  addEventListener("pointermove", e => {
    x = e.clientX; y = e.clientY;
    punto.style.transform = `translate(${x}px,${y}px)`;
    aro.classList.toggle("on", !!e.target.closest("a,button"));
    punto.classList.add("v"); aro.classList.add("v");
    f ||= requestAnimationFrame(seguir);
  });
  addEventListener("pointerdown", e => {
    const t = Object.assign(document.createElement("div"), { className: "tinta" });
    t.style.cssText = `--x:${e.clientX}px;--y:${e.clientY}px`;
    t.addEventListener("animationend", () => t.remove());
    document.body.append(t);
  });
}
