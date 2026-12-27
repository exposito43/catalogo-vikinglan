// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// catalogo.js: categorías, vistas previas y tarjeta de contacto · ../css/catalogo.css · ../index.html · ../html/cronograma.html
const CATEGORIAS = [
  ["Destacados", [["caminos-que-se-sienten", "Caminos que se sienten", "Rutas guiadas por lagos y montañas", "Ruta que se recorre al bajar · vehículo animado · fondo continuo"]]],
  ["Naturaleza y aventura", [["lago-sereno", "Lago Sereno", "Campismo y pesca", "Puntero propio · cortina · sonido"], ["rastro-salvaje", "Rastro Salvaje", "Safaris y expediciones", "Puntero propio · cortina · sonido"], ["rumbo-verde", "Rumbo Verde", "Viajes y naturaleza", "Puntero de brújula · cortina · sonido"], ["bosque-vivo", "Bosque Vivo", "Reservas naturales y rutas", "Anillo suave · franjas · madera"]]],
  ["Mar, aprendizaje y deporte", [["puerto-vela", "Puerto Vela", "Compra y venta de botes", "Puntero propio · cortina · sonido"], ["abisal", "Abisal", "Escuela de buceo", "Burbuja de cristal · olas · burbuja"], ["jaque", "Jaque", "Aprende ajedrez", "Flecha fina · portal circular · campanilla"]]],
  ["Hogar, diseño y plantas", [["nordico", "Nórdico", "Muebles de diseño", "Punto y anillo · corte curvo · sonido suave"], ["hoja-y-casa", "Hoja y Casa", "Plantas de interior", "Disco de cristal · iris · campanilla"], ["ceramica-coral", "Cerámica Coral", "Jarrones y decoración", "Punto coral · dos paneles · cerámica"]]],
  ["Bienestar y campo", [["selva-zen", "Selva Zen", "Spa en el bosque", "Disco de cristal · manchas · gota"], ["tierra-alta", "Tierra Alta", "Té y productos del campo", "Punto y anillo · columnas · pulsación"]]],
];
const ACCESOS = ["Gotas sobre una ola", "Línea de metro", "Tambor de palabras", "Circuito", "Interruptores", "Libreta", "Rosquilla", "Consola", "Panal", "Cartas", "Riel derecho", "Cubo"];
const MENUS = ["Azul hielo", "Amatista y rosa", "Coral", "Lima neón", "Menta y naranja", "Cuaderno", "Rueda", "Abanico", "Panal", "Cartas", "Riel derecho", "Mosaico"];
const PORTADAS = [["botanico", "Sistemas que crecen con calma"], ["panel", "Panel crema"], ["cascada", "Paisaje nocturno"], ["lima", "Lima neón"], ["menta", "Menta y naranja"], ["riel", "Riel derecho"], ["efectos", "Laboratorio de botones"]];
const COMPONENTES = [["menus", "Menús de vidrio", "Ocho estilos, cada uno en horizontal y en vertical"], ["numeros", "Números", "Contadores, dígitos que giran y pegatinas"], ["extras", "Efectos extra", "Brillo, inclinación, interruptor y etiqueta flotante"]];
const crear = (padre, etiqueta, atributos = {}, texto = "") => Object.assign(padre.appendChild(Object.assign(document.createElement(etiqueta), atributos)), texto ? { textContent: texto } : {});
const seccion = (id, titulo, nota) => {
  const s = crear(document.getElementById("cat"), "section", id ? { id } : {});
  crear(crear(s, "h2", {}, titulo), "small", {}, nota);
  return crear(s, "div", { className: "rej" });
};
const tarjeta = (rej, href, clase, titulo, abrir) => {
  const a = crear(rej, "a", { className: clase, href });
  return [a, () => {
    const c = crear(a, "div", { className: "cuerpo" });
    crear(c, "h3", {}, titulo);
    return c;
  }, abrir];
};
CATEGORIAS.forEach(([titulo, sitios], n) => {
  const rej = seccion(["destacados", "sitios"][n] || "", titulo, sitios.length > 1 ? `${sitios.length} sitios completos` : "La web insignia del reto, en primera plana");
  for (const [dir, nombre, tema, efectos] of sitios) {
    const [a, cuerpo] = tarjeta(rej, `sitios/${dir}/index.html`, "tarj", nombre);
    crear(crear(a, "div", { className: "vista" }), "iframe", { src: `sitios/${dir}/index.html`, loading: "lazy", tabIndex: -1, title: `Vista previa de ${nombre}` });
    const c = cuerpo();
    crear(c, "p", {}, tema);
    crear(c, "small", {}, efectos);
    crear(c, "span", { className: "abrir" }, "Abrir sitio →");
  }
});
const miniaturas = (id, titulo, nota, letra, destino, nombres, abrir) => {
  const rej = seccion(id, titulo, nota);
  nombres.forEach((nombre, i) => {
    const [a, cuerpo] = tarjeta(rej, destino(i, nombre), "tarj mini", nombre);
    crear(a, "img", { src: `assets/miniaturas/${letra}${i + 1}.png`, alt: nombre, loading: "lazy" });
    crear(cuerpo(), "span", { className: "abrir" }, abrir);
  });
};
miniaturas("accesos", "Accesos", "Cada uno reacciona distinto a la clave mala y a la buena · clave de muestra 1234", "a", (i) => `html/accesos.html#${i + 1}`, ACCESOS, "Probar →");
miniaturas("menus", "Menús y botones", "Doce maneras de elegir una opción", "m", (i) => `html/menus.html#${i + 1}`, MENUS, "Probar →");
const rejC = seccion("componentes", "Componentes", "Piezas sueltas para elegir por código: menús M1–M8, números N1–N8 y extras X1–X6");
for (const [ancla, nombre, nota] of COMPONENTES) {
  const [a, cuerpo] = tarjeta(rejC, `html/componentes.html#${ancla}`, "tarj", nombre);
  crear(crear(a, "div", { className: "vista" }), "iframe", { src: `html/componentes.html#${ancla}`, loading: "lazy", tabIndex: -1, title: `Vista previa de ${nombre}` });
  const c = cuerpo();
  crear(c, "p", {}, nota);
  crear(c, "span", { className: "abrir" }, "Abrir →");
}
miniaturas("portadas", "Portadas", "Menú, tarjeta de contacto, puntero y efectos propios", "p", (i) => `portadas/html/${PORTADAS[i][0]}.html`, PORTADAS.map((p) => p[1]), "Abrir →");
const escalar = () => document.querySelectorAll(".vista").forEach((v) => {
  v.querySelector("iframe").style.transform = `scale(${v.clientWidth / 1280})`;
});
new ResizeObserver(escalar).observe(document.getElementById("cat"));
escalar();
document.body.insertAdjacentHTML("beforeend", `<div id="contacto" popover>
<div class="perfil"><img src="assets/foto.png" alt="Yulieser Expósito Herrera"><strong>Yulieser Expósito Herrera</strong><span>Páginas web · Sistemas a medida · Diseño y mantenimiento</span></div>
<div class="vias"><div class="marca"><img src="assets/barco.png" alt=""><span>viking<b>LAN</b></span></div>
<a href="mailto:yeh.es43@proton.me"><b>Correo</b>yeh.es43@proton.me</a>
<a href="tel:+34663676331"><b>Teléfono</b>663 676 331</a>
<a href="https://www.linkedin.com/in/yulieser-exposito" rel="noopener noreferrer"><b>LinkedIn</b>linkedin.com/in/yulieser-exposito</a>
<a href="https://github.com/exposito43" rel="noopener noreferrer"><b>GitHub</b>github.com/exposito43</a>
<button class="cerrar" popovertarget="contacto" popovertargetaction="hide">Cerrar</button></div></div>`);
