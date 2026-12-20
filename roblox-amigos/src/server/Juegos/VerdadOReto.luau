-- 🎲 Verdad o reto
-- Una ruleta elige a quién le toca. Esa persona elige verdad o reto y sale
-- una carta. Cuando la cumple, pulsa «Hecho» y gira otra vez la ruleta.
-- Las respuestas se dicen en voz alta (en la videollamada o el chat de voz).

local Util = require(script.Parent.Parent.Util)

local Juego = { id = "verdadreto" }

local CAMBIOS_POR_TURNO = 1

local VERDADES = {
	"¿Cuál es la cosa más vergonzosa que te ha pasado en clase?",
	"¿Qué canción cantas cuando nadie te oye?",
	"¿Qué es lo más raro que has comido?",
	"Si pudieras cambiarte el nombre, ¿cuál elegirías?",
	"¿Cuál ha sido tu peor corte de pelo?",
	"¿Qué es lo que más te gusta de cada persona de esta partida?",
	"¿Cuál es tu mayor miedo?",
	"¿Alguna vez has fingido estar enfermo/a para no ir a algún sitio?",
	"¿Cuál es tu recuerdo favorito con alguien de aquí?",
	"¿Qué talento oculto tienes?",
	"¿Qué harías si fueras invisible durante un día?",
	"¿Cuál es la peor excusa que has puesto?",
	"¿Qué serie o película has visto más veces?",
	"¿Cuál es el emoji que más usas?",
	"Si fueras un animal, ¿cuál serías y por qué?",
	"¿Qué es lo más infantil que todavía haces?",
	"¿Cuál fue tu primer videojuego favorito?",
	"¿Qué es lo que siempre te hace reír?",
	"¿A quién de aquí te llevarías a una isla desierta?",
	"¿Qué comida odias con todas tus fuerzas?",
	"¿Qué sueño tienes para el futuro?",
	"¿Cuál es la última cosa que te hizo llorar de risa?",
	"¿Qué es lo más tonto por lo que te has enfadado?",
	"¿Qué famoso/a te gustaría que fuera tu mejor amigo/a?",
	"¿Qué es lo primero en lo que te fijas de una persona nueva?",
	"¿Cuál es la mentira más pequeña que has dicho hoy?",
	"¿Qué cosa no sabe nadie de aquí sobre ti? (Algo que quieras contar)",
	"¿Qué tres cosas te llevarías a una isla desierta?",
}

local RETOS = {
	"Imita a un animal durante 10 segundos y que adivinen cuál es",
	"Habla como un robot hasta tu próximo turno",
	"Haz bailar a tu avatar: escribe /e dance en el chat",
	"Canta el estribillo de tu canción favorita",
	"Di tres veces muy rápido: «Tres tristes tigres tragaban trigo en un trigal»",
	"Pon tu cara más graciosa a la cámara durante 5 segundos",
	"Enseña el objeto más raro que tengas cerca",
	"Habla con un acento diferente hasta tu próximo turno",
	"Haz que tu avatar salte 10 veces seguidas",
	"Cuenta un chiste (aunque sea malísimo)",
	"Imita a alguien de la partida y que adivinen quién es",
	"Di el abecedario lo más rápido que puedas",
	"Haz una pose de superhéroe durante 10 segundos",
	"Inventa una canción de 4 frases sobre otra persona de la partida",
	"Pon voz de dibujo animado hasta tu próximo turno",
	"Haz una reverencia exagerada a cada persona de la partida",
	"Di 5 palabras que rimen con «amigo»",
	"Baila sin música durante 15 segundos",
	"Preséntate como si fueras una persona muy famosa",
	"Busca algo de color azul en menos de 20 segundos y enséñalo",
	"Aguanta 30 segundos sin reírte mientras los demás intentan hacerte reír",
	"Describe tu día como si fueras narrador/a de documentales de animales",
	"Da el pronóstico del tiempo de mañana como en la tele",
	"Dile un cumplido a cada persona de la partida",
	"Habla sin usar la letra «a» durante 30 segundos",
	"Haz que tu avatar dé una vuelta completa al fuego del centro",
}

