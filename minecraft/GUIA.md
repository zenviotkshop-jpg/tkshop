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

**Cada cosa, en su sitio** (petición del canal al ver «Las doce uvas»: que no pase casi todo en la plaza; lo que más le chirrió fue el columpio al lado del Reloj). Es lo que gusta y lo que da confianza en quien hace el vídeo.
1. **La plaza, como mucho un tercio del vídeo.** Se guarda para lo que solo puede pasar ahí: el Reloj, las campanadas y la noche en que desaparece el pueblo.
2. **Cada personaje tiene su casa:** el alcalde está en su despacho, la abuela en su comedor, los hermanos en la suya. Una nota se cuelga en el corcho del despacho o en una puerta, no en un tablón en mitad de la plaza.
3. **Que no se repita el sitio en dos chistes seguidos.** Si una frase enumera («pasé un año con ellos»), cada elemento va en un lugar distinto.
4. **Lo que se explica dos veces se ve en el mismo sitio y con el mismo encuadre** (las pistas y su solución): cambiar de sitio ahí despista.
5. **Que se note que es el mismo pueblo:** desde la colina, el lago y la calle se ve el Reloj a lo lejos (`aldea()`).

### La historia tiene que aguantar preguntas
El mundo puede ser absurdo, pero cumple sus propias reglas. Antes de animar nada, contestar a esto con el guion delante:
1. **¿Qué se pierde de verdad?** Si el castigo da igual o dentro se está bien, no hay historia.
2. **¿Por qué no se ha escapado nadie antes?** Si se puede salir, saldría todo el mundo.
3. **¿Por qué el protagonista sí puede?** Por algo que ya se ha visto en los primeros 30 segundos, no por suerte.
4. **¿Por qué hace lo que hace el monstruo (o el malo)?** Tiene que ser lógico desde su punto de vista.
5. **¿Cómo ha llegado cada personaje a cada sitio?** Entre plano y plano nadie se teletransporta, y los objetos tampoco.
6. **¿A quién se le coge cariño, y con qué gesto concreto?** Un detalle pequeño que se repite al final vale más que un discurso.

