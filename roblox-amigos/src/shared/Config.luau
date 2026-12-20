-- Datos compartidos entre servidor y cliente.

local Config = {}

Config.NOMBRE_JUEGO = "NOCHE DE AMIGOS"

-- Catálogo de minijuegos que aparece en el menú.
-- La lógica de cada uno está en ServerScriptService > Fiesta > Juegos.
Config.JUEGOS = {
	{
		id = "conoces",
		nombre = "¿Cuánto me conoces?",
		emoji = "🧠",
		descripcion = "Una persona responde preguntas sobre sí misma y los demás intentan adivinar qué ha contestado.",
		min = 2,
		max = 8,
		color = Color3.fromRGB(120, 90, 255),
	},
	{
		id = "amistad",
		nombre = "Test de amistad",
		emoji = "🤝",
		descripcion = "Responded a la vez a preguntas de «esto o aquello». ¿Qué probabilidad de amistad tenéis?",
		min = 2,
		max = 8,
		color = Color3.fromRGB(255, 90, 150),
	},
	{
		id = "probable",
		nombre = "¿Quién es más probable que…?",
		emoji = "👀",
		descripcion = "Votad quién del grupo es más probable que haga cada cosa. ¡Al final se reparten los títulos!",
		min = 2,
		max = 10,
		color = Color3.fromRGB(255, 170, 40),
	},
	{
		id = "verdadreto",
		nombre = "Verdad o reto",
		emoji = "🎲",
		descripcion = "La ruleta elige a quién le toca. ¿Verdad o reto? Perfecto para jugar en videollamada.",
		min = 2,
		max = 10,
		color = Color3.fromRGB(60, 200, 140),
	},
}

---------------------------------------------------------------------------
-- Espera antes de los resultados
---------------------------------------------------------------------------

-- Segundos de espera antes de enseñar los resultados finales (2 min 30 s).
-- Se puede saltar pagando "SaltarEspera" o si alguien de la sala es VIP.
-- Pon 0 para quitar la espera.
Config.ESPERA_RESULTADOS = 150

---------------------------------------------------------------------------
-- Robux
-- Crea cada producto en Creator Hub (tu juego > Monetización > Developer
-- Products / Passes) y copia aquí su ID. El precio se pone allí; el de
-- aquí es solo el que se muestra mientras el ID siga a 0.
-- Con el ID a 0, en Studio las compras se simulan gratis para poder probar.
---------------------------------------------------------------------------

Config.PRODUCTOS = {
	SaltarEspera = {
		id = 0,
		nombre = "Saltar espera",
		emoji = "⏩",
		descripcion = "Enseña los resultados ya, para toda la sala",
		precio = 25,
	},
	CambiarRespuesta = {
		id = 0,
		nombre = "Cambiar respuesta",
		emoji = "✏️",
		descripcion = "Vuelve a elegir mientras los demás responden",
		precio = 10,
	},
	Pista = {
		id = 0,
		nombre = "Pista 50/50",
		emoji = "💡",
		descripcion = "Quita dos respuestas incorrectas",
		precio = 15,
	},
	CartaExtra = {
		id = 0,
		nombre = "Otra carta",
		emoji = "🔁",
		descripcion = "Cambia tu verdad o reto otra vez",
		precio = 10,
	},
}

Config.VIP = {
	id = 0,
	nombre = "Pase VIP",
	emoji = "👑",
	precio = 199,
	ventajas = {
		"Sin esperas de resultados para toda tu sala",
		"Corona 👑 junto a tu nombre",
		"Hasta 15 frases propias en «¿Quién es más probable…?» (en vez de 5)",
	},
}

---------------------------------------------------------------------------
-- Frases propias (¿Quién es más probable que…?)
---------------------------------------------------------------------------

Config.FRASES_PROPIAS = {
	porJugador = 5,
	porJugadorVIP = 15,
	maxSala = 30,
	largoMin = 4,
	largoMax = 80,
}

function Config.juego(id: string)
	for _, j in Config.JUEGOS do
		if j.id == id then
			return j
		end
	end
	return nil
end

return Config
