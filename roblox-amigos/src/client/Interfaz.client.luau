-- Interfaz de "Noche de Amigos".
-- Muestra el menú (juegos y salas abiertas) y dibuja la "vista" que manda el
-- servidor durante la partida: pregunta, opciones, resultados, ruleta, etc.

local Players = game:GetService("Players")
local ProximityPromptService = game:GetService("ProximityPromptService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local TweenService = game:GetService("TweenService")
local UserInputService = game:GetService("UserInputService")

local Config = require(ReplicatedStorage:WaitForChild("Shared"):WaitForChild("Config"))
local Remotes = ReplicatedStorage:WaitForChild("Remotes")
local Accion: RemoteEvent = Remotes:WaitForChild("Accion")
local Estado: RemoteEvent = Remotes:WaitForChild("Estado")
local ListaSalas: RemoteEvent = Remotes:WaitForChild("ListaSalas")
local Aviso: RemoteEvent = Remotes:WaitForChild("Aviso")

local jugador = Players.LocalPlayer

---------------------------------------------------------------------------
-- Estilo
---------------------------------------------------------------------------

local FUENTE_TITULO = Enum.Font.FredokaOne
local FUENTE = Enum.Font.GothamMedium
local FUENTE_NEGRITA = Enum.Font.GothamBold

local FONDO = Color3.fromRGB(28, 22, 44)
local TARJETA = Color3.fromRGB(46, 38, 70)
local TARJETA_CLARA = Color3.fromRGB(66, 56, 98)
local ACENTO = Color3.fromRGB(150, 110, 255)
local VERDE = Color3.fromRGB(60, 190, 100)
local TEXTO_SUAVE = Color3.fromRGB(200, 190, 225)
local BLANCO = Color3.new(1, 1, 1)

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
	return s
end

local function relleno(obj: GuiObject, px: number)
	local p = Instance.new("UIPadding")
	p.PaddingTop = UDim.new(0, px)
	p.PaddingBottom = UDim.new(0, px)
	p.PaddingLeft = UDim.new(0, px)
	p.PaddingRight = UDim.new(0, px)
	p.Parent = obj
end

local function lista(obj: GuiObject, separacion: number, horizontal: boolean?)
	local l = Instance.new("UIListLayout")
	l.Padding = UDim.new(0, separacion)
	l.SortOrder = Enum.SortOrder.LayoutOrder
	if horizontal then
		l.FillDirection = Enum.FillDirection.Horizontal
		l.HorizontalAlignment = Enum.HorizontalAlignment.Center
		l.VerticalAlignment = Enum.VerticalAlignment.Center
	end
	l.Parent = obj
	return l
end

local orden = 0
local function siguienteOrden()
	orden += 1
	return orden
end

-- Texto que crece hacia abajo según su contenido
local function etiqueta(padre: Instance, texto: string, tamano: number, color: Color3?, fuente: Enum.Font?): TextLabel
	local t = Instance.new("TextLabel")
	t.BackgroundTransparency = 1
	t.Size = UDim2.new(1, 0, 0, 0)
	t.AutomaticSize = Enum.AutomaticSize.Y
	t.TextWrapped = true
	t.RichText = false
	t.Text = texto
	t.TextSize = tamano
	t.Font = fuente or FUENTE
	t.TextColor3 = color or BLANCO
	t.LayoutOrder = siguienteOrden()
	t.Parent = padre
	return t
end

local function boton(padre: Instance, texto: string, color: Color3?, ancho: UDim?, alto: number?): TextButton
	local b = Instance.new("TextButton")
	b.Size = UDim2.new(ancho or UDim.new(0, 180), UDim.new(0, alto or 46))
	b.BackgroundColor3 = color or ACENTO
	b.Text = texto
	b.TextColor3 = BLANCO
	b.Font = FUENTE_NEGRITA
	b.TextSize = 17
	b.TextWrapped = true
	b.AutoButtonColor = true
	b.LayoutOrder = siguienteOrden()
	esquinas(b, 12)
	b.Parent = padre
	return b
end

local function marco(padre: Instance, color: Color3?, transparente: boolean?): Frame
	local f = Instance.new("Frame")
	f.Size = UDim2.new(1, 0, 0, 0)
	f.AutomaticSize = Enum.AutomaticSize.Y
	f.BackgroundColor3 = color or TARJETA
	f.BackgroundTransparency = transparente and 1 or 0
	f.LayoutOrder = siguienteOrden()
	f.Parent = padre
	return f
end

local function enviar(datos)
	Accion:FireServer(datos)
end

---------------------------------------------------------------------------
-- Estructura de la pantalla
---------------------------------------------------------------------------

local pantalla = Instance.new("ScreenGui")
pantalla.Name = "NocheDeAmigos"
pantalla.ResetOnSpawn = false
pantalla.ZIndexBehavior = Enum.ZIndexBehavior.Sibling
pantalla.Parent = jugador:WaitForChild("PlayerGui")

local botonAbrir = boton(pantalla, "🎮 Juegos", ACENTO, UDim.new(0, 150), 50)
botonAbrir.Position = UDim2.fromOffset(16, 16)
botonAbrir.TextSize = 20
borde(botonAbrir, BLANCO, 2)

local panel = Instance.new("Frame")
panel.Name = "Panel"
panel.AnchorPoint = Vector2.new(0.5, 0.5)
panel.Position = UDim2.fromScale(0.5, 0.52)
panel.Size = UDim2.fromScale(0.92, 0.84)
panel.BackgroundColor3 = FONDO
panel.BackgroundTransparency = 0.04
panel.Visible = false
esquinas(panel, 20)
borde(panel, ACENTO, 3)
panel.Parent = pantalla

local limite = Instance.new("UISizeConstraint")
limite.MaxSize = Vector2.new(660, 600)
limite.Parent = panel

-- Cabecera
local cabecera = Instance.new("Frame")
cabecera.Size = UDim2.new(1, 0, 0, 58)
cabecera.BackgroundTransparency = 1
cabecera.Parent = panel

local tituloPanel = Instance.new("TextLabel")
tituloPanel.BackgroundTransparency = 1
tituloPanel.Position = UDim2.fromOffset(20, 8)
tituloPanel.Size = UDim2.new(1, -190, 0, 42)
tituloPanel.Font = FUENTE_TITULO
tituloPanel.TextScaled = true
tituloPanel.TextXAlignment = Enum.TextXAlignment.Left
tituloPanel.TextColor3 = BLANCO
tituloPanel.Text = ""
tituloPanel.Parent = cabecera

local textoProgreso = Instance.new("TextLabel")
textoProgreso.BackgroundTransparency = 1
textoProgreso.AnchorPoint = Vector2.new(1, 0)
textoProgreso.Position = UDim2.new(1, -66, 0, 16)
textoProgreso.Size = UDim2.fromOffset(120, 26)
textoProgreso.Font = FUENTE_NEGRITA
textoProgreso.TextSize = 15
textoProgreso.TextColor3 = TEXTO_SUAVE
textoProgreso.TextXAlignment = Enum.TextXAlignment.Right
textoProgreso.Text = ""
textoProgreso.Parent = cabecera

local cerrar = boton(cabecera, "✕", Color3.fromRGB(200, 60, 80), UDim.new(0, 42), 42)
cerrar.AnchorPoint = Vector2.new(1, 0)
cerrar.Position = UDim2.new(1, -12, 0, 8)

-- Contenido desplazable
local contenido = Instance.new("ScrollingFrame")
contenido.Name = "Contenido"
contenido.Position = UDim2.fromOffset(0, 62)
contenido.Size = UDim2.new(1, 0, 1, -66)
contenido.BackgroundTransparency = 1
contenido.BorderSizePixel = 0
contenido.CanvasSize = UDim2.new()
contenido.AutomaticCanvasSize = Enum.AutomaticSize.Y
contenido.ScrollBarThickness = 6
contenido.ScrollBarImageColor3 = ACENTO
contenido.Parent = panel

local function abrir(visible: boolean)
	panel.Visible = visible
	botonAbrir.Text = visible and "✕ Cerrar" or "🎮 Juegos"
end

botonAbrir.Activated:Connect(function()
	abrir(not panel.Visible)
end)
cerrar.Activated:Connect(function()
	abrir(false)
end)

---------------------------------------------------------------------------
-- Avisos
---------------------------------------------------------------------------

local zonaAvisos = Instance.new("Frame")
zonaAvisos.AnchorPoint = Vector2.new(0.5, 0)
zonaAvisos.Position = UDim2.new(0.5, 0, 0, 14)
zonaAvisos.Size = UDim2.fromOffset(460, 200)
zonaAvisos.BackgroundTransparency = 1
zonaAvisos.Parent = pantalla
local listaAvisos = lista(zonaAvisos, 6)
listaAvisos.HorizontalAlignment = Enum.HorizontalAlignment.Center

local function mostrarAviso(texto: string)
	local caja = Instance.new("TextLabel")
	caja.Size = UDim2.new(0, 0, 0, 38)
	caja.AutomaticSize = Enum.AutomaticSize.X
	caja.BackgroundColor3 = FONDO
	caja.BackgroundTransparency = 0.1
	caja.TextColor3 = BLANCO
	caja.Font = FUENTE_NEGRITA
	caja.TextSize = 16
	caja.Text = texto
	caja.LayoutOrder = siguienteOrden()
	esquinas(caja, 12)
	relleno(caja, 10)
	borde(caja, ACENTO, 2)
	caja.Parent = zonaAvisos
	task.delay(3.5, function()
		TweenService:Create(caja, TweenInfo.new(0.4), { BackgroundTransparency = 1, TextTransparency = 1 }):Play()
		task.wait(0.4)
		caja:Destroy()
	end)
end

Aviso.OnClientEvent:Connect(mostrarAviso)

---------------------------------------------------------------------------
-- Estado recibido del servidor
---------------------------------------------------------------------------

local estado = {} -- { sala = ..., vista = ... }
local salasAbiertas = {}
local destacado: string? = nil -- juego resaltado al usar un puesto del escenario
local animado: { [string]: boolean } = {} -- animaciones ya mostradas (por clave)

---------------------------------------------------------------------------
-- Menú principal
---------------------------------------------------------------------------

local function dibujarMenu()
	tituloPanel.Text = "🎉 " .. Config.NOMBRE_JUEGO
	textoProgreso.Text = ""

	etiqueta(contenido, "Elige un juego y crea una sala. Tus amigos podrán unirse desde «Salas abiertas».", 16, TEXTO_SUAVE)

	for _, info in Config.JUEGOS do
		local tarjeta = marco(contenido, TARJETA)
		esquinas(tarjeta, 14)
		relleno(tarjeta, 12)
		if destacado == info.id then
			borde(tarjeta, info.color, 3)
		end

		local franja = Instance.new("Frame")
		franja.Size = UDim2.new(0, 6, 1, 0)
		franja.Position = UDim2.fromOffset(-12, 0)
		franja.BackgroundColor3 = info.color
		franja.BorderSizePixel = 0
		franja.Parent = tarjeta

		local textos = marco(tarjeta, nil, true)
		textos.Size = UDim2.new(1, -170, 0, 0)
		lista(textos, 4)
		etiqueta(textos, info.emoji .. "  " .. info.nombre, 20, BLANCO, FUENTE_TITULO).TextXAlignment = Enum.TextXAlignment.Left
		etiqueta(textos, info.descripcion, 14, TEXTO_SUAVE).TextXAlignment = Enum.TextXAlignment.Left
		etiqueta(textos, "👥 " .. info.min .. "–" .. info.max .. " jugadores", 13, info.color, FUENTE_NEGRITA).TextXAlignment =
			Enum.TextXAlignment.Left

		local crear = boton(tarjeta, "➕ Crear sala", info.color, UDim.new(0, 150), 46)
		crear.AnchorPoint = Vector2.new(1, 0.5)
		crear.Position = UDim2.new(1, 0, 0.5, 0)
		crear.Activated:Connect(function()
			enviar({ tipo = "crear", juego = info.id })
		end)
	end

	-- Pase VIP y compras guardadas
	local tienda = estado.tienda or {}
	local vip = marco(contenido, Color3.fromRGB(70, 52, 20))
	esquinas(vip, 14)
	relleno(vip, 12)
	borde(vip, Color3.fromRGB(255, 200, 60), 2)
	local textosVip = marco(vip, nil, true)
	textosVip.Size = UDim2.new(1, -170, 0, 0)
	lista(textosVip, 4)
	etiqueta(textosVip, Config.VIP.emoji .. "  " .. Config.VIP.nombre, 20, Color3.fromRGB(255, 220, 110), FUENTE_TITULO).TextXAlignment =
		Enum.TextXAlignment.Left
	for _, ventaja in Config.VIP.ventajas do
		etiqueta(textosVip, "• " .. ventaja, 14, BLANCO).TextXAlignment = Enum.TextXAlignment.Left
	end
	local guardadas = {}
	for claveProducto, n in tienda.creditos or {} do
		local p = Config.PRODUCTOS[claveProducto]
		if p and n > 0 then
			table.insert(guardadas, p.emoji .. " " .. p.nombre .. " ×" .. n)
		end
	end
	if #guardadas > 0 then
		etiqueta(textosVip, "💾 Tienes guardado: " .. table.concat(guardadas, ", "), 13, TEXTO_SUAVE).TextXAlignment =
			Enum.TextXAlignment.Left
	end
	local comprarVip = boton(
		vip,
		tienda.vip and "✅ Ya eres VIP" or ("👑 R$ " .. (tienda.precioVIP or Config.VIP.precio)),
		tienda.vip and Color3.fromRGB(90, 90, 100) or Color3.fromRGB(230, 170, 30),
		UDim.new(0, 150),
		46
	)
	comprarVip.AnchorPoint = Vector2.new(1, 0.5)
	comprarVip.Position = UDim2.new(1, 0, 0.5, 0)
	comprarVip.Activated:Connect(function()
		if not tienda.vip then
			enviar({ tipo = "comprarVIP" })
		end
	end)

	etiqueta(contenido, "🚪 Salas abiertas", 20, BLANCO, FUENTE_TITULO).TextXAlignment = Enum.TextXAlignment.Left

	if #salasAbiertas == 0 then
		etiqueta(contenido, "Todavía no hay salas. ¡Crea una y avisa a tus amigos!", 15, TEXTO_SUAVE)
	end
	for _, s in salasAbiertas do
		local info = Config.juego(s.juego)
		local fila = marco(contenido, TARJETA)
		fila.AutomaticSize = Enum.AutomaticSize.None
		fila.Size = UDim2.new(1, 0, 0, 58)
		esquinas(fila, 12)
		relleno(fila, 8)

		local texto = Instance.new("TextLabel")
		texto.BackgroundTransparency = 1
		texto.Size = UDim2.new(1, -150, 1, 0)
		texto.Font = FUENTE_NEGRITA
		texto.TextSize = 16
		texto.TextWrapped = true
		texto.TextXAlignment = Enum.TextXAlignment.Left
		texto.TextColor3 = BLANCO
		texto.Text = (info and (info.emoji .. " " .. info.nombre) or s.juego)
			.. "\nSala de "
			.. s.anfitrion
			.. " · "
			.. s.jugadores
			.. "/"
			.. s.max
		texto.Parent = fila

		local lleno = s.jugadores >= s.max
		local unirse = boton(
			fila,
			s.enJuego and "Jugando…" or (lleno and "Llena" or "Unirse"),
			(s.enJuego or lleno) and Color3.fromRGB(90, 90, 100) or VERDE,
			UDim.new(0, 130),
			42
		)
		unirse.AnchorPoint = Vector2.new(1, 0.5)
		unirse.Position = UDim2.new(1, 0, 0.5, 0)
		unirse.AutoButtonColor = not (s.enJuego or lleno)
		unirse.Activated:Connect(function()
			if not s.enJuego and not lleno then
				enviar({ tipo = "unirse", id = s.id })
			end
		end)
	end
end

---------------------------------------------------------------------------
-- Partes de una vista
---------------------------------------------------------------------------

local function dibujarRuleta(ruleta, ocultosHastaFin: { GuiObject }, ordenVisual: number)
	local caja = marco(contenido, TARJETA)
	caja.LayoutOrder = ordenVisual
	caja.AutomaticSize = Enum.AutomaticSize.None
	caja.Size = UDim2.new(1, 0, 0, 90)
	esquinas(caja, 16)
	borde(caja, Color3.fromRGB(255, 210, 80), 3)

	local nombre = Instance.new("TextLabel")
	nombre.BackgroundTransparency = 1
	nombre.Size = UDim2.fromScale(1, 1)
	nombre.Font = FUENTE_TITULO
	nombre.TextSize = 40
	nombre.TextColor3 = Color3.fromRGB(255, 220, 100)
	nombre.Parent = caja

	local final = ruleta.nombres[ruleta.elegido] or "?"
	if animado[ruleta.id] then
		nombre.Text = "🎯 " .. final
		return
	end
	animado[ruleta.id] = true

	-- Ocultar lo que desvela el resultado hasta que pare la ruleta
	for _, obj in ocultosHastaFin do
		obj.Visible = false
	end
	task.spawn(function()
		local pasos = 22 + #ruleta.nombres
		local i = math.random(#ruleta.nombres)
		for paso = 1, pasos do
			i = i % #ruleta.nombres + 1
			-- Que el último nombre que se vea sea el elegido
			if paso == pasos then
				i = ruleta.elegido
			end
			if not nombre.Parent then
				return
			end
			nombre.Text = ruleta.nombres[i]
			task.wait(0.04 + (paso / pasos) ^ 3 * 0.35)
		end
		nombre.Text = "🎯 " .. final
		nombre.TextSize = 48
		TweenService:Create(nombre, TweenInfo.new(0.3, Enum.EasingStyle.Back), { TextSize = 40 }):Play()
		for _, obj in ocultosHastaFin do
			if obj.Parent then
				obj.Visible = true
			end
		end
	end)
end

local function dibujarMedidor(medidor, clave: string)
	local caja = marco(contenido, TARJETA)
	esquinas(caja, 16)
	relleno(caja, 14)
	lista(caja, 8)

	local numero = etiqueta(caja, "0%", 64, Color3.fromRGB(255, 120, 180), FUENTE_TITULO)
	local fondoBarra = marco(caja, Color3.fromRGB(30, 24, 48))
	fondoBarra.AutomaticSize = Enum.AutomaticSize.None
	fondoBarra.Size = UDim2.new(1, 0, 0, 22)
	esquinas(fondoBarra, 11)
	local barra = Instance.new("Frame")
	barra.Size = UDim2.fromScale(0, 1)
	barra.BackgroundColor3 = Color3.fromRGB(255, 100, 170)
	barra.Parent = fondoBarra
	esquinas(barra, 11)
	etiqueta(caja, medidor.etiqueta or "", 16, TEXTO_SUAVE, FUENTE_NEGRITA)

	local objetivo = medidor.valor or 0
	local claveAnim = "medidor:" .. clave
	if animado[claveAnim] then
		numero.Text = objetivo .. "%"
		barra.Size = UDim2.fromScale(objetivo / 100, 1)
		return
	end
	animado[claveAnim] = true
	TweenService:Create(barra, TweenInfo.new(2.5, Enum.EasingStyle.Quart), { Size = UDim2.fromScale(objetivo / 100, 1) }):Play()
	task.spawn(function()
		local inicio = os.clock()
		while numero.Parent do
			local t = math.min((os.clock() - inicio) / 2.5, 1)
			local suave = 1 - (1 - t) ^ 4
			numero.Text = math.floor(objetivo * suave + 0.5) .. "%"
			if t >= 1 then
				break
			end
			task.wait()
		end
	end)
end

local function dibujarOpciones(vista)
	local caja = marco(contenido, nil, true)
	local rejilla = Instance.new("UIGridLayout")
	rejilla.CellSize = UDim2.new(0.5, -6, 0, 58)
	rejilla.CellPadding = UDim2.fromOffset(12, 10)
	rejilla.SortOrder = Enum.SortOrder.LayoutOrder
	rejilla.Parent = caja

	-- El servidor es quien decide si ya has respondido (vista.elegida)
	local bloqueado = vista.bloqueado or vista.elegida ~= nil
	local pulsado = false

	for i, texto in vista.opciones do
		local color = TARJETA_CLARA
		local prefijo = ""
		local descartada = vista.descartadas and table.find(vista.descartadas, i) ~= nil
		if descartada and not bloqueado then
			color = Color3.fromRGB(35, 28, 52)
			prefijo = "✖ "
		elseif vista.correcta == i then
			color = VERDE
			prefijo = "⭐ "
		elseif vista.elegida == i then
			color = ACENTO
			prefijo = "✔ "
		elseif bloqueado then
			color = TARJETA
		end
		local b = boton(caja, prefijo .. texto, color)
		b.LayoutOrder = i
		b.AutoButtonColor = not bloqueado
		if vista.elegida == i then
			borde(b, BLANCO, 2)
		end
		if descartada and not bloqueado then
			b.AutoButtonColor = false
			b.TextColor3 = Color3.fromRGB(120, 110, 150)
		end
		b.Activated:Connect(function()
			if bloqueado or pulsado or descartada then
				return
			end
			pulsado = true
			b.BackgroundColor3 = ACENTO
			b.Text = "✔ " .. texto
			enviar({ tipo = "responder", valor = i })
		end)
	end
end

local function dibujarBarras(barras, clave: string)
	local claveAnim = "barras:" .. clave
	local animar = not animado[claveAnim]
	animado[claveAnim] = true

	for _, datos in barras do
		local fila = marco(contenido, nil, true)
		fila.AutomaticSize = Enum.AutomaticSize.None
		fila.Size = UDim2.new(1, 0, 0, 30)

		local nombre = Instance.new("TextLabel")
		nombre.BackgroundTransparency = 1
		nombre.Size = UDim2.new(0.36, -8, 1, 0)
		nombre.Font = FUENTE_NEGRITA
		nombre.TextSize = 15
		nombre.TextColor3 = BLANCO
		nombre.TextXAlignment = Enum.TextXAlignment.Right
		nombre.TextTruncate = Enum.TextTruncate.AtEnd
		nombre.Text = datos.etiqueta
		nombre.Parent = fila

		local fondoBarra = Instance.new("Frame")
		fondoBarra.Position = UDim2.fromScale(0.36, 0.15)
		fondoBarra.Size = UDim2.fromScale(0.46, 0.7)
		fondoBarra.BackgroundColor3 = TARJETA
		esquinas(fondoBarra, 8)
		fondoBarra.Parent = fila

		local barra = Instance.new("Frame")
		barra.BackgroundColor3 = ACENTO
		barra.Size = UDim2.fromScale(animar and 0 or datos.valor, 1)
		esquinas(barra, 8)
		barra.Parent = fondoBarra
		if animar then
			TweenService:Create(barra, TweenInfo.new(1.2, Enum.EasingStyle.Quart), {
				Size = UDim2.fromScale(math.clamp(datos.valor, 0, 1), 1),
			}):Play()
		end

		local valor = Instance.new("TextLabel")
		valor.BackgroundTransparency = 1
		valor.Position = UDim2.new(0.82, 8, 0, 0)
		valor.Size = UDim2.new(0.18, -8, 1, 0)
		valor.Font = FUENTE_NEGRITA
		valor.TextSize = 15
		valor.TextColor3 = TEXTO_SUAVE
		valor.TextXAlignment = Enum.TextXAlignment.Left
		valor.Text = datos.texto or ""
		valor.Parent = fila
	end
end

local function dibujarBotones(botones): Frame
	local fila = marco(contenido, nil, true)
	local disposicion = lista(fila, 10, true)
	disposicion.Wraps = true
	for _, b in botones do
		local esCompra = b.accion == "comprar"
		local nuevo = boton(fila, b.texto or "", b.color, UDim.new(0, esCompra and 230 or 180))
		if esCompra then
			borde(nuevo, Color3.fromRGB(255, 235, 150), 2)
		end
		nuevo.Activated:Connect(function()
			enviar({ tipo = b.accion, valor = b.valor })
		end)
	end
	return fila
end

-- Cuenta atrás que se actualiza sola con la hora del servidor
local function dibujarCuentaAtras(cuenta)
	local caja = marco(contenido, TARJETA)
	caja.AutomaticSize = Enum.AutomaticSize.None
	caja.Size = UDim2.new(1, 0, 0, 96)
	esquinas(caja, 16)
	borde(caja, Color3.fromRGB(230, 170, 30), 3)
	local reloj = Instance.new("TextLabel")
	reloj.BackgroundTransparency = 1
	reloj.Size = UDim2.fromScale(1, 1)
	reloj.Font = FUENTE_TITULO
	reloj.TextSize = 64
	reloj.TextColor3 = Color3.fromRGB(255, 210, 90)
	reloj.Parent = caja
	task.spawn(function()
		while reloj.Parent do
			local quedan = math.max(0, math.ceil(cuenta.fin - workspace:GetServerTimeNow()))
			reloj.Text = string.format("⏳ %d:%02d", quedan // 60, quedan % 60)
			task.wait(0.25)
		end
	end)
end

-- Caja de texto con botón (p. ej. para escribir frases propias).
-- Se guarda lo escrito para no perderlo si la pantalla se redibuja.
local textoEntrada = ""
local entradaConFoco = false

local function dibujarEntrada(entrada)
	local caja = marco(contenido, TARJETA)
	esquinas(caja, 14)
	relleno(caja, 12)
	lista(caja, 8)
	etiqueta(caja, entrada.etiqueta or "", 15, BLANCO, FUENTE_NEGRITA).TextXAlignment = Enum.TextXAlignment.Left

	local fila = marco(caja, nil, true)
	fila.AutomaticSize = Enum.AutomaticSize.None
	fila.Size = UDim2.new(1, 0, 0, 46)

	local cajaTexto = Instance.new("TextBox")
	cajaTexto.Size = UDim2.new(1, -130, 1, 0)
	cajaTexto.BackgroundColor3 = Color3.fromRGB(30, 24, 48)
	cajaTexto.TextColor3 = BLANCO
	cajaTexto.PlaceholderText = entrada.ejemplo or ""
	cajaTexto.PlaceholderColor3 = Color3.fromRGB(140, 130, 170)
	cajaTexto.Font = FUENTE
	cajaTexto.TextSize = 16
	cajaTexto.TextXAlignment = Enum.TextXAlignment.Left
	cajaTexto.ClearTextOnFocus = false
	cajaTexto.Text = textoEntrada
	esquinas(cajaTexto, 10)
	relleno(cajaTexto, 8)
	cajaTexto.Parent = fila

	local anadir = boton(fila, "➕ Añadir", VERDE, UDim.new(0, 120), 46)
	anadir.AnchorPoint = Vector2.new(1, 0)
	anadir.Position = UDim2.new(1, 0, 0, 0)

	local maximo = entrada.max or 80
	cajaTexto:GetPropertyChangedSignal("Text"):Connect(function()
		if utf8.len(cajaTexto.Text) and utf8.len(cajaTexto.Text) > maximo then
			cajaTexto.Text = string.sub(cajaTexto.Text, 1, utf8.offset(cajaTexto.Text, maximo + 1) - 1)
		end
		textoEntrada = cajaTexto.Text
	end)

	local function mandar()
		local texto = cajaTexto.Text
		if #texto > 0 then
			textoEntrada = ""
			cajaTexto.Text = ""
			enviar({ tipo = entrada.accion, valor = texto })
		end
	end
	anadir.Activated:Connect(mandar)
	cajaTexto.FocusLost:Connect(function(conEnter)
		if conEnter then
			mandar()
		end
	end)
	if entradaConFoco then
		cajaTexto:CaptureFocus()
	end
end

---------------------------------------------------------------------------
-- Sala y vista
---------------------------------------------------------------------------

local function dibujarSala()
	local sala = estado.sala
	local vista = estado.vista or {}
	local clave = vista.clave or ""

	tituloPanel.Text = vista.titulo or ""
	textoProgreso.Text = vista.progreso or ""

	-- Barra de la sala con el botón de salir
	local barraSala = marco(contenido, TARJETA)
	barraSala.AutomaticSize = Enum.AutomaticSize.None
	barraSala.Size = UDim2.new(1, 0, 0, 44)
	esquinas(barraSala, 12)
	local info = Instance.new("TextLabel")
	info.BackgroundTransparency = 1
	info.Position = UDim2.fromOffset(12, 0)
	info.Size = UDim2.new(1, -140, 1, 0)
	info.Font = FUENTE
	info.TextSize = 14
	info.TextColor3 = TEXTO_SUAVE
	info.TextXAlignment = Enum.TextXAlignment.Left
	info.TextTruncate = Enum.TextTruncate.AtEnd
	info.Text = "Sala de " .. sala.anfitrion .. " · " .. #sala.miembros .. " jugadores: " .. table.concat(sala.miembros, ", ")
	info.Parent = barraSala
	local salir = boton(barraSala, "🚪 Salir", Color3.fromRGB(110, 60, 80), UDim.new(0, 110), 34)
	salir.AnchorPoint = Vector2.new(1, 0.5)
	salir.Position = UDim2.new(1, -6, 0.5, 0)
	salir.Activated:Connect(function()
		enviar({ tipo = "salir" })
	end)

	local ocultosHastaRuleta = {}
	-- Hueco para la ruleta justo debajo de la barra de la sala
	local ordenRuleta = siguienteOrden()

	if vista.texto then
		local t = etiqueta(contenido, vista.texto, vista.ruleta and 22 or 26, BLANCO, FUENTE_TITULO)
		if vista.ruleta then
			table.insert(ocultosHastaRuleta, t)
		end
	end
	if vista.cuentaAtras then
		dibujarCuentaAtras(vista.cuentaAtras)
	end
	if vista.medidor then
		dibujarMedidor(vista.medidor, clave)
	end
	if vista.opciones then
		dibujarOpciones(vista)
	end
	if vista.barras then
		dibujarBarras(vista.barras, clave)
	end
	if vista.lineas then
		for _, linea in vista.lineas do
			etiqueta(contenido, linea, 17, BLANCO, FUENTE_NEGRITA)
		end
	end
	if vista.detalle and vista.detalle ~= "" then
		local d = etiqueta(contenido, vista.detalle, 15, TEXTO_SUAVE)
		if vista.ruleta then
			table.insert(ocultosHastaRuleta, d)
		end
	end
	if vista.entrada then
		dibujarEntrada(vista.entrada)
	end
	if vista.botones and #vista.botones > 0 then
		local fila = dibujarBotones(vista.botones)
		if vista.ruleta then
			table.insert(ocultosHastaRuleta, fila)
		end
	end
	-- La ruleta se dibuja al final para poder ocultar el texto que desvela
	-- a quién le toca, pero se coloca en el hueco reservado arriba.
	if vista.ruleta then
		dibujarRuleta(vista.ruleta, ocultosHastaRuleta, ordenRuleta)
	end
end

local function dibujar()
	-- Recordar si se estaba escribiendo para devolver el foco tras redibujar
	local enFoco = UserInputService:GetFocusedTextBox()
	entradaConFoco = enFoco ~= nil and enFoco:IsDescendantOf(contenido)
	for _, hijo in contenido:GetChildren() do
		hijo:Destroy()
	end
	orden = 0
	local disposicion = lista(contenido, 12)
	disposicion.HorizontalAlignment = Enum.HorizontalAlignment.Center
	relleno(contenido, 16)

	if estado.sala then
		dibujarSala()
	else
		dibujarMenu()
	end
end

---------------------------------------------------------------------------
-- Conexiones
---------------------------------------------------------------------------

local ultimaClave = nil

Estado.OnClientEvent:Connect(function(nuevo)
	estado = nuevo or {}
	local clave = estado.vista and estado.vista.clave
	-- Abrir el panel automáticamente cuando hay una pantalla nueva de la partida
	if estado.sala and clave ~= ultimaClave then
		abrir(true)
	end
	ultimaClave = clave
	if estado.sala then
		destacado = nil
	end
	dibujar()
end)

ListaSalas.OnClientEvent:Connect(function(nuevaLista)
	salasAbiertas = nuevaLista or {}
	if not estado.sala then
		dibujar()
	end
end)

-- Puestos del escenario: abren el menú con ese juego resaltado
ProximityPromptService.PromptTriggered:Connect(function(prompt)
	local id = prompt:GetAttribute("JuegoId")
	if not id then
		return
	end
	if estado.sala then
		mostrarAviso("Ya estás en una sala. Sal de ella para elegir otro juego.")
	else
		destacado = id
		dibujar()
	end
	abrir(true)
end)

dibujar()
enviar({ tipo = "sincronizar" })