### El misterio es lo que retiene
Petición del canal al ver el primer borrador de «Las doce uvas» (te quedabas de piedra un mes): más misterio y un castigo serio.
1. **El castigo, para siempre y sin explicar:** «desapareces», y nadie sabe a dónde vas. Lo que se pasa en un mes no da miedo.
2. **Cuatro o cinco cosas raras en los primeros 30 segundos**, cada una en un plano y sin explicarlas (la panadería cerrada que huele a pan, el columpio que se mueve solo…). Entre medias, vecinos que lo explican mal.
3. **La explicación llega a mitad del vídeo y resuelve todas las pistas de golpe**, con los mismos encuadres del principio. Si una pista no se resuelve, sobra.
4. **La explicación abre un problema nuevo** (¿y cómo se vuelve?). Si solo aclara, el vídeo se acaba ahí.
5. Una última pista, la del plato con una uva, se guarda para el final y ya no hace falta explicarla.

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
- **El Reloj** (`motor/reloj.js`): la torre de la plaza, con ojos, cejas, boca y lengua. No es malo: es el único que ve los dos lados del pueblo, y por eso mira a sitios donde no hay nadie.
- **El marcador de suscriptores** (`motor/contador.js`): un panel de láminas colgado en la torre, debajo de la cara del Reloj. **Solo de YouTube**, con su **meta de 1.000**, una barra que se va llenando y un candado (decisión del canal, 24 de diciembre de 2026). Sale en el primer plano, girando hasta pararse, y se ve cada vez que se ve la torre. **Antes de cada render, poner el número del día en `motor/canal.json`** (`{"youtube": 1234, "meta": 1000}`); con `null` salen rayas y la barra vacía. Nunca inventarlo: lo dice el canal. **Si la voz dice el número** (en «Las doce uvas», «Tenemos cuatro suscriptores»), el marcador tiene que poner ese mismo, aunque haya subido entretanto: si se quiere el nuevo, hay que cambiar la palabra del guion antes de generar la voz. Un vídeo ya publicado no se puede actualizar: el número es el del día en que se hizo, y sube de un vídeo a otro. Al llegar a la meta se pone verde y el candado se abre solo. En el otro lado está apagado.
- **La meta: el pueblo nuevo** (`motor/pueblo_nuevo.js`). A los 1.000 suscriptores el pueblo cambia de verdad: es una nueva etapa del canal. Ya está hecho: una isla que flota, con rascacielos de colores, una noria gigante, un tren colgante, coches voladores, cascadas y una torre nueva para el Reloj. **Hasta entonces solo se enseña tapado** (`lona`, con el candado «1.000») **o censurado** (`motor/censura.js`: cubos gordos y cinta de «CENSURADO · HASTA LOS 1.000»). Nunca publicar una imagen suya sin tapar. Para sacar fotos sin censura, solo para el canal: `ESC=1 AN=1080 scripts/hoja.sh pueblo_nuevo "1.9" foto_NO_PUBLICAR.png 1 1` (cuatro vistas en `pueblo_nuevo/main.js`, que es también el punto de partida del vídeo de destaparlo). Lo que lleva `NO_PUBLICAR` en el nombre no se sube: el repositorio es público.
- **Cómo pedir la suscripción:** al final, con la historia ya cerrada, y con la lógica del pueblo. Se dice cuántos somos y que hace falta llegar a mil (petición del canal, 24 de diciembre de 2026); con números pequeños, con humor: «Tenemos cuatro suscriptores. Una es mi abuela». El Reloj es el único que ve a los que no ve nadie, así que también ve a los espectadores: el número de la torre *son ellos*. Y se escapa un detalle de lo que hay debajo de la lona («una no—¡PIII!… y que vuela»), para que lo adivinen en los comentarios. Dura unos 20 segundos.
- **El final es el mismo en todos los vídeos y su voz se graba una sola vez** (decisión del canal, 24 de diciembre de 2026, para ahorrar créditos). Lo único que se genera en cada vídeo es la frase del número, «Tenemos … suscriptores.»: unos 30 créditos en vez de 325. Cómo funciona, en «El final común» (apartado 5). Si un día cansa, se puede cambiar una sola frase (el detalle censurado, por ejemplo) y se pide solo esa.
- **El otro lado:** el mismo pueblo en tonos verdes y azules, donde están los que se dejaron una uva. `otro()` en `ep04_desaparecidos/main.js`; con una cortinilla de cubos se ven los dos lados a la vez en el mismo plano.
- **El Alcalde** (chistera y banda): cuelga los carteles y las reglas. Personaje cómico, no el malo por defecto.
- **Secundarios:** la Abuela (moño y gafas), el Panadero, el Pastor (sombrero de paja), el Abuelo (en blanco y negro).
- **Escenarios ya hechos** (se pueden reutilizar): plaza con torre-reloj (de noche, al atardecer y de día), habitaciones, comedor, balcón del ayuntamiento, bosque nevado, montaña con la cueva arriba, cueva con 43 camitas y cama gigante, interior del saco, campanario, plaza en primavera, verano, otoño e invierno (`plaza(estacion)` en `ep03_uvas/main.js`), comedor de la abuela, clase y playa. En `ep04_desaparecidos/`: calle y obrador de la panadería, mesas largas en la plaza, la Luna y Benidorm. **Y en `ep04_desaparecidos/lugares.js`, los de fuera de la plaza:** casa de Tuga y Turbo (chimenea y tele), su puerta por fuera, colina de los columpios en las cuatro estaciones con el pueblo abajo, lago (helado o en primavera, con embarcadero y barca), callejón con escaleras, despacho del alcalde (corcho, chimenea y su retrato), parada del autobús con muro de carteles, campo de girasoles y viñas con lagar.
- **El pueblo entero** (`motor/valle.js`): la ladera con todas las casas, vista desde un mirador, con el río helado y su puente, el **parque** (estanque, quiosco de la música, columpios, tobogán y muñeco de nieve), la **calle de los dulces**, la torre del Reloj, la escuela, la iglesia, el molino que gira, el tren que cruza el viaducto y la boca de la mina en la montaña. Está a tamaño real, así que se puede rodar dentro: `panorama(X,VA,t,{x,z})` pone ese punto del pueblo en el origen (en «Krampus», `villa(t,PARQUE)`, `villa(t,DULCES)`). La cámara cabe en el mirador, el puente, el parque y la calle de los dulces; en las calles de arriba no, porque los tejados de abajo la tapan. Con `valle(E,{nieve:0})` sale sin nieve (sin probar).
- **Los vídeos empiezan con el pueblo entero** (petición del canal, 24 de diciembre de 2026, como en sus referencias): mientras se dice «En este pueblo», se ve toda la ladera y la cámara baja hasta los vecinos, que están delante saltando. Al fondo, algo de la historia que aún no se entiende (en «Krampus», unos cuernos y dos ojos rojos detrás de la montaña).
- **Cada vídeo enseña algún sitio nuevo del pueblo**, y no la plaza de siempre (misma petición): así la gente lo conoce, le coge cariño y tiene más ganas de ver el pueblo nuevo. Quedan por estrenar por dentro la escuela, la iglesia, el molino y el tren.
- **De «Krampus» se pueden reutilizar:** el propio Krampus (`motor/krampus.js`: pelo negro, cuernos enormes, cara roja de demonio, ojos encendidos con pupila de cabra, colmillos, lengua larguísima, cadenas, cencerros, una pezuña y una garra; anda a dos patas con `andar`, corre a cuatro con `galope`, se relame con `relame` y se vuelve de caramelo con `dulce`), la **gigacueva** (`ep05_krampus/gigacueva.js`: una montaña hueca con cascadas de chocolate, un río, un puente, dulces gigantes y un árbol de Navidad boca abajo con las luces encendidas), la panadería a la que se le arranca el tejado, la cama que sale volando y la barriga por dentro (`ep05_krampus/decorados.js`). **El abuelo ya está en casa:** desde este vídeo sale en color, sentado con la abuela. **Krampus se queda de estatua de caramelo en el parque**, con su cartel de «prohibido chupar».
- **Trucos nuevos del motor** (salen de «Krampus»): *volverse de caramelo* (`uDul` en `luz.js`: por debajo de esa altura, todo son rayas duras y brillantes; sirve para personas, cadenas y monstruos), *apagón por zonas* (`uCorte`: las luces se apagan de lejos a cerca, casa por casa) y *cadenas de verdad* (`motor/cadena.js`: latigazo, arrastre, colgar y liar).
- **Un monstruo da miedo por lo que hace antes de salir** (petición del canal, 24 de diciembre de 2026: «no da mucho miedo», «solamente les mete la bolsa y listo»). Lo que se usa en «Krampus»: un ritual que se repite y que el espectador aprende (se apagan las luces, suenan las cadenas, «toc, toc»); una víctima en los primeros 20 segundos que lo hace todo bien y da igual; que rompa el decorado (arranca el tejado, levanta la cama); que persiga a cuatro patas y gane al más rápido del pueblo; y silencio total justo antes de cada golpe. Después de cada susto, un chiste.
- **El castigo no puede ser siempre desaparecer** (misma petición). Ya usados: desaparecer («El Ojeras», «Las doce uvas») y volverse de caramelo («Krampus»). Libres: convertirse en juguete (Reyes), en cuadro, en eco, en sombra de otro.
- **Un escenario que haga decir «wow» en cada vídeo** (misma petición: la mina pequeña le pareció «una tontería»). Tiene que ser enorme, con algo que se mueva y algo que no debería estar ahí, y enseñarse con un segundo largo sin narrador.
- **Truco propio:** en el «año viejo» todo es sepia menos el objeto importante, que conserva su color.
- Todo es original: texturas, personajes, música y efectos se generan por código. No se usa ningún archivo, logo ni nombre de Minecraft. No poner «Minecraft» en el nombre del canal ni como marca. Tampoco vale que un personaje recuerde a otro famoso sin querer: los mineros de «Krampus» salieron con bigote, peto azul y botones amarillos, y parecían Mario. Ahora llevan camisa de rayas y mandil de cuero.

