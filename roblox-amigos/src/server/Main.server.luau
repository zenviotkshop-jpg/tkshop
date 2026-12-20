-- Script principal de "Noche de Amigos": construye el escenario y conecta
-- los mensajes de los jugadores con el gestor de salas.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Lobby = require(script.Parent.Lobby)
local Salas = require(script.Parent.Salas)
local Compras = require(script.Parent.Compras)

local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Accion: RemoteEvent = Remotes:WaitForChild("Accion")

Lobby.construir()
Compras.iniciar()

-- Límite sencillo para que nadie pueda saturar el servidor pulsando botones
local ultimaAccion: { [Player]: number } = {}

Accion.OnServerEvent:Connect(function(jugador: Player, datos: any)
	local ahora = os.clock()
	if ultimaAccion[jugador] and ahora - ultimaAccion[jugador] < 0.15 then
		return
	end
	ultimaAccion[jugador] = ahora
	Salas.accion(jugador, datos)
end)

Players.PlayerRemoving:Connect(function(jugador)
	Salas.salir(jugador, true)
	ultimaAccion[jugador] = nil
end)

print("[Noche de Amigos] Servidor listo")
