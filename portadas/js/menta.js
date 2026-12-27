// COPYRIGHT (C) 2026 - VIKINGLAN | Autor: Yulieser Expósito Herrera | Teléfono: 663 676 331 | Email: yeh.es43@proton.me
// menta.html · menta.css · marco.js: vistas que suben con rebote, puntero redondo y estallido de signos
iniciar({
  cursor: ["M14 6a8 8 0 100 16 8 8 0 100-16z", "#ff8a3d", 14],
  efecto: ["✔", 1, 0, -80, 0, 2.5],
  color: "#c2410c",
  tinte: "sepia(1) saturate(6) hue-rotate(-15deg)",
  entrada: [{ opacity: 0, transform: "translateY(30px) scale(.9)" }, {}],
  curva: "cubic-bezier(.34,1.56,.64,1)",
});