local function nuevoTurno(sala)
	local d = sala.datos
	-- Elegir a alguien distinto del turno anterior (si hay más de una persona)
	local candidatos = {}
	for _, m in sala.miembros do
		if m ~= d.elegido or #sala.miembros == 1 then
			table.insert(candidatos, m)
		end
	end
	d.elegido = candidatos[math.random(#candidatos)]
	d.nombres = {}
	d.indiceElegido = 1
	for i, m in sala.miembros do
		table.insert(d.nombres, m.DisplayName)
		if m == d.elegido then
			d.indiceElegido = i
		end
	end
	d.fase = "elegir"
	d.tipo = nil
	d.carta = nil
	d.cambios = 0
	d.turno += 1
end

local function sacarCarta(sala)
	local d = sala.datos
	local mazo = d.tipo == "verdad" and d.mazoVerdad or d.mazoReto
	if #mazo == 0 then
		-- Se han usado todas: barajar de nuevo
		mazo = Util.mezclar(d.tipo == "verdad" and VERDADES or RETOS)
		if d.tipo == "verdad" then
			d.mazoVerdad = mazo
		else
			d.mazoReto = mazo
		end
	end
	d.carta = table.remove(mazo)
end

function Juego.iniciar(sala)
	sala.datos = {
		turno = 0,
		partida = math.random(1, 1e6),
		mazoVerdad = Util.mezclar(VERDADES),
		mazoReto = Util.mezclar(RETOS),
	}
	nuevoTurno(sala)
end

function Juego.accion(sala, jugador: Player, tipo: string, _valor: any)
	local d = sala.datos
	local puedeControlar = jugador == d.elegido or jugador == sala.anfitrion
	if d.fase == "elegir" and jugador == d.elegido and (tipo == "verdad" or tipo == "reto") then
		d.tipo = tipo
		d.fase = "carta"
		sacarCarta(sala)
	elseif d.fase == "carta" and tipo == "otra" and puedeControlar and d.cambios < CAMBIOS_POR_TURNO then
		d.cambios += 1
		sacarCarta(sala)
	elseif
		(d.fase == "carta" and tipo == "hecho" and puedeControlar)
		or (d.fase == "elegir" and tipo == "saltar" and jugador == sala.anfitrion)
	then
		nuevoTurno(sala)
	end
end

function Juego.alSalir(sala, jugador: Player)
	if jugador == sala.datos.elegido then
		nuevoTurno(sala)
	end
end

---------------------------------------------------------------------------
-- Compras con Robux
---------------------------------------------------------------------------

function Juego.puedeUsar(sala, jugador: Player, producto: string): (boolean, string?)
	local d = sala.datos
	if producto ~= "CartaExtra" then
		return false
	end
	if d.fase ~= "carta" then
		return false, "Primero hay que elegir verdad o reto"
	elseif jugador ~= d.elegido and jugador ~= sala.anfitrion then
		return false, "Solo quien tiene el turno puede cambiar la carta"
	elseif d.cambios < CAMBIOS_POR_TURNO then
		return false, "Todavía tienes un cambio gratis"
	end
	return true
end

function Juego.usar(sala, jugador: Player, producto: string): boolean
	if not Juego.puedeUsar(sala, jugador, producto) then
		return false
	end
	sacarCarta(sala)
	return true
end

function Juego.vista(sala, jugador: Player)
	local d = sala.datos
	local nombre = d.elegido.DisplayName
	local esElegido = jugador == d.elegido
	local clave = "verdadreto:" .. d.partida .. ":" .. d.turno .. ":" .. d.fase .. ":" .. (d.carta or "")

	if d.fase == "elegir" then
		local vista = {
			clave = clave,
			titulo = "🎲 Verdad o reto",
			progreso = "Turno " .. d.turno,
			ruleta = { nombres = d.nombres, elegido = d.indiceElegido, id = d.partida .. ":" .. d.turno },
			texto = esElegido and "¡Te toca! ¿Qué eliges?" or ("Le toca a " .. nombre),
		}
		if esElegido then
			vista.botones = {
				{ texto = "💬 Verdad", accion = "verdad", color = Color3.fromRGB(80, 140, 255) },
				{ texto = "🔥 Reto", accion = "reto", color = Color3.fromRGB(255, 90, 70) },
			}
		else
			vista.detalle = nombre .. " está eligiendo…"
			if jugador == sala.anfitrion then
				vista.botones = { { texto = "⏭ Saltar turno", accion = "saltar" } }
			end
		end
		return vista
	end

	local esVerdad = d.tipo == "verdad"
	local vista = {
		clave = clave,
		titulo = (esVerdad and "💬 VERDAD" or "🔥 RETO") .. " para " .. nombre,
		progreso = "Turno " .. d.turno,
		texto = d.carta,
		detalle = esVerdad and (esElegido and "Responde en voz alta 🎙️" or "¡Escuchad la respuesta!")
			or (esElegido and "¡A por ello! 💪" or "¡Mirad cómo lo hace!"),
	}
	if esElegido or jugador == sala.anfitrion then
		vista.botones = { { texto = "✅ ¡Hecho!", accion = "hecho", color = Color3.fromRGB(60, 180, 90) } }
		if d.cambios < CAMBIOS_POR_TURNO then
			table.insert(vista.botones, { texto = "🔁 Otra carta (gratis)", accion = "otra" })
		else
			table.insert(vista.botones, { accion = "comprar", valor = "CartaExtra" })
		end
	end
	return vista
end

return Juego
