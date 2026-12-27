// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// catalogo.js: escala de las vistas previas y tarjeta de contacto del catálogo · ../css/catalogo.css · ../index.html
const escalar = () => document.querySelectorAll(".vista").forEach((v) => {
  v.querySelector("iframe").style.transform = `scale(${v.clientWidth / 1280})`;
});
new ResizeObserver(escalar).observe(document.querySelector(".rej"));
escalar();
document.body.insertAdjacentHTML("beforeend", `<div id="contacto" popover>
<div class="perfil"><img src="assets/foto.png" alt="Yulieser Expósito Herrera"><strong>Yulieser Expósito Herrera</strong><span>Páginas web · Sistemas a medida · Diseño y mantenimiento</span></div>
<div class="vias"><div class="marca"><img src="assets/barco.png" alt=""><span>viking<b>LAN</b></span></div>
<a href="mailto:yeh.es43@proton.me"><b>Correo</b>yeh.es43@proton.me</a>
<a href="tel:+34663676331"><b>Teléfono</b>663 676 331</a>
<a href="https://www.linkedin.com/in/yulieser-exposito" rel="noopener noreferrer"><b>LinkedIn</b>linkedin.com/in/yulieser-exposito</a>
<a href="https://github.com/exposito43" rel="noopener noreferrer"><b>GitHub</b>github.com/exposito43</a>
<button class="cerrar" popovertarget="contacto" popovertargetaction="hide">Cerrar</button></div></div>`);
