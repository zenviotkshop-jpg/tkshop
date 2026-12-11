/* V7 · «El test» */
let t = appleIntro(0, ["Presentamos", "El test"], "Tu futuro en 10 minut{o}s.");
BG(DARK, b(4), b(10.6));
glitchLogo(4);
cardButton(7, { title: "Test de universidad", sub: "50 preguntas · 10 minutos", rows: ["🎓 Qué carrera te encaja", "📚 Qué Bachillerato coger", "💶 Cuánto cobrarás", "🎯 Qué nota necesitas"], btn: "▶&nbsp; Empezar el test" });
t = uberWords(10.3, ["50 preguntas", "10 minutos", "0 €", "Sin registro"], 26);
t = typePill(t, "Test de universidad");
t = carousel(t, ["🎓 Qué carrera", "📚 Qué Bachillerato", "💶 Cuánto cobrarás", "🎯 Qué nota"]);
t = slotCard(t, { label: "🎓 Tu carrera ideal", icon: "🎓", list: ["Medicina", "Derecho", "Psicología", "Magisterio", "Biología", "Periodismo", "ADE", "Arquitectura"], final: "Informática",
  head: "Tu resultado", title: "Ingeniería<br>Informática", titleFs: 72, emoji: "💻", rows: [["💶", "22.000–30.000 €/año al empezar"], ["🎯", "Nota de corte 5,0–12,5"], ["📚", "Bach. Ciencias y Tecnología"], ["📍", "A Coruña · 124 km"]],
  btn: "Guardar resultado", calc: ["Guardando…", "Tu resultado se queda en tu móvil"], ok: ["¡Guardado! ✅", "Compártelo por WhatsApp o email"], after: ["💬", "Pásaselo a tu grupo", "WhatsApp · Telegram · Email"] });
WHITE(t, t + 8.6);
t = phoneFan(t, ["home", "test", "res", "save", "ficha"]);
t = orbit(t, ["home", "test", "res", "save", "ficha", "cmp"], [["50", "preguntas"], ["10", "minutos"], ["0", "euros"]]);
t = appleClose(t, ["Rápido.", "Gratis.", "Tuyo."]);
pixuryLand(t, ["test", "res", "save", "ficha"], "Haz el test. Descubre qué estudiar.");
