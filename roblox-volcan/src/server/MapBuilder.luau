-- Construye todo el mapa por código al arrancar el servidor:
-- salida, fases con obstáculos, checkpoints, monedas, lava y meta.
-- Así el juego no depende de ningún modelo hecho a mano en Studio.

local CollectionService = game:GetService("CollectionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")

local Config = require(ReplicatedStorage.Shared.Config)
local C = Config.COLORES

local MapBuilder = {}

-- Listas que el servidor anima cada frame (ver Main.server.luau)
MapBuilder.moviles = {}
MapBuilder.giratorios = {}

---------------------------------------------------------------------------
-- Utilidades
---------------------------------------------------------------------------

local function crearParte(props, padre: Instance, clase: string?)
	local p = Instance.new(clase or "Part")
	p.Anchored = true
	p.TopSurface = Enum.SurfaceType.Smooth
	p.BottomSurface = Enum.SurfaceType.Smooth
	p.Material = Enum.Material.Basalt
	p.Color = C.roca
	for clave, valor in props do
		p[clave] = valor
	end
	p.Parent = padre
	return p
end

-- Crea un bloque cuya cara superior queda centrada en `top`.
local function plataforma(padre: Instance, top: Vector3, tam: Vector3, props: { [string]: any }?)
	local datos = props or {}
	datos.Size = tam
	datos.Position = top - Vector3.new(0, tam.Y / 2, 0)
	return crearParte(datos, padre)
end

-- Bloque de lava: mata al tocarlo.
local function lava(padre: Instance, top: Vector3, tam: Vector3)
	local p = plataforma(padre, top, tam, {
		Name = "Lava",
		Material = Enum.Material.Neon,
		Color = C.lava,
	})
	CollectionService:AddTag(p, "Lava")
	return p
end

local function moneda(padre: Instance, posicion: Vector3)
	local m = crearParte({
		Name = "Moneda",
		Shape = Enum.PartType.Cylinder,
		Size = Vector3.new(0.5, 3, 3),
		CFrame = CFrame.new(posicion) * CFrame.Angles(0, math.rad(90), 0),
		Material = Enum.Material.Neon,
		Color = C.oro,
		CanCollide = false,
		CastShadow = false,
	}, padre)
	CollectionService:AddTag(m, "Moneda")
	return m
end

local function cartel(adornado: BasePart, texto: string, color: Color3, altura: number, tamano: number?)
	local gui = Instance.new("BillboardGui")
	gui.Name = "Cartel"
	gui.Size = UDim2.fromScale(tamano or 8, (tamano or 8) / 4)
	gui.StudsOffset = Vector3.new(0, altura, 0)
	gui.AlwaysOnTop = false
	gui.MaxDistance = 150
	gui.Adornee = adornado

	local etiqueta = Instance.new("TextLabel")
	etiqueta.Size = UDim2.fromScale(1, 1)
	etiqueta.BackgroundTransparency = 1
	etiqueta.Text = texto
	etiqueta.TextScaled = true
	etiqueta.Font = Enum.Font.FredokaOne
	etiqueta.TextColor3 = color
	etiqueta.Parent = gui

	local borde = Instance.new("UIStroke")
	borde.Thickness = 3
	borde.Color = Color3.new(0, 0, 0)
	borde.Parent = etiqueta

	gui.Parent = adornado
	return gui
end

---------------------------------------------------------------------------
-- Tipos de fase. Cada función recibe:
--   padre: el Model de la fase
--   s:     punto (centro del borde delantero, a ras de suelo) del checkpoint anterior
--   d:     dificultad de 0 (fácil) a 1 (difícil)
--   ctx:   { indice = número de fase }
-- y devuelve el punto donde empieza el siguiente checkpoint.
---------------------------------------------------------------------------

-- 1) Saltos entre bloques en zigzag
local function saltos(padre, s: Vector3, d: number)
	local n = 6
	local hueco = 2.5 + 3 * d
	local tam = 5 - d
	local z, y = s.Z, s.Y
	for i = 1, n do
		z += hueco + tam / 2
		y += 0.8
		local x = s.X + ((i % 2 == 0) and 2.5 or -2.5)
		plataforma(padre, Vector3.new(x, y, z), Vector3.new(tam, 1, tam), { Color = C.rocaClara })
		if i == 3 or i == 6 then
			moneda(padre, Vector3.new(x, y + 3, z))
		end
		z += tam / 2
	end
	return Vector3.new(s.X, y, z + hueco)
end