## 3. Ideas

| # | Gancho (primera frase) | Lo gigante | La regla | Giro: lo lento gana |
|---|---|---|---|---|
| **1** | En este pueblo, si no te comes las doce uvas… desapareces. | Torre-reloj con cara, que mira a sitios donde no hay nadie | Cómete las doce, aunque ya hayas desaparecido | A Tuga solo le da tiempo a tres. Por eso es el primero que se atreve a no comérselas… y descubre cómo se vuelve. **Hecha.** Publicarla entre el 28 y el 30 de diciembre |
| **1b** | En este pueblo, en Navidad, solo puedes comer tres dulces al día. Si te comes el cuarto… viene Krampus. | Krampus, el de la leyenda, que te vuelve de caramelo de un lametón; una gigacueva dentro de la montaña | La norma también es para él: por eso nunca se come cuatro | Tuga lleva tres días con el mismo polvorón: es el cuarto dulce. **Animada; falta la voz.** Para el 26 o 27 de diciembre |
| **2** | En este pueblo, si tu carta a los Reyes llega tarde… te toca ser el camello. | Camello del tamaño de la iglesia | Que no te oiga ningún niño | Los camellos rápidos despiertan a todo el mundo. Tuga es tan lento que no hace ni un ruido: es el mejor camello en mil años. **Para el 5 de enero** |
| **3** | En este pueblo hay un pozo que contesta. Le preguntas algo y te responde tu yo de mañana. | Pozo sin fondo con ojos | Una pregunta al día | Un día el pozo no contesta a nadie. A Tuga sí: su respuesta venía con tres días de retraso |
| **4** | En este pueblo no se paga con dinero. Se paga con recuerdos. | Tienda con millones de frascos | No vendas a tu familia | La abuela compró un piano y ya no me conoce. Tuga tarda tanto en olvidar que conserva el recuerdo que lo devuelve todo |
| **5** | En este pueblo, a mediodía, tu sombra intenta quitarte el sitio. | Sombra que cubre la plaza | No la pises | La sombra de Tuga se aburre de esperarle y se va. Y descubre que el alcalde no tiene sombra: *es* la sombra |
| **6** | En este pueblo hay lag. Todo pasa cinco segundos tarde. | Icono de carga girando en el cielo | Esquiva antes de que te lo tiren | Tuga es tan lento que va sincronizado: es el único que ve lo que viene |
| **7** | En este pueblo, el Ratoncito Pérez no deja monedas. Deja facturas. | Castillo hecho de dientes | No sonrías cerca de la ventana | Tuga no tiene dientes: es el único que puede entrar a negociar |
| **8** | En este pueblo, de tres a cinco, si haces ruido se despierta la montaña. | Gigante dormido bajo el pueblo | Ni un estornudo | Tuga tarda dos horas en cruzar la calle: nunca hace ruido. El gigante solo fingía dormir porque nos tiene miedo |
| **9** | En este pueblo, si no te quitas la máscara antes de las doce, se te queda para siempre. | Máscara gigante en la iglesia | Doce en punto | Mi madre lleva la suya desde 1987 y nadie se había dado cuenta. **Para carnaval (9 de febrero de 2027)** |
| **10** | En este pueblo, una vez al año, sacamos a los vivos a pasear en ataúd. | Procesión de cien ataúdes | No te duermas dentro | Tuga se duerme. **Base real:** romería de Santa Marta de Ribarteme (Pontevedra), 29 de julio |

