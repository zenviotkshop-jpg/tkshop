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

function Config.juego(id: string)
	for _, j in Config.JUEGOS do
		if j.id == id then
			return j
		end
	end
	return nil
end

return Config
