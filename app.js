// Lógica de la página. Los datos se editan en catalogo.js, no acá.
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const tienda = window.TIENDA;
  const disenos = window.DISENOS || [];

  function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[c]);
  }

  function formatearPrecio(valor) {
    if (valor === undefined || valor === null || valor === "") return "";
    return "Gs. " + Number(valor).toLocaleString("es-PY").replace(/,/g, ".");
  }

  function precioHtml(item) {
    const precio = formatearPrecio(item.precio);
    if (!precio) return "";
    const anterior = item.precioAnterior
      ? `<span class="precio-anterior">${escapar(formatearPrecio(item.precioAnterior))}</span>` : "";
    return `${anterior}<span class="precio">${escapar(precio)}</span>`;
  }

  // Si falta una foto, se muestra un dibujo de remera.
  function remeraDibujo() {
    return `<svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Remera">
      <rect width="200" height="260" fill="#eceae6"/>
      <path d="M70 70 L45 80 L20 110 L42 126 L55 114 L55 195 L145 195 L145 114 L158 126 L180 110 L155 80 L130 70 Q100 92 70 70 Z"
        fill="#1a1a1a" stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }

  function imagen(src, alt, cargaDiferida = true) {
    if (!src) return remeraDibujo();
    return `<img src="${escapar(src)}" alt="${escapar(alt)}" ${cargaDiferida ? 'loading="lazy"' : ""} data-foto>`;
  }

  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && img.hasAttribute("data-foto")) img.outerHTML = remeraDibujo();
  }, true);

  // WhatsApp: abre el chat con un mensaje ya escrito.
  const numeroWhatsapp = String(tienda.whatsapp || "").replace(/\D/g, "");
  const linkWhatsapp = (texto) => `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(texto)}`;
  const iconoWhatsapp = document.querySelector(".icono-wa")?.outerHTML || "";
  const mensajeGeneral = `Hola ${tienda.nombre}! Vi su catálogo y quiero consultar por una remera.`;

  const fotosDe = (item) => (Array.isArray(item.fotos) && item.fotos.length) ? item.fotos : (item.imagen ? [item.imagen] : []);
  const linkDiseno = (d) => `#diseno-${encodeURIComponent(d.id)}`;

  // ---------- Textos generales ----------
  document.title = `${tienda.nombre} · Remeras personalizadas`;
  $("#nombre-tienda").textContent = tienda.nombre;
  $("#pie-nombre").textContent = tienda.nombre;
  $("#anuncio").textContent = tienda.anuncio || "";
  $("#anuncio").hidden = !tienda.anuncio;
  $("#eslogan").textContent = tienda.eslogan || "";
  $("#portada-etiqueta").textContent = tienda.portada?.etiqueta || "";
  $("#portada-titulo").textContent = tienda.portada?.titulo || tienda.nombre;
  $("#portada-texto").textContent = tienda.portada?.texto || "";
  $("#pie-texto").textContent = tienda.portada?.texto || "";
  $("#pie-legal").textContent = `© ${new Date().getFullYear()} ${tienda.nombre}. Remeras personalizadas.`;

  if (numeroWhatsapp) {
    $("#portada-whatsapp").href = linkWhatsapp(mensajeGeneral);
    $("#whatsapp-flotante").href = linkWhatsapp(mensajeGeneral);
  } else {
    $("#portada-whatsapp").hidden = true;
    $("#whatsapp-flotante").hidden = true;
  }

  // Portada: fotos de los diseños destacados (o los primeros).
  const destacados = (tienda.portada?.destacados || []).map((id) => disenos.find((d) => d.id === id)).filter(Boolean);
  $("#portada-fotos").innerHTML = (destacados.length ? destacados : disenos).slice(0, 3).map((d, i) => `
    <a class="portada-foto portada-foto-${i + 1}" href="${linkDiseno(d)}">${imagen(fotosDe(d)[0], d.nombre, false)}</a>`).join("");

  // ---------- Catálogo ----------
  const categorias = ["Todos", ...new Set(disenos.map((d) => d.categoria).filter(Boolean))];
  let categoriaActual = "Todos";

  $("#pie-categorias").innerHTML = categorias.slice(1).map((c) =>
    `<li><a href="#categoria-${encodeURIComponent(c)}">${escapar(c)}</a></li>`).join("");

  function tarjeta(d) {
    return `
      <a class="tarjeta" href="${linkDiseno(d)}">
        <div class="foto">
          ${imagen(fotosDe(d)[0], d.nombre)}
          ${d.etiqueta ? `<span class="etiqueta">${escapar(d.etiqueta)}</span>` : ""}
        </div>
        <div class="info">
          ${d.categoria ? `<span class="categoria">${escapar(d.categoria)}</span>` : ""}
          <h3>${escapar(d.nombre)}</h3>
          ${precioHtml(d) ? `<div>${precioHtml(d)}</div>` : ""}
          ${d.descripcion ? `<p class="descripcion">${escapar(d.descripcion)}</p>` : ""}
        </div>
      </a>`;
  }

  function pintarFiltros() {
    $("#filtros").innerHTML = categorias.map((c) =>
      `<button class="chip ${c === categoriaActual ? "activo" : ""}" type="button" data-categoria="${escapar(c)}">${escapar(c)}</button>`
    ).join("");
  }
  $("#filtros").addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    categoriaActual = chip.dataset.categoria;
    pintarFiltros();
    pintarDisenos();
  });

  function pintarDisenos() {
    const lista = disenos.filter((d) => categoriaActual === "Todos" || d.categoria === categoriaActual);
    $("#grilla-disenos").innerHTML = lista.length
      ? lista.map(tarjeta).join("")
      : `<p class="vacio">No hay diseños en esta categoría.</p>`;
  }

  // ---------- Ficha de un diseño (solo para ver) ----------
  function mostrarDiseno(id) {
    const d = disenos.find((x) => String(x.id) === id);
    if (!d) return mostrarInicio();

    const fotos = fotosDe(d);
    const talles = d.talles || tienda.talles || [];

    $("#migas-producto").innerHTML = `<a href="#">Inicio</a><span>/</span><a href="#catalogo">Catálogo</a><span>/</span>` +
      (d.categoria ? `<a href="#categoria-${encodeURIComponent(d.categoria)}">${escapar(d.categoria)}</a><span>/</span>` : "") +
      `<strong>${escapar(d.nombre)}</strong>`;

    $("#producto").innerHTML = `
      <div class="galeria">
        <div class="galeria-principal" id="foto-principal">${imagen(fotos[0], d.nombre, false)}</div>
        ${fotos.length > 1 ? `<div class="miniaturas">${fotos.map((f, i) => `
          <button class="miniatura ${i === 0 ? "activa" : ""}" type="button" data-src="${escapar(f)}" aria-label="Foto ${i + 1}">
            ${imagen(f, `${d.nombre} ${i + 1}`)}</button>`).join("")}</div>` : ""}
      </div>
      <div class="detalle">
        <span class="categoria">${escapar(d.categoria || "Diseño")}</span>
        <h1>${escapar(d.nombre)}</h1>
        <div class="fila-precio">${precioHtml(d)}</div>
        ${d.descripcion ? `<h4>Descripción</h4><p class="texto">${escapar(d.descripcion)}</p>` : ""}
        ${talles.length ? `<h4>Talles disponibles</h4><p class="texto">${talles.map(escapar).join(" · ")}</p>` : ""}
        ${numeroWhatsapp ? `<a class="boton boton-whatsapp boton-ancho" target="_blank" rel="noopener"
          href="${escapar(linkWhatsapp(`Hola ${tienda.nombre}! Me interesa el diseño "${d.nombre}".\n${location.origin}${location.pathname}${linkDiseno(d)}`))}">
          ${iconoWhatsapp} Consultar por WhatsApp</a>` : ""}
      </div>`;

    const otros = disenos.filter((x) => x !== d)
      .sort((a, b) => (b.categoria === d.categoria) - (a.categoria === d.categoria));
    $("#relacionados").innerHTML = otros.slice(0, 5).map(tarjeta).join("");

    $("#vista-inicio").hidden = true;
    $("#vista-producto").hidden = false;
    window.scrollTo(0, 0);
  }

  $("#producto").addEventListener("click", (e) => {
    const mini = e.target.closest(".miniatura");
    if (!mini) return;
    document.querySelectorAll(".miniatura").forEach((m) => m.classList.toggle("activa", m === mini));
    $("#foto-principal").innerHTML = imagen(mini.dataset.src, "", false);
  });

  // ---------- Navegación por el link (#...) ----------
  function mostrarInicio() {
    $("#vista-producto").hidden = true;
    $("#vista-inicio").hidden = false;
  }

  function navegar() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const diseno = hash.match(/^diseno-(.+)$/);
    const categoria = hash.match(/^categoria-(.+)$/);
    if (diseno) return mostrarDiseno(diseno[1]);

    if (categoria && categorias.includes(categoria[1])) {
      categoriaActual = categoria[1];
      pintarFiltros();
      pintarDisenos();
    }
    mostrarInicio();
    if (hash === "catalogo" || categoria) $("#catalogo").scrollIntoView({ block: "start" });
    else window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", navegar);

  pintarFiltros();
  pintarDisenos();
  navegar();
})();
