// ===============================================================
//  DATOS DEL CATÁLOGO: este es el único archivo que hay que editar.
//  Ver docs/como-editar.md
// ===============================================================

window.TIENDA = {
  nombre: "Styleit",
  eslogan: "Elegí el diseño y la remera que más te guste.",
  // Texto de la barra negra de arriba (dejalo "" para ocultarla)
  anuncio: "Remeras personalizadas con tu diseño",
  // Portada de la página
  portada: {
    etiqueta: "Nueva colección",
    titulo: "Remeras personalizadas a tu estilo",
    texto: "Anime, Japón, música, autos y más. Estampamos el diseño que quieras en la remera que elijas.",
    // ids de los 3 diseños que se muestran en la portada
    destacados: ["tokyo-ghoul", "tokyo-fuji", "bleach"],
  },
  // Talles que se ofrecen en todos los productos (cada uno puede tener los suyos)
  talles: ["S", "M", "L", "XL", "XXL"],
};

// Diseños para estampar. "precio" en guaraníes, sin puntos (85000).
// Si se deja vacío, no se muestra precio.
// "etiqueta" es opcional: "Nuevo", "Más vendido", etc.
window.DISENOS = [
  { id: "tokyo-fuji", nombre: "Tokyo Fuji", categoria: "Japón", imagen: "imagenes/tokyo-fuji.jpg",
    descripcion: "Monte Fuji, pagoda y viñetas japonesas en la espalda.", precio: "", etiqueta: "Nuevo" },
  { id: "afiche-japones", nombre: "Afiche japonés retro", categoria: "Japón", imagen: "imagenes/afiche-japones.jpg",
    descripcion: "Publicidad japonesa vintage en tono crema.", precio: "" },
  { id: "oyasumi", nombre: "Oyasumi", categoria: "Japón", imagen: "imagenes/oyasumi.jpg",
    descripcion: "Dibujo a mano alzada con ojos y la palabra “buenas noches” en japonés.", precio: "" },
  { id: "black-clover", nombre: "Black Clover", categoria: "Anime", imagen: "imagenes/black-clover.jpg",
    descripcion: "Frente y espalda. “My magic is never giving up”.", precio: "" },
  { id: "tokyo-ghoul", nombre: "Tokyo Ghoul", categoria: "Anime", imagen: "imagenes/tokyo-ghoul.jpg",
    descripcion: "Frente con el personaje y ciempiés en la espalda.", precio: "", etiqueta: "Más pedido" },
  { id: "bleach", nombre: "Bleach", categoria: "Anime", imagen: "imagenes/bleach.jpg",
    descripcion: "Remera beige lavada con estampa en negro.", precio: "" },
  { id: "speed-street", nombre: "Speed Street", categoria: "Autos", imagen: "imagenes/speed-street.jpg",
    descripcion: "Auto deportivo blanco con texto “Lowkey Street Aesthetics”.", precio: "" },
  { id: "nirvana-kurt", nombre: "Nirvana", categoria: "Música", imagen: "imagenes/nirvana-kurt.jpg",
    descripcion: "Estampa grande estilo afiche de banda.", precio: "" },
  { id: "arana", nombre: "Araña", categoria: "Dark", imagen: "imagenes/arana.jpg",
    descripcion: "Araña y telaraña en gris sobre negro.", precio: "" },
  { id: "polo-calavera", nombre: "Polo calavera", categoria: "Dark", imagen: "imagenes/polo-calavera.jpg",
    descripcion: "Chomba negra con calavera y cruces en blanco.", precio: "" },
  { id: "gato-vhs", nombre: "Gato VHS", categoria: "Divertidas", imagen: "imagenes/gato-vhs.jpg",
    descripcion: "Foto de gato con fecha estilo cámara de los 90.", precio: "" },
];

// Remeras lisas disponibles para estampar. Si "imagen" está vacía,
// se muestra un dibujo de remera con el primer color.
window.REMERAS = [
  { id: "clasica", nombre: "Remera clásica", imagen: "", precio: "",
    descripcion: "Cuello redondo, algodón.",
    colores: [
      { nombre: "Negro", hex: "#1a1a1a" },
      { nombre: "Blanco", hex: "#f5f5f5" },
      { nombre: "Gris", hex: "#9a9a9a" },
    ] },
  { id: "oversize", nombre: "Remera oversize", imagen: "", precio: "",
    descripcion: "Corte holgado, hombro caído.",
    colores: [
      { nombre: "Negro", hex: "#1a1a1a" },
      { nombre: "Beige", hex: "#e6dccb" },
      { nombre: "Blanco", hex: "#f5f5f5" },
    ] },
  { id: "lavada", nombre: "Remera lavada (acid wash)", imagen: "", precio: "",
    descripcion: "Efecto gastado vintage.",
    colores: [
      { nombre: "Negro lavado", hex: "#3a3a3a" },
      { nombre: "Beige lavado", hex: "#d8ccb6" },
    ] },
  { id: "chomba", nombre: "Chomba (polo)", imagen: "", precio: "",
    descripcion: "Cuello con botones.",
    colores: [
      { nombre: "Negro", hex: "#1a1a1a" },
      { nombre: "Blanco", hex: "#f5f5f5" },
    ] },
];
