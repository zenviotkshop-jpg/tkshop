# Cómo subir la web a internet

Todo está preparado. Solo tienes que seguir estos pasos en orden.

## 1. Rellena tus datos (5 minutos)

Abre **`sitio.js`** y rellena lo de arriba:

- `dominio`: el dominio que vayas a comprar, por ejemplo `https://www.turutaacademica.es`.
- `titular`, `nif`, `direccion`, `email`: **obligatorios por ley** (LSSI) si la web tiene anuncios. Salen en el aviso legal, la privacidad y el contacto. Mientras estén vacíos, esas páginas muestran un aviso amarillo «Rellenar».
- `verHuecos`: ponlo en `false` para que no se vean los recuadros grises de «Publicidad» mientras no haya anuncios.

Después, en esta carpeta, ejecuta:

```
node tools/generar.mjs
```

Esto vuelve a crear las 120 páginas de carreras, las 23 de FP, el `sitemap.xml` y el `robots.txt` con tu dominio. Repítelo cada vez que cambies el dominio o los datos de las carreras.

## 2. Compra un dominio (≈ 10–15 € al año)

Un `.es` o `.com` en cualquier registrador: DonDominio, Dinahosting, Cloudflare Registrar, IONOS… Comprueba que el nombre no sea una marca de otra empresa.

## 3. Sube la web (gratis)

Recomendado: **Cloudflare Pages** (o Netlify, que funciona igual).

1. Crea una cuenta en pages.cloudflare.com.
2. «Create a project» → «Direct upload» → arrastra **esta carpeta entera** (`orientacion`).
   O conéctalo a este repositorio de GitHub con la carpeta raíz `orientacion` y sin comando de build.
3. En «Custom domains» añade tu dominio y sigue los pasos para apuntar el DNS.
4. Abre tu dominio y comprueba que todo va: los tests, la calculadora, el buscador y que el mapa de municipios carga.

El archivo `_headers` y la página `404.html` ya están listos para Cloudflare y Netlify.

## 4. Que te encuentre Google

1. Entra en **Google Search Console** (search.google.com/search-console) y añade tu dominio.
2. En «Sitemaps», envía `sitemap.xml`.
3. En unos días empezarán a salir las páginas de cada carrera («nota de corte enfermería», etc.).

## 5. Anuncios (Google AdSense)

AdSense suele pedir una web ya publicada, con contenido propio y con las páginas legales. Ya las tienes.

1. Solicita AdSense en adsense.google.com con tu dominio.
2. Cuando te aprueben, copia tu ID de editor (`ca-pub-…`) en `adsense` dentro de `sitio.js`.
3. **Obligatorio en Europa**: en AdSense, ve a «Privacidad y mensajes» y activa el mensaje de consentimiento del RGPD (es gratis y es una plataforma certificada por Google). Deja `cmpDeGoogle: true`.
4. Crea 3 bloques de anuncios (uno horizontal, uno cuadrado y uno para dentro de la lista) y pega sus IDs en `bloques`. Si no lo haces, puedes activar los «anuncios automáticos» en AdSense.
5. Vuelve a ejecutar `node tools/generar.mjs`: crea el archivo `ads.txt` que pide Google.
6. Deja `anunciosNoPersonalizados: true`: gran parte del público es menor de edad.

## 6. Estadísticas de visitas (opcional)

Si quieres Google Analytics, pega tu ID (`G-…`) en `analytics`. Aparecerá solo el aviso de cookies para pedir permiso.

## Antes de publicar, revisa

- [ ] Datos del titular rellenados en `sitio.js`
- [ ] Dominio cambiado y `node tools/generar.mjs` ejecutado
- [ ] `verHuecos: false` si todavía no hay anuncios
- [ ] Probado en el móvil
- [ ] Revisadas las notas de corte de las carreras más buscadas en las webs oficiales

## Qué hay en cada archivo

| Archivo | Para qué |
|---|---|
| `index.html` | La web principal (tests, buscador, calculadora, comparador) |
| `sitio.js` | **Tu configuración**, el aviso de cookies y los anuncios |
| `carreras/`, `fp/` | Una página por carrera y por familia de FP, para Google (se generan solas) |
| `aviso-legal.html`, `privacidad.html`, `cookies.html`, `contacto.html` | Páginas legales (se generan solas) |
| `municipios.json` | Municipios de España (datos de GeoNames, licencia CC BY 4.0) |
| `fonts/` | La tipografía Archivo, alojada en tu web (licencia OFL, así no se envían datos a Google Fonts) |
| `tools/generar.mjs` | El programa que crea las páginas sueltas |

## Novedades: guías, app y estadísticas

- **Guías** (`guias/`): becas, calendario, nota de la PAU, qué Bachillerato, FP o universidad, cuánto cuesta, la FP por dentro y familias. Se generan desde `tools/guias.mjs` con `node tools/generar.mjs`. **Revisa las cifras cada curso** (becas, fechas y precios) y cambia `REVISION` en ese archivo.
- **App instalable**: `manifest.webmanifest`, `sw.js` e `icon-*.png`. Funciona sola cuando la web está en tu dominio con https; en el móvil aparecerá «Instalar» o «Añadir a pantalla de inicio».
- **Estadísticas**: crea una propiedad en Google Analytics 4 y pega su ID (`G-…`) en `analytics` dentro de `sitio.js`. El aviso de cookies aparecerá solo.
