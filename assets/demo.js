// Demostración de la portada: recrea la aplicación con datos inventados de un club. Vive solo en esta página.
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
  const $ = (s, raiz = demo) => raiz.querySelector(s);

  // [código, nombre, sitio, [[ref, artículo, hay, reservado, mínimo], …]]
  const INICIAL = [
    ["ALM-01", "Estantería 1", "Almacén del campo", [
      ["BAL-05", "Balón de partido · talla 5", 14, 4, 6], ["BAL-04", "Balón de entreno · talla 4", 22, 0, 10],
      ["CON-01", "Conos de marcaje", 60, 0, 30], ["PIC-01", "Picas de slalom", 18, 0, 12]]],
    ["ALM-02", "Estantería 2", "Almacén del campo", [
      ["PET-AM", "Petos amarillos", 24, 10, 12], ["ESC-01", "Escudos de placaje", 6, 0, 4],
      ["BOL-CT", "Bolsas de contacto", 3, 0, 2], ["BOM-01", "Bombas de aire", 2, 0, 2]]],
    ["VES-01", "Armario botiquín", "Vestuario local", [
      ["BOT-01", "Botiquín de banda", 2, 1, 2], ["FRI-01", "Spray de frío", 3, 0, 6],
      ["TAP-38", "Tape · 38 mm", 9, 0, 12], ["VEN-01", "Vendas elásticas", 12, 0, 6]]],
    ["FUR-01", "Furgoneta", "Material de viaje", [
      ["EQU-PA", "Equipación de partido · juego", 2, 1, 1], ["BAN-01", "Banderines de línea", 4, 0, 4],
      ["BOT-VJ", "Botiquín de viaje", 1, 0, 1], ["AGU-01", "Botellas de agua", 30, 0, 24]]],
  ];
  const MOVIMIENTOS = [
    ["09:12", "Entrada", "TAP-38", "Tape · 38 mm", "VES-01", "+12", "Marta"],
    ["08:47", "Reserva", "PET-AM", "Petos amarillos", "ALM-02", "10", "Jon · escuela sub-12"],
    ["ayer", "Salida", "BAL-05", "Balón de partido · talla 5", "ALM-01", "−2", "Iker"],
  ];
  const TIPOS = { entrada: "Entrada", salida: "Salida", reservar: "Reserva" };
  const ICONO = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>', buscar: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    campana: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    escanear: '<path d="M4 9V6a2 2 0 0 1 2-2h3M15 4h3a2 2 0 0 1 2 2v3M20 15v3a2 2 0 0 1-2 2h-3M9 20H6a2 2 0 0 1-2-2v-3M7 12h10"/>',
    entrada: '<path d="M12 4v11M7 10.5l5 5 5-5M5 20h14"/>', salida: '<path d="M12 20V9M7 13.5l5-5 5 5M5 4h14"/>',
    reservar: '<rect x="6" y="4.5" width="12" height="16" rx="2"/><path d="M9.5 3h5v3h-5zM9 11h6M9 15h4"/>',
    ubicaciones: '<path d="M12 21s-6.5-6-6.5-11a6.5 6.5 0 0 1 13 0c0 5-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    productos: '<path d="m12 3 8 4.5v9L12 21l-8-4.5v-9z"/><path d="m4 7.5 8 4.5 8-4.5M12 12v9"/>',
    movimientos: '<path d="M4 8h14l-3.5-3.5M20 16H6l3.5 3.5"/>', flecha: '<path d="m9 5 7 7-7 7"/>',
  };
  const icono = (n) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONO[n]}</svg>`;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const simple = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const hora = () => new Date().toLocaleTimeString("es-ES", { hour: "2-digit", minute: "2-digit" });

  // Un QR de adorno, siempre igual para el mismo código: no se puede leer, solo lo parece.
  function qr(texto) {
    let semilla = [...texto].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
    const azar = () => ((semilla = (semilla * 1664525 + 1013904223) >>> 0) / 2 ** 32);
    const enEsquina = (x, y) => (x < 8 && y < 8) || (x > 12 && y < 8) || (x < 8 && y > 12);
    let d = "M0 0h7v7H0zM14 0h7v7h-7zM0 14h7v7H0z";
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) if (!enEsquina(x, y) && azar() < .48) d += `M${x} ${y}h1v1h-1z`;
    return `<svg class="qr" viewBox="-1 -1 23 23" shape-rendering="crispEdges" aria-hidden="true"><path d="${d}"/><path class="qr-blanco" d="M1 1h5v5H1zM15 1h5v5h-5zM1 15h5v5H1z"/><path d="M2 2h3v3H2zM16 2h3v3h-3zM2 16h3v3H2z"/></svg>`;
  }

  const pantalla = $("[data-pantalla]");
  const etiquetas = $("[data-etiquetas]");
  let sitios, movimientos, vista, actual, busqueda, avisoTiempo;

  const estado = (a) => {
    const libre = a.hay - a.reservado;
    if (libre <= 0) return ["agotado", "Sin libres"];
    if (a.hay <= a.minimo) return ["bajo", "Bajo mínimo"];
    return ["ok", "OK"];
  };
  const alertas = () => sitios.flatMap((s) => s.articulos).filter((a) => estado(a)[0] !== "ok").length;

  function marco(titulo, cuerpo) {
    const n = alertas();
    return `<header class="app-barra">
        <span class="app-redondo">${icono("menu")}</span><b>Club de Rugby</b>
        <span class="app-pastilla"><button type="button" data-ir="productos" aria-label="Buscar productos">${icono("buscar")}</button>
          <button type="button" data-ir="avisos" aria-label="${n} artículos necesitan atención">${icono("campana")}${n ? `<i>${n}</i>` : ""}</button><span class="app-avatar">M</span></span>
      </header>
      <div class="app-contenido">${titulo}${cuerpo}</div>
      <nav class="app-pie" aria-label="Secciones de la aplicación">
        ${[["ubicaciones", "Ubicaciones"], ["productos", "Productos"]].map(([v, t]) => `<button type="button" data-ir="${v}" ${vista === v ? 'aria-current="page"' : ""}>${icono(v)}<span>${t}</span></button>`).join("")}
        <button type="button" class="app-escanear" data-escanear>${icono("escanear")}<span>Escanear</span></button>
        ${[["avisos", "Avisos", "campana"], ["movimientos", "Movimientos", "movimientos"]].map(([v, t, i]) => `<button type="button" data-ir="${v}" ${vista === v ? 'aria-current="page"' : ""}>${icono(i)}<span>${t}</span></button>`).join("")}
      </nav>
      <p class="app-aviso" data-aviso role="status"></p>`;
  }

  function filaArticulo(a, s, conSitio = false) {
    const [clase, texto] = estado(a);
    const libre = a.hay - a.reservado;
    return `<li class="app-articulo" data-ref="${a.ref}" data-sitio="${s.codigo}">
        <div class="app-articulo-nombre"><b>${esc(a.nombre)}</b><code>${a.ref}</code>${conSitio ? `<button type="button" class="app-chip" data-abrir="${s.codigo}">${s.codigo}</button>` : ""}</div>
        <div class="app-articulo-cifras"><strong>${a.hay}</strong>${a.reservado ? `<span>${libre} ${libre === 1 ? "libre" : "libres"} · ${a.reservado} ${a.reservado === 1 ? "reservado" : "reservados"}</span>` : ""}<em class="app-estado ${clase}">${texto}</em></div>
        <div class="app-articulo-acciones">
          <button type="button" data-accion="entrada">${icono("entrada")}Entrada</button>
          <button type="button" data-accion="salida" ${libre < 1 ? "disabled" : ""}>${icono("salida")}Salida</button>
          <button type="button" data-accion="reservar" ${libre < 1 ? "disabled" : ""}>${icono("reservar")}Reservar</button>
        </div></li>`;
  }

  const listaProductos = () => {
    const texto = simple(busqueda.trim());
    const filas = sitios.flatMap((s) => s.articulos.map((a) => [a, s])).filter(([a, s]) => !texto || simple(`${a.nombre} ${a.ref} ${s.codigo} ${s.nombre}`).includes(texto));
    return filas.length ? filas.map(([a, s]) => filaArticulo(a, s, true)).join("") : `<li class="app-vacio">Nada coincide con «${esc(busqueda)}».</li>`;
  };

  function pintar() {
    let html;
    if (vista === "sitio") {
      const s = sitios[actual];
      html = marco(`<p class="app-migas">${esc(s.lugar)} ›</p><h3 class="app-titulo">${s.codigo} · ${esc(s.nombre)}</h3><p class="app-sub">Ubicación · ${s.articulos.length} artículos</p>`,
        `<ul class="app-tarjeta">${s.articulos.map((a) => filaArticulo(a, s)).join("")}</ul>`);
    } else if (vista === "ubicaciones") {
      html = marco(`<h3 class="app-titulo">Ubicaciones</h3><p class="app-sub">Escanea su etiqueta o elige una.</p>`,
        `<ul class="app-tarjeta">${sitios.map((s, i) => {
          const n = s.articulos.filter((a) => estado(a)[0] !== "ok").length;
          return `<li><button type="button" class="app-sitio" data-abrir="${s.codigo}"><code>${s.codigo}</code><span><b>${esc(s.nombre)}</b><small>${esc(s.lugar)} · ${s.articulos.length} artículos</small></span>${n ? `<em class="app-estado bajo">${n} avisos</em>` : ""}${icono("flecha")}</button></li>`;
        }).join("")}</ul>`);
    } else if (vista === "productos") {
      html = marco(`<h3 class="app-titulo">Productos</h3><label class="app-buscar">${icono("buscar")}<span class="solo-lector">Buscar productos</span><input type="search" placeholder="Nombre, referencia o sitio…" value="${esc(busqueda)}" data-buscar></label>`,
        `<ul class="app-tarjeta" data-resultados>${listaProductos()}</ul>`);
    } else if (vista === "avisos") {
      const filas = sitios.flatMap((s) => s.articulos.filter((a) => estado(a)[0] !== "ok").map((a) => filaArticulo(a, s, true)));
      html = marco(`<h3 class="app-titulo">Avisos</h3><p class="app-sub">Lo que hay que reponer o ya no queda libre.</p>`,
        `<ul class="app-tarjeta">${filas.join("") || '<li class="app-vacio">Todo en orden.</li>'}</ul>`);
    } else {
      html = marco(`<h3 class="app-titulo">Movimientos</h3><p class="app-sub">Quién movió qué, y cuándo. No se pueden borrar.</p>`,
        `<ul class="app-tarjeta app-historial">${movimientos.map(([h, tipo, , nombre, sitio, cant, quien]) => `<li><span class="app-tipo ${simple(tipo)}">${tipo}</span><span><b>${esc(nombre)}</b><small>${sitio} · ${esc(quien)} · ${h}</small></span><strong>${cant}</strong></li>`).join("")}</ul>`);
    }
    const desplazado = $(".app-contenido", pantalla)?.scrollTop ?? 0;
    pantalla.innerHTML = html;
    if (vista === "sitio" || vista === "productos" || vista === "avisos") $(".app-contenido", pantalla).scrollTop = desplazado;
    etiquetas.querySelectorAll("[data-etiqueta]").forEach((b) => b.setAttribute("aria-pressed", String(vista === "sitio" && sitios[actual].codigo === b.dataset.etiqueta)));
  }

  function ir(v, mantener = false) {
    if (!mantener) $(".app-contenido", pantalla) && ($(".app-contenido", pantalla).scrollTop = 0);
    vista = v;
    pintar();
    if (!mantener) $(".app-contenido", pantalla).scrollTop = 0;
  }
  const abrir = (codigo) => { actual = sitios.findIndex((s) => s.codigo === codigo); ir("sitio"); };

  function avisar(texto) {
    const p = $("[data-aviso]", pantalla);
    p.textContent = texto;
    p.classList.add("visible");
    clearTimeout(avisoTiempo);
    avisoTiempo = setTimeout(() => p.classList.remove("visible"), 2200);
  }

  function escanear(codigo) {
    const movil = $(".movil").getBoundingClientRect();
    if (movil.top < 0 || movil.bottom > innerHeight) $(".movil").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "center" });
    const visor = $("[data-visor]");
    const objetivo = codigo ?? sitios[(vista === "sitio" ? actual + 1 : 0) % sitios.length].codigo;
    const s = sitios.find((x) => x.codigo === objetivo);
    $("[data-visor-qr]").innerHTML = `${qr(s.codigo)}<b>${s.codigo}</b>`;
    visor.hidden = false;
    visor.classList.remove("leido");
    setTimeout(() => visor.classList.add("leido"), 650);
    setTimeout(() => { visor.hidden = true; abrir(objetivo); avisar(`Etiqueta leída · ${s.codigo} ${s.nombre}`); }, matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1150);
  }

  pantalla.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    if (b.dataset.ir) return ir(b.dataset.ir);
    if (b.dataset.abrir) return abrir(b.dataset.abrir);
    if (b.hasAttribute("data-escanear")) return escanear();
    const accion = b.dataset.accion;
    if (!accion) return;
    const fila = b.closest("[data-ref]");
    const s = sitios.find((x) => x.codigo === fila.dataset.sitio);
    const a = s.articulos.find((x) => x.ref === fila.dataset.ref);
    if (accion === "entrada") a.hay += 1;
    if (accion === "salida") a.hay -= 1;
    if (accion === "reservar") a.reservado += 1;
    const cant = accion === "entrada" ? "+1" : accion === "salida" ? "−1" : "1";
    movimientos.unshift([hora(), TIPOS[accion], a.ref, a.nombre, s.codigo, cant, "Tú"]);
    pintar();
    const [clase] = estado(a);
    avisar(`${TIPOS[accion]} registrada · ${a.nombre} ${cant}${clase === "ok" ? "" : clase === "bajo" ? " · bajo mínimo" : " · sin libres"}`);
    $(`[data-ref="${a.ref}"][data-sitio="${s.codigo}"] [data-accion="${accion}"]`, pantalla)?.focus();
  });
  pantalla.addEventListener("input", (e) => {
    if (!e.target.matches("[data-buscar]")) return;
    busqueda = e.target.value;
    $("[data-resultados]", pantalla).innerHTML = listaProductos();
  });

  etiquetas.innerHTML = INICIAL.map(([codigo, nombre, lugar]) =>
    `<button type="button" class="etiqueta-qr" data-etiqueta="${codigo}" aria-label="Escanear la etiqueta ${codigo}, ${nombre}">${qr(codigo)}<span><b>${codigo}</b><small>${nombre}</small><small>${lugar}</small></span></button>`).join("");
  etiquetas.addEventListener("click", (e) => { const b = e.target.closest("[data-etiqueta]"); if (b) escanear(b.dataset.etiqueta); });

  function reiniciar() {
    sitios = INICIAL.map(([codigo, nombre, lugar, lista]) => ({ codigo, nombre, lugar,
      articulos: lista.map(([ref, n, hay, reservado, minimo]) => ({ ref, nombre: n, hay, reservado, minimo })) }));
    movimientos = MOVIMIENTOS.map((m) => [...m]);
    busqueda = "";
    actual = 1;
    ir("sitio");
  }
  $("[data-reiniciar]").addEventListener("click", reiniciar);
  reiniciar();
})();
