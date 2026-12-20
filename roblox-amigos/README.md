# 🎉 Noche de Amigos: minijuegos para jugar en grupo en Roblox

Un juego de Roblox con varios minijuegos sociales, pensados para jugar con amigos, por ejemplo mientras estáis en videollamada. Os sentáis en los sofás alrededor de la hoguera, uno crea una sala, los demás se unen… ¡y a jugar!

## Los minijuegos

| Juego | Jugadores | Cómo se juega |
|---|---|---|
| 🧠 **¿Cuánto me conoces?** | 2–8 | Por turnos, una persona responde 6 preguntas sobre sí misma (comida favorita, qué haría con 1000 €…). A la vez, los demás intentan adivinar qué ha puesto. Al final: «Conoces a Ana al 83 %». |
| 🤝 **Test de amistad** | 2–8 | 10 preguntas de «esto o aquello» (¿playa o montaña?, ¿perros o gatos?…). Todos responden a la vez y luego se ve quién eligió qué. Al final, un medidor animado con la **probabilidad de amistad** (con 3 o más: todas las parejas y la más compatible). |
| 👀 **¿Quién es más probable que…?** | 2–10 | «…se quede dormido/a viendo una peli?». Cada uno vota a alguien del grupo. Quien recibe más votos se lleva el título. Al final, ranking de títulos. |
| 🎲 **Verdad o reto** | 2–10 | Una ruleta elige a quién le toca. Elige verdad o reto y sale una carta. Se responde en voz alta. Una vez por turno se puede cambiar de carta. |

Todas las preguntas y retos son aptos para todas las edades. Las respuestas se eligen con botones (no hay que escribir), así que es rápido y cumple las normas de Roblox sobre texto de jugadores.

## Cómo probarlo

1. Abre **Roblox Studio** → **File → Open from File…** → `NocheDeAmigos.rbxlx`.
2. Para probar con varios jugadores a la vez: pestaña **Test** → en *Clients and Servers* elige **2 o 3 Players** → **Start**. Se abre una ventana por jugador.
3. En una ventana pulsa **🎮 Juegos → Crear sala**. En la otra, **Unirse** en «Salas abiertas». El anfitrión pulsa **▶ Empezar**.

## Cómo jugar con tus amigos de verdad

1. Publica el juego: **File → Publish to Roblox** y, en el Creator Hub, ponlo como **Public**. Si es solo para vosotros, puedes dejarlo privado y dar permiso a tus amigos.
2. Entra tú al juego.
3. Tus amigos van a tu perfil de Roblox y pulsan **Unirse** (Join) para entrar en tu mismo servidor.
4. Creas una sala y ellos se unen desde **🎮 Juegos → Salas abiertas**.

También puedes acercarte a los **puestos de colores** del escenario y pulsar **E**: se abre el menú con ese juego resaltado.

## Controles de la sala

- 👑 El **anfitrión** (quien crea la sala) pulsa *Empezar*, *Siguiente* y puede terminar la partida en cualquier momento (🏠 *Terminar*).
- Si el anfitrión se va, la sala pasa a otra persona.
- Si alguien se va a mitad de partida, el juego sigue sin esa persona. Si quedan menos jugadores de los necesarios, volvéis a la sala de espera.
- Con **🚪 Salir** dejas la sala; con **✕** cierras el panel para pasear por el escenario.

## Cómo añadir preguntas o juegos

Las preguntas están al principio de cada archivo de `src/server/Juegos/`:

- `CuantoMeConoces.luau` → lista `PREGUNTAS` (`yo` es cómo la lee quien responde y `otro` cómo la leen los demás; `%s` se cambia por el nombre).
- `TestAmistad.luau` → lista `PREGUNTAS` (pregunta y dos opciones).
- `QuienEsMasProbable.luau` → lista `FRASES`.
- `VerdadOReto.luau` → listas `VERDADES` y `RETOS`.

Para crear un **minijuego nuevo**:

1. Copia uno de los archivos de `Juegos/` y cambia su `id`.
2. Escribe sus funciones `iniciar`, `accion`, `vista` y `alSalir`. El comentario al principio de `Salas.luau` explica qué puede contener una vista: texto, opciones, barras, medidor, ruleta y botones.
3. Añádelo al catálogo `Config.JUEGOS` en `src/shared/Config.luau` y a la lista de módulos al principio de `Salas.luau`.

No hace falta tocar la interfaz: el cliente sabe dibujar cualquier vista.

## Estructura

```
default.project.json              Proyecto Rojo
NocheDeAmigos.rbxlx               Archivo listo para abrir en Studio
src/shared/Config.luau            Catálogo de juegos (ReplicatedStorage.Shared)
src/server/Main.server.luau       Arranque del servidor
src/server/Lobby.luau             Escenario: jardín, hoguera, sofás, luces, puestos
src/server/Salas.luau             Salas: crear, unirse, salir, anfitrión, envío de pantallas
src/server/Util.luau              Ayudas comunes
src/server/Juegos/*.luau          Lógica de cada minijuego
src/client/Interfaz.client.luau   Menú, salas y dibujo de las pantallas
```

Toda la lógica está en el servidor. Así nadie puede ver las respuestas de otro antes de tiempo ni hacer trampas desde su ordenador.

Para recompilar el `.rbxlx` tras cambiar el código: `rojo build default.project.json -o NocheDeAmigos.rbxlx`.

## Ideas para seguir

- Más minijuegos: «Dos verdades y una mentira» o «Adivina el dibujo».
- Sonidos (de la Toolbox de Studio) al revelar resultados.
- Emotes o efectos sobre la cabeza del ganador de cada ronda.
- Que las salas sean privadas con código, o servidores privados para tu grupo.
