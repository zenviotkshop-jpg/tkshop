-- Interfaz del jugador: marcador, tienda, avisos y botón de volver al inicio.

local Players = game:GetService("Players")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")

local Config = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Aviso: RemoteEvent = Remotes:WaitForChild("Aviso")
local VolverInicio: RemoteEvent = Remotes:WaitForChild("VolverInicio")
local Comprar: RemoteFunction = Remotes:WaitForChild("Comprar")

local jugador = Players.LocalPlayer
local stats = jugador:WaitForChild("leaderstats")
local valorMonedas: IntValue = stats:WaitForChild("Monedas")
local valorFase: IntValue = stats:WaitForChild("Fase")

local FUENTE = Enum.Font.FredokaOne
local NARANJA = Color3.fromRGB(255, 120, 20)
local OSCURO = Color3.fromRGB(30, 22, 20)

---------------------------------------------------------------------------
-- Utilidades de UI
---------------------------------------------------------------------------

local function esquinas(obj: GuiObject, radio: number)
	local c = Instance.new("UICorner")
	c.CornerRadius = UDim.new(0, radio)
	c.Parent = obj
end

local function borde(obj: GuiObject, color: Color3, grosor: number)
	local s = Instance.new("UIStroke")
	s.Color = color
	s.Thickness = grosor
	s.ApplyStrokeMode = Enum.ApplyStrokeMode.Border
	s.Parent = obj
end

local function texto(padre: Instance, props): TextLabel
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Font = FUENTE
	t.TextColor3 = Color3.new(1, 1, 1)
	t.TextScaled = true
	for k, v in props do
		t[k] = v
	end
	t.Parent = padre
	return t
end

local function boton(padre: Instance, props): TextButton
	local b = Instance.new("TextButton")
	b.Font = FUENTE
	b.TextColor3 = Color3.new(1, 1, 1)
	b.TextScaled = true
	b.AutoButtonColor = true
	b.BackgroundColor3 = NARANJA
	for k, v in props do
		b[k] = v
	end
	esquinas(b, 10)
	borde(b, Color3.new(0, 0, 0), 2)
	local relleno = Instance.new("UIPadding")
	relleno.PaddingTop = UDim.new(0.15, 0)
	relleno.PaddingBottom = UDim.new(0.15, 0)
	relleno.Parent = b
	b.Parent = padre
	return b
end

---------------------------------------------------------------------------
-- Pantalla principal
---------------------------------------------------------------------------

local pantalla = Instance.new("ScreenGui")
pantalla.Name = "InterfazVolcan"
pantalla.ResetOnSpawn = false
pantalla.IgnoreGuiInset = false
pantalla.Parent = jugador:WaitForChild("PlayerGui")

-- Marcador superior
local marcador = Instance.new("Frame")
marcador.AnchorPoint = Vector2.new(0.5, 0)
marcador.Position = UDim2.new(0.5, 0, 0, 10)
marcador.Size = UDim2.fromOffset(360, 54)
marcador.BackgroundColor3 = OSCURO
marcador.BackgroundTransparency = 0.15
esquinas(marcador, 14)
borde(marcador, NARANJA, 3)
marcador.Parent = pantalla

local textoMonedas = texto(marcador, {
	Size = UDim2.new(0.5, -10, 0.7, 0),
	Position = UDim2.new(0, 10, 0.15, 0),
	TextColor3 = Config.COLORES.oro,
	Text = "",
})
local textoFase = texto(marcador, {
	Size = UDim2.new(0.5, -10, 0.7, 0),
	Position = UDim2.new(0.5, 0, 0.15, 0),
	Text = "",
})

-- Barra de progreso bajo el marcador
local barraFondo = Instance.new("Frame")
barraFondo.AnchorPoint = Vector2.new(0.5, 0)
barraFondo.Position = UDim2.new(0.5, 0, 0, 70)
barraFondo.Size = UDim2.fromOffset(360, 10)
barraFondo.BackgroundColor3 = OSCURO
esquinas(barraFondo, 5)
barraFondo.Parent = pantalla

local barraRelleno = Instance.new("Frame")
barraRelleno.Size = UDim2.fromScale(0, 1)
barraRelleno.BackgroundColor3 = NARANJA
esquinas(barraRelleno, 5)
barraRelleno.Parent = barraFondo

