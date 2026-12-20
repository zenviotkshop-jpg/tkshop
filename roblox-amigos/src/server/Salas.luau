-- Gestor de salas: crear, unirse, salir, empezar partida y enviar a cada
-- jugador lo que tiene que ver en pantalla.
--
-- Cada minijuego (carpeta Juegos) es un módulo con:
--   iniciar(sala)                         prepara sala.datos
--   accion(sala, jugador, tipo, valor)    reacciona a un botón pulsado
--   vista(sala, jugador) -> vista         lo que ve ese jugador
--   alSalir(sala, jugador)                (opcional) alguien se ha ido
--   puedeUsar(sala, jugador, producto)    (opcional) ¿se puede usar esa compra ahora?
--   usar(sala, jugador, producto)         (opcional) aplica una compra
--   vistaEspera(sala, jugador, vista)     (opcional) añade cosas a la sala de espera
--   accionEspera(sala, jugador, tipo, v)  (opcional) botones de la sala de espera
--
-- Para enseñar los resultados finales tras la espera de pago, el juego llama
-- a sala.iniciarEspera() justo cuando pasa a su pantalla final.
--
-- Una "vista" es una tabla que el cliente sabe dibujar:
--   clave, titulo, progreso, texto, detalle: string
--   opciones: {string}, elegida, correcta: number, bloqueado: boolean
--   barras: {{etiqueta, valor (0-1), texto}}
--   medidor: {valor (0-100), etiqueta}
--   ruleta: {nombres = {string}, elegido = number, id = string}
--   lineas: {string}
--   botones: {{texto, accion, valor?, color?}}   (accion "comprar" + valor = producto)
--   cuentaAtras: {fin = hora del servidor}       (el cliente cuenta los segundos)
--   entrada: {etiqueta, ejemplo, accion, max}    (caja de texto + botón Añadir)
--   descartadas: {number}                         (opciones tachadas por la pista)

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local Compras = require(script.Parent.Compras)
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

local function nombreConCorona(jugador: Player): string
	return (Compras.esVIP(jugador) and "👑 " or "") .. jugador.DisplayName
end

---------------------------------------------------------------------------
-- Espera antes de los resultados
---------------------------------------------------------------------------

local function vipDeLaSala(sala): Player?
	for _, m in sala.miembros do
		if Compras.esVIP(m) then
			return m
		end
	end
	return nil
end

local contadorEsperas = 0

local function terminarEspera(sala)
	sala.espera = nil
end

local function iniciarEspera(sala)
	if Config.ESPERA_RESULTADOS <= 0 then
		return
	end
	local vip = vipDeLaSala(sala)
	if vip then
		avisarSala(sala, "👑 Sin espera gracias al pase VIP de " .. vip.DisplayName)
		return
	end
	contadorEsperas += 1
	local espera = {
		id = contadorEsperas,
		fin = workspace:GetServerTimeNow() + Config.ESPERA_RESULTADOS,
	}
	sala.espera = espera
	task.delay(Config.ESPERA_RESULTADOS, function()
		if sala.espera == espera then
			terminarEspera(sala)
			Salas.actualizar(sala)
		end
	end)
end

local function vistaEsperaResultados(sala, _jugador: Player)
	return {
		clave = "resultados:" .. sala.espera.id,
		titulo = sala.info.emoji .. " ¡Casi listo!",
		texto = "Los resultados salen en…",
		cuentaAtras = { fin = sala.espera.fin },
		lineas = { "Mientras tanto: ¿quién creéis que ha ganado? ¡Apostad en la llamada! 😏" },
		detalle = "Si alguien de la sala tiene el 👑 pase VIP, no hay esperas.",
		botones = {
			{ texto = "Saltar espera", accion = "comprar", valor = "SaltarEspera" },
		},
	}
end

local function vistaEspera(sala, jugador: Player)
	local lineas = {}
	for _, m in sala.miembros do
		table.insert(lineas, (m == sala.anfitrion and "🏠 " or "🙂 ") .. nombreConCorona(m))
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
	local vista = {
		clave = "espera:" .. sala.id,
		titulo = sala.info.emoji .. " " .. sala.info.nombre,
		texto = sala.info.descripcion,
		lineas = lineas,
		detalle = detalle,
		botones = botones,
	}
	if sala.modulo.vistaEspera then
		local ok, err = pcall(sala.modulo.vistaEspera, sala, jugador, vista)
		if not ok then
			warn("[Salas] Error en vistaEspera:", err)
		end
	end
	return vista
