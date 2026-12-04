# Mi Setup Soñado

Web para diseñar tu setup gaming soñado: catálogo, favoritos y un creador donde colocas
mesa, PC, monitor, luces y decoración donde quieras. Se monetiza con **Amazon Afiliados**
(todos los botones "Ver en Amazon" llevan tu tag) y **Google AdSense** (huecos de anuncio
en inicio, catálogo y creador).

Es una web estática (HTML + CSS + JS, sin servidor ni base de datos).

## Probarla en tu ordenador
```bash
cd setup-sonado
python3 -m http.server 8000
# abre http://localhost:8000
```

## Archivos
| Archivo | Qué es |
|---|---|
| `js/config.js` | **Lo único que tienes que tocar**: tu tag de Amazon y tu ID de AdSense |
| `js/products.js` | Catálogo (añadir, quitar o cambiar productos) y setups de ejemplo |
| `js/art.js` | Dibujos de los productos |
| `js/app.js` | Lógica: catálogo, favoritos, creador, anuncios y cookies |
| `privacidad.html` | Plantilla de privacidad y cookies (rellénala con tus datos) |
| `ads.txt` | Lo pide AdSense; pon tu ID de editor |

## Monetización paso a paso
1. **Publica la web** (gratis): Netlify (arrastra la carpeta en app.netlify.com/drop),
   GitHub Pages o Cloudflare Pages. Mejor con dominio propio (~10 €/año): AdSense lo valora.
2. **Amazon Afiliados**: date de alta en afiliados.amazon.es con la URL de la web y
   pon tu ID (acaba en `-21`) en `amazonTag`. Tienes 180 días para conseguir 3 ventas o
   cierran la cuenta.
3. **AdSense**: solicítalo en adsense.google.com, pega tu `ca-pub-...` en `adsenseClient`,
   crea 4 bloques de anuncio (top, feed, sidebar, footer) y pon sus IDs en `adSlots`.
   Edita `ads.txt`. Hasta que te aprueben se ven huecos grises de muestra.
4. **Cookies en la UE**: Google exige un gestor de consentimiento certificado (CMP).
   Lo más fácil es activar el suyo gratis en AdSense → Privacidad y mensajes → RGPD.
   Cuando lo actives puedes quitar el aviso de cookies propio de la web.

## Añadir un producto
En `js/products.js`, copia una línea parecida y cambia `id`, `name`, `desc`, `q` (lo que se
busca en Amazon) y los colores de `o`. Si quieres enlazar a un producto concreto, añade
`url: 'https://www.amazon.es/dp/ASIN'`; el tag se añade solo.

> No se muestran precios ni fotos de Amazon a propósito: sus normas solo lo permiten
> si se sacan de su API (PA-API), que se activa tras tus primeras ventas.

## Catálogo (diciembre 2026)
Unos 75 productos reales elegidos a partir de guías y reseñas de 2026 (Xataka, Profesional
Review, PcComponentes, m8d.io, Geeknetic, PC Gamer…): los más populares, los de mejor
calidad-precio y opciones baratas. Cada uno lleva una etiqueta (Barato / Calidad-precio /
Premium) y, si toca, "🔥 Muy popular" o "⭐ Mejor calidad-precio".

Los enlaces buscan el **modelo exacto** en Amazon con tu tag. Cuando quieras fijar un
producto concreto, copia su enlace de Amazon en el campo `url`.

### Fotos de los productos
Amazon solo deja usar sus fotos si vienen de su API oficial (PA-API), que te activan tras
tus primeras ventas. Cuando la tengas, pon la URL de la foto en el campo `img` del producto
y el catálogo la mostrará en lugar del dibujo. El creador de setups sigue usando los dibujos,
porque las fotos tienen fondo blanco y no encajan en la habitación.

## Creador de setups
- 28 colores de pared + selector de color libre (para poner el color exacto de tu cuarto).
- 6 tipos de pared: lisa, ladrillo, listones de madera, zócalo de paneles, rayas, microcemento.
- 8 suelos: parquet claro, roble, nogal, tarima gris, baldosas, moqueta…
- Luz de día, tarde o noche: de noche las luces RGB iluminan la pared.
- Sombras en el suelo y la pared, y una "ventana" para que se parezca a tu habitación.
- 4 setups de ejemplo: Gaming RGB, Minimal blanco, Setup rosa y Streamer.

## Catálogo ampliado (v3)

- 13 apartados × 30 productos = **390 productos reales** (`js/products.js`, formato compacto de una fila por producto).
- Dibujos rehechos con volumen, materiales y reflejos: mesas en perspectiva (madera, carbono, cristal), sillas con costuras y perforado, PCs con placa, RAM, AIO y gráfica, monitores con escenas distintas, consolas, portátiles, VR, micros, luces Nanoleaf/Govee, neones con formas, etc.
- 5 setups de ejemplo (gaming, minimal, rosa, streamer, consola). En `PRESETS` puedes usar `'D'` como altura para "encima de la mesa".
- El catálogo muestra 48 productos y un botón "Ver más".

## Fotos reales de producto

1. Guarda las fotos (fondo blanco) en una carpeta y ejecuta `python3 tools/recortar_fotos.py carpeta` (necesita `pip install pillow numpy scipy`). Quita el fondo y las deja en `img/fotos/<id>.png`. Si una imagen trae varios productos en cuadrícula usa `--grid FILAS COLUMNAS --nombres id1,id2,…`.
2. Añade los ids a `js/fotos.js`. La web usará la foto en el catálogo, en el creador y en la imagen descargada.
3. Fotos de Amazon: solo con su API oficial (PA-API), que se activa tras tus primeras ventas como afiliado.