local function actualizarMarcador()
	textoMonedas.Text = "🪙 " .. valorMonedas.Value
	local fase = valorFase.Value
	if fase > Config.NUM_FASES then
		textoFase.Text = "🏆 ¡META!"
	else
		textoFase.Text = "🌋 Fase " .. fase .. "/" .. Config.NUM_FASES
	end
	local progreso = math.clamp((fase - 1) / Config.NUM_FASES, 0, 1)
	TweenService:Create(barraRelleno, TweenInfo.new(0.4), { Size = UDim2.fromScale(progreso, 1) }):Play()
end

local ultimoValorMonedas = valorMonedas.Value
valorMonedas.Changed:Connect(function(nuevo)
	actualizarMarcador()
	if nuevo > ultimoValorMonedas then
		-- Pequeño "salto" del texto al ganar monedas
		textoMonedas.Size = UDim2.new(0.5, -4, 0.85, 0)
		TweenService:Create(textoMonedas, TweenInfo.new(0.25, Enum.EasingStyle.Back), {
			Size = UDim2.new(0.5, -10, 0.7, 0),
		}):Play()
	end
	ultimoValorMonedas = nuevo
end)
valorFase.Changed:Connect(actualizarMarcador)
actualizarMarcador()

-- Botones laterales
local panelBotones = Instance.new("Frame")
panelBotones.AnchorPoint = Vector2.new(0, 0.5)
panelBotones.Position = UDim2.new(0, 12, 0.5, 0)
panelBotones.Size = UDim2.fromOffset(150, 120)
panelBotones.BackgroundTransparency = 1
panelBotones.Parent = pantalla

local lista = Instance.new("UIListLayout")
lista.Padding = UDim.new(0, 10)
lista.Parent = panelBotones

local botonTienda = boton(panelBotones, {
	Size = UDim2.fromOffset(150, 50),
	Text = "🛒 Tienda",
})
local botonInicio = boton(panelBotones, {
	Size = UDim2.fromOffset(150, 50),
	Text = "↩ Al inicio",
	BackgroundColor3 = Color3.fromRGB(90, 90, 100),
})

---------------------------------------------------------------------------
-- Avisos
---------------------------------------------------------------------------

local avisoActual = 0

local function mostrarAviso(mensaje: string, tipo: string?)
	avisoActual += 1
	local mio = avisoActual

	local existente = pantalla:FindFirstChild("Aviso")
	if existente then
		existente:Destroy()
	end

	local grande = tipo == "victoria"
	local etiqueta = texto(pantalla, {
		Name = "Aviso",
		AnchorPoint = Vector2.new(0.5, 0.5),
		Position = UDim2.fromScale(0.5, grande and 0.35 or 0.22),
		Size = grande and UDim2.fromOffset(700, 80) or UDim2.fromOffset(460, 44),
		Text = mensaje,
		TextColor3 = (tipo == "error" and Color3.fromRGB(255, 90, 90))
			or (tipo == "checkpoint" and Color3.fromRGB(120, 255, 140))
			or (grande and Config.COLORES.oro)
			or Color3.new(1, 1, 1),
		TextTransparency = 1,
	})
	local trazo = Instance.new("UIStroke")
	trazo.Thickness = 3
	trazo.Transparency = 1
	trazo.Parent = etiqueta

	local entrada = TweenInfo.new(0.25, Enum.EasingStyle.Back, Enum.EasingDirection.Out)
	TweenService:Create(etiqueta, entrada, { TextTransparency = 0 }):Play()
	TweenService:Create(trazo, entrada, { Transparency = 0 }):Play()

	task.delay(grande and 5 or 2.2, function()
		if mio ~= avisoActual or not etiqueta.Parent then
			return
		end
		local salida = TweenInfo.new(0.5)
		TweenService:Create(etiqueta, salida, { TextTransparency = 1 }):Play()
		TweenService:Create(trazo, salida, { Transparency = 1 }):Play()
		task.wait(0.5)
		etiqueta:Destroy()
	end)
end

Aviso.OnClientEvent:Connect(mostrarAviso)

---------------------------------------------------------------------------
-- Tienda
---------------------------------------------------------------------------

