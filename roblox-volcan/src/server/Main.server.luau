-- Script principal del servidor de "Escapa del Volcán".
-- Construye el mapa, gestiona checkpoints, lava, monedas, tienda y meta.

local CollectionService = game:GetService("CollectionService")
local Lighting = game:GetService("Lighting")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage.Shared.Config)
local MapBuilder = require(script.Parent.MapBuilder)
local Datos = require(script.Parent.Datos)

local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Aviso: RemoteEvent = Remotes:WaitForChild("Aviso")
local MonedaCogida: RemoteEvent = Remotes:WaitForChild("MonedaCogida")
local VolverInicio: RemoteEvent = Remotes:WaitForChild("VolverInicio")
local Comprar: RemoteFunction = Remotes:WaitForChild("Comprar")

---------------------------------------------------------------------------
-- Ambiente volcánico
---------------------------------------------------------------------------

local function prepararAmbiente()
	Lighting.ClockTime = 18.6
	Lighting.Brightness = 2
	Lighting.Ambient = Color3.fromRGB(90, 50, 40)
	Lighting.OutdoorAmbient = Color3.fromRGB(140, 80, 60)
	Lighting.FogColor = Color3.fromRGB(120, 50, 30)

	local atmosfera = Lighting:FindFirstChildOfClass("Atmosphere") or Instance.new("Atmosphere")
	atmosfera.Density = 0.38
	atmosfera.Offset = 0.2
	atmosfera.Color = Color3.fromRGB(255, 140, 90)
	atmosfera.Decay = Color3.fromRGB(120, 40, 20)
	atmosfera.Glare = 0.4
	atmosfera.Haze = 2
	atmosfera.Parent = Lighting

	local brillo = Lighting:FindFirstChildOfClass("BloomEffect") or Instance.new("BloomEffect")
	brillo.Intensity = 0.8
	brillo.Size = 30
	brillo.Threshold = 1.6
	brillo.Parent = Lighting

	local color = Lighting:FindFirstChildOfClass("ColorCorrectionEffect") or Instance.new("ColorCorrectionEffect")
	color.TintColor = Color3.fromRGB(255, 235, 220)
	color.Saturation = 0.15
	color.Contrast = 0.1
	color.Parent = Lighting
end

prepararAmbiente()

---------------------------------------------------------------------------
-- Mapa
---------------------------------------------------------------------------

local mapa = MapBuilder.construir()
local checkpoints = mapa.checkpoints
local INDICE_META = Config.NUM_FASES + 1

---------------------------------------------------------------------------
-- Utilidades
---------------------------------------------------------------------------

local function jugadorDesdeParte(parte: BasePart): (Player?, Humanoid?)
	local modelo = parte:FindFirstAncestorOfClass("Model")
	if not modelo then
		return nil, nil
	end
	local humanoide = modelo:FindFirstChildOfClass("Humanoid")
	if not humanoide or humanoide.Health <= 0 then
		return nil, nil
	end
	return Players:GetPlayerFromCharacter(modelo), humanoide
end

local function avisar(jugador: Player, texto: string, tipo: string?)
	Aviso:FireClient(jugador, texto, tipo or "info")
end

local function stat(jugador: Player, nombre: string): IntValue?
	local stats = jugador:FindFirstChild("leaderstats")
	return stats and stats:FindFirstChild(nombre) :: IntValue?
end

---------------------------------------------------------------------------
-- Mejoras de la tienda aplicadas al personaje
---------------------------------------------------------------------------