**Hecho:** «El Ojeras» (Nochebuena), en `ep02_ojeras/`. «Las doce uvas» (Nochevieja), en `ep04_desaparecidos/`. **Animada, a falta de la voz:** «Krampus» (Navidad), en `ep05_krampus/`. **Descartada:** la primera versión de las uvas, en la que te quedabas de piedra un mes (`ep03_uvas/`); al canal le faltaba misterio y el castigo le parecía poco. Se aprovechan sus piezas: el duelo de miradas con el Reloj, la clase y la playa siguen libres para otra historia.

**Cuando se llegue a los 1.000:** el siguiente vídeo es el de destapar el pueblo nuevo, y tiene que ser una historia, no solo un paseo. Idea: «En este pueblo tapamos una cosa con una lona y nadie se acuerda de cómo se quita»; el candado se abre con la suscripción número 1.000 y el último en soltar la cuerda es Tuga, que se queda colgando y es el primero que lo ve desde arriba. A partir de ahí, las historias pasan en el pueblo nuevo.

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

### «Las doce uvas» (Nochevieja, ~2 min y medio, animado entero)

> En este pueblo, si no te comes las doce uvas... desapareces. Suena la última campanada y... ¡puf! Solo queda tu plato. Con una uva. Nadie sabe a dónde van. El alcalde dice que a la Luna. Mi abuela, que a Benidorm. Pero ya van diecisiete... y no ha vuelto ninguno.
>
> Y desde entonces pasan cosas raras. La panadería lleva diez años cerrada... y huele a pan. El columpio se mueve solo. El Reloj mira a sitios donde no hay nadie. Y una mañana apareció una nota. El alcalde la quemó sin leerla. Por si acaso.
>
> Mi hermano Turbo se come las doce en dos segundos. Yo soy Tuga. Y en doce campanadas... me da tiempo a tres. Así que Turbo me mueve la boca con las manos.
>
> Hasta que un año se me cayó una uva. Turbo salió a por ella. Y volvió... un segundo tarde. Cerré los ojos. Los abrí. Y yo seguía allí. Los que habían desaparecido... eran todos los demás.
>
> La misma plaza. Las mismas mesas. Y nadie. Entonces... olí a pan. «¡Ha vuelto otro!», gritó el panadero. «¡Hace diez años que desapareció el pueblo entero!» «No... desapareciste tú.» «¿Yo? ¡Si yo no me he movido de aquí!» Y era verdad. No se iban a ningún sitio. Estaban aquí, a nuestro lado. Y solo los veía el Reloj. La nota era de ellos. Ponía: «¿Dónde estáis?». Y ardió sola. Pensaban que los fantasmas... éramos nosotros.
>
> Pasé un año con ellos. Y cada noche, un remolino recorría la plaza. Era Turbo... buscándome. Le escribí doce notas. El alcalde quemó las doce. Llegó otra Nochevieja. Sacaron las uvas, temblando. «Come. Que si no, desapareces.» Pero sin Turbo... yo no paso de tres. Y ahí me llegó una idea. La tuve en marzo. Si ya has desaparecido... ¿qué pasa si desapareces otra vez? Llevaban diez años comiéndose las uvas. Por miedo. Y por eso no volvían. Sonaron las doce. Y nadie se comió la última uva.
>
> ¡Feliz año! ¡Volvimos! Mi abuela nos preguntó qué tal en Benidorm. Por fin estábamos todos. Todos... menos uno. En el sitio de Turbo solo había un plato. Con una uva. El que se come doce en dos segundos... se había dejado una. Para ir a buscarme.
>
> Le dejé una nota. Esta vez no la quemó nadie. Y le esperé un año entero, en el columpio. El de al lado... se movía solo. Esa Nochevieja, la boca me la movió mi abuela. Y a las doce y un segundo... apareció. Y por una vez, se lo dije yo: «Has tardado.»
>
> ¿Y el número de la torre? Sois vosotros. El Reloj también os ve. Tenemos cuatro suscriptores. Una es mi abuela. Y hace falta llegar a mil. Cuando lleguemos... el pueblo entero va a cambiar. Ya está hecho. Pero el alcalde no me deja enseñarlo. Solo digo que hay una noria gigante... y que vuela. Suscríbete... y lo destapamos.

