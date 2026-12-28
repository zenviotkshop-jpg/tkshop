# Wrong Spawn: vídeos largos de YouTube en inglés

Apartado abierto el 27 de diciembre de 2026. Canal nuevo, aparte de Tuga y de la serie de TikTok Shop: vídeos en **inglés**, horizontales, de unos **13 minutos** (al principio eran 16; lo cambió el canal el mismo día), para YouTube y para monetizar.

## 1. El nicho
**«What if you lived in…?»** Alguien en pijama se despierta cada vez en un mundo que no es el suyo y tiene que vivir allí: videojuegos (Minecraft, GTA 6) y épocas de la historia (la prehistoria, los tiempos de Jesús).

- **Por qué se sostiene:** el canal no va de un juego, va de una pregunta. Si un juego pasa de moda, el canal sigue.
- **Qué lo hace distinto:** ya hay canales que hacen esto con la historia («What If It Were You?», «Your Life As ...», «AM BUBU»). En las búsquedas no salió ninguno que mezcle videojuegos e historia con un mismo protagonista. Esa mezcla es nuestra.
- **Nombre propuesto: Wrong Spawn.** «Spawn» es el sitio donde apareces en un juego: has aparecido donde no tocaba. No lleva ninguna marca registrada. No salió ningún canal con ese nombre al buscarlo, pero YouTube no se abre desde aquí: **comprobar allí el nombre y el usuario antes de crearlo.** Usuarios posibles: `@WrongSpawn`, `@WrongSpawnYT`, `@WrongSpawnShow`.

**Descripción del canal, lista para pegar:**
> What if you woke up in the wrong world? One guy, one pair of pajamas, and a new place to survive every time: video games, ancient history and everything in between. No powers. No plan. No idea how he got there.
>
> Not an official Minecraft or Rockstar Games product. Not approved by or associated with Mojang, Microsoft, Rockstar Games or Take-Two.

## 2. La imagen
Todo sale de `perfil/`, dibujado aquí en vector: es nuestro, y el personaje se puede reutilizar en los vídeos.
- `personaje.js`: el protagonista (cara, busto y cama). Se le reconoce por el **antifaz morado de dormir subido a la frente**, con los ojos cerrados encima de los suyos abiertos como platos, el pelo de recién levantado y el pijama de rayas. No se lo quita nunca, vaya donde vaya.
- `mundos.js`: los cuatro mundos del banner. Ninguno copia logos, personajes ni texturas de los juegos.
- `node perfil/render.cjs <carpeta> [perfil_a perfil_b perfil_c banner]` los saca otra vez.
- **Ya puestos en el canal** por el usuario (27 de diciembre de 2026).
- **Foto:** tres opciones (1080×1080, pensadas para el recorte en círculo). A, los cuatro mundos detrás; B, media cara dibujada y media en cubos; C, fondo amarillo y grito.
- **Banner:** `WrongSpawn_banner.png` (2560×1440). Nombre y personaje caben en los 1546×423 px del centro, que es lo que se ve en el móvil.

