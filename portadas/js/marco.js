// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// marco.js: común a lima, menta y riel (vistas, contadores, puntero SVG y estallido de signos) · marco.css
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;

function estallar(x, y, color, [signo, cuantos, radio, caida, giro, escala]) {
  for (let k = 0; k < cuantos; k++) {
    const a = (k / cuantos) * Math.PI * 2;
    const c = Object.assign(document.createElement("span"), { className: "chispa", textContent: signo });
    c.style.cssText = `left:${x}px;top:${y}px;color:${color}`;
    document.body.append(c);
    c.animate(
      { opacity: [1, 0], transform: ["none", `translate(${Math.cos(a) * radio}px,${Math.sin(a) * radio + caida}px) rotate(${giro}deg) scale(${escala})`] },
      { duration: 750, easing: "cubic-bezier(.2,.7,.3,1)" },
    ).onfinish = () => c.remove();
  }
}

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

// cursor: [trazo, tinta, punta]; efecto: parámetros de estallar; entrada: fotogramas de la vista
function iniciar({ cursor: [trazo, tinta, punta], efecto, color, entrada, tinte, curva = "cubic-bezier(.2,.8,.2,1)" }) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="28"><path d="${trazo}" fill="${tinta}" stroke="#111" stroke-width="1.5"/></svg>`;
  document.body.style.cursor = `url("data:image/svg+xml,${encodeURIComponent(svg)}") ${punta} ${punta}, auto`;
  document.querySelectorAll(".marca img").forEach(i => { i.style.filter = tinte; });

  const vistas = [...document.querySelectorAll(".vista")];
  const menu = [...document.querySelectorAll("nav [data-v]")];
  const ver = i => {
    vistas.forEach((v, k) => { v.hidden = k !== i; });
    menu.forEach(b => b.toggleAttribute("aria-current", +b.dataset.v === i));
    vistas[i].animate(entrada, { duration: quieto ? 0 : 550, easing: curva });
    contar(vistas[i]);
  };
  document.querySelectorAll("[data-v]").forEach(b => {
    b.addEventListener("click", e => {
      ver(+b.dataset.v);
      if (!quieto && e.detail) estallar(e.pageX, e.pageY, color, efecto);
    });
  });
  document.querySelectorAll("a,button").forEach(b => {
    if (!b.dataset.v) b.addEventListener("click", e => { if (!quieto && e.detail) estallar(e.pageX, e.pageY, color, efecto); });
  });
  ver(0);
}
