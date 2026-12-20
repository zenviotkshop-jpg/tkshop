-- Efectos del lado del cliente: trampolines, monedas que giran,
-- checkpoints que se ponen verdes y confeti al ganar.

local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Aviso: RemoteEvent = Remotes:WaitForChild("Aviso")
local MonedaCogida: RemoteEvent = Remotes:WaitForChild("MonedaCogida")

local jugador = Players.LocalPlayer
local valorFase: IntValue = jugador:WaitForChild("leaderstats"):WaitForChild("Fase")

---------------------------------------------------------------------------
-- Trampolines: el personaje es del cliente, así que el impulso se aplica aquí
---------------------------------------------------------------------------

local ultimoSalto = 0

local function conectarTrampolin(parte: BasePart)
	local colorOriginal = parte.Color
	parte.Touched:Connect(function(otra)
		local personaje = jugador.Character
		if not personaje or not otra:IsDescendantOf(personaje) then
			return
		end
		local raiz = personaje:FindFirstChild("HumanoidRootPart") :: BasePart?
		local humanoide = personaje:FindFirstChildOfClass("Humanoid")
		if not raiz or not humanoide or humanoide.Health <= 0 then
			return
		end
		if os.clock() - ultimoSalto < 0.4 then
			return
		end
		ultimoSalto = os.clock()
		local v = raiz.AssemblyLinearVelocity
		raiz.AssemblyLinearVelocity = Vector3.new(v.X, Config.FUERZA_TRAMPOLIN, v.Z)

		parte.Color = Color3.new(1, 1, 1)
		TweenService:Create(parte, TweenInfo.new(0.4), { Color = colorOriginal }):Play()
	end)
end

for _, p in CollectionService:GetTagged("Trampolin") do
	conectarTrampolin(p)
end
CollectionService:GetInstanceAddedSignal("Trampolin"):Connect(conectarTrampolin)

---------------------------------------------------------------------------
-- Monedas: giran y se ocultan (solo para ti) cuando las coges
---------------------------------------------------------------------------

local monedas: { [BasePart]: CFrame } = {}

local function registrarMoneda(m: BasePart)
	monedas[m] = m.CFrame
end
for _, m in CollectionService:GetTagged("Moneda") do
	registrarMoneda(m)
end
CollectionService:GetInstanceAddedSignal("Moneda"):Connect(registrarMoneda)
CollectionService:GetInstanceRemovedSignal("Moneda"):Connect(function(m)
	monedas[m] = nil
end)

RunService.RenderStepped:Connect(function()
	local t = os.clock()
	for m, cfBase in monedas do
		-- Sube y baja un poco y gira sobre el eje vertical
		m.CFrame = CFrame.new(cfBase.Position + Vector3.new(0, math.sin(t * 2) * 0.3, 0)) * CFrame.Angles(0, t * 3, 0)
	end
end)

MonedaCogida.OnClientEvent:Connect(function(m: BasePart)
	if not m then
		return
	end
	m.Transparency = 1
	local brillo = Instance.new("Part")
	brillo.Anchored = true
	brillo.CanCollide = false
	brillo.CanTouch = false
	brillo.CanQuery = false
	brillo.Shape = Enum.PartType.Ball
	brillo.Material = Enum.Material.Neon
	brillo.Color = Config.COLORES.oro
	brillo.Size = Vector3.new(1, 1, 1)
	brillo.Position = m.Position
	brillo.Parent = workspace
	TweenService:Create(brillo, TweenInfo.new(0.35), { Size = Vector3.new(6, 6, 6), Transparency = 1 }):Play()
	task.delay(0.4, function()
		brillo:Destroy()
	end)
	task.delay(Config.REAPARICION_MONEDA, function()
		if m.Parent then
			m.Transparency = 0
		end
	end)
end)

---------------------------------------------------------------------------
-- Checkpoints superados en verde
---------------------------------------------------------------------------

local function pintarCheckpoints()
	local fase = valorFase.Value
	for _, cp in CollectionService:GetTagged("Checkpoint") do
		local indice = cp:GetAttribute("Indice")
		if indice and not cp:GetAttribute("EsMeta") then
			cp.Color = (indice <= fase) and Config.COLORES.checkpointHecho or Config.COLORES.checkpoint
		end
	end
end
valorFase.Changed:Connect(pintarCheckpoints)
CollectionService:GetInstanceAddedSignal("Checkpoint"):Connect(pintarCheckpoints)
pintarCheckpoints()

---------------------------------------------------------------------------
-- Confeti al ganar
---------------------------------------------------------------------------

local function confeti()
	local personaje = jugador.Character
	local raiz = personaje and personaje:FindFirstChild("HumanoidRootPart")
	if not raiz then
		return
	end
	local colores = {
		Color3.fromRGB(255, 80, 80),
		Color3.fromRGB(255, 200, 40),
		Color3.fromRGB(80, 220, 120),
		Color3.fromRGB(80, 160, 255),
		Color3.fromRGB(220, 100, 255),
	}
	local rng = Random.new()
	for _ = 1, 60 do
		local trozo = Instance.new("Part")
		trozo.Size = Vector3.new(0.6, 0.1, 0.9)
		trozo.Color = colores[rng:NextInteger(1, #colores)]
		trozo.Material = Enum.Material.Neon
		trozo.CanCollide = false
		trozo.CanTouch = false
		trozo.CanQuery = false
		trozo.CFrame = raiz.CFrame * CFrame.new(rng:NextNumber(-3, 3), 4, rng:NextNumber(-3, 3))
		trozo.AssemblyLinearVelocity = Vector3.new(rng:NextNumber(-20, 20), rng:NextNumber(40, 70), rng:NextNumber(-20, 20))
		trozo.AssemblyAngularVelocity = Vector3.new(rng:NextNumber(-10, 10), rng:NextNumber(-10, 10), rng:NextNumber(-10, 10))
		trozo.Parent = workspace
		task.delay(4, function()
			trozo:Destroy()
		end)
	end
end

Aviso.OnClientEvent:Connect(function(_, tipo)
	if tipo == "victoria" then
		confeti()
	end
end)
