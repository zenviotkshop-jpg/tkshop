# Wrong Spawn: vídeos largos de YouTube en inglés

Apartado abierto el 27 de diciembre de 2026. Canal nuevo, aparte de Tuga y de la serie de TikTok Shop: vídeos en **inglés**, horizontales, de unos **16 minutos**, para YouTube y para monetizar.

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
- **Foto:** tres opciones (1080×1080, pensadas para el recorte en círculo). A, los cuatro mundos detrás; B, media cara dibujada y media en cubos; C, fondo amarillo y grito.
- **Banner:** `WrongSpawn_banner.png` (2560×1440). Nombre y personaje caben en los 1546×423 px del centro, que es lo que se ve en el móvil.

## 3. Monetizar: lo que hay que saber
Buscado el 27 de diciembre de 2026. Las páginas oficiales de YouTube no se abren desde aquí: esto sale de resúmenes del buscador, así que **confirmarlo en YouTube Studio**.
- **Requisitos para los anuncios:** hoy, 1.000 suscriptores y 4.000 horas de visualización en un año. **Desde el 1 de febrero de 2027, para canales nuevos, 8.000 horas** (o 20 millones de visitas de Shorts en 90 días, en vez de 10). Lo cuentan varias webs, no una fuente oficial leída aquí. [Resumen](https://creatorpolicylog.com/guides/youtube-partner-program-changes-february-2027/) · [página oficial](https://support.google.com/youtube/answer/72851?hl=en)
- **En cristiano:** 8.000 horas son 480.000 minutos. Si cada persona ve 5 minutos de media, hacen falta unas 96.000 visitas; si ve 8, unas 60.000. Por eso manda que la gente se quede.
- **La IA no impide cobrar; hacer vídeos en serie, sí.** YouTube quita la monetización al contenido «inauténtico»: vídeos casi iguales, con la misma plantilla, o pases de imágenes con voz sin nada propio. Y al «reutilizado»: trozos de vídeos de otros, aunque den permiso. [Normas](https://support.google.com/youtube/answer/1311392?hl=en)
- **Minecraft** deja hacer vídeos y cobrar los anuncios, pero el nombre solo puede ir como descripción, nunca como nombre principal ni logo. [Normas](https://www.minecraft.net/en-us/usage-guidelines)
- **Rockstar** solo dice que no suele oponerse al uso no comercial de su material: los vídeos de GTA con anuncios se toleran, no están autorizados. Por eso **no usamos imágenes del juego, ni su música, ni su logo**: lo dibujamos todo. En el título, el nombre como descripción.
- **No es un canal para niños.** Si YouTube lo marca como «hecho para niños», se pierden los comentarios y los anuncios personalizados. El humor y los temas son para adolescentes y adultos, y al subirlo se marca «No, it's not made for kids».
- **Épocas con religión:** en los tiempos de Jesús se cuenta la vida de cada día (qué comes, dónde duermes, qué te pagan, a quién temes). No se hacen bromas de la fe de nadie.

## 4. De un vídeo que pasa el usuario a uno nuestro
De la referencia se copia **por qué funciona**, no lo que dice ni lo que se ve.
1. **Llega el vídeo**, subido a la conversación. Con un enlace solo no basta: YouTube está cerrado en la red de este entorno.
2. `python3 scripts/analiza.py <vídeo> <nombre>`: cortes, ritmo, volumen, palabras por minuto, transcripción y hojas de fotogramas. Se queda en `referencias/`, que **no se sube a git** porque el repositorio es público.
3. **Ficha:** qué promete en los 10 primeros segundos, cada cuánto pasa algo nuevo, qué pregunta deja abierta en cada capítulo, cuándo aflojan.
4. **Idea y título nuestros**, y tres miniaturas para elegir **antes** de escribir: si el título no da ganas, el vídeo no se hace.
5. **Documentación.** En los de historia, cada dato con su fuente, en `epNN/fuentes.md`. En los de juegos, las reglas de verdad del juego.
6. **Guion** en `epNN/guion.md`: `## capítulo`, lo que se ve entre `[corchetes]` y el resto es lo que se dice.
7. `python3 scripts/revisa_guion.py epNN/guion.md`: duración, planos por capítulo, frases copiadas de una referencia (siete palabras seguidas iguales) y frases repetidas de otros episodios. Si hay copia o no entra en duración, da error y no se sigue.
8. **Voz, animación, mezcla y montaje.** La voz inglesa se elige oyendo varias. El modelo libre de la línea de Tuga (Qwen3-TTS, licencia Apache 2.0) no gasta créditos de ElevenLabs; está en `minecraft/`, en la rama de esa línea.
9. **Al subirlo:** título, descripción con el aviso de «not an official product», capítulos, miniatura y la casilla de contenido hecho con IA cuando toque.

## 5. Los 16 minutos
Unas **2.500 palabras** a 160 por minuto (el revisor acepta de 15 a 17,5 minutos). Es un punto de partida, no una plantilla: el orden cambia en cada vídeo, y en eso se nota que no están hechos en serie.

| Minuto | Qué pasa |
|---|---|
| 0:00–0:30 | Se despierta. En dos frases, dónde está y qué lo va a matar. Sin saludo ni intro |
| 0:30–2:00 | El primer error, por pensar como alguien de hoy. Se ve la regla del sitio |
| 2:00–5:00 | Primer día: comer, beber, no morirse. Algo que ha visto al llegar aún no se explica |
| 5:00–8:00 | Primera noche. Aparece un personaje al que coger cariño |
| 8:00–12:00 | Ya sabe vivir allí, y sale el problema de verdad: una decisión sin opción buena |
| 12:00–15:00 | Todo lo que ha aprendido, a la vez. Vuelve lo del minuto 2 y se entiende |
| 15:00–16:00 | ¿Se quedaría a vivir? Cierra los ojos… y se oye el siguiente mundo |

- Algo nuevo a la vista cada pocos segundos, y una pregunta abierta siempre.
- El **despertar** y el **sonido del siguiente mundo** son la firma del canal; lo demás cambia.
- Es una historia, no una lista de curiosidades: los datos salen porque le hacen falta para sobrevivir.

## 6. Ideas para empezar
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
