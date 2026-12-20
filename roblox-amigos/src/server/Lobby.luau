-- Construye el escenario: un jardín de noche con una hoguera en el centro,
-- sofás para sentarse en círculo, guirnaldas de luces y un puesto por juego.

local Lighting = game:GetService("Lighting")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)

local Lobby = {}

local MADERA = Color3.fromRGB(120, 80, 50)
local MADERA_OSCURA = Color3.fromRGB(80, 52, 34)

local function parte(padre: Instance, props, clase: string?)
	local p = Instance.new(clase or "Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	for k, v in props do
		p[k] = v
	end
	p.Parent = padre
	return p
end

local function cartel(adornado: Instance, texto: string, color: Color3, altura: number, ancho: number, alto: number)
	local gui = Instance.new("BillboardGui")
	gui.Size = UDim2.fromScale(ancho, alto)
	gui.StudsOffset = Vector3.new(0, altura, 0)
	gui.MaxDistance = 200
	gui.LightInfluence = 0
	local t = Instance.new("TextLabel")
	t.Size = UDim2.fromScale(1, 1)
	t.BackgroundTransparency = 1
	t.Font = Enum.Font.FredokaOne
	t.TextScaled = true
	t.TextColor3 = color
	t.Text = texto
	t.Parent = gui
	local s = Instance.new("UIStroke")
	s.Thickness = 3
	s.Color = Color3.fromRGB(20, 10, 30)
	s.Parent = t
	gui.Parent = adornado
	return gui
end

local function luz(padre: Instance, color: Color3, rango: number, brillo: number)
	local l = Instance.new("PointLight")
	l.Color = color
	l.Range = rango
	l.Brightness = brillo
	l.Shadows = false
	l.Parent = padre
	return l
end

local function ambiente()
	Lighting.ClockTime = 20.6
	Lighting.Brightness = 1.5
	Lighting.Ambient = Color3.fromRGB(70, 60, 100)
	Lighting.OutdoorAmbient = Color3.fromRGB(90, 80, 130)
	Lighting.EnvironmentDiffuseScale = 0.5
	Lighting.EnvironmentSpecularScale = 0.5

	local atm = Lighting:FindFirstChildOfClass("Atmosphere") or Instance.new("Atmosphere")
	atm.Density = 0.3
	atm.Color = Color3.fromRGB(120, 100, 180)
	atm.Decay = Color3.fromRGB(60, 40, 110)
	atm.Haze = 1.2
	atm.Parent = Lighting

	local bloom = Lighting:FindFirstChildOfClass("BloomEffect") or Instance.new("BloomEffect")
	bloom.Intensity = 0.7
	bloom.Size = 28
	bloom.Threshold = 1.4
	bloom.Parent = Lighting
end

-- Sofá de tres plazas mirando hacia `mira`
local function sofa(padre: Instance, centro: Vector3, mira: Vector3, color: Color3)
	local base = CFrame.lookAt(centro, Vector3.new(mira.X, centro.Y, mira.Z))
	local modelo = Instance.new("Model")
	modelo.Name = "Sofa"
	modelo.Parent = padre

	parte(modelo, {
		Name = "Base",
		Size = Vector3.new(10, 1.6, 3.6),
		CFrame = base * CFrame.new(0, 0.8, 0),
		Color = color,
		Material = Enum.Material.Fabric,
	})
	parte(modelo, {
		Name = "Respaldo",
		Size = Vector3.new(10, 3.4, 1),
		CFrame = base * CFrame.new(0, 2.6, 1.6),
		Color = color,
		Material = Enum.Material.Fabric,
	})
	for _, lado in { -1, 1 } do
		parte(modelo, {
			Name = "Brazo",
			Size = Vector3.new(1, 2.6, 3.6),
			CFrame = base * CFrame.new(lado * 5.5, 1.3, 0),
			Color = color,
			Material = Enum.Material.Fabric,
		})
	end
	for i = -1, 1 do
		parte(modelo, {
			Name = "Asiento",
			Size = Vector3.new(2.8, 0.4, 2.6),
			CFrame = base * CFrame.new(i * 3.2, 1.8, -0.3),
			Color = color:Lerp(Color3.new(1, 1, 1), 0.15),
			Material = Enum.Material.Fabric,
		}, "Seat")
	end
end

local function hoguera(padre: Instance)
	local modelo = Instance.new("Model")
	modelo.Name = "Hoguera"
	modelo.Parent = padre

	-- Anillo de piedras
	for i = 1, 10 do
		local a = i / 10 * math.pi * 2
		parte(modelo, {
			Name = "Piedra",
			Size = Vector3.new(1.6, 1, 1.4),
			CFrame = CFrame.new(math.cos(a) * 3.4, 0.5, math.sin(a) * 3.4) * CFrame.Angles(0, -a, 0),
			Color = Color3.fromRGB(110, 110, 120),
			Material = Enum.Material.Slate,
		})
	end
	-- Troncos
	for i = 1, 3 do
		parte(modelo, {
			Name = "Tronco",
			Shape = Enum.PartType.Cylinder,
			Size = Vector3.new(4.5, 0.9, 0.9),
			CFrame = CFrame.new(0, 0.6, 0) * CFrame.Angles(0, i * math.pi / 3, math.rad(10)),
			Color = MADERA_OSCURA,
			Material = Enum.Material.Wood,
		})
	end
	local brasas = parte(modelo, {
		Name = "Brasas",
		Size = Vector3.new(2.5, 0.6, 2.5),
		Position = Vector3.new(0, 0.7, 0),
		Color = Color3.fromRGB(255, 120, 30),
		Material = Enum.Material.Neon,
		CanCollide = false,
	})
	local fuego = Instance.new("Fire")
	fuego.Size = 9
	fuego.Heat = 12
	fuego.Color = Color3.fromRGB(255, 140, 40)
	fuego.SecondaryColor = Color3.fromRGB(255, 60, 20)
	fuego.Parent = brasas
	luz(brasas, Color3.fromRGB(255, 150, 70), 40, 3)

	cartel(brasas, "🎉 " .. Config.NOMBRE_JUEGO .. " 🎉", Color3.fromRGB(255, 220, 120), 16, 30, 6)
	cartel(brasas, "Pulsa 🎮 Juegos para crear una sala o unirte a la de tus amigos", Color3.new(1, 1, 1), 11, 30, 2.5)
end

local function guirnaldas(padre: Instance, radio: number)
	local colores = {
		Color3.fromRGB(255, 220, 120),
		Color3.fromRGB(255, 120, 180),
		Color3.fromRGB(120, 200, 255),
		Color3.fromRGB(160, 255, 150),
	}
	local postes = 12
	local altura = 12
	for i = 1, postes do
		local a = i / postes * math.pi * 2
		local base = Vector3.new(math.cos(a) * radio, 0, math.sin(a) * radio)
		parte(padre, {
			Name = "Poste",
			Size = Vector3.new(0.6, altura, 0.6),
			Position = base + Vector3.new(0, altura / 2, 0),
			Color = MADERA_OSCURA,
			Material = Enum.Material.Wood,
		})
		-- Bombillas colgando hasta el siguiente poste (en curva)
		local a2 = (i + 1) / postes * math.pi * 2
		local siguiente = Vector3.new(math.cos(a2) * radio, 0, math.sin(a2) * radio)
		for b = 1, 6 do
			local t = b / 7
			local pos = base:Lerp(siguiente, t) + Vector3.new(0, altura - 0.4 - math.sin(t * math.pi) * 2, 0)
			local bombilla = parte(padre, {
				Name = "Bombilla",
				Shape = Enum.PartType.Ball,
				Size = Vector3.new(0.6, 0.6, 0.6),
				Position = pos,
				Color = colores[(b + i) % #colores + 1],
				Material = Enum.Material.Neon,
				CanCollide = false,
				CastShadow = false,
			})
			if b == 3 then
				luz(bombilla, bombilla.Color, 14, 1)
			end
		end
	end
end

local function puestos(padre: Instance, radio: number)
	for i, info in Config.JUEGOS do
		local a = (i - 0.5) / #Config.JUEGOS * math.pi * 2
		local pos = Vector3.new(math.cos(a) * radio, 0, math.sin(a) * radio)
		local base = CFrame.lookAt(pos, Vector3.new(0, 0, 0))

		local modelo = Instance.new("Model")
		modelo.Name = "Puesto_" .. info.id
		modelo.Parent = padre

		local mostrador = parte(modelo, {
			Name = "Mostrador",
			Size = Vector3.new(10, 3.5, 3),
			CFrame = base * CFrame.new(0, 1.75, 0),
			Color = info.color,
			Material = Enum.Material.SmoothPlastic,
		})
		for _, lado in { -1, 1 } do
			parte(modelo, {
				Name = "Columna",
				Size = Vector3.new(0.8, 10, 0.8),
				CFrame = base * CFrame.new(lado * 4.6, 5, 1),
				Color = Color3.fromRGB(240, 240, 240),
			})
		end
		local techo = parte(modelo, {
			Name = "Techo",
			Size = Vector3.new(11, 0.8, 4.5),
			CFrame = base * CFrame.new(0, 10.4, 0.5),
			Color = info.color,
			Material = Enum.Material.Neon,
		})
		luz(techo, info.color, 18, 1.5)
		cartel(techo, info.emoji .. " " .. info.nombre, Color3.new(1, 1, 1), 3.5, 16, 3)

		local prompt = Instance.new("ProximityPrompt")
		prompt.ActionText = "Jugar"
		prompt.ObjectText = info.nombre
		prompt.HoldDuration = 0
		prompt.MaxActivationDistance = 12
		prompt.RequiresLineOfSight = false
		prompt:SetAttribute("JuegoId", info.id)
		prompt.Parent = mostrador
	end
end

local function arboles(padre: Instance)
	local rng = Random.new(7)
	for _ = 1, 45 do
		local a = rng:NextNumber(0, math.pi * 2)
		local r = rng:NextNumber(70, 160)
		local x, z = math.cos(a) * r, math.sin(a) * r
		local alto = rng:NextNumber(10, 20)
		parte(padre, {
			Name = "Tronco",
			Size = Vector3.new(2, alto, 2),
			Position = Vector3.new(x, alto / 2, z),
			Color = MADERA_OSCURA,
			Material = Enum.Material.Wood,
		})
		local copa = rng:NextNumber(9, 15)
		parte(padre, {
			Name = "Copa",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(copa, copa, copa),
			Position = Vector3.new(x, alto + copa * 0.3, z),
			Color = Color3.fromRGB(40, rng:NextInteger(90, 130), 60),
			Material = Enum.Material.Grass,
		})
	end
end

function Lobby.construir()
	for _, nombre in { "Baseplate", "SpawnLocation", "Escenario" } do
		local viejo = workspace:FindFirstChild(nombre)
		if viejo then
			viejo:Destroy()
		end
	end
	ambiente()

	local escenario = Instance.new("Folder")
	escenario.Name = "Escenario"

	parte(escenario, {
		Name = "Cesped",
		Size = Vector3.new(400, 2, 400),
		Position = Vector3.new(0, -1, 0),
		Color = Color3.fromRGB(60, 120, 60),
		Material = Enum.Material.Grass,
	})
	parte(escenario, {
		Name = "Tarima",
		Shape = Enum.PartType.Cylinder,
		Size = Vector3.new(0.4, 64, 64),
		CFrame = CFrame.new(0, -0.15, 0) * CFrame.Angles(0, 0, math.rad(90)),
		Color = MADERA,
		Material = Enum.Material.WoodPlanks,
	})

	hoguera(escenario)

	local coloresSofa = {
		Color3.fromRGB(200, 80, 90),
		Color3.fromRGB(80, 120, 200),
		Color3.fromRGB(230, 170, 60),
		Color3.fromRGB(110, 180, 120),
		Color3.fromRGB(160, 100, 200),
		Color3.fromRGB(70, 180, 190),
	}
	for i, color in coloresSofa do
		local a = i / #coloresSofa * math.pi * 2
		sofa(escenario, Vector3.new(math.cos(a) * 15, 0, math.sin(a) * 15), Vector3.new(0, 0, 0), color)
	end

	guirnaldas(escenario, 30)
	puestos(escenario, 46)
	arboles(escenario)

	local spawn = parte(escenario, {
		Name = "Salida",
		Size = Vector3.new(8, 0.2, 8),
		Position = Vector3.new(0, 0.15, 24),
		Transparency = 1,
		CanCollide = false,
		Neutral = true,
		Duration = 0,
	}, "SpawnLocation")
	local decal = spawn:FindFirstChildOfClass("Decal")
	if decal then
		decal:Destroy()
	end

	escenario.Parent = workspace
end

return Lobby
