// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// lima.html · lima.css · marco.js: zoom con desenfoque, puntero en cruz y marcador neón
iniciar({
  cursor: ["M13 2h2v10h11v4H15v10h-2V16H2v-4h11z", "#d5fc53", 14],
  efecto: ["⚡", 6, 60, 0, 30, 1.6],
  color: "#d5fc53",
  tinte: "hue-rotate(-50deg) brightness(1.5)",
  entrada: [{ opacity: 0, transform: "scale(1.3)", filter: "blur(10px)" }, {}],
});

const nav = document.querySelector("nav");
const marcador = nav.appendChild(document.createElement("i"));
const poner = b => {
  if (!b) return;
  marcador.style.width = `${b.offsetWidth}px`;
  marcador.style.height = `${b.offsetHeight}px`;
  marcador.style.translate = `${b.offsetLeft}px ${b.offsetTop}px`;
};
nav.querySelectorAll("button,a").forEach(b => b.addEventListener("pointerenter", () => poner(b)));
nav.addEventListener("pointerleave", () => poner(nav.querySelector("[aria-current]")));
const actual = () => poner(nav.querySelector("[aria-current]"));
nav.addEventListener("click", () => requestAnimationFrame(actual));
addEventListener("resize", actual);
addEventListener("load", actual);
actual();
