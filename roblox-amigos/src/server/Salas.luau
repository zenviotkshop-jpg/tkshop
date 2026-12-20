-- Gestor de salas: crear, unirse, salir, empezar partida y enviar a cada
-- jugador lo que tiene que ver en pantalla.
--
-- Cada minijuego (carpeta Juegos) es un módulo con:
--   iniciar(sala)                         prepara sala.datos
--   accion(sala, jugador, tipo, valor)    reacciona a un botón pulsado
--   vista(sala, jugador) -> vista         lo que ve ese jugador
--   alSalir(sala, jugador)                (opcional) alguien se ha ido
--
-- Una "vista" es una tabla que el cliente sabe dibujar:
--   clave, titulo, progreso, texto, detalle: string
--   opciones: {string}, elegida, correcta: number, bloqueado: boolean
--   barras: {{etiqueta, valor (0-1), texto}}
--   medidor: {valor (0-100), etiqueta}
--   ruleta: {nombres = {string}, elegido = number, id = string}
--   lineas: {string}
--   botones: {{texto, accion, color?}}

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Estado: RemoteEvent = Remotes:WaitForChild("Estado")
local ListaSalas: RemoteEvent = Remotes:WaitForChild("ListaSalas")
local Aviso: RemoteEvent = Remotes:WaitForChild("Aviso")

local carpetaJuegos = script.Parent:WaitForChild("Juegos")
local MODULOS = {}
for _, nombre in { "CuantoMeConoces", "TestAmistad", "QuienEsMasProbable", "VerdadOReto" } do
	local modulo = require(carpetaJuegos:WaitForChild(nombre))
	MODULOS[modulo.id] = modulo
end

local Salas = {}

local salas = {} -- id -> sala
local salaDe: { [Player]: any } = {} -- jugador -> sala

local LETRAS = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"

