/* COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me */
/* volver.js: botón «Catálogo» en cada página del catálogo · assets/volver/volver.css */
(() => {
  if (window.top !== window.self) return;
  const raiz = new URL("../../", document.currentScript.src);
  const a = document.createElement("a");
  a.className = "vk-volver";
  a.href = new URL("index.html", raiz).href;
  a.title = a.ariaLabel = "Volver al catálogo";
  a.innerHTML = '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg><span>Catálogo</span>';
  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("assets/volver/volver.css", raiz).href;
  document.head.append(css);
  document.body.append(a);
  let t, y = scrollY;
  const mostrar = () => {
    a.classList.remove("oculto");
    clearTimeout(t);
    t = setTimeout(() => a.classList.add("oculto"), 2500);
  };
  addEventListener("scroll", () => { if (scrollY < y) mostrar(); else a.classList.add("oculto"); y = scrollY; }, { passive: true });
  addEventListener("pointerdown", (e) => { if (!a.contains(e.target)) mostrar(); }, { passive: true });
  mostrar();
})();