local tienda = Instance.new("Frame")
tienda.Name = "Tienda"
tienda.AnchorPoint = Vector2.new(0.5, 0.5)
tienda.Position = UDim2.fromScale(0.5, 0.55)
tienda.Size = UDim2.fromOffset(480, 90 + #Config.TIENDA * 90)
tienda.BackgroundColor3 = OSCURO
tienda.Visible = false
esquinas(tienda, 16)
borde(tienda, NARANJA, 4)
tienda.Parent = pantalla

texto(tienda, {
	Size = UDim2.new(1, -80, 0, 40),
	Position = UDim2.fromOffset(20, 15),
	Text = "🛒 TIENDA DEL VOLCÁN",
	TextXAlignment = Enum.TextXAlignment.Left,
	TextColor3 = NARANJA,
})

local cerrar = boton(tienda, {
	Size = UDim2.fromOffset(44, 44),
	Position = UDim2.new(1, -58, 0, 14),
	Text = "X",
	BackgroundColor3 = Color3.fromRGB(200, 50, 50),
})

local filas = {}

for i, objeto in Config.TIENDA do
	local fila = Instance.new("Frame")
	fila.Size = UDim2.new(1, -30, 0, 78)
	fila.Position = UDim2.fromOffset(15, 70 + (i - 1) * 90)
	fila.BackgroundColor3 = Color3.fromRGB(55, 42, 38)
	esquinas(fila, 12)
	fila.Parent = tienda

	texto(fila, {
		Size = UDim2.new(0.6, 0, 0.45, 0),
		Position = UDim2.fromScale(0.04, 0.08),
		Text = objeto.nombre,
		TextXAlignment = Enum.TextXAlignment.Left,
	})
	local detalle = texto(fila, {
		Size = UDim2.new(0.6, 0, 0.32, 0),
		Position = UDim2.fromScale(0.04, 0.58),
		Text = "",
		TextXAlignment = Enum.TextXAlignment.Left,
		TextColor3 = Color3.fromRGB(200, 190, 180),
	})
	local botonComprar = boton(fila, {
		AnchorPoint = Vector2.new(1, 0.5),
		Size = UDim2.new(0.32, 0, 0.7, 0),
		Position = UDim2.fromScale(0.96, 0.5),
		Text = "",
		BackgroundColor3 = Color3.fromRGB(60, 180, 80),
	})

	filas[objeto.id] = { objeto = objeto, detalle = detalle, boton = botonComprar }

	botonComprar.Activated:Connect(function()
		local ok, mensaje = Comprar:InvokeServer(objeto.id)
		mostrarAviso(mensaje, ok and "checkpoint" or "error")
	end)
end

local function actualizarTienda()
	for id, f in filas do
		local nivel = jugador:GetAttribute("Nivel_" .. id) or 0
		local maximo = #f.objeto.precios
		local precio = f.objeto.precios[nivel + 1]
		f.detalle.Text = f.objeto.descripcion .. " · Nivel " .. nivel .. "/" .. maximo
		if precio then
			f.boton.Text = "🪙 " .. precio
			local puede = valorMonedas.Value >= precio
			f.boton.BackgroundColor3 = puede and Color3.fromRGB(60, 180, 80) or Color3.fromRGB(110, 110, 110)
		else
			f.boton.Text = "MÁX"
			f.boton.BackgroundColor3 = Color3.fromRGB(200, 160, 40)
		end
	end
end

for _, objeto in Config.TIENDA do
	jugador:GetAttributeChangedSignal("Nivel_" .. objeto.id):Connect(actualizarTienda)
end
valorMonedas.Changed:Connect(actualizarTienda)
actualizarTienda()

botonTienda.Activated:Connect(function()
	tienda.Visible = not tienda.Visible
	if tienda.Visible then
		actualizarTienda()
	end
end)
cerrar.Activated:Connect(function()
	tienda.Visible = false
end)

---------------------------------------------------------------------------
-- Volver al inicio (con confirmación)
---------------------------------------------------------------------------

local confirmando = false
botonInicio.Activated:Connect(function()
	if not confirmando then
		confirmando = true
		botonInicio.Text = "¿Seguro?"
		botonInicio.BackgroundColor3 = Color3.fromRGB(200, 60, 60)
		task.delay(3, function()
			confirmando = false
			botonInicio.Text = "↩ Al inicio"
			botonInicio.BackgroundColor3 = Color3.fromRGB(90, 90, 100)
		end)
		return
	end
	confirmando = false
	botonInicio.Text = "↩ Al inicio"
	botonInicio.BackgroundColor3 = Color3.fromRGB(90, 90, 100)
	VolverInicio:FireServer()
end)
