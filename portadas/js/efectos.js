// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// efectos.html · efectos.css: efectos de botón con puntero y rastro de chispas
const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
const fino = matchMedia("(pointer: fine)").matches;
const caja = (b, e) => { const r = b.getBoundingClientRect(); return { r, x: e.clientX - r.left, y: e.clientY - r.top }; };

if (!quieto) {
  // onda: círculo que nace en el clic
  document.querySelector("[data-fx=onda]").addEventListener("click", e => {
    const { x, y } = caja(e.currentTarget, e);
    const i = document.createElement("i");
    i.style.cssText = `left:${x}px;top:${y}px`;
    i.addEventListener("animationend", () => i.remove());
    e.currentTarget.append(i);
  });

  // imán: el botón se acerca al puntero
  const iman = document.querySelector("[data-fx=iman]");
  iman.addEventListener("pointermove", e => {
    const { r } = caja(iman, e);
    iman.style.translate = `${(e.clientX - r.left - r.width / 2) * 0.35}px ${(e.clientY - r.top - r.height / 2) * 0.5}px`;
  });
  iman.addEventListener("pointerleave", () => { iman.style.translate = ""; });

  // gota: el relleno nace donde entra el puntero
  const gota = document.querySelector("[data-fx=gota]");
  gota.addEventListener("pointerenter", e => {
    const { x, y } = caja(gota, e);
    gota.style.setProperty("--gx", `${x}px`);
    gota.style.setProperty("--gy", `${y}px`);
  });

  // inclinación: gira hacia el puntero
  const inclina = document.querySelector("[data-fx=inclina]");
  inclina.addEventListener("pointermove", e => {
    const { r, x, y } = caja(inclina, e);
    inclina.style.transform = `perspective(500px) rotateX(${-(y / r.height - 0.5) * 30}deg) rotateY(${(x / r.width - 0.5) * 30}deg)`;
  });
  inclina.addEventListener("pointerleave", () => { inclina.style.transform = ""; });

  // puntero: rastro de chispas
  if (fino) {
    const cont = Object.assign(document.createElement("div"), { className: "chispas" });
    document.body.append(cont);
    let ult = 0;
    addEventListener("pointermove", e => {
      if (e.timeStamp - ult < 35 || cont.childElementCount > 50) return;
      ult = e.timeStamp;
      const c = document.createElement("i");
      c.style.cssText = `left:${e.clientX}px;top:${e.clientY}px;--dx:${(Math.random() - 0.5) * 60}px;--dy:${(Math.random() - 0.3) * 60}px;--r:${Math.random() * 360}deg`;
      c.addEventListener("animationend", () => c.remove());
      cont.append(c);
    });
  }
}