**La lógica, en cadena:** si te dejas una uva no te vas a ningún sitio: cambias de lado → los dos lados son el mismo pueblo, y las *cosas* se comparten (el olor, el columpio, la nota, el viento), pero las *personas* no se ven ni se tocan → por eso cada lado cree que el que ha desaparecido es el otro → en el otro lado siguen comiéndose las doce por miedo a desaparecer… y justo por eso nadie vuelve → Tuga sin Turbo no pasa de tres: es el primero que tiene que pensar en qué pasa si no se las come → esa misma noche Turbo, que se come doce en dos segundos, se deja una a propósito para ir a buscarlo, y se cruzan → hay que esperar a la Nochevieja siguiente; esta vez a Tuga le mueve la boca la abuela, para que no se vuelva a ir.

| Pista del principio | Dónde se resuelve |
|---|---|
| La panadería cerrada huele a pan | El panadero sigue dentro, haciendo pan |
| El columpio se mueve solo | Se columpia un niño del otro lado; al final, Turbo |
| El Reloj mira a donde no hay nadie | Ve los dos lados, con un ojo para cada uno |
| La nota que el alcalde quema sin leer | «¿Dónde estáis?», y en el otro lado arde sola |
| La Luna y Benidorm | «Mi abuela nos preguntó qué tal en Benidorm» |
| Un plato con una uva | El sitio de Turbo |

**A quién se le coge cariño:** a Turbo, que primero le mueve la boca a su hermano, luego lo busca cada noche hecho un remolino y al final se deja la uva para ir a por él. **No hay malo:** el alcalde quema las notas por miedo. **La última frase, «Has tardado»,** es la que Turbo le decía a Tuga en «El Ojeras», al revés; se entiende igual sin haber visto ese vídeo. **Escenarios (18):** plaza, casa de los hermanos, su puerta, comedor de la abuela, balcón y despacho del alcalde, parada del autobús, muro de carteles, callejón, panadería por fuera y por dentro, colina de los columpios, lago, bosque, girasoles, viñas, escuela, Luna y Benidorm. La idea que «tuve en marzo» sale del lago a lomos de un caracol y llega en Nochevieja; la explicación se da en la escuela, con pizarra.

**El cierre (15 segundos, con la historia ya acabada):** el pueblo entero se gira y mira a cámara; Tuga, el último. Encima de la torre aparece algo enorme que vuela, tapado con una lona y un candado. Tuga y Turbo se asoman por una raja y se quedan alucinados (se ven sus caras y las luces, no lo que hay), y el alcalde lo tapa con un cartel de «CENSURADO». Se ve el pueblo nuevo de verdad con cubos gordos que se van haciendo pequeños… y cuando casi se distingue, pitido y cinta. El último plano acaba en blanco y enlaza con el primero. En la grabación se dice la frase entera («una noria gigante»); el pitido lo pone el programa.

