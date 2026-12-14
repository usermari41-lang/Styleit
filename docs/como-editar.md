# Cómo editar la página

Styleit es una landing page simple (HTML, CSS y JavaScript, sin instalar nada).
Se comparte con un link: el cliente entra y ve la portada y los diseños.
Todo lo que cambia (textos, diseños, precios) está en **`catalogo.js`**.

## 1. Textos de la tienda

En `catalogo.js`, al principio (`TIENDA`):

- `nombre`: el nombre de la marca.
- `eslogan`: la frase debajo del título "Catálogo".
- `anuncio`: el texto de la barra negra de arriba. Si lo dejás `""`, la barra no aparece.
- `whatsapp`: número con código de país, sin `+` ni espacios (ej. `595971189587`). Se usa en el botón de la portada,
  el botón flotante y el botón "Consultar por WhatsApp" de cada diseño. Si lo dejás `""`, los botones no aparecen.
- `portada`: la etiqueta, el título grande y el texto de la portada, y en `destacados` los `id` de los 3 diseños que se muestran ahí.
- `talles`: los talles que se muestran en cada producto.

## 2. Agregar un diseño

1. Copiá la foto a la carpeta `imagenes/` con un nombre corto, sin espacios: `dragon-rojo.jpg`.
2. En `catalogo.js`, dentro de `DISENOS`, agregá una línea como esta:

```js
{ id: "dragon-rojo", nombre: "Dragón rojo", categoria: "Anime", imagen: "imagenes/dragon-rojo.jpg",
  descripcion: "Estampa en la espalda.", precio: 85000 },
```

- `id`: único, sin espacios (se usa en el link directo al diseño).
- `categoria`: los botones de filtro se crean solos con las categorías que uses.
- `precio`: en guaraníes, sin puntos. Se muestra como `Gs. 85.000`. Si lo dejás `""`, no se muestra precio.
- `precioAnterior` (opcional): precio tachado para mostrar una oferta, ej. `precioAnterior: 100000`.
- `etiqueta` (opcional): `"Nuevo"`, `"Más pedido"`, etc.
- `fotos` (opcional): varias fotos del mismo diseño (frente, espalda, puesta). Se muestran como miniaturas en la ficha:
  `fotos: ["imagenes/dragon-frente.jpg", "imagenes/dragon-espalda.jpg"]`.

Para quitar un diseño, borrá su línea.

## 3. Ver la página en la computadora

Abrí `index.html` con doble clic.

## 4. Publicar y obtener el link

La página se publica gratis con **GitHub Pages**:

1. Subí los cambios al repositorio (`git add .`, `git commit`, `git push`).
2. En GitHub: **Settings → Pages → Branch: `main` / carpeta `/ (root)` → Save**.
3. A los pocos minutos queda en: `https://usermari41-lang.github.io/Styleit/`

Ese es el link que le pasás al cliente o ponés en tu estado.

Si cambiás `app.js`, `catalogo.js` o `estilos.css`, subí también el número `?v=` que aparece en `index.html`
(por ejemplo de `?v=3` a `?v=4`). Así los celulares cargan la versión nueva y no una guardada.

## Links directos

- Al catálogo: `.../Styleit/#catalogo`
- A una categoría: `.../Styleit/#categoria-Anime`
- A un diseño: `.../Styleit/#diseno-tokyo-ghoul` (usa el `id` del diseño)