-- 2) Piedras sobre un río de lava
local function caminoLava(padre, s: Vector3, d: number)
	local n = 7
	local hueco = 2 + 2.5 * d
	local tam = 3.5 - 0.5 * d
	local total = n * (hueco + tam) + hueco
	lava(padre, Vector3.new(s.X, s.Y - 1.5, s.Z + total / 2), Vector3.new(16, 1, total))
	local z = s.Z
	for i = 1, n do
		z += hueco + tam / 2
		local x = s.X + math.sin(i * 1.3) * 3.5
		plataforma(padre, Vector3.new(x, s.Y, z), Vector3.new(tam, 4, tam), { Color = C.rocaClara })
		if i == 4 then
			moneda(padre, Vector3.new(x, s.Y + 3, z))
		end
		z += tam / 2
	end
	return Vector3.new(s.X, s.Y, z + hueco)
end

-- 3) Plataformas frágiles que se caen al pisarlas
local function fragiles(padre, s: Vector3, d: number)
	local n = 6
	local hueco = 2.5 + 2 * d
	local tam = 5
	local z = s.Z
	for i = 1, n do
		z += hueco + tam / 2
		local x = s.X + math.cos(i * 1.7) * 3
		local p = plataforma(padre, Vector3.new(x, s.Y, z), Vector3.new(tam, 1, tam), {
			Name = "Fragil",
			Color = C.fragil,
			Material = Enum.Material.Sandstone,
		})
		CollectionService:AddTag(p, "Fragil")
		if i == 3 then
			moneda(padre, Vector3.new(x, s.Y + 3, z))
		end
		z += tam / 2
	end
	return Vector3.new(s.X, s.Y, z + hueco)
end

-- 4) Vigas estrechas con dos giros
local function viga(padre, s: Vector3, d: number, ctx)
	local ancho = 2 - d
	local lado = (ctx.indice % 2 == 0) and 1 or -1
	local y = s.Y
	local props = { Color = Color3.fromRGB(110, 70, 40), Material = Enum.Material.WoodPlanks }

	plataforma(padre, Vector3.new(s.X, y, s.Z + 7), Vector3.new(ancho, 1, 14), table.clone(props))
	local pz = s.Z + 14 + 1.5
	plataforma(padre, Vector3.new(s.X, y, pz), Vector3.new(3, 1, 3))
	plataforma(padre, Vector3.new(s.X + lado * 6.5, y, pz), Vector3.new(10, 1, ancho), table.clone(props))
	local px = s.X + lado * 13
	plataforma(padre, Vector3.new(px, y, pz), Vector3.new(3, 1, 3))
	moneda(padre, Vector3.new(px, y + 3, pz))
	plataforma(padre, Vector3.new(px, y, pz + 1.5 + 7), Vector3.new(ancho, 1, 14), table.clone(props))
	return Vector3.new(px, y, pz + 1.5 + 14)
end

-- 5) Cinta transportadora que te empuja hacia atrás, con barras de lava
local function cinta(padre, s: Vector3, d: number)
	local largo = 34
	local velocidad = 6 + 6 * d
	local c = plataforma(padre, Vector3.new(s.X, s.Y, s.Z + 1 + largo / 2), Vector3.new(8, 1, largo), {
		Name = "Cinta",
		Color = C.cinta,
		Material = Enum.Material.DiamondPlate,
	})
	c.AssemblyLinearVelocity = Vector3.new(0, 0, -velocidad)

	-- Flechas que indican el sentido de la cinta
	for i = 1, 4 do
		plataforma(padre, Vector3.new(s.X, s.Y + 0.05, s.Z + 1 + i * largo / 5), Vector3.new(4, 0.1, 0.4), {
			Material = Enum.Material.Neon,
			Color = Color3.fromRGB(255, 230, 0),
			CanCollide = false,
		})
	end

	for i = 1, 3 do
		lava(padre, Vector3.new(s.X, s.Y + 1, s.Z + 1 + i * largo / 4), Vector3.new(8, 1, 1))
	end
	moneda(padre, Vector3.new(s.X, s.Y + 4, s.Z + 1 + largo * 0.375))
	return Vector3.new(s.X, s.Y, s.Z + 2 + largo)
end