local function nuevoCodigo(): string
	while true do
		local c = ""
		for _ = 1, 4 do
			local i = math.random(#LETRAS)
			c ..= string.sub(LETRAS, i, i)
		end
		if not salas[c] then
			return c
		end
	end
end

local function sigueEnElJuego(jugador: Player)
	return jugador.Parent == Players
end

local function avisar(jugador: Player, texto: string)
	if sigueEnElJuego(jugador) then
		Aviso:FireClient(jugador, texto)
	end
end

local function avisarSala(sala, texto: string, excepto: Player?)
	for _, m in sala.miembros do
		if m ~= excepto then
			avisar(m, texto)
		end
	end
end

---------------------------------------------------------------------------
-- Envío de estado
---------------------------------------------------------------------------

local function resumenLista()
	local lista = {}
	for _, s in salas do
		table.insert(lista, {
			id = s.id,
			juego = s.info.id,
			anfitrion = s.anfitrion.DisplayName,
			jugadores = #s.miembros,
			max = s.info.max,
			enJuego = s.estado == "jugando",
		})
	end
	table.sort(lista, function(a, b)
		return a.id < b.id
	end)
	return lista
end

local function publicarLista()
	ListaSalas:FireAllClients(resumenLista())
end

local function vistaEspera(sala, jugador: Player)
	local lineas = {}
	for _, m in sala.miembros do
		table.insert(lineas, (m == sala.anfitrion and "👑 " or "🙂 ") .. m.DisplayName)
	end
	local faltan = sala.info.min - #sala.miembros
	local botones = {}
	local detalle
	if faltan > 0 then
		detalle = "Faltan " .. faltan .. " jugador(es). Dile a tus amigos que pulsen «Unirse» en tu sala."
	elseif jugador == sala.anfitrion then
		detalle = "¡Todo listo! Pulsa Empezar cuando estéis todos."
		table.insert(botones, { texto = "▶ Empezar", accion = "empezar", color = Color3.fromRGB(60, 180, 90) })
	else
		detalle = "Esperando a que " .. sala.anfitrion.DisplayName .. " empiece…"
	end
	return {
		clave = "espera:" .. sala.id,
		titulo = sala.info.emoji .. " " .. sala.info.nombre,
		texto = sala.info.descripcion,
		lineas = lineas,
		detalle = detalle,
		botones = botones,
	}
end

function Salas.enviar(jugador: Player)
	if not sigueEnElJuego(jugador) then
		return
	end
	local sala = salaDe[jugador]
	if not sala then
		Estado:FireClient(jugador, {})
		return
	end

	local vista
	if sala.estado == "jugando" then
		local ok, resultado = pcall(sala.modulo.vista, sala, jugador)
		if ok then
			vista = resultado
		else
			warn("[Salas] Error en la vista de", sala.info.id, resultado)
			vista = { titulo = "Ups", texto = "Algo ha fallado. El anfitrión puede terminar la partida." }
		end
		-- El anfitrión siempre puede terminar la partida y volver a la sala
		if jugador == sala.anfitrion then
			vista.botones = vista.botones or {}
			table.insert(vista.botones, {
				texto = "🏠 Terminar",
				accion = "terminar",
				color = Color3.fromRGB(110, 110, 125),
			})
		end
	else
		vista = vistaEspera(sala, jugador)
	end

	local miembros = {}
	for _, m in sala.miembros do
		table.insert(miembros, m.DisplayName)
	end
	Estado:FireClient(jugador, {
		sala = {
			id = sala.id,
			juego = sala.info.id,
			anfitrion = sala.anfitrion.DisplayName,
			esAnfitrion = jugador == sala.anfitrion,
			estado = sala.estado,
			miembros = miembros,
		},
		vista = vista,
	})
end

function Salas.actualizar(sala)
	for _, m in sala.miembros do
		Salas.enviar(m)
	end
end

---------------------------------------------------------------------------
-- Operaciones
---------------------------------------------------------------------------

function Salas.salir(jugador: Player, seVaDelJuego: boolean?)
	local sala = salaDe[jugador]
	if not sala then
		return
	end
	salaDe[jugador] = nil
	local pos = table.find(sala.miembros, jugador)
	if pos then
		table.remove(sala.miembros, pos)
	end
	if not seVaDelJuego then
		Salas.enviar(jugador)
	end

	if #sala.miembros == 0 then
		salas[sala.id] = nil
	else
		avisarSala(sala, "👋 " .. jugador.DisplayName .. " ha salido de la sala")
		if sala.anfitrion == jugador then
			sala.anfitrion = sala.miembros[1]
			avisarSala(sala, "👑 " .. sala.anfitrion.DisplayName .. " es ahora quien dirige la sala")
		end
		if sala.estado == "jugando" then
			if #sala.miembros < sala.info.min then
				sala.estado = "espera"
				avisarSala(sala, "No quedan jugadores suficientes: volvéis a la sala")
			elseif sala.modulo.alSalir then
				local ok, err = pcall(sala.modulo.alSalir, sala, jugador)
				if not ok then
					warn("[Salas] Error en alSalir:", err)
					sala.estado = "espera"
				end
			end
		end
		Salas.actualizar(sala)
	end
	publicarLista()
end

function Salas.crear(jugador: Player, idJuego: any)
	local info = type(idJuego) == "string" and Config.juego(idJuego)
	if not info or not MODULOS[idJuego] then
		return
	end
	Salas.salir(jugador)
	local sala = {
		id = nuevoCodigo(),
		info = info,
		modulo = MODULOS[idJuego],
		anfitrion = jugador,
		miembros = { jugador },
		estado = "espera",
		datos = {},
	}
	salas[sala.id] = sala
	salaDe[jugador] = sala
	Salas.actualizar(sala)
	publicarLista()
	-- Avisar al resto del servidor de que hay una sala nueva
	for _, otro in Players:GetPlayers() do
		if otro ~= jugador and not salaDe[otro] then
			avisar(otro, "🎉 " .. jugador.DisplayName .. " ha creado una sala de «" .. info.nombre .. "»")
		end
	end
end

function Salas.unirse(jugador: Player, id: any)
	local sala = type(id) == "string" and salas[id]
	if not sala then
		avisar(jugador, "Esa sala ya no existe")
		return
	end
	if salaDe[jugador] == sala then
		return
	end
	if sala.estado ~= "espera" then
		avisar(jugador, "Esa sala ya está jugando. ¡Espera a que terminen!")
		return
	end
	if #sala.miembros >= sala.info.max then
		avisar(jugador, "Esa sala está llena")
		return
	end
	Salas.salir(jugador)
	table.insert(sala.miembros, jugador)
	salaDe[jugador] = sala
	avisarSala(sala, "🙌 " .. jugador.DisplayName .. " se ha unido", jugador)
	Salas.actualizar(sala)
	publicarLista()
end

function Salas.accion(jugador: Player, datos: any)
	if type(datos) ~= "table" or type(datos.tipo) ~= "string" then
		return
	end
	local tipo = datos.tipo

	if tipo == "crear" then
		Salas.crear(jugador, datos.juego)
		return
	elseif tipo == "unirse" then
		Salas.unirse(jugador, datos.id)
		return
	elseif tipo == "salir" then
		Salas.salir(jugador)
		return
	elseif tipo == "sincronizar" then
		Salas.enviar(jugador)
		ListaSalas:FireClient(jugador, resumenLista())
		return
	end

	local sala = salaDe[jugador]
	if not sala then
		return
	end

	if tipo == "empezar" then
		if jugador ~= sala.anfitrion or sala.estado ~= "espera" or #sala.miembros < sala.info.min then
			return
		end
		sala.estado = "jugando"
		local ok, err = pcall(sala.modulo.iniciar, sala)
		if not ok then
			warn("[Salas] Error al iniciar:", err)
			sala.estado = "espera"
		end
	elseif tipo == "terminar" then
		if jugador ~= sala.anfitrion then
			return
		end
		sala.estado = "espera"
	elseif sala.estado == "jugando" then
		local ok, err = pcall(sala.modulo.accion, sala, jugador, tipo, datos.valor)
		if not ok then
			warn("[Salas] Error en la acción", tipo, err)
		end
	else
		return
	end
	Salas.actualizar(sala)
	publicarLista()
end

-- Solo para pruebas
function Salas._estado()
	return salas, salaDe
end

return Salas