local function valorMejora(jugador: Player, id: string)
	local objeto = Config.objetoTienda(id)
	local nivel = jugador:GetAttribute("Nivel_" .. id) or 0
	return objeto.valores[math.clamp(nivel + 1, 1, #objeto.valores)]
end

local function ponerEstela(personaje: Model, activa: boolean)
	local raiz = personaje:FindFirstChild("HumanoidRootPart")
	if not raiz then
		return
	end
	local existente = raiz:FindFirstChild("EstelaFuego")
	if not activa then
		if existente then
			existente:Destroy()
		end
		return
	end
	if existente then
		return
	end

	local a0 = Instance.new("Attachment")
	a0.Name = "EstelaA0"
	a0.Position = Vector3.new(0, 0.8, 0)
	a0.Parent = raiz
	local a1 = Instance.new("Attachment")
	a1.Name = "EstelaA1"
	a1.Position = Vector3.new(0, -0.8, 0)
	a1.Parent = raiz

	local estela = Instance.new("Trail")
	estela.Name = "EstelaFuego"
	estela.Attachment0 = a0
	estela.Attachment1 = a1
	estela.Lifetime = 0.5
	estela.LightEmission = 1
	estela.Color = ColorSequence.new(Color3.fromRGB(255, 220, 60), Color3.fromRGB(255, 40, 0))
	estela.Transparency = NumberSequence.new(0.1, 1)
	estela.Parent = raiz
end

local function aplicarMejoras(jugador: Player)
	local personaje = jugador.Character
	local humanoide = personaje and personaje:FindFirstChildOfClass("Humanoid")
	if not humanoide then
		return
	end
	humanoide.UseJumpPower = true
	humanoide.WalkSpeed = valorMejora(jugador, "Velocidad")
	humanoide.JumpPower = valorMejora(jugador, "Salto")
	ponerEstela(personaje, valorMejora(jugador, "Estela") == 1)
end

---------------------------------------------------------------------------
-- Jugadores
---------------------------------------------------------------------------

local yaGanado: { [Player]: boolean } = {}

local function alAparecer(jugador: Player, personaje: Model)
	local raiz = personaje:WaitForChild("HumanoidRootPart", 10)
	if not raiz then
		return
	end
	aplicarMejoras(jugador)

	local fase = stat(jugador, "Fase")
	local indice = fase and fase.Value or 1
	local cp = checkpoints[indice] or checkpoints[1]
	task.wait() -- dejar que el personaje termine de cargar
	personaje:PivotTo(CFrame.new(cp.Position + Vector3.new(0, 4, 0)) * CFrame.Angles(0, math.pi, 0))
end

local function alEntrar(jugador: Player)
	Datos.cargar(jugador)
	yaGanado[jugador] = (stat(jugador, "Fase") :: IntValue).Value >= INDICE_META

	jugador.CharacterAdded:Connect(function(personaje)
		alAparecer(jugador, personaje)
	end)
	if jugador.Character then
		task.spawn(alAparecer, jugador, jugador.Character)
	end

	for _, objeto in Config.TIENDA do
		jugador:GetAttributeChangedSignal("Nivel_" .. objeto.id):Connect(function()
			aplicarMejoras(jugador)
		end)
	end
end

Players.PlayerAdded:Connect(alEntrar)
for _, jugador in Players:GetPlayers() do
	task.spawn(alEntrar, jugador)
end

Players.PlayerRemoving:Connect(function(jugador)
	Datos.salir(jugador)
	yaGanado[jugador] = nil
end)

Datos.iniciar(Players)

---------------------------------------------------------------------------
-- Checkpoints y meta
---------------------------------------------------------------------------

local function ganar(jugador: Player)
	if yaGanado[jugador] then
		return
	end
	yaGanado[jugador] = true
	local monedas = stat(jugador, "Monedas")
	local victorias = stat(jugador, "Victorias")
	if monedas then
		monedas.Value += Config.PREMIO_META
	end
	if victorias then
		victorias.Value += 1
	end
	avisar(jugador, "🏆 ¡HAS ESCAPADO DEL VOLCÁN! +" .. Config.PREMIO_META .. " monedas", "victoria")
	for _, otro in Players:GetPlayers() do
		if otro ~= jugador then
			avisar(otro, "🏆 " .. jugador.DisplayName .. " ha llegado a la meta", "info")
		end
	end
	task.spawn(Datos.guardar, jugador)
end

for _, cp in checkpoints do
	local indice = cp:GetAttribute("Indice")
	cp.Touched:Connect(function(parte)
		local jugador = jugadorDesdeParte(parte)
		if not jugador then
			return
		end
		local fase = stat(jugador, "Fase")
		if not fase then
			return
		end
		-- Solo se puede avanzar (y como mucho saltarse un checkpoint)
		if indice > fase.Value and indice <= fase.Value + 2 then
			fase.Value = indice
			if indice == INDICE_META then
				ganar(jugador)
			else
				avisar(jugador, "✅ Fase " .. indice .. " / " .. Config.NUM_FASES, "checkpoint")
			end
		end
	end)
end

VolverInicio.OnServerEvent:Connect(function(jugador)
	local fase = stat(jugador, "Fase")
	if fase then
		fase.Value = 1
	end
	yaGanado[jugador] = false
	jugador:LoadCharacter()
end)

---------------------------------------------------------------------------
-- Lava: mata al tocarla
---------------------------------------------------------------------------

local function conectarLava(parte: BasePart)
	parte.Touched:Connect(function(otra)
		local _, humanoide = jugadorDesdeParte(otra)
		if humanoide then
			humanoide.Health = 0
		end
	end)
end

for _, parte in CollectionService:GetTagged("Lava") do
	conectarLava(parte)
end
CollectionService:GetInstanceAddedSignal("Lava"):Connect(conectarLava)

---------------------------------------------------------------------------
-- Monedas: cada jugador puede coger cada moneda una vez cada X segundos
---------------------------------------------------------------------------

local cogidas: { [Player]: { [BasePart]: number } } = {}

Players.PlayerRemoving:Connect(function(jugador)
	cogidas[jugador] = nil
end)

for _, m in CollectionService:GetTagged("Moneda") do
	m.Touched:Connect(function(parte)
		local jugador = jugadorDesdeParte(parte)
		if not jugador then
			return
		end
		local registro = cogidas[jugador]
		if not registro then
			registro = {}
			cogidas[jugador] = registro
		end
		local ahora = os.clock()
		if registro[m] and ahora - registro[m] < Config.REAPARICION_MONEDA then
			return
		end
		registro[m] = ahora
		local monedas = stat(jugador, "Monedas")
		if monedas then
			monedas.Value += Config.VALOR_MONEDA
		end
		MonedaCogida:FireClient(jugador, m)
	end)
end

---------------------------------------------------------------------------
-- Plataformas frágiles
---------------------------------------------------------------------------

for _, p in CollectionService:GetTagged("Fragil") do
	local colorOriginal = p.Color
	local ocupada = false
	p.Touched:Connect(function(parte)
		if ocupada or not jugadorDesdeParte(parte) then
			return
		end
		ocupada = true
		-- Parpadea, desaparece y vuelve
		for _ = 1, 3 do
			p.Color = Color3.fromRGB(255, 255, 255)
			task.wait(0.08)
			p.Color = colorOriginal
			task.wait(0.08)
		end
		TweenService:Create(p, TweenInfo.new(0.2), { Transparency = 0.85 }):Play()
		p.CanCollide = false
		task.wait(2.5)
		p.CanCollide = true
		TweenService:Create(p, TweenInfo.new(0.3), { Transparency = 0 }):Play()
		task.wait(0.3)
		ocupada = false
	end)
end

---------------------------------------------------------------------------
-- Tienda
---------------------------------------------------------------------------

Comprar.OnServerInvoke = function(jugador: Player, id: any)
	if type(id) ~= "string" then
		return false, "Objeto no válido"
	end
	local objeto = Config.objetoTienda(id)
	if not objeto then
		return false, "Objeto no válido"
	end
	local atributo = "Nivel_" .. id
	local nivel = jugador:GetAttribute(atributo) or 0
	local precio = objeto.precios[nivel + 1]
	if not precio then
		return false, "Ya tienes el nivel máximo"
	end
	local monedas = stat(jugador, "Monedas")
	if not monedas or monedas.Value < precio then
		return false, "Te faltan monedas"
	end
	monedas.Value -= precio
	jugador:SetAttribute(atributo, nivel + 1)
	return true, "¡Has comprado " .. objeto.nombre .. "!"
end

---------------------------------------------------------------------------
-- Animación de plataformas móviles y barras giratorias
---------------------------------------------------------------------------

local parametrosSolape = OverlapParams.new()
parametrosSolape.FilterType = Enum.RaycastFilterType.Include

RunService.Heartbeat:Connect(function()
	local t = os.clock()

	for _, m in MapBuilder.moviles do
		m.alinPos.Position = m.centro + Vector3.new(math.sin(t * m.velocidad + m.fase) * m.amplitud, 0, 0)
	end

	-- Personajes vivos para comprobar contacto con las barras
	local personajes = {}
	for _, jugador in Players:GetPlayers() do
		if jugador.Character then
			table.insert(personajes, jugador.Character)
		end
	end
	parametrosSolape.FilterDescendantsInstances = personajes

	for _, g in MapBuilder.giratorios do
		local angulo = t * g.velocidad
		for _, b in g.barras do
			b.parte.CFrame = CFrame.new(g.centro) * CFrame.Angles(0, angulo + b.desfase, 0)
			if #personajes > 0 then
				-- Touched no siempre salta si la barra se mueve por CFrame,
				-- así que comprobamos el solape a mano.
				for _, tocada in workspace:GetPartsInPart(b.parte, parametrosSolape) do
					local _, humanoide = jugadorDesdeParte(tocada)
					if humanoide then
						humanoide.Health = 0
					end
				end
			end
		end
	end
end)

print("[Escapa del Volcán] Servidor listo con " .. Config.NUM_FASES .. " fases")
