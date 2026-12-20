-- Filtro de texto obligatorio de Roblox.
-- Todo texto escrito por un jugador que vayan a ver otros jugadores tiene que
-- pasar por TextService antes de mostrarse. Si el filtro falla, el texto NO
-- se muestra (devuelve nil).
-- Nota: en Studio el filtro no cambia nada; en el juego publicado sí.

local TextService = game:GetService("TextService")

local Filtro = {}

-- Limpia espacios repetidos y recorta.
function Filtro.limpiar(texto: string): string
	texto = string.gsub(texto, "[%c]", " ")
	texto = string.gsub(texto, "%s+", " ")
	texto = string.gsub(texto, "^%s+", "")
	texto = string.gsub(texto, "%s+$", "")
	return texto
end

-- Devuelve el texto filtrado para enseñarlo a todos, o nil si no se pudo.
function Filtro.paraTodos(texto: string, autor: Player): string?
	local ok, resultado = pcall(function()
		local filtrado = TextService:FilterStringAsync(texto, autor.UserId, Enum.TextFilterContext.PublicChat)
		return filtrado:GetNonChatStringForBroadcastAsync()
	end)
	if ok and type(resultado) == "string" then
		return resultado
	end
	warn("[Filtro] No se pudo filtrar el texto:", resultado)
	return nil
end

return Filtro
