# La Aurora

Landing page del restaurante y cafetería **La Aurora** — Calle 10 #26-251, Pasto, Nariño.

Son dos páginas sin proceso de compilación:

- `index.html`: la portada, con el menú resumido.
- `menu.html`: el menú completo. Dibuja `assets/menu-bunuelitos.pdf` y `assets/menu.pdf` dentro de la página con
  [PDF.js](https://mozilla.github.io/pdf.js/), así nadie sale del sitio ni descarga el PDF.

Las dos comparten `assets/estilos.css` y `assets/sitio.js`.

Para verla en tu computador hace falta un servidor local (abriendo `menu.html` con
doble clic el menú no carga, porque el navegador bloquea la lectura del PDF):

```bash
python3 -m http.server 8765
```

y abre <http://localhost:8765>.

## Cómo editarla

El contenido está en `index.html` y `menu.html`. Busca los comentarios `<!-- EDITA AQUÍ -->`
para los puntos que se cambian con más frecuencia:

| Qué | Dónde |
|---|---|
| Platos y precios (resumen) | Sección `<!-- ============ MENÚ ============ -->` de `index.html` |
| Menú completo | Reemplaza `assets/menu-bunuelitos.pdf` o `assets/menu.pdf` por el PDF nuevo, con el mismo nombre |
| Horarios | Sección `<!-- ====== UBICACIÓN Y HORARIOS ====== -->` |
| Teléfono / WhatsApp | Busca `573150702323` en `index.html`, `menu.html` y `assets/menu.js` |
| Dirección y mapa | Busca las coordenadas `1.2138078,-77.2873488` |

## Pendientes

- [ ] Menú real del restaurante con precios
- [ ] Horarios confirmados (solo está verificada la apertura a las 7:00 a.m.)
- [ ] Fotos propias del local y de los productos
- [ ] Imagen para compartir en redes (`og:image`) y dominio en `og:url`

## Marca

**Tipografía:** Domine (títulos, semibold) · Work Sans (cuerpo)

**Paleta:**

| Color | HEX | Uso |
|---|---|---|
| Amarillo | `#FFE600` | Acentos, sellos, títulos sobre vino |
| Vino tinto | `#601616` | Encabezados, botón principal, pie |
| Gris | `#DADADA` | Bordes y separadores |
| Verde | `#8BC34A` | Unidad **Restaurante** |
| Naranja | `#FFA000` | Unidad **Buñuelos / cafetería** |

El amarillo nunca se usa como color de texto sobre fondo claro: no alcanza el
contraste mínimo de accesibilidad. Va como fondo, con el vino encima.
