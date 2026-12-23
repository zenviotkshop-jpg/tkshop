# Historias de bloques — guía de estilo, ideas y guion

Sacado de medir las 6 referencias (fotogramas, subtítulos, cortes y volumen), no de memoria.

## 1. Qué hacen las referencias

| Referencia | Premisa | Lo gigante | Duración | Corte medio |
|---|---|---|---|---|
| robloxdafilms | Un monstruo que solo se mueve a oscuras | Esqueleto en la plaza | 98 s | 1,6 s |
| wachiblox | Una piñata que se traga a quien falla | Piñata en el árbol | 132 s | 1,3 s |
| **sandiacuadrada777** (la única Minecraft pura) | El pueblo saca el sol del mar con una cuerda | Sol cúbico | 181 s | 2,2 s |
| cheniohistorias | Cada año dejan a alguien fuera para el espantapájaros | Espantapájaros | 148 s | 1,3 s |
| irvintovar_ | Todos tienen millones de seguidores menos él | Marcador sobre cada cabeza | 103 s | 1,5 s |
| niloco13 | Dos volcanes lanzan a la gente al sol | Volcanes y sol con cara | 66 s | 1,4 s |

### La fórmula común
1. **Segundo 0:** «En este pueblo…» + una norma absurda contada como si fuera normal. Sin saludo ni presentación.
2. **0–15 s:** la norma se demuestra con chistes de 1–2 s (el alcalde, la panadera, la abuela).
3. **«Solo hay una regla»:** una prohibición clara. El espectador ya sabe qué se va a romper.
4. **Protagonista en primera persona con un defecto** (llega tarde, no atina, es el último, tiene cero).
5. **Se rompe la regla.** Todo empeora en escalera.
6. **El defecto es la solución.** Es lo que da el final redondo.
7. **Cierre:** giro emotivo, o decisión A/B, o pregunta. Nunca «dale a like» a secas.

**Regla del canal: una historia por vídeo.** Empieza y acaba en el mismo vídeo, sin «parte 2». Mejor si va con la fecha en la que se publica.

**Varios escenarios y varios personajes en cada vídeo.** Las referencias cambian de sitio cada pocos segundos (la de la sandía pasa por calle, muelle, fondo del mar, abismo, otro pueblo y espacio) y casi siempre hay un familiar en peligro y diálogos entre comillas. Mínimo por episodio: 4 escenarios y un aliado. **El malo es opcional:** a veces hay uno, a veces nadie lo es, y no siempre es el alcalde.

### La historia tiene que aguantar preguntas
El mundo puede ser absurdo, pero cumple sus propias reglas. Antes de animar nada, contestar a esto con el guion delante:
1. **¿Qué se pierde de verdad?** Si el castigo da igual o dentro se está bien, no hay historia.
2. **¿Por qué no se ha escapado nadie antes?** Si se puede salir, saldría todo el mundo.
3. **¿Por qué el protagonista sí puede?** Por algo que ya se ha visto en los primeros 30 segundos, no por suerte.
4. **¿Por qué hace lo que hace el monstruo (o el malo)?** Tiene que ser lógico desde su punto de vista.
5. **¿Cómo ha llegado cada personaje a cada sitio?** Entre plano y plano nadie se teletransporta, y los objetos tampoco.
6. **¿A quién se le coge cariño, y con qué gesto concreto?** Un detalle pequeño que se repite al final vale más que un discurso.

### La estética
- Un **elemento gigante con cara o con luz** en mitad de la plaza: es lo que para el dedo.
- Plaza de pueblo: casas de colores, adoquín, banderines, farolas, tejados rojos.
- Cámara baja y cerca, detrás del protagonista. Casi nunca está quieta.
- Color muy saturado con contraste de temperatura (noche azul + luz cálida). Cada mundo tiene su paleta; el pasado va en sepia.
- Reparto fijo reconocible por el sombrero: chistera, gorro de cocina, moño.
- Subtítulos de 1–2 palabras, blancos con borde negro, al 68 % de altura, palabra clave en color.
- Volumen final entre −14 y −20 LUFS. Los nuestros van a unos −15.
- **Efectos de sonido bajos:** por debajo de la música siempre. En el piloto sobresalían hasta 11,7 dB y resultaban altos; desde «El Ojeras» el peor pico queda por debajo de la música. **Nivel de la casa: mezcla intermedia** (es la que hace `mix.py` por defecto): suenan solo los efectos que cuentan la historia (37 de 77 en «El Ojeras»), más bajos y con la música más suave. Con `MEZCLA=completa` vuelven todos.

