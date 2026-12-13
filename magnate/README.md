# Magnate

Juego de negocios en tiempo real, en español, al estilo de Business Empire. Empiezas con 12.000 € y un trabajo de repartidor, y compites por ser la mayor fortuna de España. Un minuto real es un día del juego.

Cada negocio se gestiona: compras furgonetas, coches o locales (tardan días en llegar), eliges precios, haces mejoras que cuestan dinero y tardan en terminarse, y decides si contratar gerente. El mercado solo pide cierto número de activos: si compras de más, los pagas igual. Y las cosas salen mal: averías, accidentes, inspecciones de Sanidad, bajas, robos, competencia, malas reseñas… Si te quedas en números rojos, el banco te embarga.

Abre `index.html` en el navegador. La partida se guarda sola. Mientras no juegas, los negocios con gerente rinden al 100 % y los demás al 40 % (como mucho 12 horas).

## Lo que lo hace distinto

1. **Proveedores propios.** 14 negocios, del food truck al banco. Si tienes el proveedor de un negocio (la granja para tus restaurantes, los camiones para tus supermercados…), sus gastos bajan un 10 % y no te afectan las subidas de precios.
2. **Rivales con nombre.** Diez magnates inventados crecen contigo en la lista de los más ricos de España. Compran locales, lanzan OPAs hostiles sobre tus negocios y puedes absorberlos comprando el 50 % de su grupo en bolsa.
3. **La ciudad.** Madrid en 12 barrios con 6 locales cada uno. Los locales dan alquiler; si tienes los 6 de un barrio lo dominas (alquiler ×2 y +5 % en todos tus negocios). Puedes ofrecer dinero a los rivales por sus locales.
4. **Bolsa, banco y dilemas.** Puedes pedir préstamos. Tu grupo puede salir a bolsa y vender acciones (cobras según el porcentaje que conservas, nunca menos del 51 %). Cada pocos minutos llega una decisión: huelgas, sobornos, paraísos fiscales, cárteles… La reputación multiplica tus ingresos y el riesgo puede traerte una inspección de Hacienda.

También hay mercados (IBEX 35, S&P 500, oro, bitcoin) y una tienda de lujo con más de 100 objetos con foto.

## Archivos

- `index.html`: la página.
- `estilo.css`: estilos. Los colores están al principio, en `:root`.
- `juego.js`: todo el juego (negocios, rivales, barrios, dilemas y pantallas).
- `tienda.js`: catálogo de lujo.
- `ilustraciones.js`: dibujos de respaldo para los objetos sin foto.
- `img/`: fotos (Unsplash).
