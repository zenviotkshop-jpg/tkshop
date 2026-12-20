-- Configuración compartida entre servidor y cliente.
-- Cambia estos valores para ajustar la dificultad, los premios y la tienda.

local Config = {}

Config.NOMBRE_JUEGO = "ESCAPA DEL VOLCÁN"

-- Número de fases (checkpoints) entre la salida y la meta.
Config.NUM_FASES = 20

-- Monedas
Config.VALOR_MONEDA = 1 -- monedas que da cada moneda del mapa
Config.REAPARICION_MONEDA = 45 -- segundos hasta que puedes volver a coger la misma moneda
Config.PREMIO_META = 50 -- monedas por llegar a la meta

-- Trampolines (los aplica el cliente)
Config.FUERZA_TRAMPOLIN = 105

-- Guardado
Config.NOMBRE_DATASTORE = "EscapaDelVolcan_v1"
Config.AUTOGUARDADO_SEGUNDOS = 120

-- Valores base del personaje
Config.VELOCIDAD_BASE = 16
Config.SALTO_BASE = 50

-- Tienda: cada objeto tiene una lista de precios (uno por nivel) y la lista
-- de valores que se aplican en cada nivel (el índice 1 es el nivel 0).
Config.TIENDA = {
	{
		id = "Velocidad",
		nombre = "Botas rápidas",
		descripcion = "Corres más rápido",
		precios = { 10, 25, 50, 100 },
		valores = { 16, 19, 22, 25, 28 },
	},
	{
		id = "Salto",
		nombre = "Muelles",
		descripcion = "Saltas más alto",
		precios = { 15, 35, 70, 140 },
		valores = { 50, 54, 58, 62, 66 },
	},
	{
		id = "Estela",
		nombre = "Estela de fuego",
		descripcion = "Dejas un rastro de fuego",
		precios = { 60 },
		valores = { 0, 1 },
	},
}

function Config.objetoTienda(id: string)
	for _, objeto in Config.TIENDA do
		if objeto.id == id then
			return objeto
		end
	end
	return nil
end

-- Colores del tema volcánico
Config.COLORES = {
	roca = Color3.fromRGB(58, 50, 48),
	rocaClara = Color3.fromRGB(96, 84, 78),
	lava = Color3.fromRGB(255, 85, 0),
	lavaOscura = Color3.fromRGB(200, 40, 0),
	checkpoint = Color3.fromRGB(70, 70, 80),
	checkpointHecho = Color3.fromRGB(60, 200, 90),
	oro = Color3.fromRGB(255, 200, 40),
	trampolin = Color3.fromRGB(80, 230, 120),
	fragil = Color3.fromRGB(255, 160, 60),
	movil = Color3.fromRGB(90, 160, 255),
	cinta = Color3.fromRGB(40, 40, 46),
}

return Config
