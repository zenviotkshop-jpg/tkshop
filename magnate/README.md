# Magnate · simulador de vida

Simulador de vida realista en español, inspirado en los juegos de magnates. Empiezas con 16 años, recién terminada la ESO, y decides qué hacer con tu vida hasta que mueres; si tienes hijos, sigues jugando con tu heredero.

Abre `index.html` en el navegador. La partida se guarda sola en el navegador.

## Archivos

- `index.html`: la página.
- `estilo.css`: estilos. **Los colores están al principio, en variables** (`--verde`, `--naranja`…).
- `datos.js`: todo el contenido (carreras, FP, trabajos, oposiciones, negocios, inversiones y compras). Para añadir algo, añade una línea a la lista que toque.
- `juego.js`: la lógica y la interfaz.

## Qué se puede hacer

El juego gira alrededor del dinero: empezar de cero y llegar a millonario.

- **El tiempo avanza de año en año** con el botón «Pasar al año siguiente». Si en mitad del año hay que decidir algo, el año se para y el botón pasa a «Seguir con el año».
- **Personajes aleatorios**: ciudad (30, con alquileres, sueldos y clientes distintos), familia (de humilde a rica, con los trabajos de tus padres, hermanos y herencia futura), 2 o 3 rasgos (buena memoria, pico de oro, vena comercial, asma, infartos en la familia…), salud de base y aspecto. Puedes pedir otra persona antes de empezar.
- **Salud**: 21 enfermedades reales que aparecen según la edad y la genética. Eliges sanidad pública (gratis, con lista de espera), hospital privado (más rápido, y más barato con seguro) o tratamiento en el extranjero. Las bajas reducen el sueldo y frenan tus empresas.
- **Empresas**: 56 tipos, desde pasear perros con 100 € hasta una aerolínea. Autónomo o sociedad limitada, cuenta de resultados anual, locales, precios, publicidad, gerente, tu sueldo, dividendos, préstamos con aval, impuestos (IRPF, sociedades al 25 % o 15 % al empezar), concurso de acreedores y venta. Las startups lanzan producto, levantan rondas (presemilla a Serie C) y pueden venderse por millones.
- **Trabajo**: más de 340 empleos (sin estudios, FP, universidad, directivos con años de experiencia, en el extranjero, a comisión), 30 oposiciones y el MIR.
- **Finanzas**: acciones reales (Inditex, Santander, Apple, Nvidia…), índices, bonos, oro, petróleo y criptomonedas con su volatilidad real, partiendo de precios aproximados de finales de 2025. Después el mercado es simulado (no son cotizaciones en directo) y responde a crisis y a los tipos del BCE. También crowdlending y business angel.
- **Estudios** del sistema español por pasos, compras (casas, coches, arte, reliquias…), pareja, hijos y herencia entre generaciones.
