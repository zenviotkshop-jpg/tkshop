-- 👀 ¿Quién es más probable que…?
-- Sale una frase y cada uno vota a alguien del grupo (también puedes votarte).
-- Quien recibe más votos gana ese título. Al final se ve quién tiene más.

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

function Juego.iniciar(sala)
	sala.datos = {
		frases = Util.tomar(FRASES, NUM_RONDAS),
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
			texto = "…" .. d.frases[d.ronda] .. "?",
			opciones = opciones,
			elegida = d.votos[jugador],
		}
		if d.fase == "votar" then
			vista.detalle = d.votos[jugador] and Util.textoEsperando(sala, d.votos)
				or "Vota a alguien del grupo (¡también puedes votarte!)"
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