-- 6) Plataformas que se mueven de lado a lado
local function moviles(padre, s: Vector3, d: number)
	local n = 3
	local tam = 7
	local amplitud = 7 + 3 * d
	local velocidad = 0.9 + 1.1 * d
	local z = s.Z
	for i = 1, n do
		z += 3 + tam / 2
		local p = plataforma(padre, Vector3.new(s.X, s.Y, z), Vector3.new(tam, 1, tam), {
			Name = "PlataformaMovil",
			Color = C.movil,
			Material = Enum.Material.Metal,
			Anchored = false,
		})
		local anclaje = Instance.new("Attachment")
		anclaje.Parent = p

		local alinPos = Instance.new("AlignPosition")
		alinPos.Mode = Enum.PositionAlignmentMode.OneAttachment
		alinPos.Attachment0 = anclaje
		alinPos.Position = p.Position
		alinPos.MaxForce = math.huge
		alinPos.MaxVelocity = math.huge
		alinPos.Responsiveness = 40
		alinPos.Parent = p

		local alinRot = Instance.new("AlignOrientation")
		alinRot.Mode = Enum.OrientationAlignmentMode.OneAttachment
		alinRot.Attachment0 = anclaje
		alinRot.RigidityEnabled = true
		alinRot.CFrame = CFrame.new()
		alinRot.Parent = p

		table.insert(MapBuilder.moviles, {
			parte = p,
			alinPos = alinPos,
			centro = p.Position,
			amplitud = amplitud,
			velocidad = velocidad,
			fase = i * 1.6,
		})
		if i == 2 then
			moneda(padre, Vector3.new(s.X, s.Y + 3, z))
		end
		z += tam / 2
	end
	return Vector3.new(s.X, s.Y, z + 3)
end

-- 7) Pasillo con muros de lava: hay que encontrar el hueco
local function laberinto(padre, s: Vector3, d: number)
	local largo = 36
	local ancho = 14
	local huecoMuro = 4.5 - 1.5 * d
	plataforma(padre, Vector3.new(s.X, s.Y, s.Z + largo / 2), Vector3.new(ancho, 1, largo), { Color = C.rocaClara })
	local muros = 4
	for i = 1, muros do
		local z = s.Z + i * largo / (muros + 1)
		-- Posición del hueco: alterna a izquierda y derecha
		local hx = s.X + ((i % 2 == 0) and 1 or -1) * (ancho / 2 - huecoMuro / 2 - 0.5)
		local izqAncho = (hx - huecoMuro / 2) - (s.X - ancho / 2)
		local derAncho = (s.X + ancho / 2) - (hx + huecoMuro / 2)
		if izqAncho > 0.1 then
			lava(padre, Vector3.new(s.X - ancho / 2 + izqAncho / 2, s.Y + 10, z), Vector3.new(izqAncho, 10, 1))
		end
		if derAncho > 0.1 then
			lava(padre, Vector3.new(s.X + ancho / 2 - derAncho / 2, s.Y + 10, z), Vector3.new(derAncho, 10, 1))
		end
		if i == 2 then
			moneda(padre, Vector3.new(hx, s.Y + 3, z))
		end
	end
	return Vector3.new(s.X, s.Y, s.Z + largo)
end

-- 8) Disco con una barra de lava giratoria (dos en cruz si es difícil)
local function giratorio(padre, s: Vector3, d: number)
	local radio = 14
	local centro = Vector3.new(s.X, s.Y, s.Z + 1 + radio)
	crearParte({
		Name = "Disco",
		Shape = Enum.PartType.Cylinder,
		Size = Vector3.new(1, radio * 2, radio * 2),
		CFrame = CFrame.new(centro - Vector3.new(0, 0.5, 0)) * CFrame.Angles(0, 0, math.rad(90)),
		Color = C.rocaClara,
	}, padre)
	crearParte({
		Name = "Eje",
		Shape = Enum.PartType.Cylinder,
		Size = Vector3.new(4, 2.5, 2.5),
		CFrame = CFrame.new(centro + Vector3.new(0, 2, 0)) * CFrame.Angles(0, 0, math.rad(90)),
		Color = C.roca,
		Material = Enum.Material.Metal,
	}, padre)

	local alturaBarra = centro + Vector3.new(0, 1.5, 0)
	local barras = {}
	local numBarras = d > 0.5 and 2 or 1
	for b = 1, numBarras do
		local barra = crearParte({
			Name = "BarraLava",
			Size = Vector3.new(radio * 2 - 1, 1, 1),
			CFrame = CFrame.new(alturaBarra) * CFrame.Angles(0, (b - 1) * math.pi / 2, 0),
			Material = Enum.Material.Neon,
			Color = C.lava,
			CanCollide = false,
		}, padre)
		CollectionService:AddTag(barra, "Lava")
		table.insert(barras, { parte = barra, desfase = (b - 1) * math.pi / 2 })
	end
	table.insert(MapBuilder.giratorios, {
		barras = barras,
		centro = alturaBarra,
		velocidad = 1.2 + 1.4 * d,
	})
	moneda(padre, centro + Vector3.new(radio * 0.6, 3.5, 0))
	return Vector3.new(s.X, s.Y, s.Z + 2 + radio * 2)