## 2. Nuestro canal
- **Nombre del canal: Tuga.** Foto de perfil en `perfil/Tuga_perfil.png` (1080×1080, pensada para el recorte en círculo). Se regenera con `node perfil/render.cjs <carpeta>`; `perfil/circulo.sh` enseña cómo queda en círculo y en pequeño.
- **Banner de YouTube:** `perfil/Tuga_banner.jpg` (2560×1440). Se regenera con `node perfil/render.cjs <carpeta> '{"Tuga_banner":{}}' banner`; `perfil/recortes.py` enseña cómo se ve en móvil, ordenador y tele. Lo importante va en los 1546×423 px del centro. Lema: «En este pueblo pasan cosas muy raras».
- **Protagonista: Tuga**, una tortuga con gorro de fiesta. Es *lentísimo*, y en cada historia la lentitud es el problema y luego la solución.
- **Aliado fijo:** **Turbo**, su hermano (tortuga naranja, cinta roja, gafas, dorsal 1 y bufanda azul): el más rápido del pueblo, pero a Tuga siempre lo espera. **Disponible:** Cuatro, la oveja con cencerro.
- **El Ojeras:** el gigante azul. Ya es amigo del pueblo; puede volver a salir como vecino.
- **El Alcalde** (chistera y banda): cuelga los carteles y las reglas. Personaje cómico, no el malo por defecto.
- **Secundarios:** la Abuela (moño y gafas), el Panadero, el Pastor (sombrero de paja), el Abuelo (en blanco y negro).
- **Escenarios ya hechos** (se pueden reutilizar): plaza con torre-reloj (de noche, al atardecer y de día), habitaciones, comedor, balcón del ayuntamiento, bosque nevado, montaña con la cueva arriba, cueva con 43 camitas y cama gigante, interior del saco y campanario.
- **Truco propio:** en el «año viejo» todo es sepia menos el objeto importante, que conserva su color.
- Todo es original: texturas, personajes, música y efectos se generan por código. No se usa ningún archivo, logo ni nombre de Minecraft. No poner «Minecraft» en el nombre del canal ni como marca.

## 3. Ideas

| # | Gancho (primera frase) | Lo gigante | La regla | Giro: lo lento gana |
|---|---|---|---|---|
| **1** | En este pueblo, si no te comes las doce uvas a tiempo, te quedas en el año viejo. | Torre-reloj con cara | No dejes de masticar | En el año viejo el reloj va al revés: solo sale quien come despacio. **Caduca el 31 de diciembre** |
| **2** | En este pueblo, si tu carta a los Reyes llega tarde… te toca ser el camello. | Camello del tamaño de la iglesia | Que no te oiga ningún niño | Los camellos rápidos despiertan a todo el mundo. Tuga es tan lento que no hace ni un ruido: es el mejor camello en mil años. **Para el 5 de enero** |
| **3** | En este pueblo hay un pozo que contesta. Le preguntas algo y te responde tu yo de mañana. | Pozo sin fondo con ojos | Una pregunta al día | Un día el pozo no contesta a nadie. A Tuga sí: su respuesta venía con tres días de retraso |
| **4** | En este pueblo no se paga con dinero. Se paga con recuerdos. | Tienda con millones de frascos | No vendas a tu familia | La abuela compró un piano y ya no me conoce. Tuga tarda tanto en olvidar que conserva el recuerdo que lo devuelve todo |
| **5** | En este pueblo, a mediodía, tu sombra intenta quitarte el sitio. | Sombra que cubre la plaza | No la pises | La sombra de Tuga se aburre de esperarle y se va. Y descubre que el alcalde no tiene sombra: *es* la sombra |
| **6** | En este pueblo hay lag. Todo pasa cinco segundos tarde. | Icono de carga girando en el cielo | Esquiva antes de que te lo tiren | Tuga es tan lento que va sincronizado: es el único que ve lo que viene |
| **7** | En este pueblo, el Ratoncito Pérez no deja monedas. Deja facturas. | Castillo hecho de dientes | No sonrías cerca de la ventana | Tuga no tiene dientes: es el único que puede entrar a negociar |
| **8** | En este pueblo, de tres a cinco, si haces ruido se despierta la montaña. | Gigante dormido bajo el pueblo | Ni un estornudo | Tuga tarda dos horas en cruzar la calle: nunca hace ruido. El gigante solo fingía dormir porque nos tiene miedo |
| **9** | En este pueblo, si no te quitas la máscara antes de las doce, se te queda para siempre. | Máscara gigante en la iglesia | Doce en punto | Mi madre lleva la suya desde 1987 y nadie se había dado cuenta. **Para carnaval (9 de febrero de 2027)** |
| **10** | En este pueblo, una vez al año, sacamos a los vivos a pasear en ataúd. | Procesión de cien ataúdes | No te duermas dentro | Tuga se duerme. **Base real:** romería de Santa Marta de Ribarteme (Pontevedra), 29 de julio |

