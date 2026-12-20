-- Carga y guarda el progreso de cada jugador con DataStoreService.
-- Los valores "vivos" están en leaderstats (Monedas, Fase, Victorias)
-- y en atributos del jugador (niveles de la tienda).
--
-- En Studio, para que guarde hay que activar:
-- Game Settings > Security > Enable Studio Access to API Services.
-- Si no está activado, el juego funciona igual pero sin guardar.

local DataStoreService = game:GetService("DataStoreService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)

local Datos = {}

local POR_DEFECTO = {
	Monedas = 0,
	Fase = 1,
	Victorias = 0,
	Velocidad = 0,
	Salto = 0,
	Estela = 0,
}

local almacen
do
	local ok, resultado = pcall(function()
		return DataStoreService:GetDataStore(Config.NOMBRE_DATASTORE)
	end)
	if ok then
		almacen = resultado
	else
		warn("[Datos] DataStore no disponible, el progreso no se guardará:", resultado)
	end
end

local cargados: { [Player]: boolean } = {}

local function clave(jugador: Player)
	return "jugador_" .. jugador.UserId
end

local function crearValor(padre: Instance, nombre: string, valor: number)
	local v = Instance.new("IntValue")
	v.Name = nombre
	v.Value = valor
	v.Parent = padre
	return v
end

function Datos.cargar(jugador: Player)
	local guardado = nil
	if almacen then
		local ok, resultado = pcall(function()
			return almacen:GetAsync(clave(jugador))
		end)
		if ok then
			guardado = resultado
		else
			warn("[Datos] Error al cargar a", jugador.Name, resultado)
		end
	end

	local datos = table.clone(POR_DEFECTO)
	if type(guardado) == "table" then
		for k, v in guardado do
			if POR_DEFECTO[k] ~= nil and type(v) == "number" then
				datos[k] = v
			end
		end
	end
	datos.Fase = math.clamp(datos.Fase, 1, Config.NUM_FASES + 1)

	local stats = Instance.new("Folder")
	stats.Name = "leaderstats"
	crearValor(stats, "Fase", datos.Fase)
	crearValor(stats, "Monedas", datos.Monedas)
	crearValor(stats, "Victorias", datos.Victorias)
	stats.Parent = jugador

	for _, objeto in Config.TIENDA do
		jugador:SetAttribute("Nivel_" .. objeto.id, datos[objeto.id] or 0)
	end

	cargados[jugador] = true
end

function Datos.guardar(jugador: Player)
	if not almacen or not cargados[jugador] then
		return
	end
	local stats = jugador:FindFirstChild("leaderstats")
	if not stats then
		return
	end

	local datos = {
		Monedas = stats.Monedas.Value,
		Fase = stats.Fase.Value,
		Victorias = stats.Victorias.Value,
	}
	for _, objeto in Config.TIENDA do
		datos[objeto.id] = jugador:GetAttribute("Nivel_" .. objeto.id) or 0
	end

	local ok, err = pcall(function()
		almacen:SetAsync(clave(jugador), datos)
	end)
	if not ok then
		warn("[Datos] Error al guardar a", jugador.Name, err)
	end
end

function Datos.salir(jugador: Player)
	Datos.guardar(jugador)
	cargados[jugador] = nil
end

function Datos.iniciar(Players: Players)
	-- Autoguardado periódico
	task.spawn(function()
		while true do
			task.wait(Config.AUTOGUARDADO_SEGUNDOS)
			for _, jugador in Players:GetPlayers() do
				task.spawn(Datos.guardar, jugador)
			end
		end
	end)

	-- Guardar a todos al cerrar el servidor
	game:BindToClose(function()
		if RunService:IsStudio() and not almacen then
			return
		end
		local pendientes = 0
		for _, jugador in Players:GetPlayers() do
			pendientes += 1
			task.spawn(function()
				Datos.guardar(jugador)
				pendientes -= 1
			end)
		end
		local inicio = os.clock()
		while pendientes > 0 and os.clock() - inicio < 25 do
			task.wait(0.1)
		end
	end)
end

return Datos
