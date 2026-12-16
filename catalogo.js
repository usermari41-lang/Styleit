// ===============================================================
//  DATOS DEL CATÁLOGO: este es el único archivo que hay que editar.
//  Ver docs/como-editar.md
// ===============================================================

window.TIENDA = {
  nombre: "Styleit",
  eslogan: "Elegí el diseño que más te guste.",
  // Texto de la barra negra de arriba (dejalo "" para ocultarla)
  anuncio: "Remeras personalizadas con tu diseño",
  // Número de WhatsApp con código de país, sin + ni espacios
  whatsapp: "595971189587",
  // Portada de la página
  portada: {
    etiqueta: "Nueva colección",
    titulo: "Remeras personalizadas a tu estilo",
    texto: "Anime, Japón, música, autos y más. Estampamos el diseño que quieras en tu remera.",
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
  { id: "death-note", nombre: "Death Note", categoria: "Anime", imagen: "imagenes/death-note.jpg",
    descripcion: "Ilustración gótica grande en negro sobre remera crema.", precio: "", etiqueta: "Nuevo" },
  { id: "parasyte", nombre: "Parasyte", categoria: "Anime", imagen: "imagenes/parasyte.jpg",
    descripcion: "Viñetas del manga y la frase “Maybe humans are the closest thing to demons alive”.", precio: "", etiqueta: "Nuevo" },
  { id: "linterna-verde", nombre: "Are you afraid?", categoria: "Cómics", imagen: "imagenes/linterna-verde.jpg",
    descripcion: "Logo en verde en el pecho y retrato con la frase en la espalda.", precio: "", etiqueta: "Nuevo" },
  { id: "anti-social-club", nombre: "Anti Social Social Club", categoria: "Streetwear", imagen: "imagenes/anti-social-club.jpg",
    descripcion: "Texto chico en el pecho y grande en la espalda.", precio: "", etiqueta: "Nuevo" },
  { id: "chica-gotica", nombre: "Chica gótica", categoria: "Dark", imagen: "imagenes/chica-gotica.jpg",
    descripcion: "Figura y letras góticas en blanco sobre negro.", precio: "", etiqueta: "Nuevo" },
  { id: "tokyo-fuji", nombre: "Tokyo Fuji", categoria: "Japón", imagen: "imagenes/tokyo-fuji.jpg",
    descripcion: "Monte Fuji, pagoda y viñetas japonesas en la espalda.", precio: "" },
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