**La música cuenta la historia** (`ep04_desaparecidos/mix.py`): los dos hermanos tienen el cancán de Offenbach, Turbo a toda velocidad y Tuga a paso de tortuga. **En el otro lado suena ese mismo cancán visto en un espejo** (cada nota que sube, baja), triste y con la cinta floja; se oye ya en cada pista del principio, antes de saber qué es. El remolino lleva escondido el tema de Turbo. En los columpios el cancán vuelve a sonar del derecho, y cuando aparece Turbo, con todo. El misterio es «En la gruta del rey de la montaña» (Grieg), y los que celebran, «Auld Lang Syne» a ritmo de polca. En el cierre, el cancán de los hermanos suena con sintetizadores *debajo de la lona* (`M.tapada`): se oye claro cuando abren la raja y se apaga cuando el alcalde la cierra. Todo es de dominio público o propio.

**La voz:** la misma cinta que en «El Ojeras» (`EQ` y `VOCES['N']` iguales), pero mejor dirigida. Con los mismos ajustes, el canal la oyó «bastante bien», pero sin vida: «en algunas frases suena demasiado soso». Lo que fallaba y cómo se arregló está en «Que no suene sosa» (apartado 5). Momentos especiales: la Luna y el «¡puf!» suben como un cohete, la abuela tiene su voz en «que a Benidorm», la voz le tiembla con lo raro y con los fantasmas, le patina cuando otro le mueve la boca, el remolino corre como Turbo, y «¡Volvimos!» y «lo destapamos» los grita el pueblo entero.

**Texto para publicarlo:** «¿A dónde crees que van los que se dejan una uva? 🍇👀 #nochevieja #uvas #historias #animacion»

### «Krampus» (Navidad, ~2 min y medio, animado entero)

> En este pueblo, en Navidad, solo puedes comer tres dulces al día. Si te comes el cuarto... viene Krampus. Primero se apagan las luces. Todas. Luego oyes las cadenas. Y luego... toc, toc. Pero no llama a la puerta. Suena dentro de él.
>
> El panadero se comió cuatro. Cerró la puerta. Cerró las ventanas. Y Krampus le arrancó el tejado. Lo enganchó con la cadena. Le dio un lametón. Y en tres segundos... era de caramelo. Todavía estaba gritando. Desde entonces, cuando se va la luz... aquí no respira nadie.
>
> Yo soy Tuga. Llevo tres días con el mismo polvorón. Los hace mi abuela. Están tan secos que te pasas una hora relamiéndote. Mi abuelo se comió cuatro. Por no hacerle un feo. De eso hace treinta años. Y ella todavía le pone el plato.
>
> Y este año... Turbo. Come tan rápido que no le da tiempo a contar. Uno, dos, tres... cuatro. Se apagaron las luces. Nos metimos debajo de la cama. Toc. Toc. Silencio. Y la cama... salió volando.
>
> Turbo echó a correr. Es el más rápido del pueblo. Krampus... es más rápido. Un lametón. Y mi hermano era de caramelo. Yo llegué tarde. Como siempre. Solo pude agarrarme a la cadena.
>
> Subió la montaña. Y la montaña... estaba hueca. Había cascadas de chocolate. Y del techo colgaba un árbol de Navidad. Boca abajo. Me acerqué a mirar los adornos... Eran vecinos.
>
> Entonces se giró. Así que me quedé quieto. Es lo que mejor se me da. Me miró. Me olió. Creyó que era un adorno. Y me colgó.
>
> Cada Navidad se come tres. Enteros. Se comió uno. Se comió otro. Y el tercero... era mi hermano. Contó con los dedos. Y paró. Nunca se come cuatro. Se tumbó a dormir. Con la boca abierta. Y sonó su barriga. Toc, toc, toc, toc, toc. Muy rápido. Era Turbo. El caramelo se deshace. La gente, no.
>
> Y ahí me llegó una idea. ¿Por qué nunca se come cuatro? Porque la norma... también es para él. Yo estaba colgado justo encima de su boca. Y llevaba tres días con el mismo polvorón. Lo solté. Cuatro. Abrió los ojos. Tosió. Intentó no hacerlo. Pero es que están muy secos. Y se relamió. Primero se apagaron sus ojos. Luego callaron las cadenas. Y en tres segundos... Krampus era de caramelo.
>
> Toc, toc. ¡Crac! Salieron todos. A los del árbol los mojamos en chocolate. Como churros. El último en salir fue mi abuelo. Mi abuela no dijo nada. Le puso el plato. Se comió tres. Y por fin se atrevió a decírselo: «Están secos.»
>
> Ahora Krampus está en el parque. De caramelo. Y hay una norma nueva: prohibido chuparlo. Porque el caramelo se deshace... Y el alcalde ya lleva tres.

