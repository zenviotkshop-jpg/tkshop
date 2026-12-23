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

**Varios escenarios y varios personajes en cada vídeo.** Las referencias cambian de sitio cada pocos segundos (la de la sandía pasa por calle, muelle, fondo del mar, abismo, otro pueblo y espacio) y casi siempre hay un familiar en peligro y diálogos entre comillas. Mirando otros vídeos de «En este pueblo» en internet se repite lo mismo: regla imposible, vecinos que no son lo que parecen, un secreto del alcalde y un final que da la vuelta. Mínimo por episodio: **4 escenarios, un aliado, un enemigo falso (parece malo y no lo es) y un enemigo de verdad.**

### La estética
- Un **elemento gigante con cara o con luz** en mitad de la plaza: es lo que para el dedo.
- Plaza de pueblo: casas de colores, adoquín, banderines, farolas, tejados rojos.
- Cámara baja y cerca, detrás del protagonista. Casi nunca está quieta.
- Color muy saturado con contraste de temperatura (noche azul + luz cálida). Cada mundo tiene su paleta; el pasado va en sepia.
- Reparto fijo reconocible por el sombrero: chistera, gorro de cocina, moño.
- Subtítulos de 1–2 palabras, blancos con borde negro, al 68 % de altura, palabra clave en color.
- Volumen final entre −14 y −20 LUFS. Los nuestros van a unos −15.
- **Efectos de sonido bajos:** por debajo de la música siempre. En el piloto sobresalían hasta 11,7 dB y resultaban altos; desde «El Ojeras» el peor pico queda por debajo de la música. **Nivel de la casa: mezcla intermedia** (es la que hace `mix.py` por defecto): suenan solo los efectos que cuentan la historia (33 de 81 en «El Ojeras»), más bajos y con la música más suave. Con `MEZCLA=completa` vuelven todos.

## 2. Nuestro canal
- **Protagonista: Tuga**, una tortuga con gorro de fiesta. Es *lentísimo*, y en cada historia la lentitud es el problema y luego la solución.
- **Aliados fijos:** **Turbo**, su hermano (tortuga naranja, cinta roja, gafas y dorsal 1): el más rápido, y por ir rápido se mete en líos. **Cuatro**, la oveja con el número 4 y cencerro: la montura de Tuga, se lo come todo.
- **El malo fijo:** el **Alcalde** (chistera y banda). Pone la regla, y la regla le conviene a él.
- **Secundarios:** la Abuela (moño y gafas), el Panadero, el Pastor (sombrero de paja), el Abuelo (en blanco y negro).
- **Escenarios ya hechos** (se pueden reutilizar): plaza con torre-reloj, habitaciones, balcón del ayuntamiento, bosque nevado, cueva con cama gigante, interior del saco y campanario.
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

### «El Ojeras» (Nochebuena, ~92 s, animado entero, versión 2)

> En este pueblo, en Nochebuena, si no estás dormido antes de las doce... viene a por ti el Ojeras. Es más alto que la iglesia, y lleva trescientos años sin dormir. Si te ve despierto, mete la mano por la ventana... ¡y al saco!
>
> Por eso aquí cada uno se duerme como puede. El pastor cuenta ovejas. Ovejas de verdad. El panadero usa una barra de pan.
>
> Y el alcalde solo puso una regla: «Pase lo que pase... no abráis los ojos».
>
> Mi hermano Turbo es el más rápido del pueblo. El año pasado... los abrió el primero. Solo encontramos su bufanda.
>
> Yo soy Tuga. Y soy el más lento. Dieron las doce... y yo iba por la oveja cuatro. Entonces, un ojo gigante se asomó a mi ventana. Intenté cerrar los míos. Pero soy lento hasta para eso. ¡Al saco! Con oveja y todo.
>
> Dentro estaban todos los desaparecidos. Jugando al parchís. Y mi hermano... iba ganando. «Tuga, el Ojeras no es malo. Solo quiere que le cuenten un cuento para dormir». Pero cada vez que cerraba los ojos... ¡DONG! Alguien tocaba la campana.
>
> Mi hermano salió corriendo a buscarlo. Yo... fui en oveja. Y en el campanario estaba el alcalde. Con todos nuestros regalos. «Mientras haya monstruo, todos cerráis los ojos... ¡y yo me llevo los regalos!». Mi hermano le quitó el saco. La oveja se comió la cuerda. Y yo conté el cuento. A mi velocidad. Había... una... Y antes de llegar a «vez», el Ojeras ya estaba roncando.
>
> Esa noche, todos volvieron a casa por Navidad. Y el Ojeras por fin duerme... abrazado a su peluche. Ahora solo hay una regla: hablar bajito.

**Reparto:** Tuga (narrador), Turbo (hermano), Cuatro (oveja), el Ojeras (enemigo falso) y el Alcalde (enemigo de verdad). **Escenarios:** plaza, habitaciones, ayuntamiento, saco, cueva, bosque y campanario.

### «Las doce uvas» (Nochevieja, ~90 s, animados los primeros 36 s)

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
2. Voz: `python3 scripts/alinear.py ep02_ojeras grabacion.mp3 [velocidad]` crea `voz.wav` y `voz.json` (el segundo de cada palabra) y todos los planos, efectos y subtítulos se recolocan solos. Sirve para ElevenLabs o para una voz grabada con el móvil. Necesita `espeak-ng` instalado (`apt-get install espeak-ng`). Sin voz usa tiempos estimados.
3. Revisión rápida: `scripts/hoja.sh ep02_ojeras planos hoja.png` (todos los planos en segundos).
4. Fotogramas: `scripts/render_final.sh ep02_ojeras <carpeta>` (unos 15 minutos; si se corta, sigue donde iba).
5. Vídeo: `scripts/montar.sh ep02_ojeras <carpeta> <salida> [ep02_ojeras/voz.wav]`. Saca dos versiones: con música y sin música, esta última para ponerle encima un sonido de TikTok.

`motor/` es común a todos los episodios: `texturas.js`, `mundo.js` (bloques), `luz.js`, `pueblo.js` (plaza, reloj, día/noche), `personajes.js` (reparto y expresiones), `ojeras.js` (el monstruo), `post.js` (cámara, color y sepia), `montaje.js` (tiempos y subtítulos) y `sonido.py` (instrumentos y efectos).

El episodio 1 conserva sus propios `hoja.sh` y `render_final.sh`.