**Hecho:** «El Ojeras» (Nochebuena), en `ep02_ojeras/`.

**Orden recomendado:** 1 → 2 → 3. Las dos primeras tienen fecha; la 3 es la mejor sin fecha.

## 4. Guiones

### «El Ojeras» (Nochebuena, ~2 min, animado entero, versión 3)

> En este pueblo, en Nochebuena, si no estás dormido antes de las doce... viene a por ti el Ojeras. Es más alto que la iglesia. Y no ha dormido nunca. Si te ve despierto, mete la mano por la ventana... ¡y al saco! Se ha llevado a cuarenta y tres vecinos. No ha vuelto ninguno.
>
> Por eso aquí cada uno se duerme como puede. El pastor cuenta ovejas. Ovejas de verdad. El panadero usa una barra de pan.
>
> Yo soy Tuga, y todo me llega tarde. Me cuentan un chiste el jueves... y me río el domingo.
>
> Mi hermano Turbo es el más rápido del pueblo. Pero a mí... siempre me espera. El año pasado llegué tarde a cenar. Y se quedó despierto... esperándome. Cuando llegué, solo estaba su bufanda.
>
> Así que este año... no me dormí. A las doce, un ojo gigante se asomó a mi ventana. Y le dije: «Llévame con mi hermano». ¡Al saco!
>
> Cruzó el bosque, subió la montaña... y me sacó en su cueva. Allí estaban todos. Dormidos. Cada uno en su camita. Entonces me cantó una nana que duerme a cualquiera en un segundo. Pero a mí... todo me llega tarde.
>
> «Los traigo porque no podían dormir», me dijo. «Pero los duermo... y se quedan así». «¿Y no los despiertas?» «¿Des... qué?» Claro. Como él nunca había dormido, no sabía que luego hay que despertarse.
>
> Me acerqué a mi hermano. «Turbo... ya he llegado». Abrió un ojo... «Has tardado». Despertamos a todos. Uno llevaba allí treinta años. Preguntó qué había de cenar.
>
> Y entonces vi la cama del Ojeras. Sin estrenar. Y es que una nana... no te la puedes cantar tú solo. Así que lo arropamos entre todos. Se taparon los oídos... y se la canté yo. A mi velocidad. «Duér... me...» Y antes de llegar al «te», ya estaba roncando.
>
> Por la mañana lo despertamos. Y nos llevó a casa a todos... en el saco. Ese día hubo cuarenta y tres platos más en la mesa. Y uno gigante.
>
> Ahora solo hay una regla: si no puedes dormir... deja la ventana abierta.
>
> ¿Y a mí? La nana me hizo efecto el domingo. Y Turbo... me esperó.