Y después, el final común.

**Por qué cuadra** (las preguntas que haría un espectador):
- *¿Qué es lo que te convierte?* Dos cosas juntas: el cuarto dulce del día y un lametón. Al que se come cuatro, el lametón se lo da Krampus.
- *¿Por qué no le pasa a él, si se pasa la noche comiendo dulces?* Porque cuenta: tres por Navidad, y para. Con tres se puede relamer sin peligro.
- *¿Por qué funciona el plan?* El polvorón es el cuarto, y los de la abuela son tan secos que obligan a relamerse. Se avisa al presentar a Tuga («te pasas una hora relamiéndote»).
- *¿Qué es el «toc, toc»?* La gente que se tragó. El caramelo se deshace; la gente, no. Se oye al principio como la amenaza y al final se entiende.
- *¿Por qué salen?* La cáscara de caramelo se rompe a golpes desde dentro. El «¡crac!» llega cuando él ya es de caramelo.
- *¿Y los que cuelgan del árbol?* Están enteros: basta con deshacerles el caramelo. De ahí el baño de chocolate.
- *¿Por qué a Tuga no lo convierte?* Lleva tres días con el mismo dulce, así que no llega ni a uno al día. Y quieto parece un adorno.
- *¿Quién da cariño?* El abuelo, que se comió cuatro por no hacerle un feo a la abuela y vuelve treinta años después para decirle que están secos.
- *¿Se queda abierta?* La historia acaba. Lo del alcalde (lleva tres lametones) es un remate, no una parte 2.

**Las versiones anteriores** (Krampus te metía en una cesta y te ponía a hacer carbón en una mina) están en el historial, en el commit `4c32b4b`. Al canal le parecieron con poco miedo y con el mismo castigo de siempre. Sigue libre la idea de la puerta que huele.

**La música da miedo callándose** (`mix.py`): cada «toc», cada lametón y cada «cuatro» suenan sin nada debajo.

**De dónde sale:** Krampus es de las leyendas de los Alpes, el que acompaña a San Nicolás la noche del 5 al 6 de diciembre, con cuernos, cadenas, cencerros, lengua larga y una pezuña de cabra. Se parece a propósito al de las postales antiguas y los desfiles. Lo de los dulces, el lametón, el caramelo y la cueva es nuestro. Un personaje de leyenda se tiene que reconocer a la primera.

**Texto para publicarlo:** «¿Cuántos dulces llevas hoy? Si se va la luz, no respires 🍬⛓️ #krampus #navidad #historias #animacion»

