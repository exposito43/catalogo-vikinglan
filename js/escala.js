/* COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me */
/* escala.js: ajusta las tarjetas de 420 px de accesos.html y menus.html al ancho real de la pantalla */
(() => {
  const tarjetas = document.querySelectorAll("main > article, main > section");
  const ajustar = () => {
    const ancho = document.documentElement.clientWidth;
    const z = Math.min(1, (ancho - 24) / 420) * (ancho < 600 ? 0.9 : 1);
    document.body.style.padding = ancho < 600 ? "12px" : "";
    tarjetas.forEach((t) => { t.style.zoom = z; });
    document.querySelector("main").style.justifyContent = "center";
  };
  ajustar();
  addEventListener("resize", ajustar);
  const pedido = tarjetas[location.hash.slice(1) - 1];
  if (pedido) pedido.scrollIntoView({ block: "center" });
})();
