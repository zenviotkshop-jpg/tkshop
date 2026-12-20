-- Compras con Robux: productos de un solo uso (Developer Products) y el
-- pase VIP (Game Pass).
--
-- Cómo funciona una compra:
--   1. El jugador pulsa un botón de pago. Antes de cobrar se comprueba que
--      se puede usar ahora mismo (p. ej. que haya una espera que saltar).
--   2. Si ya tiene una compra guardada de ese producto, se usa esa.
--   3. Si no, Roblox le enseña la ventana de compra.
--   4. Roblox llama a ProcessReceipt: se guarda la compra en el DataStore
--      (nunca dos veces la misma) y se aplica. Si ya no se puede aplicar
--      (la espera acabó mientras pagaba), se queda guardada para la próxima.
--
-- Con el ID de un producto a 0, en Studio la compra se simula gratis.

local DataStoreService = game:GetService("DataStoreService")
local MarketplaceService = game:GetService("MarketplaceService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")

local Config = require(ReplicatedStorage.Shared.Config)
local Aviso: RemoteEvent = ReplicatedStorage:WaitForChild("Remotes"):WaitForChild("Aviso")

local Compras = {}

-- Salas rellena estas funciones al arrancar
Compras.puedeUsar = function(_jugador: Player, _clave: string): (boolean, string?)
	return false, nil
end
Compras.aplicar = function(_jugador: Player, _clave: string): boolean
	return false
end
Compras.alCambiar = function(_jugador: Player) end

local almacen
do
	local ok, resultado = pcall(function()
		return DataStoreService:GetDataStore("NocheDeAmigos_Compras_v1")
	end)
	if ok then
		almacen = resultado
	end
end

local datos: { [Player]: { creditos: { [string]: number } } } = {}
local pendiente: { [Player]: string } = {}
local precios: { [string]: number } = {}
local claveDeProducto: { [number]: string } = {}
for clave, p in Config.PRODUCTOS do
	if p.id ~= 0 then
		claveDeProducto[p.id] = clave
	end
end

local function clave(jugador: Player)
	return "j_" .. jugador.UserId
end

local function avisar(jugador: Player, texto: string)
	if jugador.Parent == Players then
		Aviso:FireClient(jugador, texto)
	end
end

---------------------------------------------------------------------------
-- Consultas
---------------------------------------------------------------------------

function Compras.esVIP(jugador: Player): boolean
	return jugador:GetAttribute("VIP") == true
end

function Compras.creditos(jugador: Player): { [string]: number }
	local d = datos[jugador]
	return d and d.creditos or {}
end

function Compras.precio(claveProducto: string): number
	if claveProducto == "VIP" then
		return precios.VIP or Config.VIP.precio
	end
	return precios[claveProducto] or Config.PRODUCTOS[claveProducto].precio
end

-- Texto para un botón de pago: "⏩ Saltar espera · R$ 25" o "(tienes 2)"
function Compras.textoBoton(jugador: Player, claveProducto: string): string
	local p = Config.PRODUCTOS[claveProducto]
	local n = Compras.creditos(jugador)[claveProducto] or 0
	if n > 0 then
		return p.emoji .. " " .. p.nombre .. " (tienes " .. n .. ")"
	end
	return p.emoji .. " " .. p.nombre .. " · R$ " .. Compras.precio(claveProducto)
end

---------------------------------------------------------------------------
-- Guardado de compras
---------------------------------------------------------------------------

local function cargar(jugador: Player)
	local guardado = nil
	if almacen then
		local ok, res = pcall(function()
			return almacen:GetAsync(clave(jugador))
		end)
		if not ok then
			warn("[Compras] No se pudieron cargar las compras de", jugador.Name, res)
			return -- sin datos cargados no se procesan recibos (se reintentan)
		end
		guardado = res
	end
	local creditos = {}
	if type(guardado) == "table" and type(guardado.creditos) == "table" then
		for k, v in guardado.creditos do
			if Config.PRODUCTOS[k] and type(v) == "number" then
				creditos[k] = v
			end
		end
	end
	datos[jugador] = { creditos = creditos }
end