## 5. Cómo se hace un episodio
Desde la carpeta `minecraft/`, con `ep02_ojeras` de ejemplo. **Para un episodio nuevo, copiar la forma de `ep04_desaparecidos`**, que usa las piezas comunes: `motor/rodaje.js` (cámara, focos, partículas, reparto, bucle de pintado y planos con dos mundos a la vez: `plano(t, fn, {otra, corte})`), `motor/temas.py` (las melodías que vuelven de un vídeo a otro) y `motor/mezcla.py` (tope de los efectos, cuánto suena cada tramo de música con `niveles`, música que se aparta con la voz, silencios, frenos y cinta floja). Así cada episodio solo escribe guion, atrezo, planos y música. `scripts/repasa_musica.py <ep>` mide la mezcla frase a frase, porque aquí no se puede oír.
1. Guion en `ep02_ojeras/guion.js` (`*` = palabra en verde, `*!` = en rojo, `~no|ria` = censurada desde la barra: se oye y se lee «no», y encima van un pitido y una tira negra). `scripts/texto_voz.sh <ep>` saca el texto limpio para ElevenLabs (`texto_para_la_voz.txt`) y cuenta los caracteres.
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
   - **Que no suene sosa** (corrección del canal en «Las doce uvas»). El suelo que evita que la voz se vaya a grave también aplasta la melodía, así que la vida hay que ponerla hacia arriba:
     1. Cada frase, distinta de la anterior: lo gracioso y lo rápido, más agudo y fuerte (`t` de 1 a 2,5, `g` de 1 a 2,8); los secretos y lo triste, flojito y lento (`g` de −1 a −2,2, `v` de 0,82 a 0,92).
     2. Más melodía (`m` de 1,36, y hasta 2 en las frases que Enzo lee planas) con `garganta=.5`: si la garganta encoge con cada subida, las vocales se deforman y se entiende peor.
     3. Un momento especial cada 10 segundos más o menos, y que cuente algo. En la primera versión había uno cada 30.
     4. `scripts/vida.py <ep>` lista las frases planas. Después, siempre `graves.py`, `viveza.py` (por encima del 25 %) y `oye.py`: las cuatro cosas a la vez.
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
3. Los suscriptores de YouTube del día van en `motor/canal.json` (ver «El marcador» en el apartado 2). **Se ponen antes de sacar el texto para la voz**, porque la frase del número sale de ahí.
4. Revisión rápida: `scripts/hoja.sh ep02_ojeras planos hoja.png` (todos los planos en segundos). También planos sueltos y en qué momento de cada uno: `"planos:9-20"`, `"planos:13:.1;18-20:.3,.8"`.
5. Fotogramas: `scripts/render_final.sh ep02_ojeras <carpeta>` (de 10 a 20 minutos; si se corta, sigue donde iba, y si cambia algo del guion basta con borrar los fotogramas desde ese momento). Si solo se retocan planos sueltos, `scripts/cambian.py ep02_ojeras <carpeta> -q` busca cuáles han cambiado y quita sus fotogramas; al volver a lanzar el render se hacen solo esos. El motor no pinta lo que no se ve: las caras de los bloques van de cerca a lejos, el cielo al final, la sombra de los decorados se guarda mientras no cambie y el desenfoque solo lee las muestras que cuentan. Es el doble de rápido con la misma imagen.
6. Vídeo: `scripts/montar.sh ep02_ojeras <carpeta> <salida> [ep02_ojeras/voz.wav]`. Saca dos versiones: con música y sin música, esta última para ponerle encima un sonido de TikTok. Después, `scripts/revisa.sh <vídeo>`: formato, volumen, cortes en negro y fotogramas congelados.

**El final común** (desde «¿Y el número de la torre?» hasta «lo destapamos») está en `motor/`, con sus planos, su música, sus efectos y la manera de decirlo. En un episodio nuevo:
- `guion.js`: `import {CIERRE} from '../motor/cierre_guion.js'` y `...CIERRE` al final de `LINEAS`. La frase del número se escribe sola con el de `motor/canal.json`, así que la voz y el marcador no pueden decir cosas distintas.
- `main.js`: `piezasCierre(X)` con el atrezo, `cierre(X,{…},CI)` después del último plano, `CI.letra()` y `CI.encima(c)`. Fuera de Navidad hay que darle otra estación (`est`) para que la plaza no salga con nieve y árbol.
- `direccion.py`: `**FRASES_CIERRE`. `mix.py`: `cierre.prepara(M,FX,PESO)` y `NIV=cierre.musica()`.
- **La voz ya está guardada** en `motor/voz_cierre/` (sale de la grabación de «Las doce uvas», con `python3 scripts/cierre_voz.py guarda ep04_desaparecidos`). `texto_voz.sh` pide solo la historia y la frase del número, y `fonemas.py` pega lo guardado sin tener que decirle nada. Una frase se reutiliza si dice exactamente lo mismo que la guardada; si cambia una palabra, se vuelve a pedir esa. Para repetir `fonemas.py` con «Las doce uvas», que sí lleva el final entero en su grabación, poner delante `VOZ_CIERRE=/nada`.
- Se guarda la grabación de Enzo sin tocar y pasa por la cinta con el resto, así que suena igual que la historia. Hay que seguir usando la misma voz (Enzo) y el mismo modelo (Multilingual v2). La guardada es de una grabación de pantalla del móvil, así que sirve igual otra grabación de pantalla o el mp3 descargado: `pega` iguala el volumen.

`motor/` es común a todos los episodios: `texturas.js`, `mundo.js` (bloques), `luz.js`, `pueblo.js` (plaza, reloj, día/noche), `valle.js` (el pueblo entero, con el parque y la calle de los dulces), `personajes.js` (reparto y expresiones), `ojeras.js` y `krampus.js` (los monstruos), `cadena.js` (cadenas de eslabones), `post.js` (cámara, color y sepia), `contador.js` (el marcador), `pueblo_nuevo.js` (el pueblo de la meta, su lona, la raja y el cartel), `censura.js` (cubos, cinta y rayos de luz), `cierre_guion.js`, `cierre.js` y `cierre.py` (el final común), `montaje.js` (tiempos y subtítulos) y `sonido.py` (instrumentos y efectos).

El episodio 1 conserva sus propios `hoja.sh` y `render_final.sh`.