end

-- Lo que el cliente necesita para la tienda (VIP, precios, compras guardadas)
local function datosTienda(jugador: Player)
	return {
		vip = Compras.esVIP(jugador),
		precioVIP = Compras.precio("VIP"),
		creditos = Compras.creditos(jugador),
	}
end

function Salas.enviar(jugador: Player)
	if not sigueEnElJuego(jugador) then
		return
	end
	local sala = salaDe[jugador]
	if not sala then
		Estado:FireClient(jugador, { tienda = datosTienda(jugador) })
		return
	end

	local vista
	if sala.estado == "jugando" and sala.espera then
		vista = vistaEsperaResultados(sala, jugador)
	elseif sala.estado == "jugando" then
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

	-- Botones de pago: poner el precio o las compras guardadas
	for _, b in vista.botones or {} do
		if b.accion == "comprar" and Config.PRODUCTOS[b.valor] then
			b.texto = Compras.textoBoton(jugador, b.valor)
			b.color = b.color or Color3.fromRGB(230, 170, 30)
		end
	end

	local miembros = {}
	for _, m in sala.miembros do
		table.insert(miembros, nombreConCorona(m))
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
		tienda = datosTienda(jugador),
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
				terminarEspera(sala)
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
	sala.iniciarEspera = function()
		iniciarEspera(sala)
	end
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
	elseif tipo == "comprar" then
		Compras.pedir(jugador, datos.valor)
		return
	elseif tipo == "comprarVIP" then
		Compras.pedirVIP(jugador)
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
		terminarEspera(sala)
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
		terminarEspera(sala)
	elseif sala.estado == "jugando" then
		if sala.espera then
			return -- durante la espera solo se puede pagar para saltarla
		end
		local ok, err = pcall(sala.modulo.accion, sala, jugador, tipo, datos.valor)
		if not ok then
			warn("[Salas] Error en la acción", tipo, err)
		end
	elseif sala.modulo.accionEspera then
		local ok, cambiado, mensaje = pcall(sala.modulo.accionEspera, sala, jugador, tipo, datos.valor)
		if not ok then
			warn("[Salas] Error en accionEspera:", cambiado)
			return
		end
		if mensaje then
			avisar(jugador, mensaje)
		end
		if not cambiado then
			return
		end
	else
		return
	end
	Salas.actualizar(sala)
	publicarLista()
end

---------------------------------------------------------------------------
-- Compras: cuándo se pueden usar y qué hacen
---------------------------------------------------------------------------

Compras.puedeUsar = function(jugador: Player, producto: string): (boolean, string?)
	local sala = salaDe[jugador]
	if not sala or sala.estado ~= "jugando" then
		return false, "Solo se puede usar durante una partida"
	end
	if producto == "SaltarEspera" then
		if sala.espera then
			return true
		end
		return false, "No hay ninguna espera ahora mismo"
	end
	if sala.espera or not sala.modulo.puedeUsar then
		return false, "Ahora mismo no se puede usar"
	end
	local ok, puede, motivo = pcall(sala.modulo.puedeUsar, sala, jugador, producto)
	if ok and puede then
		return true
	end
	return false, (ok and motivo) or "Ahora mismo no se puede usar"
end

Compras.aplicar = function(jugador: Player, producto: string): boolean
	local sala = salaDe[jugador]
	if not sala then
		return false
	end
	local hecho = false
	if producto == "SaltarEspera" then
		if sala.espera then
			terminarEspera(sala)
			avisarSala(sala, "⏩ " .. jugador.DisplayName .. " ha saltado la espera. ¡Resultados!")
			hecho = true
		end
	elseif sala.modulo.usar then
		local ok, res = pcall(sala.modulo.usar, sala, jugador, producto)
		hecho = ok and res == true
		if not ok then
			warn("[Salas] Error al usar", producto, res)
		end
	end
	if hecho then
		Salas.actualizar(sala)
	end
	return hecho
end

Compras.alCambiar = function(jugador: Player)
	local sala = salaDe[jugador]
	if sala then
		Salas.actualizar(sala)
	else
		Salas.enviar(jugador)
	end
end

-- Solo para pruebas
function Salas._estado()
	return salas, salaDe
end

return Salas
