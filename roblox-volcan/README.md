# 🌋 Escapa del Volcán — juego de Roblox

Un *obby* (carrera de obstáculos) original: sube desde la base de un volcán hasta la meta sin tocar la lava. Tiene 20 fases, monedas, una tienda de mejoras y guardado automático del progreso.

## Cómo abrirlo (la forma rápida)

1. Abre **Roblox Studio**.
2. **File → Open from File…** y elige `EscapaDelVolcan.rbxlx`.
3. Pulsa **Play** (F5). El mapa entero se construye solo al arrancar.

> Para que se guarde el progreso mientras pruebas en Studio, activa
> **Game Settings → Security → Enable Studio Access to API Services**.
> Si no lo activas, el juego funciona igual pero no guarda.

## Publicarlo en Roblox

1. Con el archivo abierto en Studio: **File → Publish to Roblox**.
2. Ponle nombre, descripción e icono.
3. En la web de Creator Hub, en el juego, ponlo como **Public** cuando quieras que otros jueguen.

## Qué hay en el juego

| Fase | Obstáculo | Qué hay que hacer |
|---|---|---|
| 1, 10, 19 | Saltos en zigzag | Saltar entre bloques que van subiendo |
| 2, 11, 20 | Río de lava | Pisar piedras sobre la lava |
| 3, 12 | Plataformas frágiles | Parpadean y se caen al pisarlas: ¡no te pares! |
| 4, 13 | Vigas estrechas | Caminar por tablones finos con dos giros |
| 5, 14 | Cinta transportadora | Te empuja hacia atrás y hay barras de lava que saltar |
| 6, 15 | Plataformas móviles | Se mueven de lado a lado: salta en el momento justo |
| 7, 16 | Muros de lava | Encuentra el hueco en cada muro |
| 8, 17 | Barra giratoria | Salta la barra de lava que gira (dos en cruz en la 17) |
| 9, 18 | Trampolín | Te lanza a una plataforma alta |

La dificultad sube poco a poco: los huecos son más grandes, las vigas más finas y todo va más rápido.

- **Checkpoints**: cada fase empieza en una plataforma con bandera. Al tocarla se pone verde y, si mueres, reapareces allí.
- **Monedas** 🪙: hay 23 por el mapa. Cada una se puede volver a coger a los 45 segundos. Llegar a la meta da 50 más.
- **Tienda** 🛒: *Botas rápidas* (velocidad), *Muelles* (salto) y *Estela de fuego* (rastro decorativo).
- **Meta** 🏆: confeti, premio y una victoria más en la tabla de jugadores. El botón **«Al inicio»** te devuelve a la salida para volver a jugar.
- **Guardado**: monedas, fase, victorias y mejoras se guardan con DataStore.

## Cómo cambiar cosas

Casi todo se ajusta en **`src/shared/Config.luau`** (en Studio: `ReplicatedStorage → Shared → Config`):

- `NUM_FASES`: número de fases (el mapa se genera solo, puedes poner 30 o 50).
- `VALOR_MONEDA`, `PREMIO_META`, `REAPARICION_MONEDA`: economía.
- `TIENDA`: precios y valores de cada mejora.
- `COLORES`: la paleta del mapa.

Para añadir un obstáculo nuevo, escribe una función en `src/server/MapBuilder.luau` como las demás (recibe el punto de inicio y devuelve dónde empieza el siguiente checkpoint) y añádela a la lista `ORDEN`.

## Estructura del proyecto

```
default.project.json         Proyecto Rojo (qué va en cada servicio)
EscapaDelVolcan.rbxlx         Archivo de lugar ya compilado, listo para abrir
src/shared/Config.luau        → ReplicatedStorage.Shared.Config
src/server/Main.server.luau   → ServerScriptService.Juego.Main     (lógica del juego)
src/server/MapBuilder.luau    → ServerScriptService.Juego.MapBuilder (genera el mapa)
src/server/Datos.luau         → ServerScriptService.Juego.Datos    (guardado)
src/client/Interfaz.client.luau → StarterPlayerScripts (marcador, tienda, avisos)
src/client/Efectos.client.luau  → StarterPlayerScripts (trampolines, monedas, confeti)
```

### Trabajar con Rojo (opcional)

Si editas el código en VS Code en vez de en Studio:

```bash
rojo serve        # y conecta el plugin de Rojo en Studio
rojo build default.project.json -o EscapaDelVolcan.rbxlx   # recompilar el archivo
```

## Ideas para seguir

- **Sonidos**: añade un `Sound` al coger monedas, al morir y en la meta (con sonidos de la Toolbox de Studio).
- **Saltar fase**: un *Developer Product* para saltarse una fase difícil (Robux).
- **Insignia**: crea una *Badge* y entrégala en la función `ganar` de `Main.server.luau`.
- **Mascotas o más cosméticos** en la tienda.
