// Lógica de la página. Los datos se editan en catalogo.js, no acá.
(function () {
  "use strict";

  const $ = (sel) => document.querySelector(sel);
  const tienda = window.TIENDA;
  const disenos = window.DISENOS || [];
  const remeras = window.REMERAS || [];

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

  // Dibujo de remera que se muestra si todavía no hay foto.
  function remeraDibujo(color) {
    const c = escapar(color || "#d9d4cc");
    return `<svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Remera">
      <rect width="200" height="260" fill="#eceae6"/>
      <path d="M70 70 L45 80 L20 110 L42 126 L55 114 L55 195 L145 195 L145 114 L158 126 L180 110 L155 80 L130 70 Q100 92 70 70 Z"
        fill="${c}" stroke="rgba(0,0,0,.18)" stroke-width="2" stroke-linejoin="round"/>
    </svg>`;
  }

  function imagen(src, alt, color, cargaDiferida = true) {
    if (!src) return remeraDibujo(color);
    return `<img src="${escapar(src)}" alt="${escapar(alt)}" ${cargaDiferida ? 'loading="lazy"' : ""} data-color="${escapar(color || "")}">`;
  }

  // Si una imagen no existe, se reemplaza por el dibujo.
  document.addEventListener("error", (e) => {
    const img = e.target;
    if (img.tagName === "IMG" && img.dataset.color !== undefined) img.outerHTML = remeraDibujo(img.dataset.color);
  }, true);

  const fotosDe = (item) => (Array.isArray(item.fotos) && item.fotos.length) ? item.fotos : (item.imagen ? [item.imagen] : []);
  const colorBase = (item) => item.color || item.colores?.[0]?.hex;

  // Los colores se aplican desde JS para no escribir estilos en el HTML.
  function pintarColores(contenedor) {
    contenedor.querySelectorAll("[data-hex]").forEach((el) => { el.style.background = el.dataset.hex; });
  }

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

  // Portada: fotos de los diseños destacados (o los primeros).
  const destacados = (tienda.portada?.destacados || []).map((id) => disenos.find((d) => d.id === id)).filter(Boolean);
  const fotosPortada = (destacados.length ? destacados : disenos).slice(0, 3);
  $("#portada-fotos").innerHTML = fotosPortada.map((d, i) => `
    <a class="portada-foto portada-foto-${i + 1}" href="#diseno-${encodeURIComponent(d.id)}">
      ${imagen(fotosDe(d)[0], d.nombre, colorBase(d), false)}
    </a>`).join("");

  // ---------- Catálogo ----------
  const categorias = ["Todos", ...new Set(disenos.map((d) => d.categoria).filter(Boolean))];
  let categoriaActual = "Todos";

  $("#pie-categorias").innerHTML = categorias.slice(1).map((c) =>
    `<li><a href="#categoria-${encodeURIComponent(c)}">${escapar(c)}</a></li>`).join("");
  $("#pie-remeras").innerHTML = remeras.map((r) =>
    `<li><a href="#remera-${encodeURIComponent(r.id)}">${escapar(r.nombre)}</a></li>`).join("");

  function tarjeta(tipo, item) {
    const colores = item.colores || [];
    return `
      <a class="tarjeta" href="#${tipo}-${encodeURIComponent(item.id)}">
        <div class="foto">
          ${imagen(fotosDe(item)[0], item.nombre, colorBase(item))}
          ${item.etiqueta ? `<span class="etiqueta">${escapar(item.etiqueta)}</span>` : ""}
        </div>
        <div class="info">
          ${item.categoria ? `<span class="categoria">${escapar(item.categoria)}</span>` : ""}
          <h3>${escapar(item.nombre)}</h3>
          ${precioHtml(item) ? `<div>${precioHtml(item)}</div>` : ""}
          ${item.descripcion ? `<p class="descripcion">${escapar(item.descripcion)}</p>` : ""}
          ${colores.length ? `<div class="muestras">${colores.map((c) =>
            `<span class="muestra" title="${escapar(c.nombre)}" data-hex="${escapar(c.hex)}"></span>`).join("")}</div>` : ""}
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
      ? lista.map((d) => tarjeta("diseno", d)).join("")
      : `<p class="vacio">No hay diseños en esta categoría.</p>`;
  }

  function pintarRemeras() {
    $("#grilla-remeras").innerHTML = remeras.length
      ? remeras.map((r) => tarjeta("remera", r)).join("")
      : `<p class="vacio">Pronto vamos a cargar las remeras disponibles.</p>`;
    pintarColores($("#grilla-remeras"));
  }

  function mostrarPestana(vista) {
    document.querySelectorAll(".pestana").forEach((b) => {
      const activa = b.dataset.vista === vista;
      b.classList.toggle("activa", activa);
      b.setAttribute("aria-selected", activa);
    });
    $("#bloque-disenos").hidden = vista !== "disenos";
    $("#bloque-remeras").hidden = vista !== "remeras";
  }
  document.querySelectorAll(".pestana").forEach((b) => {
    b.addEventListener("click", () => { location.hash = b.dataset.vista === "remeras" ? "remeras" : "catalogo"; });
  });

  // ---------- Ficha de producto (solo para ver) ----------
  function mostrarProducto(tipo, id) {
    const item = (tipo === "diseno" ? disenos : remeras).find((x) => String(x.id) === id);
    if (!item) return mostrarInicio();

    const fotos = fotosDe(item);
    const talles = item.talles || tienda.talles || [];

    $("#migas-producto").innerHTML = `<a href="#">Inicio</a><span>/</span>` +
      (tipo === "diseno"
        ? `<a href="#catalogo">Diseños</a><span>/</span>${item.categoria ? `<a href="#categoria-${encodeURIComponent(item.categoria)}">${escapar(item.categoria)}</a><span>/</span>` : ""}`
        : `<a href="#remeras">Remeras disponibles</a><span>/</span>`) +
      `<strong>${escapar(item.nombre)}</strong>`;

    let disponible = "";
    if (tipo === "diseno" && remeras.length) {
      disponible = `<h4>Disponible en</h4><div class="etiquetas">${remeras.map((r) =>
        `<a class="tag" href="#remera-${encodeURIComponent(r.id)}">${escapar(r.nombre)}</a>`).join("")}</div>`;
    }
    const colores = item.colores || [];
    const coloresHtml = colores.length ? `<h4>Colores</h4><div class="etiquetas">${colores.map((c) =>
      `<span class="tag"><span class="muestra" data-hex="${escapar(c.hex)}"></span>${escapar(c.nombre)}</span>`).join("")}</div>` : "";
    const tallesHtml = talles.length ? `<h4>Talles</h4><div class="etiquetas">${talles.map((t) =>
      `<span class="tag tag-talle">${escapar(t)}</span>`).join("")}</div>` : "";

    $("#producto").innerHTML = `
      <div class="galeria">
        <div class="galeria-principal" id="foto-principal">${imagen(fotos[0], item.nombre, colorBase(item), false)}</div>
        ${fotos.length > 1 ? `<div class="miniaturas">${fotos.map((f, i) => `
          <button class="miniatura ${i === 0 ? "activa" : ""}" type="button" data-foto="${escapar(f)}" aria-label="Foto ${i + 1}">
            ${imagen(f, `${item.nombre} ${i + 1}`)}</button>`).join("")}</div>` : ""}
      </div>
      <div class="detalle">
        <span class="categoria">${tipo === "diseno" ? `Diseño · ${escapar(item.categoria || "")}` : "Remera lisa"}</span>
        <h1>${escapar(item.nombre)}</h1>
        ${precioHtml(item) ? `<div class="fila-precio">${precioHtml(item)}</div>` : `<div class="fila-precio"></div>`}
        ${item.descripcion ? `<h4>Descripción</h4><p class="texto">${escapar(item.descripcion)}</p>` : ""}
        ${disponible}${coloresHtml}${tallesHtml}
      </div>`;
    pintarColores($("#producto"));
    pintarRelacionados(tipo, item);

    $("#vista-inicio").hidden = true;
    $("#vista-producto").hidden = false;
    window.scrollTo(0, 0);
  }

  $("#producto").addEventListener("click", (e) => {
    const mini = e.target.closest(".miniatura");
    if (!mini) return;
    document.querySelectorAll(".miniatura").forEach((m) => m.classList.toggle("activa", m === mini));
    $("#foto-principal").innerHTML = imagen(mini.dataset.foto, "", "", false);
  });

  function pintarRelacionados(tipo, item) {
    const otros = (tipo === "diseno" ? disenos : remeras).filter((x) => x !== item);
    otros.sort((a, b) => (b.categoria === item.categoria) - (a.categoria === item.categoria));
    $("#relacionados").innerHTML = otros.slice(0, 5).map((x) => tarjeta(tipo, x)).join("");
    pintarColores($("#relacionados"));
  }

  // ---------- Navegación por el link (#...) ----------
  function mostrarInicio(pestana = "disenos") {
    $("#vista-producto").hidden = true;
    $("#vista-inicio").hidden = false;
    mostrarPestana(pestana);
  }

  function navegar() {
    const hash = decodeURIComponent(location.hash.slice(1));
    const producto = hash.match(/^(diseno|remera)-(.+)$/);
    const categoria = hash.match(/^categoria-(.+)$/);
    if (producto) return mostrarProducto(producto[1], producto[2]);

    if (categoria && categorias.includes(categoria[1])) {
      categoriaActual = categoria[1];
      pintarFiltros();
      pintarDisenos();
    }
    mostrarInicio(hash === "remeras" ? "remeras" : "disenos");
    if (hash === "remeras" || hash === "catalogo" || categoria) {
      $("#catalogo").scrollIntoView({ block: "start" });
    } else {
      window.scrollTo(0, 0);
    }
  }
  window.addEventListener("hashchange", navegar);

  pintarFiltros();
  pintarDisenos();
  pintarRemeras();
  navegar();
})();
