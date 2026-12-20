-- 🧠 ¿Cuánto me conoces?
-- Por turnos, una persona (protagonista) responde sobre sí misma y el resto
-- intenta adivinar lo que ha contestado. Todos responden a la vez.

local Util = require(script.Parent.Parent.Util)

local Juego = { id = "conoces" }

local POR_TURNO = 6

-- `yo`: cómo lo lee el protagonista. `otro`: cómo lo leen los demás (%s = nombre).
local PREGUNTAS = {
	{ yo = "¿Cuál es tu comida favorita?", otro = "¿Cuál es la comida favorita de %s?", opciones = { "Pizza", "Hamburguesa", "Sushi", "Pasta" } },
	{ yo = "¿Qué prefieres hacer un sábado?", otro = "¿Qué prefiere hacer %s un sábado?", opciones = { "Salir con amigos", "Quedarme en casa", "Hacer deporte", "Jugar a videojuegos" } },
	{ yo = "¿Cuál es tu animal favorito?", otro = "¿Cuál es el animal favorito de %s?", opciones = { "Perro", "Gato", "Panda", "Delfín" } },
	{ yo = "¿Cuál es tu estación del año favorita?", otro = "¿Cuál es la estación favorita de %s?", opciones = { "Primavera", "Verano", "Otoño", "Invierno" } },
	{ yo = "¿Qué superpoder elegirías?", otro = "¿Qué superpoder elegiría %s?", opciones = { "Volar", "Ser invisible", "Teletransportarme", "Leer mentes" } },
	{ yo = "¿Cuál es tu color favorito?", otro = "¿Cuál es el color favorito de %s?", opciones = { "Rojo", "Azul", "Verde", "Morado" } },
	{ yo = "Si pudieras, ¿a qué hora te despertarías?", otro = "Si pudiera, ¿a qué hora se despertaría %s?", opciones = { "A las 7:00", "A las 9:00", "A las 11:00", "Después de las 12" } },
	{ yo = "¿Qué te da más miedo?", otro = "¿Qué le da más miedo a %s?", opciones = { "Las arañas", "Las alturas", "La oscuridad", "Hablar en público" } },
	{ yo = "¿Qué bebida pedirías?", otro = "¿Qué bebida pediría %s?", opciones = { "Agua", "Refresco", "Zumo", "Batido" } },
	{ yo = "¿Dónde irías de vacaciones?", otro = "¿Dónde iría %s de vacaciones?", opciones = { "A la playa", "A la montaña", "A una gran ciudad", "A un parque de atracciones" } },
	{ yo = "¿Qué papel tienes en tu grupo de amigos?", otro = "¿Qué papel tiene %s en su grupo de amigos?", opciones = { "La persona graciosa", "La que lo organiza todo", "La que escucha", "La que siempre llega tarde" } },
	{ yo = "¿Qué harías con 1000 €?", otro = "¿Qué haría %s con 1000 €?", opciones = { "Ahorrarlos", "Viajar", "Comprar ropa", "Videojuegos o tecnología" } },
	{ yo = "¿Qué tipo de película eliges?", otro = "¿Qué tipo de película elige %s?", opciones = { "Comedia", "Terror", "Animación", "Acción" } },
	{ yo = "¿Dulce o salado?", otro = "¿Qué prefiere %s?", opciones = { "Dulce", "Salado", "Las dos cosas", "Picante" } },
	{ yo = "¿Cuál es tu asignatura favorita (o la que era)?", otro = "¿Cuál es la asignatura favorita de %s?", opciones = { "Matemáticas", "Educación física", "Arte o música", "Idiomas" } },
	{ yo = "¿Qué haces cuando te enfadas?", otro = "¿Qué hace %s cuando se enfada?", opciones = { "Me callo", "Lo digo todo", "Se me pasa en 5 minutos", "Casi nunca me enfado" } },
	{ yo = "¿Qué app usas más?", otro = "¿Qué app usa más %s?", opciones = { "TikTok", "YouTube", "WhatsApp", "Instagram" } },
	{ yo = "¿Eres de mañanas o de noches?", otro = "¿%s es de mañanas o de noches?", opciones = { "De mañanas", "De noches", "De ninguna", "De las dos" } },
	{ yo = "¿Qué es lo primero que haces al despertar?", otro = "¿Qué es lo primero que hace %s al despertar?", opciones = { "Mirar el móvil", "Ir al baño", "Desayunar", "Seguir en la cama" } },
	{ yo = "¿Qué mascota tendrías si todo fuera posible?", otro = "¿Qué mascota tendría %s si todo fuera posible?", opciones = { "Un perro", "Un gato", "Un dragón", "Un unicornio" } },
	{ yo = "¿Qué música pones más?", otro = "¿Qué música pone más %s?", opciones = { "Pop", "Reguetón", "Rock", "Rap" } },
	{ yo = "¿Qué te pones para estar en casa?", otro = "¿Qué se pone %s para estar en casa?", opciones = { "Pijama", "Chándal", "Ropa normal", "Lo primero que pillo" } },
	{ yo = "¿Cómo sería tu cumpleaños perfecto?", otro = "¿Cómo sería el cumpleaños perfecto de %s?", opciones = { "Una fiesta enorme", "Cena con pocos amigos", "Un viaje", "Un día tranquilo en casa" } },
	{ yo = "En una película, ¿qué personaje serías?", otro = "En una película, ¿qué personaje sería %s?", opciones = { "El héroe", "El villano", "El amigo gracioso", "El sabio" } },
	{ yo = "¿Qué te cuesta más?", otro = "¿Qué le cuesta más a %s?", opciones = { "Madrugar", "Guardar un secreto", "Elegir qué comer", "Dejar el móvil" } },
	{ yo = "¿Qué prefieres en el cine?", otro = "¿Qué prefiere %s en el cine?", opciones = { "Palomitas dulces", "Palomitas saladas", "Nachos", "Nada, solo ver la peli" } },
	{ yo = "¿Cómo respondes a los mensajes?", otro = "¿Cómo responde %s a los mensajes?", opciones = { "Al instante", "Cuando me acuerdo", "Con audios", "Con stickers y emojis" } },
	{ yo = "¿Qué es lo que más te hace reír?", otro = "¿Qué es lo que más hace reír a %s?", opciones = { "Los memes", "Los vídeos de caídas", "Los chistes malos", "Mis amigos" } },
}

