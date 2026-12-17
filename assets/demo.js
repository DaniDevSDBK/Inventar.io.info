// Demostración de la portada: una estantería inventada que vive solo en esta página.
(() => {
  const copiar = document.querySelector("[data-copiar]");
  copiar?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(copiar.dataset.copiar);
      copiar.textContent = "Dirección copiada";
    } catch {
      copiar.textContent = "Cópiala de aquí abajo";
    }
  });

  const demo = document.querySelector("[data-demo]");
  if (!demo) return;
  const $ = (s) => demo.querySelector(s);
  const INICIAL = [
    ["A-01", "Balones de partido", 5, 2, 2], ["A-02", "Conos", 8, 0, 3], ["A-03", "Botiquín", 2, 0, 1], ["A-04", "Bombas de aire", 3, 1, 1],
    ["B-01", "Camisetas talla M", 7, 3, 2], ["B-02", "Petos amarillos", 6, 0, 2], ["B-03", "Escudos de placaje", 4, 0, 1], ["B-04", "Cinta adhesiva", 2, 0, 3],
  ].map(([codigo, nombre, hay, apartado, minimo]) => ({ codigo, nombre, hay, apartado, minimo }));
  const TOPE = 9;
  const CAJA = '<path fill="#c7d2fe" d="M20 2 38 12 20 22 2 12z"/><path fill="#a5b4fc" d="M2 12 20 22v20L2 32z"/><path fill="#818cf8" d="M38 12 20 22v20l18-10z"/>';
  const NOMBRES = { salida: "Salida", entrada: "Entrada", apartar: "Apartado" };
  let huecos, elegido, registro;

  const simple = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const estanteria = $("[data-estanteria]");

  function pintarHueco(h, i) {
    let boton = estanteria.children[i];
    if (!boton) {
      boton = document.createElement("button");
      boton.type = "button";
      boton.className = "hueco";
      boton.innerHTML = '<span class="hueco-cajas"></span><span class="hueco-balda"><b></b><span></span></span>';
      boton.addEventListener("click", () => { elegido = i; pintar(); });
      estanteria.append(boton);
    }
    boton.setAttribute("aria-pressed", String(i === elegido));
    boton.setAttribute("aria-label", `${h.codigo}, ${h.nombre}: ${h.hay - h.apartado} libres de ${h.hay}`);
    boton.querySelector("b").textContent = h.codigo;
    boton.querySelector(".hueco-balda span").textContent = h.nombre;
    const cajas = boton.querySelector(".hueco-cajas");
    cajas.querySelector(".hueco-vacio")?.remove();
    while (cajas.children.length > h.hay) cajas.lastElementChild.remove();
    while (cajas.children.length < h.hay) cajas.insertAdjacentHTML("beforeend", `<svg viewBox="0 0 40 44" aria-hidden="true">${CAJA}</svg>`);
    [...cajas.children].forEach((c, n) => c.classList.toggle("reservada", n >= h.hay - h.apartado));
    if (!h.hay) cajas.insertAdjacentHTML("beforeend", '<span class="hueco-vacio">Vacío</span>');
  }

  function pintar() {
    huecos.forEach(pintarHueco);
    const h = huecos[elegido];
    const libre = h.hay - h.apartado;
    $("[data-codigo]").textContent = h.codigo;
    $("[data-nombre]").textContent = h.nombre;
    $("[data-hay]").textContent = h.hay;
    $("[data-apartado]").textContent = h.apartado;
    $("[data-libre]").textContent = libre;
    $("[data-aviso]").hidden = libre >= h.minimo;
    $('[data-accion="salida"]').disabled = libre < 1;
    $('[data-accion="apartar"]').disabled = libre < 1;
    $('[data-accion="entrada"]').disabled = h.hay >= TOPE;
    const lista = $("[data-registro]");
    lista.replaceChildren(...registro.slice(0, 4).map((campos) => {
      const li = document.createElement("li");
      li.append(...campos.map((c) => Object.assign(document.createElement("span"), { textContent: c })));
      return li;
    }));
  }

  function buscar() {
    const texto = simple($("[data-buscar]").value.trim());
    const coincide = huecos.map((h) => !texto || simple(`${h.codigo} ${h.nombre}`).includes(texto));
    huecos.forEach((_, i) => estanteria.children[i].classList.toggle("fuera", !coincide[i]));
    if (texto && coincide.includes(true) && !coincide[elegido]) {
      elegido = coincide.indexOf(true);
      pintar();
    }
  }

  function reiniciar() {
    huecos = INICIAL.map((h) => ({ ...h }));
    elegido = 0;
    registro = [["09:12", "Entrada", "B-02 Petos amarillos", "+2"], ["08:47", "Salida", "A-02 Conos", "−1"]];
    $("[data-buscar]").value = "";
    pintar();
    buscar();
  }

  demo.querySelectorAll("[data-accion]").forEach((boton) => boton.addEventListener("click", () => {
    const h = huecos[elegido];
    const accion = boton.dataset.accion;
    if (accion === "salida") h.hay -= 1;
    if (accion === "entrada") h.hay += 1;
    if (accion === "apartar") h.apartado += 1;
    const hora = new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });
    registro.unshift([hora, NOMBRES[accion], `${h.codigo} ${h.nombre}`, accion === "salida" ? "−1" : accion === "entrada" ? "+1" : "1"]);
    pintar();
  }));
  $("[data-buscar]").addEventListener("input", buscar);
  $("[data-reiniciar]").addEventListener("click", reiniciar);
  reiniciar();
})();