end

-- 9) Trampolín que te lanza a una plataforma alta
local function trampolin(padre, s: Vector3, d: number)
	local z = s.Z + 2 + 3
	local t = plataforma(padre, Vector3.new(s.X, s.Y, z), Vector3.new(6, 1, 6), {
		Name = "Trampolin",
		Color = C.trampolin,
		Material = Enum.Material.Neon,
	})
	CollectionService:AddTag(t, "Trampolin")
	-- Muelle decorativo bajo el trampolín
	plataforma(padre, Vector3.new(s.X, s.Y - 1, z), Vector3.new(4, 3, 4), {
		Color = Color3.fromRGB(150, 150, 160),
		Material = Enum.Material.Metal,
	})

	local altura = 12 + 4 * d
	local zDestino = z + 3 + 6 + 5
	plataforma(padre, Vector3.new(s.X, s.Y + altura, zDestino), Vector3.new(12, 1, 10), { Color = C.rocaClara })
	moneda(padre, Vector3.new(s.X, s.Y + altura / 2 + 5, (z + zDestino) / 2))
	return Vector3.new(s.X, s.Y + altura, zDestino + 5)
end

local ORDEN = { saltos, caminoLava, fragiles, viga, cinta, moviles, laberinto, giratorio, trampolin }

---------------------------------------------------------------------------
-- Checkpoints, salida y meta
---------------------------------------------------------------------------

local function checkpoint(padre: Instance, inicio: Vector3, indice: number, esMeta: boolean)
	local esSalida = indice == 1
	local tam = (esSalida or esMeta) and 24 or 12
	local centro = inicio + Vector3.new(0, 0, tam / 2)

	local props = {
		Name = esMeta and "Meta" or (esSalida and "Salida" or ("Checkpoint" .. indice)),
		Size = Vector3.new(tam, 1, tam),
		Position = centro - Vector3.new(0, 0.5, 0),
		Color = esMeta and C.oro or C.checkpoint,
		Material = esMeta and Enum.Material.Neon or Enum.Material.Slate,
	}

	local p
	if esSalida then
		p = crearParte(props, padre, "SpawnLocation")
		p.Neutral = true
		p.Duration = 0
		p.Color = C.checkpointHecho
		local decal = p:FindFirstChildOfClass("Decal")
		if decal then
			decal:Destroy()
		end
	else
		p = crearParte(props, padre)
	end
	p:SetAttribute("Indice", indice)
	p:SetAttribute("EsMeta", esMeta)
	CollectionService:AddTag(p, "Checkpoint")

	-- Poste con bandera
	local poste = plataforma(padre, centro + Vector3.new(tam / 2 - 1, 8, tam / 2 - 1), Vector3.new(0.6, 8, 0.6), {
		Name = "Poste",
		Color = Color3.fromRGB(220, 220, 220),
		Material = Enum.Material.Metal,
	})
	local bandera = crearParte({
		Name = "Bandera",
		Size = Vector3.new(0.2, 2, 3),
		Position = poste.Position + Vector3.new(0, 3, -1.8),
		Material = Enum.Material.Neon,
		Color = esMeta and C.oro or C.lava,
		CanCollide = false,
	}, padre)
	bandera:SetAttribute("BanderaDe", indice)

	if esMeta then
		cartel(p, "🏆 META 🏆", C.oro, 10, 14)
		-- Trofeo
		local base = plataforma(padre, centro + Vector3.new(0, 2, 0), Vector3.new(4, 2, 4), {
			Color = C.roca,
			Material = Enum.Material.Marble,
		})
		crearParte({
			Name = "Trofeo",
			Shape = Enum.PartType.Ball,
			Size = Vector3.new(4, 4, 4),
			Position = base.Position + Vector3.new(0, 3, 0),
			Material = Enum.Material.Neon,
			Color = C.oro,
		}, padre)
	elseif esSalida then
		cartel(p, Config.NOMBRE_JUEGO, Color3.fromRGB(255, 140, 0), 14, 20)
		cartel(poste, "¡Llega a la meta sin tocar la lava!", Color3.new(1, 1, 1), 6, 14)
	else
		cartel(poste, "FASE " .. indice, Color3.new(1, 1, 1), 6, 6)
	end

	return p, inicio + Vector3.new(0, 0, tam)