local function mensajeNota(valor: number): string
	if valor >= 1 then
		return "💯 ¡Le conoces mejor que nadie!"
	elseif valor >= 0.7 then
		return "🌟 ¡Le conoces muy bien!"
	elseif valor >= 0.4 then
		return "🙂 Le conoces bastante"
	end
	return "😅 ¡Tenéis que hablar más!"
end

local function nuevoTurno(sala)
	local d = sala.datos
	d.prota = d.orden[d.turno]
	d.preguntas = Util.tomar(PREGUNTAS, POR_TURNO)
	d.i = 1
	d.fase = "pregunta"
	d.resp = {}
	d.pistas = {}
	d.puntos = {}
	d.idTurno = (d.idTurno or 0) + 1
end

local function comprobar(sala)
	local d = sala.datos
	if d.fase == "pregunta" and Util.todosRespondieron(sala, d.resp) then
		d.fase = "revelar"
		for _, m in sala.miembros do
			if m ~= d.prota and d.resp[m] == d.resp[d.prota] then
				d.puntos[m] = (d.puntos[m] or 0) + 1
			end
		end
	end
end

function Juego.iniciar(sala)
	sala.datos = { orden = table.clone(sala.miembros), turno = 1 }
	nuevoTurno(sala)
end

function Juego.accion(sala, jugador: Player, tipo: string, valor: any)
	local d = sala.datos
	if tipo == "responder" and d.fase == "pregunta" then
		local q = d.preguntas[d.i]
		if d.resp[jugador] == nil and Util.indiceValido(valor, #q.opciones) then
			d.resp[jugador] = valor
			comprobar(sala)
		end
	elseif tipo == "siguiente" and d.fase == "revelar" and (jugador == d.prota or jugador == sala.anfitrion) then
		d.i += 1
		if d.i > #d.preguntas then
			d.fase = "final"
			-- Espera de pago antes de los resultados del turno
			if sala.iniciarEspera then
				sala.iniciarEspera()
			end
		else
			d.fase = "pregunta"
			d.resp = {}
			d.pistas = {}
		end
	elseif tipo == "otroTurno" and d.fase == "final" and jugador == sala.anfitrion then
		d.turno = d.turno % #d.orden + 1
		nuevoTurno(sala)
	end
end

function Juego.alSalir(sala, jugador: Player)
	local d = sala.datos
	local pos = table.find(d.orden, jugador)
	if pos then
		table.remove(d.orden, pos)
		if pos < d.turno then
			d.turno -= 1
		end
	end
	if jugador == d.prota then
		-- Si se va el protagonista, empieza el turno de otra persona
		if d.turno > #d.orden then
			d.turno = 1
		end
		nuevoTurno(sala)
	else
		comprobar(sala)
	end
end

---------------------------------------------------------------------------
-- Compras con Robux
---------------------------------------------------------------------------

function Juego.puedeUsar(sala, jugador: Player, producto: string): (boolean, string?)
	local d = sala.datos
	if d.fase ~= "pregunta" then
		return false, "Solo mientras se responde una pregunta"
	end
	if producto == "CambiarRespuesta" then
		if d.resp[jugador] == nil then
			return false, "Todavía no has respondido"
		end
		return true
	elseif producto == "Pista" then
		if jugador == d.prota then
			return false, "¡No necesitas pista para responder sobre ti! 😄"
		elseif d.resp[jugador] ~= nil then
			return false, "Ya has respondido"
		elseif d.resp[d.prota] == nil then
			return false, "La pista se puede usar cuando " .. d.prota.DisplayName .. " haya respondido"
		elseif d.pistas[jugador] then
			return false, "Ya has usado la pista en esta pregunta"
		end
		return true
	end
	return false
end

function Juego.usar(sala, jugador: Player, producto: string): boolean
	if not Juego.puedeUsar(sala, jugador, producto) then
		return false
	end
	local d = sala.datos
	if producto == "CambiarRespuesta" then
		d.resp[jugador] = nil
		return true
	end
	-- Pista 50/50: quitar dos respuestas incorrectas al azar
	local q = d.preguntas[d.i]
	local incorrectas = {}
	for idx = 1, #q.opciones do
		if idx ~= d.resp[d.prota] then
			table.insert(incorrectas, idx)
		end
	end
	d.pistas[jugador] = Util.tomar(incorrectas, 2)
	return true
end

function Juego.vista(sala, jugador: Player)
	local d = sala.datos
	local prota: Player = d.prota
	local nombre = prota.DisplayName
	local esProta = jugador == prota
	local q = d.preguntas[d.i]
	local clave = "conoces:" .. d.idTurno .. ":" .. d.i .. ":" .. d.fase

	if d.fase == "pregunta" then
		local detalle
		if d.resp[jugador] then
			detalle = Util.textoEsperando(sala, d.resp)
		elseif esProta then
			detalle = "¡Responde con sinceridad! Los demás intentan adivinarlo."
		else
			detalle = "Elige lo que crees que ha respondido " .. nombre .. "."
		end
		local botones = {}
		if Juego.puedeUsar(sala, jugador, "Pista") then
			table.insert(botones, { accion = "comprar", valor = "Pista" })
		end
		if Juego.puedeUsar(sala, jugador, "CambiarRespuesta") then
			table.insert(botones, { accion = "comprar", valor = "CambiarRespuesta" })
		end
		return {
			clave = clave,
			titulo = esProta and "🧠 Responde sobre ti" or ("🧠 ¿Cuánto conoces a " .. nombre .. "?"),
			progreso = "Pregunta " .. d.i .. "/" .. #d.preguntas,
			texto = esProta and q.yo or string.format(q.otro, nombre),
			opciones = q.opciones,
			elegida = d.resp[jugador],
			descartadas = d.pistas[jugador],
			detalle = detalle,
			botones = botones,
		}
	elseif d.fase == "revelar" then
		local correcta = d.resp[prota]
		local lineas = {}
		for _, m in sala.miembros do
			if m ~= prota and d.resp[m] then
				local acierto = d.resp[m] == correcta
				table.insert(lineas, (acierto and "✅ " or "❌ ") .. m.DisplayName .. ": " .. q.opciones[d.resp[m]])
			end
		end
		local botones = {}
		if esProta or jugador == sala.anfitrion then
			table.insert(botones, { texto = "Siguiente ▶", accion = "siguiente" })
		end
		return {
			clave = clave,
			titulo = "🧠 La respuesta de " .. nombre,
			progreso = "Pregunta " .. d.i .. "/" .. #d.preguntas,
			texto = string.format(q.otro, nombre),
			opciones = q.opciones,
			correcta = correcta,
			elegida = d.resp[jugador],
			bloqueado = true,
			lineas = lineas,
			botones = botones,
			detalle = (#botones == 0) and ("Esperando a que " .. nombre .. " pase a la siguiente…") or nil,
		}
	end

	-- Final del turno
	local barras = {}
	local mejor, mejorValor = nil, -1
	for _, m in sala.miembros do
		if m ~= prota then
			local valor = (d.puntos[m] or 0) / #d.preguntas
			table.insert(barras, { etiqueta = m.DisplayName, valor = valor, texto = Util.porcentaje(valor) })
			if valor > mejorValor then
				mejor, mejorValor = m, valor
			end
		end
	end
	table.sort(barras, function(a, b)
		return a.valor > b.valor
	end)

	local texto
	if esProta then
		texto = mejor and (mejor.DisplayName .. " es quien mejor te conoce") or "¡Fin del turno!"
	else
		local mio = (d.puntos[jugador] or 0) / #d.preguntas
		texto = "Conoces a " .. nombre .. " al " .. Util.porcentaje(mio) .. "\n" .. mensajeNota(mio)
	end

	local botones = {}
	if jugador == sala.anfitrion and #d.orden > 0 then
		local siguiente = d.orden[d.turno % #d.orden + 1]
		table.insert(botones, { texto = "🔄 Ahora le toca a " .. siguiente.DisplayName, accion = "otroTurno" })
	end
	return {
		clave = clave,
		titulo = "🧠 ¿Cuánto conocen a " .. nombre .. "?",
		texto = texto,
		barras = barras,
		botones = botones,
		detalle = (#botones == 0) and "El anfitrión elige quién va después." or nil,
	}
end

return Juego
