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
- **El Reloj** (`motor/reloj.js`): la torre de la plaza, con ojos, cejas, boca y lengua. Come uvas y es tramposo, pero acaba alimentado con turrón; puede volver a salir.
- **El Alcalde** (chistera y banda): cuelga los carteles y las reglas. Personaje cómico, no el malo por defecto.
- **Secundarios:** la Abuela (moño y gafas), el Panadero, el Pastor (sombrero de paja), el Abuelo (en blanco y negro).
- **Escenarios ya hechos** (se pueden reutilizar): plaza con torre-reloj (de noche, al atardecer y de día), habitaciones, comedor, balcón del ayuntamiento, bosque nevado, montaña con la cueva arriba, cueva con 43 camitas y cama gigante, interior del saco, campanario, plaza en primavera, verano, otoño e invierno (`plaza(estacion)` en `ep03_uvas/main.js`), comedor de la abuela, clase y playa.
- **Truco propio:** en el «año viejo» todo es sepia menos el objeto importante, que conserva su color.
- Todo es original: texturas, personajes, música y efectos se generan por código. No se usa ningún archivo, logo ni nombre de Minecraft. No poner «Minecraft» en el nombre del canal ni como marca.

## 3. Ideas

| # | Gancho (primera frase) | Lo gigante | La regla | Giro: lo lento gana |
|---|---|---|---|---|
| **1** | En este pueblo, si en Nochevieja te dejas una uva, te quedas de piedra. Un mes entero. | Torre-reloj con cara, que se come las uvas que sobran | El primero que parpadea, pierde | Tuga se pasa nueve meses al año de estatua: es el único que sabe no parpadear, y gana al Reloj a miradas. **Animada; falta la voz.** Hay que publicarla antes del 31 de diciembre |
| **2** | En este pueblo, si tu carta a los Reyes llega tarde… te toca ser el camello. | Camello del tamaño de la iglesia | Que no te oiga ningún niño | Los camellos rápidos despiertan a todo el mundo. Tuga es tan lento que no hace ni un ruido: es el mejor camello en mil años. **Para el 5 de enero** |
| **3** | En este pueblo hay un pozo que contesta. Le preguntas algo y te responde tu yo de mañana. | Pozo sin fondo con ojos | Una pregunta al día | Un día el pozo no contesta a nadie. A Tuga sí: su respuesta venía con tres días de retraso |
| **4** | En este pueblo no se paga con dinero. Se paga con recuerdos. | Tienda con millones de frascos | No vendas a tu familia | La abuela compró un piano y ya no me conoce. Tuga tarda tanto en olvidar que conserva el recuerdo que lo devuelve todo |
| **5** | En este pueblo, a mediodía, tu sombra intenta quitarte el sitio. | Sombra que cubre la plaza | No la pises | La sombra de Tuga se aburre de esperarle y se va. Y descubre que el alcalde no tiene sombra: *es* la sombra |
| **6** | En este pueblo hay lag. Todo pasa cinco segundos tarde. | Icono de carga girando en el cielo | Esquiva antes de que te lo tiren | Tuga es tan lento que va sincronizado: es el único que ve lo que viene |
| **7** | En este pueblo, el Ratoncito Pérez no deja monedas. Deja facturas. | Castillo hecho de dientes | No sonrías cerca de la ventana | Tuga no tiene dientes: es el único que puede entrar a negociar |
| **8** | En este pueblo, de tres a cinco, si haces ruido se despierta la montaña. | Gigante dormido bajo el pueblo | Ni un estornudo | Tuga tarda dos horas en cruzar la calle: nunca hace ruido. El gigante solo fingía dormir porque nos tiene miedo |
| **9** | En este pueblo, si no te quitas la máscara antes de las doce, se te queda para siempre. | Máscara gigante en la iglesia | Doce en punto | Mi madre lleva la suya desde 1987 y nadie se había dado cuenta. **Para carnaval (9 de febrero de 2027)** |
| **10** | En este pueblo, una vez al año, sacamos a los vivos a pasear en ataúd. | Procesión de cien ataúdes | No te duermas dentro | Tuga se duerme. **Base real:** romería de Santa Marta de Ribarteme (Pontevedra), 29 de julio |

