-- 🤝 Test de amistad
-- Todos responden a la vez preguntas de «esto o aquello». Después de cada una
-- se ve quién eligió qué, y al final se calcula la probabilidad de amistad
-- de cada pareja según cuántas respuestas coinciden.

local Util = require(script.Parent.Parent.Util)

local Juego = { id = "amistad" }

local NUM_PREGUNTAS = 10

local PREGUNTAS = {
	{ "¿Playa o montaña?", { "🏖️ Playa", "⛰️ Montaña" } },
	{ "¿Perros o gatos?", { "🐶 Perros", "🐱 Gatos" } },
	{ "¿Pizza o hamburguesa?", { "🍕 Pizza", "🍔 Hamburguesa" } },
	{ "¿Frío o calor?", { "❄️ Frío", "☀️ Calor" } },
	{ "¿Películas o series?", { "🎬 Películas", "📺 Series" } },
	{ "¿Dulce o salado?", { "🍬 Dulce", "🧂 Salado" } },
	{ "¿Llamar o escribir mensajes?", { "📞 Llamar", "💬 Escribir" } },
	{ "¿Ciudad o campo?", { "🏙️ Ciudad", "🌳 Campo" } },
	{ "¿Fiesta o peli en casa?", { "🎉 Fiesta", "🛋️ Peli en casa" } },
	{ "En un viaje… ¿todo planeado o improvisar?", { "📋 Todo planeado", "🎲 Improvisar" } },
	{ "¿Volar o ser invisible?", { "🕊️ Volar", "👻 Ser invisible" } },
	{ "¿Viajar al pasado o al futuro?", { "🦖 Al pasado", "🚀 Al futuro" } },
	{ "¿Chocolate o vainilla?", { "🍫 Chocolate", "🍦 Vainilla" } },
	{ "¿Videojuegos o deporte?", { "🎮 Videojuegos", "⚽ Deporte" } },
	{ "¿Madrugar o trasnochar?", { "🌅 Madrugar", "🌙 Trasnochar" } },
	{ "¿Cantar o bailar?", { "🎤 Cantar", "💃 Bailar" } },
	{ "¿Lluvia o sol?", { "🌧️ Lluvia", "🌞 Sol" } },
	{ "¿Tortilla con cebolla o sin cebolla?", { "🧅 Con cebolla", "🥚 Sin cebolla" } },
	{ "¿Saber el final de una peli antes de verla?", { "😎 Me da igual", "🙉 ¡Odio los spoilers!" } },
	{ "¿Tu habitación está…?", { "✨ Ordenada", "🌪️ Desordenada" } },
	{ "¿Pocos amigos de verdad o muchos amigos?", { "💎 Pocos de verdad", "👥 Muchos" } },
	{ "¿Hablar o escuchar?", { "🗣️ Hablar", "👂 Escuchar" } },
	{ "¿Montaña rusa o noria?", { "🎢 Montaña rusa", "🎡 Noria" } },
	{ "¿Helado o tarta?", { "🍨 Helado", "🎂 Tarta" } },
	{ "¿Mar o piscina?", { "🌊 Mar", "🏊 Piscina" } },
	{ "¿Leer un libro o ver un vídeo?", { "📖 Libro", "▶️ Vídeo" } },
	{ "¿Desayuno dulce o salado?", { "🥞 Dulce", "🥪 Salado" } },
	{ "¿Música alta o en silencio?", { "🔊 Música alta", "🤫 Silencio" } },
	{ "¿Superhéroe o villano?", { "🦸 Superhéroe", "🦹 Villano" } },
	{ "¿Regalar o recibir regalos?", { "🎁 Regalar", "🤲 Recibir" } },
	{ "¿Foto con filtro o sin filtro?", { "🌈 Con filtro", "📷 Sin filtro" } },
	{ "¿Zapatillas o chanclas?", { "👟 Zapatillas", "🩴 Chanclas" } },
	{ "¿Navidad o verano?", { "🎄 Navidad", "🏝️ Verano" } },
	{ "¿Comer con palillos o con tenedor?", { "🥢 Palillos", "🍴 Tenedor" } },
}

-- La "probabilidad de amistad" parte de un 30 % y sube con cada coincidencia
local function probabilidad(coincidencias: number, total: number): number
	return math.floor(30 + 70 * coincidencias / total + 0.5)
end

local function titulo(pct: number): string
	if pct >= 95 then
		return "💖 ¡Amistad para siempre! Sois casi la misma persona"
	elseif pct >= 80 then
		return "🌟 ¡Mejores amigos garantizados!"
	elseif pct >= 65 then
		return "😄 Muy buena conexión"
	elseif pct >= 50 then
		return "🙂 Diferentes pero compatibles"
	end
	return "🤪 Polos opuestos… ¡pero se atraen!"
end

local function comprobar(sala)
	local d = sala.datos
	if d.fase == "pregunta" and Util.todosRespondieron(sala, d.resp) then
		d.fase = "revelar"
		d.historial[d.i] = table.clone(d.resp)
	end
end

function Juego.iniciar(sala)
	sala.datos = {
		preguntas = Util.tomar(PREGUNTAS, NUM_PREGUNTAS),
		i = 1,
		fase = "pregunta",
		resp = {},
		historial = {},
		partida = math.random(1, 1e6),
	}
end