-- Gasta una compra guardada (en memoria y en el DataStore)
local function consumir(jugador: Player, claveProducto: string)
	local d = datos[jugador]
	if not d then
		return
	end
	d.creditos[claveProducto] = math.max((d.creditos[claveProducto] or 0) - 1, 0)
	if almacen then
		task.spawn(function()
			pcall(function()
				almacen:UpdateAsync(clave(jugador), function(viejo)
					viejo = viejo or { creditos = {}, recibos = {} }
					viejo.creditos = viejo.creditos or {}
					viejo.creditos[claveProducto] = math.max((viejo.creditos[claveProducto] or 0) - 1, 0)
					return viejo
				end)
			end)
		end)
	end
end

-- Intenta usar una compra guardada ahora mismo
local function intentarUsar(jugador: Player, claveProducto: string): boolean
	if (Compras.creditos(jugador)[claveProducto] or 0) <= 0 then
		return false
	end
	local ok = Compras.puedeUsar(jugador, claveProducto)
	if ok and Compras.aplicar(jugador, claveProducto) then
		consumir(jugador, claveProducto)
		Compras.alCambiar(jugador)
		return true
	end
	return false
end

-- Se acaba de conseguir una unidad de un producto: usarla si se esperaba
local function recibido(jugador: Player, claveProducto: string)
	local esperaba = pendiente[jugador] == claveProducto
	pendiente[jugador] = nil
	if esperaba and intentarUsar(jugador, claveProducto) then
		return
	end
	local p = Config.PRODUCTOS[claveProducto]
	avisar(jugador, "💾 «" .. p.nombre .. "» guardado para la próxima vez")
	Compras.alCambiar(jugador)
end

local function procesarRecibo(info)
	local jugador = Players:GetPlayerByUserId(info.PlayerId)
	local claveProducto = claveDeProducto[info.ProductId]
	if not jugador or not claveProducto or not datos[jugador] then
		-- Roblox lo reintentará más tarde (p. ej. cuando vuelva a entrar)
		return Enum.ProductPurchaseDecision.NotProcessedYet
	end

	local yaProcesado = false
	if almacen then
		local ok, err = pcall(function()
			almacen:UpdateAsync(clave(jugador), function(viejo)
				yaProcesado = false
				viejo = viejo or { creditos = {}, recibos = {} }
				viejo.creditos = viejo.creditos or {}
				viejo.recibos = viejo.recibos or {}
				if table.find(viejo.recibos, info.PurchaseId) then
					yaProcesado = true
					return nil -- no cambiar nada
				end
				viejo.creditos[claveProducto] = (viejo.creditos[claveProducto] or 0) + 1
				table.insert(viejo.recibos, info.PurchaseId)
				while #viejo.recibos > 50 do
					table.remove(viejo.recibos, 1)
				end
				return viejo
			end)
		end)
		if not ok then
			warn("[Compras] Error guardando el recibo:", err)
			return Enum.ProductPurchaseDecision.NotProcessedYet
		end
	end

	if not yaProcesado then
		local d = datos[jugador]
		d.creditos[claveProducto] = (d.creditos[claveProducto] or 0) + 1
		task.spawn(recibido, jugador, claveProducto)
	end
	return Enum.ProductPurchaseDecision.PurchaseGranted
end

---------------------------------------------------------------------------
-- Pedir compras (desde los botones)
---------------------------------------------------------------------------

function Compras.pedir(jugador: Player, claveProducto: any)
	local p = type(claveProducto) == "string" and Config.PRODUCTOS[claveProducto]
	if not p then
		return
	end
	if not datos[jugador] then
		avisar(jugador, "Tus compras todavía se están cargando, prueba en unos segundos")
		return
	end
	local ok, motivo = Compras.puedeUsar(jugador, claveProducto)
	if not ok then
		avisar(jugador, motivo or "Ahora mismo no se puede usar")
		return
	end
	-- ¿Tiene una guardada?
	if intentarUsar(jugador, claveProducto) then
		return
	end
	if p.id == 0 then
		if RunService:IsStudio() then
			avisar(jugador, "🧪 Compra simulada (modo prueba, no se cobra)")
			datos[jugador].creditos[claveProducto] = (datos[jugador].creditos[claveProducto] or 0) + 1
			pendiente[jugador] = claveProducto
			recibido(jugador, claveProducto)
		else
			avisar(jugador, "Este producto todavía no está a la venta")
		end
		return
	end
	pendiente[jugador] = claveProducto
	MarketplaceService:PromptProductPurchase(jugador, p.id)
