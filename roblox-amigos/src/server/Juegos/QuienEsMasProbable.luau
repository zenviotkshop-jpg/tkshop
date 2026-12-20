-- 👀 ¿Quién es más probable que…?
-- Sale una frase y cada uno vota a alguien del grupo (también puedes votarte).
-- Quien recibe más votos gana ese título. Al final se ve quién tiene más.

local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Filtro = require(script.Parent.Parent.Filtro)
local Util = require(script.Parent.Parent.Util)

local Juego = { id = "probable" }

local NUM_RONDAS = 8

local FRASES = {
	"se ría en el momento más serio",
	"se quede dormido/a viendo una película",
	"se pierda en su propia ciudad",
	"se coma lo último que queda en la nevera",
	"se haga famoso/a en internet",
	"llegue tarde a su propia fiesta",
	"acabe teniendo diez gatos",
	"hable con las plantas",
	"gane un concurso de baile",
	"se olvide el móvil en casa",
	"sobreviva a un apocalipsis zombi",
	"cante en la ducha a todo volumen",
	"se ría de su propio chiste antes de terminarlo",
	"se pase el día entero en pijama",
	"llore con una película de dibujos",
	"invente algo que cambie el mundo",
	"viaje al espacio",
	"mande un mensaje al grupo equivocado",
	"tenga una mascota famosa en internet",
	"organice la mejor fiesta del año",
	"tropiece sin que haya nada en el suelo",
	"se quede jugando hasta las 5 de la mañana",
	"dé el mejor consejo",
	"diga «ahora voy» y tarde una hora",
	"se aprenda una coreografía entera en un día",
	"gane un concurso de comer tortitas",
	"cuente una historia y se le olvide el final",
	"se haga amigo/a de un desconocido en 5 minutos",
	"se asuste con su propia sombra",
	"sea quien gane esta partida",
	"pida lo mismo de siempre en un restaurante",
	"haga los deberes el último minuto",
}

local function comprobar(sala)
	local d = sala.datos
	if d.fase == "votar" and Util.todosRespondieron(sala, d.votos) then
		d.fase = "revelar"
		-- Contar votos
		local cuenta = {}
		for _, v in d.votos do
			cuenta[v] = (cuenta[v] or 0) + 1
		end
		local maximo = 0
		for _, n in cuenta do
			maximo = math.max(maximo, n)
		end
		d.ganadores = {}
		for idx, n in cuenta do
			if n == maximo then
				table.insert(d.ganadores, idx)
				local nombre = d.candidatos[idx].nombre
				d.titulos[nombre] = (d.titulos[nombre] or 0) + 1
			end
		end
		table.sort(d.ganadores)
		d.cuenta = cuenta
	end
end

local function nuevaRonda(sala)
	local d = sala.datos
	d.fase = "votar"
	d.votos = {}
	d.candidatos = {}
	for _, m in sala.miembros do
		table.insert(d.candidatos, { jugador = m, nombre = m.DisplayName })
	end
end

