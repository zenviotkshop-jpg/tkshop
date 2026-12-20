-- Funciones de ayuda que usan todos los minijuegos.

local Util = {}

-- Devuelve una copia desordenada de la lista.
function Util.mezclar<T>(lista: { T }): { T }
	local copia = table.clone(lista)
	for i = #copia, 2, -1 do
		local j = math.random(i)
		copia[i], copia[j] = copia[j], copia[i]
	end
	return copia
end

-- Devuelve `n` elementos al azar de la lista, sin repetir.
function Util.tomar<T>(lista: { T }, n: number): { T }
	local mezclada = Util.mezclar(lista)
	local resultado = {}
	for i = 1, math.min(n, #mezclada) do
		resultado[i] = mezclada[i]
	end
	return resultado
end

-- ¿Han respondido todos los miembros de la sala?
function Util.todosRespondieron(sala, respuestas): boolean
	for _, m in sala.miembros do
		if respuestas[m] == nil then
			return false
		end
	end
	return true
end

-- Texto "Esperando a: Ana, Luis" con quien falta por responder.
function Util.textoEsperando(sala, respuestas): string
	local faltan = {}
	for _, m in sala.miembros do
		if respuestas[m] == nil then
			table.insert(faltan, m.DisplayName)
		end
	end
	if #faltan == 0 then
		return ""
	end
	return "⏳ Esperando a: " .. table.concat(faltan, ", ")
end

-- ¿Es un número entero entre 1 y max?
function Util.indiceValido(valor: any, max: number): boolean
	return type(valor) == "number" and valor % 1 == 0 and valor >= 1 and valor <= max
end

function Util.porcentaje(valor: number): string
	return math.floor(valor * 100 + 0.5) .. "%"
end

return Util