end

local function darVIP(jugador: Player)
	if Compras.esVIP(jugador) then
		return
	end
	jugador:SetAttribute("VIP", true)
	avisar(jugador, "👑 ¡Ya eres VIP! Gracias por apoyar el juego")
	Compras.alCambiar(jugador)
	-- Corona sobre la cabeza si ya tiene personaje
	if jugador.Character then
		Compras.ponerCorona(jugador.Character)
	end
end

function Compras.pedirVIP(jugador: Player)
	if Compras.esVIP(jugador) then
		avisar(jugador, "Ya eres VIP 👑")
		return
	end
	if Config.VIP.id == 0 then
		if RunService:IsStudio() then
			avisar(jugador, "🧪 Pase VIP simulado (modo prueba, no se cobra)")
			darVIP(jugador)
		else
			avisar(jugador, "El pase VIP todavía no está a la venta")
		end
		return
	end
	MarketplaceService:PromptGamePassPurchase(jugador, Config.VIP.id)
end

function Compras.ponerCorona(personaje: Model)
	local cabeza = personaje:WaitForChild("Head", 10)
	if not cabeza or cabeza:FindFirstChild("CoronaVIP") then
		return
	end
	local gui = Instance.new("BillboardGui")
	gui.Name = "CoronaVIP"
	gui.Size = UDim2.fromOffset(60, 40)
	gui.StudsOffset = Vector3.new(0, 2.6, 0)
	gui.AlwaysOnTop = false
	local t = Instance.new("TextLabel")
	t.Size = UDim2.fromScale(1, 1)
	t.BackgroundTransparency = 1
	t.TextScaled = true
	t.Text = "👑"
	t.Parent = gui
	gui.Parent = cabeza
end

---------------------------------------------------------------------------
-- Arranque
---------------------------------------------------------------------------

local function alEntrar(jugador: Player)
	task.spawn(cargar, jugador)
	if Config.VIP.id ~= 0 then
		local ok, tiene = pcall(function()
			return MarketplaceService:UserOwnsGamePassAsync(jugador.UserId, Config.VIP.id)
		end)
		if ok and tiene then
			jugador:SetAttribute("VIP", true)
		end
	end
	jugador.CharacterAdded:Connect(function(personaje)
		if Compras.esVIP(jugador) then
			Compras.ponerCorona(personaje)
		end
	end)
	if jugador.Character and Compras.esVIP(jugador) then
		task.spawn(Compras.ponerCorona, jugador.Character)
	end
end

function Compras.iniciar()
	MarketplaceService.ProcessReceipt = procesarRecibo

	MarketplaceService.PromptGamePassPurchaseFinished:Connect(function(jugador, idPase, comprado)
		if comprado and idPase == Config.VIP.id then
			darVIP(jugador)
		end
	end)
	MarketplaceService.PromptProductPurchaseFinished:Connect(function(idUsuario, _idProducto, comprado)
		-- Si cancela la ventana de compra, olvidamos lo que estaba pendiente
		if not comprado then
			local jugador = Players:GetPlayerByUserId(idUsuario)
			if jugador then
				pendiente[jugador] = nil
			end
		end
	end)

	Players.PlayerAdded:Connect(alEntrar)
	for _, jugador in Players:GetPlayers() do
		task.spawn(alEntrar, jugador)
	end
	Players.PlayerRemoving:Connect(function(jugador)
		datos[jugador] = nil
		pendiente[jugador] = nil
	end)

	-- Precios reales desde Roblox (los de Config son solo de reserva)
	task.spawn(function()
		for claveProducto, p in Config.PRODUCTOS do
			if p.id ~= 0 then
				local ok, info = pcall(function()
					return MarketplaceService:GetProductInfo(p.id, Enum.InfoType.Product)
				end)
				if ok and info and info.PriceInRobux then
					precios[claveProducto] = info.PriceInRobux
				end
			end
		end
		if Config.VIP.id ~= 0 then
			local ok, info = pcall(function()
				return MarketplaceService:GetProductInfo(Config.VIP.id, Enum.InfoType.GamePass)
			end)
			if ok and info and info.PriceInRobux then
				precios.VIP = info.PriceInRobux
			end
		end
	end)
end

-- Solo para pruebas
Compras._datos = datos

return Compras