**Hecho:** «El Ojeras» (Nochebuena), en `ep02_ojeras/`. **Animada, a falta de la voz:** «Las doce uvas» (Nochevieja), en `ep03_uvas/`.

**Orden recomendado:** 2 (tiene fecha: 5 de enero) → 3, que es la mejor sin fecha.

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

### «Las doce uvas» (Nochevieja, ~2 min, animado entero)

> En este pueblo, si en Nochevieja te dejas una uva... te quedas de piedra. Un mes entero. Porque cada uva es un mes.
>
> Al alcalde se le cayó la de abril. Y en abril... lo usamos de perchero. Mi abuela se deja la de marzo a propósito. Es su cumpleaños. Lleva diez años teniendo setenta y nueve. ¿Y los niños? Se dejan la de septiembre. Todos.
>
> Las uvas que sobran se las come el Reloj. Por eso toca tan rápido: con prisas... siempre se cae alguna.
>
> Mi hermano Turbo se come las doce en dos segundos. Yo soy Tuga. Y mastico despacio. En doce campanadas... me da tiempo a tres. Enero, febrero y marzo. Y el uno de abril... me quedo de piedra. Nueve meses. Sin moverme. Sin parpadear. Nunca he visto el verano.
>
> Pero cada Nochevieja me despierto con arena en los pies. Es Turbo. Todos los agostos me lleva a la playa... por si me despierto.
>
> Así que este año solo quería una cosa: llegar a la octava uva. Agosto. Primera campanada: me desperté. Segunda: bostecé. Tercera: terminé de bostezar. Y el Reloj ya se estaba relamiendo.
>
> Entonces me llegó una idea. La tuve hace seis años. ¿Sabes cuando en clase miras el reloj... y el tiempo no pasa? Es que el reloj te está mirando a ti. Lo miré fijamente. Me miró. Y se paró. El primero que parpadea, pierde. Nadie había aguantado ni un minuto. Yo... llevo años entrenando.
>
> Me sopló. Me sacó la lengua. Se puso bizco. Y yo... nada. Pero no podía mirar las uvas. Me las fue dando Turbo. Una a una. El más rápido del pueblo... esperando a que yo masticara. Abril. Mayo. Junio. Nunca había llegado tan lejos. Con tanto esperar, los niños se comieron hasta la de septiembre. Y con la última en la boca... parpadeé.
>
> ¡Feliz año! Ese año empezó a la una y media. Y no sobró ni una uva. El Reloj se quedó sin cenar. Así que le dimos turrón. Del duro. Todavía está masticando.
>
> En marzo, mi abuela cumplió ochenta. Y en agosto... vi el mar. Turbo me preguntó si me gustaba. Le contesté en octubre.

**La lógica, en cadena:** cada uva es un mes → la que te dejas, ese mes eres una estatua → el Reloj vive de las que sobran, y por eso toca con prisas → Tuga mastica tan despacio que solo le da tiempo a tres: es estatua de abril a diciembre y nunca ha visto el verano → por eso es el único entrenado para no parpadear → un reloj al que miras te mira a ti, y mientras te mira se le olvida tocar: es un duelo de miradas → como Tuga no puede apartar los ojos, las uvas se las da Turbo → con el Reloj parado nadie tiene prisa y no sobra ninguna → al Reloj, que se queda sin cenar, le dan turrón.

**A quién se le coge cariño:** a Turbo, que lleva cada agosto la estatua de su hermano a la playa «por si se despierta». **El malo:** el Reloj, pero no se le castiga: se le da de cenar. **Objetos que cuentan la historia:** la arena en los pies, el girasol de la maceta (crece y se seca con Tuga de estatua) y los cromos de la pared de la abuela. **Escenarios:** plaza en las cuatro estaciones, comedor de la abuela, clase, playa y fachada del Reloj.