-- Frases para la partida: primero las propias de la sala, luego las del juego
local function frasesDePartida(sala)
	local lista = {}
	local propias = Util.mezclar(sala.frasesPropias or {})
	for i = 1, math.min(#propias, 15) do
		table.insert(lista, { texto = propias[i].texto, autor = propias[i].autor })
	end
	local faltan = math.max(NUM_RONDAS - #lista, 0)
	for _, f in Util.tomar(FRASES, faltan) do
		table.insert(lista, { texto = f })
	end
	return Util.mezclar(lista)
end

function Juego.iniciar(sala)
	sala.datos = {
		frases = frasesDePartida(sala),
		ronda = 1,
		titulos = {},
		partida = math.random(1, 1e6),
	}
	nuevaRonda(sala)
end

function Juego.accion(sala, jugador: Player, tipo: string, valor: any)
	local d = sala.datos
	if tipo == "responder" and d.fase == "votar" then
		if d.votos[jugador] == nil and Util.indiceValido(valor, #d.candidatos) then
			d.votos[jugador] = valor
			comprobar(sala)
		end
	elseif tipo == "siguiente" and d.fase == "revelar" and jugador == sala.anfitrion then
		d.ronda += 1
		if d.ronda > #d.frases then
			d.fase = "final"
			-- Espera de pago antes del ranking final
			if sala.iniciarEspera then
				sala.iniciarEspera()
			end
		else
			nuevaRonda(sala)
		end
	elseif tipo == "repetir" and d.fase == "final" and jugador == sala.anfitrion then
		Juego.iniciar(sala)
	end
end

function Juego.alSalir(sala, _jugador: Player)
	comprobar(sala)
end

---------------------------------------------------------------------------
-- Compras con Robux
---------------------------------------------------------------------------

function Juego.puedeUsar(sala, jugador: Player, producto: string): (boolean, string?)
	local d = sala.datos
	if producto == "CambiarRespuesta" then
		if d.fase ~= "votar" then
			return false, "Solo mientras se responde"
		elseif d.votos[jugador] == nil then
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
	sala.datos.votos[jugador] = nil
	return true
end

---------------------------------------------------------------------------
-- Frases propias (se escriben en la sala de espera)
---------------------------------------------------------------------------

local function limiteDe(jugador: Player): number
	local c = Config.FRASES_PROPIAS
	return jugador:GetAttribute("VIP") and c.porJugadorVIP or c.porJugador
end

local function cuantasDe(sala, jugador: Player): number
	local n = 0
	for _, f in sala.frasesPropias or {} do
		if f.autorId == jugador.UserId then
			n += 1
		end
	end
	return n
end

function Juego.vistaEspera(sala, jugador: Player, vista)
	local propias = sala.frasesPropias or {}
	local c = Config.FRASES_PROPIAS
	table.insert(vista.lineas, "✍️ Frases propias de la sala: " .. #propias)
	-- Las tres últimas, para que se vea que se han añadido
	for i = math.max(#propias - 2, 1), #propias do
		table.insert(vista.lineas, "«…" .. propias[i].texto .. "?» — " .. propias[i].autor)
	end
	local mias, limite = cuantasDe(sala, jugador), limiteDe(jugador)
	if mias < limite and #propias < c.maxSala then
		vista.entrada = {
			etiqueta = "✍️ Escribe tu frase (" .. mias .. "/" .. limite .. "): ¿Quién es más probable que…",
			ejemplo = "…se coma una pizza entera",
			accion = "frase",
			max = c.largoMax,
		}
	elseif mias >= limite and not jugador:GetAttribute("VIP") then
		table.insert(vista.lineas, "👑 Con el pase VIP puedes escribir hasta " .. c.porJugadorVIP .. " frases")
	end
	if jugador == sala.anfitrion and #propias > 0 then
		table.insert(vista.botones, {
			texto = "🗑 Borrar frases",
			accion = "borrarFrases",
			color = Color3.fromRGB(110, 110, 125),
		})
	end
end

-- Devuelve (cambiado, mensaje para el jugador)
function Juego.accionEspera(sala, jugador: Player, tipo: string, valor: any): (boolean, string?)
	sala.frasesPropias = sala.frasesPropias or {}
	local c = Config.FRASES_PROPIAS
	if tipo == "borrarFrases" and jugador == sala.anfitrion then
		sala.frasesPropias = {}
		return true, "🗑 Frases borradas"
	end
	if tipo ~= "frase" or type(valor) ~= "string" then
		return false
	end
	if cuantasDe(sala, jugador) >= limiteDe(jugador) or #sala.frasesPropias >= c.maxSala then
		return false, "Ya no caben más frases"
	end
	-- Quitar el principio de la pregunta y los signos si los han escrito
	local texto = Filtro.limpiar(string.sub(valor, 1, 300))
	local minusculas = string.lower(texto)
	for _, inicio in { "¿quién es más probable que", "quién es más probable que", "¿quien es mas probable que", "quien es mas probable que" } do
		if string.sub(minusculas, 1, #inicio) == inicio then
			texto = string.sub(texto, #inicio + 1)
			break
		end
	end
	texto = Filtro.limpiar(texto)
	texto = string.gsub(texto, "^…%s*", "")
	texto = string.gsub(texto, "^%.%.%.%s*", "")
	texto = string.gsub(texto, "%?+$", "")
	texto = Filtro.limpiar(texto)
	local largo = utf8.len(texto) or #texto
	if largo < c.largoMin then
		return false, "La frase es demasiado corta"
	elseif largo > c.largoMax then
		return false, "La frase es demasiado larga (máximo " .. c.largoMax .. " letras)"
	end
	-- Filtro obligatorio de Roblox antes de enseñarla a nadie
	local filtrado = Filtro.paraTodos(texto, jugador)
	if not filtrado then
		return false, "No se ha podido comprobar la frase, prueba otra vez"
	end
	-- Mientras se filtraba pueden haber cambiado las cosas
	if sala.estado ~= "espera" then
		return false, "La partida ya ha empezado"
	end
	if cuantasDe(sala, jugador) >= limiteDe(jugador) or #sala.frasesPropias >= c.maxSala then
		return false, "Ya no caben más frases"
	end
	table.insert(sala.frasesPropias, { texto = filtrado, autor = jugador.DisplayName, autorId = jugador.UserId })
	return true, "✍️ ¡Frase añadida!"
end

function Juego.vista(sala, jugador: Player)
	local d = sala.datos
	local clave = "probable:" .. d.partida .. ":" .. d.ronda .. ":" .. d.fase

	if d.fase == "votar" or d.fase == "revelar" then
		local opciones = {}
		for _, c in d.candidatos do
			table.insert(opciones, c.nombre)
		end
		local vista = {
			clave = clave,
			titulo = "👀 ¿Quién es más probable que…",
			progreso = "Ronda " .. d.ronda .. "/" .. #d.frases,
			texto = "…" .. d.frases[d.ronda].texto .. "?",
			opciones = opciones,
			elegida = d.votos[jugador],
		}
		if d.fase == "votar" then
			vista.detalle = d.votos[jugador] and Util.textoEsperando(sala, d.votos)
				or "Vota a alguien del grupo (¡también puedes votarte!)"
			if d.frases[d.ronda].autor then
				vista.detalle = "✍️ Frase de " .. d.frases[d.ronda].autor .. " · " .. vista.detalle
			end
			if Juego.puedeUsar(sala, jugador, "CambiarRespuesta") then
				vista.botones = { { accion = "comprar", valor = "CambiarRespuesta" } }
			end
			return vista
		end

		vista.bloqueado = true
		vista.correcta = d.ganadores[1]
		vista.barras = {}
		local totalVotos = 0
		for _, n in d.cuenta do
			totalVotos += n
		end
		for idx, c in d.candidatos do
			local n = d.cuenta[idx] or 0
			table.insert(vista.barras, {
				etiqueta = c.nombre,
				valor = totalVotos > 0 and n / totalVotos or 0,
				texto = n .. (n == 1 and " voto" or " votos"),
			})
		end
		local nombres = {}
		for _, idx in d.ganadores do
			table.insert(nombres, d.candidatos[idx].nombre)
		end
		vista.lineas = {
			(#nombres == 1 and "🏅 ¡" .. nombres[1] .. " se lleva este título!")
				or ("🤝 Empate entre " .. table.concat(nombres, " y ")),
		}
		if jugador == sala.anfitrion then
			vista.botones = { { texto = "Siguiente ▶", accion = "siguiente" } }
		else
			vista.detalle = "Esperando a que " .. sala.anfitrion.DisplayName .. " pase a la siguiente…"
		end
		return vista
	end

	-- Final: ranking de títulos
	local ranking = {}
	for nombre, n in d.titulos do
		table.insert(ranking, { nombre = nombre, n = n })
	end
	table.sort(ranking, function(a, b)
		return a.n > b.n
	end)
	local maximo = ranking[1] and ranking[1].n or 1
	local barras = {}
	for _, r in ranking do
		table.insert(barras, {
			etiqueta = r.nombre,
			valor = r.n / maximo,
			texto = r.n .. (r.n == 1 and " título" or " títulos"),
		})
	end
	local vista = {
		clave = clave,
		titulo = "👀 ¡Fin de la partida!",
		texto = ranking[1] and ("👑 " .. ranking[1].nombre .. " es la estrella de la noche") or "¡Fin!",
		barras = barras,
	}
	if jugador == sala.anfitrion then
		vista.botones = { { texto = "🔄 Otra partida", accion = "repetir" } }
	end
	return vista
end

return Juego