function Juego.accion(sala, jugador: Player, tipo: string, valor: any)
	local d = sala.datos
	if tipo == "responder" and d.fase == "pregunta" then
		local opciones = d.preguntas[d.i][2]
		if d.resp[jugador] == nil and Util.indiceValido(valor, #opciones) then
			d.resp[jugador] = valor
			comprobar(sala)
		end
	elseif tipo == "siguiente" and d.fase == "revelar" and jugador == sala.anfitrion then
		d.i += 1
		if d.i > #d.preguntas then
			d.fase = "final"
			-- Espera de pago antes de los resultados
			if sala.iniciarEspera then
				sala.iniciarEspera()
			end
		else
			d.fase = "pregunta"
			d.resp = {}
		end
	elseif tipo == "repetir" and d.fase == "final" and jugador == sala.anfitrion then
		Juego.iniciar(sala)
	end
end

function Juego.alSalir(sala, _jugador: Player)
	comprobar(sala)
end

-- Cuántas respuestas coinciden entre dos jugadores
local function coincidencias(d, a: Player, b: Player): number
	local n = 0
	for _, respuestas in d.historial do
		if respuestas[a] ~= nil and respuestas[a] == respuestas[b] then
			n += 1
		end
	end
	return n
end

---------------------------------------------------------------------------
-- Compras con Robux
---------------------------------------------------------------------------

function Juego.puedeUsar(sala, jugador: Player, producto: string): (boolean, string?)
	local d = sala.datos
	if producto == "CambiarRespuesta" then
		if d.fase ~= "pregunta" then
			return false, "Solo mientras se responde"
		elseif d.resp[jugador] == nil then
			return false, "Todavía no has respondido"
		end
		return true
	end
	return false
end

function Juego.usar(sala, jugador: Player, producto: string): boolean
	if not Juego.puedeUsar(sala, jugador, producto) then
		return false
	end
	sala.datos.resp[jugador] = nil
	return true
end

function Juego.vista(sala, jugador: Player)
	local d = sala.datos
	local clave = "amistad:" .. d.partida .. ":" .. d.i .. ":" .. d.fase

	if d.fase == "pregunta" or d.fase == "revelar" then
		local pregunta, opciones = d.preguntas[d.i][1], d.preguntas[d.i][2]
		local vista = {
			clave = clave,
			titulo = "🤝 Test de amistad",
			progreso = "Pregunta " .. d.i .. "/" .. #d.preguntas,
			texto = pregunta,
			opciones = opciones,
			elegida = d.resp[jugador],
		}
		if d.fase == "pregunta" then
			vista.detalle = d.resp[jugador] and Util.textoEsperando(sala, d.resp) or "Elige lo que prefieras tú."
			if Juego.puedeUsar(sala, jugador, "CambiarRespuesta") then
				vista.botones = { { accion = "comprar", valor = "CambiarRespuesta" } }
			end
			return vista
		end

		-- Revelar quién eligió cada opción
		vista.bloqueado = true
		vista.lineas = {}
		local grupos = {}
		for _, m in sala.miembros do
			local r = d.resp[m]
			if r then
				grupos[r] = grupos[r] or {}
				table.insert(grupos[r], m.DisplayName)
			end
		end
		local distintas = 0
		for idx, nombre in opciones do
			if grupos[idx] then
				distintas += 1
				table.insert(vista.lineas, nombre .. ": " .. table.concat(grupos[idx], ", "))
			end
		end
		if distintas == 1 then
			table.insert(vista.lineas, 1, "🎉 ¡Todos habéis elegido lo mismo!")
		end
		if jugador == sala.anfitrion then
			vista.botones = { { texto = "Siguiente ▶", accion = "siguiente" } }
		else
			vista.detalle = "Esperando a que " .. sala.anfitrion.DisplayName .. " pase a la siguiente…"
		end
		return vista
	end

	-- Resultado final
	local total = #d.historial
	local vista = {
		clave = clave,
		titulo = "🤝 Resultado del test de amistad",
	}

	if #sala.miembros == 2 then
		local a, b = sala.miembros[1], sala.miembros[2]
		local c = coincidencias(d, a, b)
		local pct = probabilidad(c, total)
		vista.texto = a.DisplayName .. " 🤝 " .. b.DisplayName
		vista.medidor = { valor = pct, etiqueta = "Probabilidad de amistad" }
		vista.lineas = { titulo(pct), "Habéis coincidido en " .. c .. " de " .. total .. " respuestas." }
	else
		-- Con más de dos: todas las parejas, de más a menos compatibles
		local parejas = {}
		for i = 1, #sala.miembros do
			for j = i + 1, #sala.miembros do
				local a, b = sala.miembros[i], sala.miembros[j]
				local pct = probabilidad(coincidencias(d, a, b), total)
				table.insert(parejas, {
					etiqueta = a.DisplayName .. " + " .. b.DisplayName,
					valor = pct / 100,
					texto = pct .. "%",
					conmigo = (a == jugador or b == jugador),
				})
			end
		end
		table.sort(parejas, function(x, y)
			return x.valor > y.valor
		end)
		vista.texto = "💞 La pareja más compatible: " .. parejas[1].etiqueta
		vista.lineas = { titulo(math.floor(parejas[1].valor * 100 + 0.5)) }
		-- Tu mejor match personal
		for _, p in parejas do
			if p.conmigo then
				table.insert(vista.lineas, "Tu mejor match: " .. p.etiqueta .. " (" .. p.texto .. ")")
				break
			end
		end
		vista.barras = parejas
	end

	if jugador == sala.anfitrion then
		vista.botones = { { texto = "🔄 Otro test", accion = "repetir" } }
	end
	return vista
end

return Juego