## 3. Monetizar: lo que hay que saber
Buscado el 27 de diciembre de 2026. Las páginas oficiales de YouTube no se abren desde aquí: esto sale de resúmenes del buscador, así que **confirmarlo en YouTube Studio**.
- **Requisitos para los anuncios:** hoy, 1.000 suscriptores y 4.000 horas de visualización en un año. **Desde el 1 de febrero de 2027, para canales nuevos, 8.000 horas** (o 20 millones de visitas de Shorts en 90 días, en vez de 10). Lo cuentan varias webs, no una fuente oficial leída aquí. [Resumen](https://creatorpolicylog.com/guides/youtube-partner-program-changes-february-2027/) · [página oficial](https://support.google.com/youtube/answer/72851?hl=en)
- **En cristiano:** 8.000 horas son 480.000 minutos. Si cada persona ve 5 minutos de media, hacen falta unas 96.000 visitas; si ve 8, unas 60.000. Por eso manda que la gente se quede.
- **La IA no impide cobrar; hacer vídeos en serie, sí.** YouTube quita la monetización al contenido «inauténtico»: vídeos casi iguales, con la misma plantilla, o pases de imágenes con voz sin nada propio. Y al «reutilizado»: trozos de vídeos de otros, aunque den permiso. [Normas](https://support.google.com/youtube/answer/1311392?hl=en)
- **Minecraft** deja hacer vídeos y cobrar los anuncios, pero el nombre solo puede ir como descripción, nunca como nombre principal ni logo. [Normas](https://www.minecraft.net/en-us/usage-guidelines)
  - El vídeo tiene que poder verse gratis y llevar bastante cosa nuestra (historia, voces, música), y no parecer oficial. En la descripción va siempre: «NOT AN OFFICIAL MINECRAFT PRODUCT. NOT APPROVED BY OR ASSOCIATED WITH MOJANG OR MICROSOFT.» Sacado de resúmenes del buscador (la página no se abre desde aquí): leerla antes de publicar.
  - **La música del juego no se usa nunca:** tiene dueño aparte y YouTube reclama los vídeos que la llevan. La música es nuestra.
- **Rockstar** solo dice que no suele oponerse al uso no comercial de su material: los vídeos de GTA con anuncios se toleran, no están autorizados. Por eso **no usamos imágenes del juego, ni su música, ni su logo**: lo dibujamos todo. En el título, el nombre como descripción.
- **No es un canal para niños.** Si YouTube lo marca como «hecho para niños», se pierden los comentarios y los anuncios personalizados. El humor y los temas son para adolescentes y adultos, y al subirlo se marca «No, it's not made for kids».
- **Épocas con religión:** en los tiempos de Jesús se cuenta la vida de cada día (qué comes, dónde duermes, qué te pagan, a quién temes). No se hacen bromas de la fe de nadie.

## 4. De un vídeo que pasa el usuario a uno nuestro
De la referencia se copia **por qué funciona**, no lo que dice ni lo que se ve.
1. **Llega el vídeo**, subido a la conversación. Con un enlace solo no basta: YouTube está cerrado en la red de este entorno.
2. `python3 scripts/analiza.py <vídeo> <nombre>` (con `--recorte` si es una grabación de pantalla con marco): cortes, ritmo, volumen, palabras por minuto, transcripción y hojas de fotogramas. Se queda en `referencias/`, que **no se sube a git** porque el repositorio es público.
3. **Ficha:** qué promete en los 10 primeros segundos, cada cuánto pasa algo nuevo, qué pregunta deja abierta en cada capítulo, cuándo aflojan.
4. **Idea y título nuestros**, y tres miniaturas para elegir **antes** de escribir: si el título no da ganas, el vídeo no se hace.
5. **Documentación.** En los de historia, cada dato con su fuente, en `epNN/fuentes.md`. En los de juegos, las reglas de verdad del juego.
6. **Guion** en `epNN/guion.md`: `## capítulo`, lo que se ve entre `[corchetes]` y el resto es lo que se dice.
7. `python3 scripts/revisa_guion.py epNN/guion.md`: duración, planos por capítulo, frases copiadas de una referencia (siete palabras seguidas iguales) y frases repetidas de otros episodios. Si hay copia o no entra en duración, da error y no se sigue.
8. **Voz, animación, mezcla y montaje.** La voz inglesa se elige oyendo varias. El modelo libre de la línea de Tuga (Qwen3-TTS, licencia Apache 2.0) no gasta créditos de ElevenLabs; está en `minecraft/`, en la rama de esa línea.
9. **Al subirlo:** título, descripción con el aviso de «not an official product», capítulos, miniatura y la casilla de contenido hecho con IA cuando toque.

## 5. Los 13 minutos
Unas **2.150 palabras** a 165 por minuto, que es el ritmo de la referencia de estilo (el revisor acepta de 12 a 14,5 minutos), y unos **240 planos**. Es un punto de partida, no una plantilla: el orden cambia en cada vídeo, y en eso se nota que no están hechos en serie.

| Minuto | Qué pasa |
|---|---|
| 0:00–0:10 | La premisa, en tres frases cortas. Sin saludo ni intro |
| 0:10–1:15 | La regla, lo que cuesta y el marcador en pantalla |
| 1:15–4:00 | Lo divertido de vivir allí. Se planta la broma que se repite y el gesto que hará llorar |
| 4:00–6:30 | El primer precio de verdad. El marcador ya no hace gracia |
| 6:30–9:00 | Alguien pide algo que no se puede dar |
| 9:00–11:30 | El marcador llega al límite: una decisión sin opción buena |
| 11:30–13:00 | La salida estaba en una frase del principio. Última imagen, sin moraleja |

## 6. El estilo de animación
Este estilo es para **la casa del chico** (el principio y el final). El de Minecraft se ve **como el propio juego con Vibrant Visuals** (apartado 9), porque lo pidió el canal el 28 de diciembre de 2026: «completamente igual a Minecraft» y «que sea shaders», con más sombras y las hojas moviéndose.

Lo eligió el canal el 27 de diciembre de 2026, con un vídeo de referencia de 3:20 («What If You Were Born a God in a Human Family?»). Medido en él, no de memoria. Se copia **la manera**, nunca sus personajes, sus decorados ni su historia.
- **Dibujo:** 2D plano, de piezas articuladas. Cabezas grandes y redondas, ojos de punto, línea gruesa azul marino. Cada uno se reconoce por el pelo y una prenda.
- **Luz:** azules, turquesas y morados muy saturados, viñeta oscura en los bordes, halos de luz, textura de papel y un pelín de color corrido. Lo mágico va siempre en dorado.
- **Ritmo:** 63 planos en 200 segundos, uno cada **3,2 s**. Dentro del plano siempre se mueve algo, y la cámara se acerca despacio. Muchos decorados se repiten con otra luz.
- **Marcador fijo arriba a la derecha** («412 OF 10,000»): dice en todo momento cuánto falta. Es lo que hace que la gente se quede.
- **Rótulos** cortos en una caja oscura de esquinas redondas: edades, cifras y los diálogos. No hay subtítulos de todo.
- **Voz:** en segunda persona y en presente («You're born a god»), a **167 palabras por minuto** y casi sin pausas. Frases de **6 palabras** de media, 14 la más larga.
- **Guion:** premisa en diez segundos, un número que sube y un precio cuando llegue al final; detalles concretos («Nine missing cats»), una broma que vuelve y un gesto pequeño (dos golpes en la pared).

## 7. Ideas para empezar
El primer vídeo es el de Minecraft (decisión del canal). Su historia está en `ep01_minecraft/historia.md`; las seis ideas que se barajaron antes, en `IDEAS_MINECRAFT.md`.

1. **What If You Lived in GTA 6?** El juego salió en noviembre de 2026 y se habla de él en todas partes. No eres el protagonista: eres el peatón. Vives en la ciudad donde a cada esquina alguien roba un coche, y tienes que llegar al trabajo.
2. **What If You Lived in Minecraft?** El sol dura diez minutos, los árboles flotan y tú tienes hambre. ¿Cuánto pesa de verdad un bloque de oro?
3. **What If You Lived 20,000 Years Ago?** Mamuts, frío y un grupo de treinta personas que decide si te da de comer.
4. **What If You Lived in the Time of Jesus?** Un año en un pueblo de Galilea: impuestos, pan, romanos y rumores de un carpintero.
5. **What If You Lived in Pompeii… One Week Before?** El espectador sabe la fecha. Él, no.
6. **What If You Lived in The Sims?** Nadie sale de la piscina porque alguien ha quitado la escalera.
7. **What If You Lived in Ancient Egypt?** No eres el faraón: arrastras la piedra.
8. **What If You Lived in a Zombie Game?** El día 1 lo sabe todo el mundo. ¿Y el día 400?
9. **What If You Lived During the Black Death?** El médico lleva pico, y es peor que la enfermedad.
10. **What If You Lived in Every World for One Day?** El especial, cuando haya bastantes mundos hechos.

## 8. Las voces
- **Las elige el canal.** De cada personaje que habla se le mandan varias, con letra (A, B, C…), y no se anima nada hasta que escoge.
- **Se inventan aquí, sin gastar créditos,** con [Qwen3-TTS](https://github.com/QwenLM/Qwen3-TTS) VoiceDesign (licencia Apache 2.0: se puede cobrar por los vídeos). Cada voz sale de una descripción y una semilla. **Nunca se le da la voz de una persona,** ni se imita a un actor.
- **Pasos:**
  1. `ep/casting.py`: de cada papel, la frase de prueba y las opciones, con el tono en Hz y el sexo que se esperan.
  2. `scripts/inventa_voces.py`: hace una toma de cada opción por semilla. Con tres semillas se puede elegir.
  3. `scripts/elige_voces.py`: comprueba que se entienda, que el tono y el sexo sean los suyos, que parezca de su edad y que no acabe cortada. Se lanza en dos mitades con `HILOS=2`.
  4. La toma elegida de cada opción se apunta en `SEMILLA`, al final de `casting.py`, y su muestra se guarda en `ep/voces/`: con ella se clona luego la voz para leer el guion.
  5. `scripts/video_voces.py`: un vídeo por papel para escucharlas en el móvil, todas al mismo volumen.
- **Aprendido el 27 de diciembre de 2026:**
  - «Niño», «alegre» o «teatrero» se van a más de 340 Hz y suenan a niña. Se arregla pidiendo voz media o grave y diciendo «不要尖细，不要童声» (ni aguda ni de niño).
  - Con solo gruñidos («Hmm, hm»), el modelo pierde la garganta y sale una mujer. La frase de prueba de un personaje que gruñe tiene que llevar palabras.

## 9. Cómo se hace un trozo de vídeo
Todo se lanza desde `wrong_spawn/`. La primera vez, `npm install`.

1. **Guion:** `ep/guion_*.json`, línea a línea, con quién habla, qué dice y el aire que lleva detrás.
2. **Voces:** `scripts/lee_guion.py` hace cuatro tomas de cada línea clonando las muestras de `ep/voces/`. `scripts/monta_voz.py elige` las escucha y las mide (en dos mitades a la vez), y `monta` se queda con la mejor, quita los silencios, iguala el ritmo y saca el tiempo de cada palabra a `ep/voz_*.json`.
3. **Imagen:** los planos cuelgan de las palabras (`ini('a5',3)`), no de segundos fijos: si cambia la voz, la imagen se recoloca sola.
   - **2D** (`motor/dos_d.js`, `motor/cuarto.js`): el cuarto del chico, igual en todos los vídeos. Un episodio solo pone sus planos, como en `ep01_minecraft/dormir.js`.
   - **Minecraft** (`motor/mc/`): el juego de verdad, con los archivos que publica Mojang en [bedrock-samples](https://github.com/Mojang/bedrock-samples). La primera vez, `scripts/trae_minecraft.sh` los baja y los prepara en `build/`. **Son de Mojang: no se suben nunca al repositorio.**
     - `mundo.js`: terreno, árboles, luz del cielo bloque a bloque, y romper o poner bloques con `Z.ed={'x,y,z':'aire'}`.
     - Casas y pueblos: el terreno lleva `construye(pon, mundo)`, que pone bloques por su nombre (tablones, escaleras, puertas, cristal, antorchas, camas, cultivos…). La casa de aldea y el pueblo entero están en `ep01_minecraft/aldea_mapa.js`. Antorchas y farolas dan luz de verdad.
     - `bichos.js`: monstruos y personajes con sus modelos y sus movimientos. Sin codos ni caras que cambian: la emoción va en la cabeza, los saltos y el agacharse.
     - También hay aldeanos (con su oficio y su gorro), el dragón y el Fin (`Z.fin=true`), explosiones (`explota`), fuego (`arde`), humo, la campana, carteles de madera con texto (`cartel`), marcos para colgar objetos (bloque `marco_n`), la ventana de trueque (`H.trueque`), etiquetas con nombre (`H.etiqueta` con `enPantalla`), objetos en la mano (`lleva`), puertas (`puerta`) y la pantalla de «You Died!» (`H.muerte`).
     - Desde el minuto 5 hay además: el Nether (`nether:1` en el terreno: sin cielo, con lava, portal y piedra luminosa), piglins que bailan, el ghast, vagonetas, el aldeano zombi (`zal`, que tiembla y abraza), personajes sentados (`sienta:1`) o tumbados (`tumba`), lluvia (`llueve`), el pijama de oro (`viste('oro')`) y bloques de diamante, oro y cuarzo. Un aldeano, un chico y un marcador ya colocados: `ayudas.js` del episodio.
     - Para meter la cámara en una casa pequeña se quita una pared solo en ese plano (`Z.ed`), con el encuadre cerrado. Un bicho metido dentro de un bloque se ve negro: no pasarlos por columnas ni paredes.
     - `luz.js`: los shaders. Sombras del sol y de la luna, luz que atraviesa las hojas, rayos, agua con reflejos, resplandor, viento en hojas y hierba, y hojitas que caen. Los colores del sol y de la luna según la hora, el contraste y la saturación salen de los ajustes oficiales de Vibrant Visuals.
     - `cielo.js`, `interfaz.js` (corazones, barra de objetos, logros, títulos), `piel.js` (la piel del chico) y `juego.js` (cámara libre, primera persona, partículas, grietas, objetos que vuelan hacia ti).
     - En cada plano: `Z.hora` (0 amanece, 6000 mediodía, 12000 anochece, 18000 medianoche), `Z.inc` (inclinación del sol), `Z.expo` (brillo) y `Z.rayos`.
     - Los brazos (`bd`, `bi`) giran en [adelante, —, hacia dentro]: para juntar las manos, el tercero es positivo en el derecho y negativo en el izquierdo.
   - **Otros mundos de bloques** (`motor/rodaje.js`, `mundo.js`, `personajes.js`, `escena.js`): el motor dibujado aquí, para épocas que no son el juego.
4. **Mirar antes de pintar:** `scripts/hoja.sh ep01_minecraft/inicio "planos=1-49:.5,.93" salida.png 7 14 3` saca varios momentos de cada plano en una sola imagen.
5. **Pintar:** `scripts/render_todo.sh <carpeta> ep01_minecraft/dormir ep01_minecraft/inicio ep01_minecraft/aldea ep01_minecraft/fin_dragon ep01_minecraft/precio ep01_minecraft/puesto ep01_minecraft/imperio ep01_minecraft/nether ep01_minecraft/mansion ep01_minecraft/cura`. Son 1920×1080 a 30 fps, unos 4 fotogramas por segundo en Minecraft con 4 procesos. Si se corta, sigue donde iba.
6. **Sonido:** `ep/sonido_*.py` compone la música aquí y la mezcla debajo de la voz. Dentro de Minecraft, los efectos son los del juego (`build/mc_sonidos`), al tono al que los pone el juego.
7. **Juntar:** `scripts/montar.sh <carpeta> <sonido.wav> <salida.mp4>` deja el sonido a -14,5 LUFS.

**El narrador:** voz A con energía, casi sin pausas (0,13 s como mucho dentro de una frase) y entre 205 y 232 palabras por minuto. Al leer con ganas sube de tono, así que se le baja un semitono.

**Los tonos del narrador** (el canal lo pidió más expresivo el 28 de diciembre de 2026): cada línea del guion dice cómo se cuenta: `ganas`, `misterio`, `guasa` o `ternura`; si lleva dos, se prueban los dos. Cada tono tiene su muestra en `ep/voces/narrador_<tono>.flac`, hecha con `scripts/lee_guion.py estilos`: la interpretación la inventa el modelo que diseña voces y la garganta es siempre la de la voz elegida (parecido de 0,97 o más).

## Al alargar un vídeo que el canal ya ha visto
- Fijar en `tomas_fijas.json` todas las tomas ya montadas antes de volver a usar `monta_voz.py monta`: así lo aprobado no cambia. Los tiempos de cada palabra sí pueden moverse un poco al medirlos otra vez: dejar en `voz_inicio.json` los antiguos para las líneas viejas, porque los fotogramas ya pintados van con ellos.
- El último plano del tramo anterior acababa en negro: quitarle el fundido y pintarlo otra vez (el tramo ahora termina donde empieza el siguiente, no en `VZ.dur`).
- Las tomas de una frase muy corta («How much?») pueden salir en otro tono: compararlas con la muestra del personaje antes de montar.
- Si la música entra fuerte justo en la palabra del chiste, añadir esa frase a `CLARO` en `sonido_inicio.py`.
- Si solo cambia el sonido, no hace falta volver a comprimir la imagen: `ffmpeg -c:v copy` con el sonido nuevo.