end

---------------------------------------------------------------------------
-- Decoración
---------------------------------------------------------------------------

local function decorar(padre: Instance, zMin: number, zMax: number, yBase: number)
	local rng = Random.new(2026)
	local decor = Instance.new("Folder")
	decor.Name = "Decoracion"
	decor.Parent = padre

	-- Mar de lava enorme bajo todo el mapa
	local mar = crearParte({
		Name = "MarDeLava",
		Size = Vector3.new(2048, 4, 2048),
		Position = Vector3.new(0, yBase - 40, (zMin + zMax) / 2),
		Material = Enum.Material.CrackedLava,
		Color = C.lava,
	}, decor)
	CollectionService:AddTag(mar, "Lava")

	local chispas = Instance.new("ParticleEmitter")
	chispas.Rate = 60
	chispas.Lifetime = NumberRange.new(3, 6)
	chispas.Speed = NumberRange.new(6, 14)
	chispas.SpreadAngle = Vector2.new(20, 20)
	chispas.LightEmission = 1
	chispas.Size = NumberSequence.new({
		NumberSequenceKeypoint.new(0, 0.6),
		NumberSequenceKeypoint.new(1, 0),
	})
	chispas.Color = ColorSequence.new(Color3.fromRGB(255, 200, 60), Color3.fromRGB(255, 60, 0))
	chispas.EmissionDirection = Enum.NormalId.Top
	chispas.Parent = mar

	-- Pilares de roca volcánica a ambos lados del recorrido
	local z = zMin - 40
	while z < zMax + 40 do
		for _, lado in { -1, 1 } do
			local alto = rng:NextNumber(40, 140)
			local ancho = rng:NextNumber(14, 34)
			local x = lado * rng:NextNumber(70, 150)
			crearParte({
				Name = "Roca",
				Size = Vector3.new(ancho, alto, ancho * rng:NextNumber(0.7, 1.3)),
				CFrame = CFrame.new(x, yBase - 40 + alto / 2, z)
					* CFrame.Angles(rng:NextNumber(-0.15, 0.15), rng:NextNumber(0, math.pi), rng:NextNumber(-0.15, 0.15)),
				Color = (rng:NextNumber() > 0.5) and C.roca or C.rocaClara,
			}, decor)
		end
		z += rng:NextNumber(25, 45)
	end
end

---------------------------------------------------------------------------
-- Construcción principal
---------------------------------------------------------------------------

function MapBuilder.construir()
	local existente = workspace:FindFirstChild("Mapa")
	if existente then
		existente:Destroy()
	end
	-- Quitar la placa base y spawns por defecto si los hubiera
	for _, nombre in { "Baseplate", "SpawnLocation" } do
		local obj = workspace:FindFirstChild(nombre)
		if obj then
			obj:Destroy()
		end
	end

	local mapa = Instance.new("Folder")
	mapa.Name = "Mapa"

	local checkpoints = {}
	local cursor = Vector3.new(0, 20, 0)
	local yMin = cursor.Y

	for i = 1, Config.NUM_FASES do
		local cp, frente = checkpoint(mapa, cursor, i, false)
		checkpoints[i] = cp

		local modelo = Instance.new("Model")
		modelo.Name = string.format("Fase%02d", i)
		modelo.Parent = mapa

		local d = (i - 1) / math.max(Config.NUM_FASES - 1, 1)
		local tipo = ORDEN[(i - 1) % #ORDEN + 1]
		cursor = tipo(modelo, frente, d, { indice = i })

		-- Lámina de lava bajo cada fase: si te caes, mueres rápido
		local cf, tam = modelo:GetBoundingBox()
		local suelo = cf.Position.Y - tam.Y / 2 - 10
		yMin = math.min(yMin, suelo)
		lava(mapa, Vector3.new(cf.Position.X, suelo, cf.Position.Z), Vector3.new(tam.X + 40, 1, tam.Z + 16))
	end

	local meta = checkpoint(mapa, cursor, Config.NUM_FASES + 1, true)
	checkpoints[Config.NUM_FASES + 1] = meta

	decorar(mapa, 0, cursor.Z + 24, yMin)

	mapa.Parent = workspace

	-- El servidor controla las plataformas móviles para que todos las vean igual
	for _, m in MapBuilder.moviles do
		m.parte:SetNetworkOwner(nil)
	end

	return {
		checkpoints = checkpoints,
		meta = meta,
	}
end

return MapBuilder