**La lógica, en cadena:** se lleva a los que no pueden dormir porque los entiende → su nana duerme a cualquiera en un segundo → como él no ha dormido nunca, no sabe que hay que despertarlos → por eso no vuelve nadie → a Tuga la nana no le hace efecto porque todo le llega tarde → por eso es el primero que puede despertar a los demás → y el Ojeras no puede dormirse solo porque una nana no te la puedes cantar tú solo. El chiste del jueves y el domingo (minuto 0:25) prepara el final.

**A quién se le coge cariño:** a Turbo, que siempre espera a Tuga (se lo llevaron por esperarlo y la última frase es que lo volvió a esperar), y al Ojeras. **No hay malo.** **Objeto que cuenta la historia:** la bufanda de Turbo. **Escenarios:** plaza, habitaciones, comedor, bosque, montaña, cueva de las 43 camitas y mesa de Navidad.

### «Las doce uvas» (Nochevieja, ~90 s, animados los primeros 36 s)

> **Pendiente antes de animarla:** pasarla por las seis preguntas del apartado 1. Además se parece demasiado a «El Ojeras»: gente atrapada, las mismas cuarenta y tres personas y el plato de más en la mesa. Hay que cambiar el centro de la historia.

> En este pueblo, si no te comes las doce uvas a tiempo... te quedas en el año viejo. Doce campanadas. Doce uvas. Al panadero se le cayó una... y sigue en 2012, esperando el fin del mundo. Por eso el alcalde se las toma peladas... ¡y mi abuela, con embudo! Solo hay una regla: pase lo que pase... no dejes de masticar.
>
> Yo soy Tuga, y soy el más lento de todo el pueblo. Una vez tardé tres días en comerme un bocadillo. Y este año, justo antes de la primera campanada, miré mi plato... y solo había once. Alguien me había robado la última.
>
> Era mi abuelo. Se quedó en el año viejo la noche en que yo nací. Sonó la última campanada... y todo el pueblo se quedó sin color. Había cuarenta y tres personas. Todas las que alguna vez llegaron tarde.
>
> «Te la robé yo», me dijo. «Aquí el reloj va al revés: cuanto más rápido comes, más atrás te quedas. Necesitábamos a alguien que no supiera darse prisa». Así que les enseñé mi técnica secreta. La del bocadillo. Cuarenta y tres personas masticando... muy... despacito. Y la campana sonó al revés.
>
> Volvimos el uno de enero, a las doce y cuarto. Mi abuela llevaba años poniendo un plato de más. Esa noche, por fin, no sobró ninguno.