**La música cuenta la historia** (`ep03_uvas/mix.py`, todo de dominio público): Turbo tiene el cancán de Offenbach a toda velocidad y Tuga *el mismo* lentísimo, con tuba; cuando Turbo le da las uvas una a una, su tema va por fin al paso de Tuga. El Reloj es «En la gruta del rey de la montaña» (Grieg), que se acelera. El verano es la Gymnopédie n.º 1 de Satie. El cumpleaños feliz de la abuela se atasca cada año en el mismo compás y solo termina cuando cumple ochenta. La octava uva suena en la octava nota.

**Texto para publicarlo:** «¿Qué mes te saltarías tú? 🍇 #nochevieja #uvas #historias #animacion»

## 5. Cómo se hace un episodio
Desde la carpeta `minecraft/`, con `ep02_ojeras` de ejemplo. **Para un episodio nuevo, copiar la forma de `ep03_uvas`**, que usa las piezas comunes: `motor/rodaje.js` (cámara, focos, partículas, reparto y bucle de pintado) y `motor/mezcla.py` (tope de los efectos, música que se aparta con la voz, silencios y frenos). Así cada episodio solo escribe guion, atrezo, planos y música. `scripts/repasa_musica.py <ep>` mide la mezcla frase a frase, porque aquí no se puede oír.
1. Guion en `ep02_ojeras/guion.js` (`*` = palabra en verde, `*!` = en rojo).
2. Voz, en dos pasos. No gasta créditos y sale siempre igual:
   - `python3 scripts/fonemas.py ep02_ojeras <mp3 o grabación de pantalla> <carpeta cmusphinx-es-5.2>` busca cada palabra y cada sonido. Crea `voz_original.wav` y `voz_fonemas.json`. Solo hace falta una vez por grabación.
   - `python3 scripts/interpreta.py ep02_ojeras` actúa con ella siguiendo `ep02_ojeras/direccion.py` (5 segundos). Crea `voz.wav` y `voz.json` (el segundo de cada palabra), y todos los planos, efectos y subtítulos se recolocan solos. `-f 1.5` cambia el tamaño de la voz sin mover los tiempos: no hay que repetir el render.
   - **Retocar la voz con el vídeo ya hecho:** `python3 scripts/interpreta.py ep02_ojeras -t ep02_ojeras/voz.json` conserva los tiempos, y `scripts/montar.sh ep02_ojeras - <salida> ep02_ojeras/voz.wav` (con un guion en vez de la carpeta) cambia solo el sonido. Un minuto en vez de quince.
   - `python3 scripts/oye.py ep02_ojeras <carpeta del modelo>` compara lo que se oye con el guion, frase a frase. **Pasarlo siempre**: avisa de palabras que faltan. Solo conoce voces de adulto: antes hay que devolver la voz al tamaño de Enzo (dividir por `f`).
   - Necesita `apt-get install espeak-ng rubberband-cli` y `pip install praat-parselmouth pocketsphinx librosa pedalboard`; el modelo está en SourceForge (lo explica `oye.py`).
   - Si se graba la pantalla, esperar 3 segundos antes de darle al play: el móvil empieza a grabar el sonido tarde y se come las primeras palabras. Mejor el mp3 descargado.
   - **La voz de Tuga es una cinta de casete** (`motor/cinta.py`). Se sube la voz entera, tono y garganta a la vez (×1,30), como en las referencias: medidas igual, sus voces son entre ×1,14 y ×1,45 respecto a Enzo. No intenta parecer un locutor; es un dibujo animado, y así no canta que es de IA.
   - **Su firma: la cinta actúa.** Se queda sin pilas cuando Tuga llega tarde o se duerme (`frena`, y la música se frena con ella: `FRENOS`), avance rápido con Turbo (`corre`), se hace enorme en «gigante» (`hondo`) y el pueblo entero grita «¡al saco!» (`coro`, la misma frase con gargantas de cuatro tamaños). El Ojeras es la misma cinta, lenta (×0,90). Unas cinco veces por vídeo: si no, cansa.
   - **La voz no se puede ir a grave** (corrección del canal: «a veces se le va un poco la voz al personaje»). Enzo baja solo al final de cada frase, y encima yo bajaba la cinta en lo triste: 50 de 293 palabras acababan casi en la voz de adulto de Enzo. Ahora hay un suelo (`piso` y `blando`): por debajo de 165 Hz la voz baja menos de la mitad de lo que bajaría, sin cambiar de garganta. Lo triste se cuenta más lento y más flojo, no más grave. `python3 scripts/graves.py ep02_ojeras` lista las palabras que se van abajo: **tiene que salir 0**.
   - **Dirigir** (`direccion.py`): cada línea es un tramo que Enzo dice de una vez, con velocidad, tono, volumen, energía y pausa.
   - **Lo que hacía que sonara a robot** (todo lo hacía yo, no Enzo):
     1. *Retocar sílaba a sílaba.* Rehacer vocales para alargarlas o afinarlas repite latidos de la voz. `scripts/viveza.py` lo mide: en Enzo, el 28 % de los latidos son claramente distintos del anterior; en las versiones que el canal oyó robóticas, entre el 9 y el 17 %; con la cinta, el 28 %.
     2. *Meter pausas donde el narrador no para.* Había 11 («todo me llega… tarde»): suenan a corte. `interpreta.py` ahora da error si se intenta.
     3. *Pausas todas iguales.* Enzo calla siempre medio segundo. Aquí van de 0,1 a 1,25 s, según lo que se cuenta.
     4. *Limitador final lento.* Dejaba los gritos al mismo volumen que el resto. Ahora es de 1 ms (`mix.py`): los gritos quedan casi 5 dB por encima y los susurros 2 por debajo.
   - El medidor de naturalidad (`motor/nota_voz.py`, DNSMOS) **no sirve para decidir**: puntuaba mejor las versiones que el canal rechazó. Vale para detectar ruido o distorsión.
   - Pausas que la imagen necesita: el abrazo (`h2`, 1,25 s) y el parpadeo del ojo tras «Llévame con mi hermano» (`e3`, 0,6 s).
   - **Una voz de personaje tiene que entenderse antes que impresionar.** El Ojeras a ×0,84 y con eco de cueva perdía la frase que explica la historia («Los traigo porque no podían dormir»). Con ×0,90 y casi sin eco se entiende mejor.
   - Si se cambia de voz en ElevenLabs: de las 34 muestras en español que se pudieron medir, ninguna masculina de España tiene de serie el tono de las referencias (180–190 Hz). «Ángel - Spanish (Spain) Storyteller» es la más natural, pero grave (137 Hz). «Efrayn» (joven, de España, para dibujos animados) no se pudo medir y es la primera que probaría.
   - Volúmenes (`mix.py`, `NIVELES`): música unos 14 dB por debajo de la voz (las referencias la llevan alta: entre frases el sonido solo baja 12–21 dB), sube con la acción y baja en los susurros; efectos unos 20 dB por debajo. Total: −14,5 LUFS (las referencias van de −11 a −16).
3. Revisión rápida: `scripts/hoja.sh ep02_ojeras planos hoja.png` (todos los planos en segundos).
4. Fotogramas: `scripts/render_final.sh ep02_ojeras <carpeta>` (unos 15 minutos; si se corta, sigue donde iba).
5. Vídeo: `scripts/montar.sh ep02_ojeras <carpeta> <salida> [ep02_ojeras/voz.wav]`. Saca dos versiones: con música y sin música, esta última para ponerle encima un sonido de TikTok.

`motor/` es común a todos los episodios: `texturas.js`, `mundo.js` (bloques), `luz.js`, `pueblo.js` (plaza, reloj, día/noche), `personajes.js` (reparto y expresiones), `ojeras.js` (el monstruo), `post.js` (cámara, color y sepia), `montaje.js` (tiempos y subtítulos) y `sonido.py` (instrumentos y efectos).

El episodio 1 conserva sus propios `hoja.sh` y `render_final.sh`.
