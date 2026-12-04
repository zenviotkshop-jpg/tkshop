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