## 5. Cómo se hace un episodio
Desde la carpeta `minecraft/`, con `ep02_ojeras` de ejemplo:
1. Guion en `ep02_ojeras/guion.js` (`*` = palabra en verde, `*!` = en rojo).
2. Voz: `python3 scripts/alinear.py ep02_ojeras grabacion.mp3 [velocidad]` crea `voz.wav` y `voz.json` (el segundo de cada palabra) y todos los planos, efectos y subtítulos se recolocan solos. Sirve para ElevenLabs o para una voz grabada con el móvil. Necesita `espeak-ng` instalado (`apt-get install espeak-ng`). Sin voz usa tiempos estimados. Vale también el audio de una grabación de pantalla. Ojo: el móvil puede empezar a grabar el sonido tarde y comerse las primeras palabras; mejor el mp3 descargado. `alinear.py` avisa de las palabras que no suenan y `scripts/oye.py` compara lo que se oye con el guion, frase a frase.
   - En «El Ojeras» faltaba «En este pueblo» por eso. `ep02_ojeras/inicio.py` la monta con trozos enteros de la misma voz («en» de «en el saco», «este» de «este año», «pueblo» de «del pueblo») a partir de `voz_grabada.wav` y crea `voz_original.wav` y `tono_fijo.json`. La entonación copia la real: en la grabación la «o» llega a 191 Hz subiendo; con «pueblo» en una sola nota sonaba a robot. Con el mp3 original de ElevenLabs esto sobra: borrar `voz_original.*`, `voz_grabada.*` y `tono_fijo.json` y pasar `alinear.py`.
   - Si una sílaba tiene que sonar cantada o muy lenta (en «El Ojeras», «Duér… me…»), `scripts/canta.py` la estira y la afina; necesita `pip install praat-parselmouth`. Lo que se le pasó: `ep02_ojeras 297 92.44,92.745,55,1.25,0.45 92.745,92.975,52,1.15,0,0.68`.
   - Cómo es la voz de las referencias (medido): tono de 180 a 210 Hz en la mitad de los vídeos (narrador joven; Enzo está en 140-150), voz clara y brillante, 5-5,6 sílabas por segundo y pausas de unos 0,33 s (Enzo: 6,2 y 0,55 s).
   - **La voz del canal**: `python3 ep02_ojeras/inicio.py && python3 scripts/timbre.py ep02_ojeras`. Parte siempre de `voz_original.wav` y aplica `ep02_ojeras/direccion.py`: tono +5 y garganta 1,12 (la versión B que eligió el canal) y, frase a frase, velocidad, tono, volumen y pausa. No gasta créditos y sale siempre igual.
   - **Dirigir como a un narrador.** Enzo lo lee todo a 7–9 sílabas por segundo y con la misma pausa, y eso delata a la IA. Lo tierno va más lento, más grave y más bajo; los golpes, más rápidos y más altos; las frases que se encadenan, casi sin pausa, y antes de un remate, medio segundo. Los momentos con imagen propia necesitan su aire (`h2`, el abrazo: 1,15 s).
   - **Por qué un tratamiento propio** (`motor/voz_natural.py`): al subir el tono, el PSOLA de Praat repite pulsos idénticos (casi la mitad en la B) y suena metálico. Aquí cada pulso se mezcla entre los dos reales más cercanos, el soplo agudo se toma de pulsos vecinos, las consonantes no se estiran y el tono se multiplica en vez de redibujarse.
   - **Medido** (DNSMOS con `motor/nota_voz.py` sobre toda la narración, total / naturalidad): Enzo sin tocar 3,41 / 3,91 · B primera 3,14 / 3,87 · B pulida con Praat 3,28 / 3,89 · ahora 3,43 / 4,02. En la mezcla con efectos: 3,06 → 3,18 → 3,33.
   - Qué la estropea: silencio digital pegado a las palabras, saturar o recomprimir en la mezcla, eses realzadas, exagerar la melodía y dejar sílabas por encima de 300 Hz (`techo` las frena).
   - Medir siempre la narración entera y al mismo volumen: un trozo de 30 s dio por buena una cadena que en conjunto era peor.
   - Si se cambia de voz en ElevenLabs: de las 34 muestras en español que se pudieron medir, ninguna masculina de España tiene de serie el tono de las referencias (180–190 Hz). «Ángel - Spanish (Spain) Storyteller» es la más natural (4,20), pero grave (137 Hz). «Efrayn» (joven, de España, para dibujos animados) no se pudo medir y es la primera que probaría.
   - Volúmenes con voz (en `mix.py`, `NIVELES`): música unos 17 dB por debajo de la voz, algo más alta en las pausas largas, y efectos unos 20 dB por debajo. Total: −14 LUFS.
3. Revisión rápida: `scripts/hoja.sh ep02_ojeras planos hoja.png` (todos los planos en segundos).
4. Fotogramas: `scripts/render_final.sh ep02_ojeras <carpeta>` (unos 15 minutos; si se corta, sigue donde iba).
5. Vídeo: `scripts/montar.sh ep02_ojeras <carpeta> <salida> [ep02_ojeras/voz.wav]`. Saca dos versiones: con música y sin música, esta última para ponerle encima un sonido de TikTok.

`motor/` es común a todos los episodios: `texturas.js`, `mundo.js` (bloques), `luz.js`, `pueblo.js` (plaza, reloj, día/noche), `personajes.js` (reparto y expresiones), `ojeras.js` (el monstruo), `post.js` (cámara, color y sepia), `montaje.js` (tiempos y subtítulos) y `sonido.py` (instrumentos y efectos).

El episodio 1 conserva sus propios `hoja.sh` y `render_final.sh`.
