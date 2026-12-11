/* V8 · «Sueldos» */
let t = uberWords(.4, ["Carrera", "Sueldo", "Jornada", "Nota"], 9.1);
t = typePill(t, "Buscador de carreras");
t = carousel(t, ["💶 Desde 22.000 €", "🕘 Jornada", "🎯 Nota de corte", "📚 Bachillerato"]);
BG(DARK, b(t), b(t + 7.9));
const k = n => Math.round(n) + "k";
t = opalChart(t, { title: "Sueldo al empezar", big: "mil €/año", line: "", bars: [["FP Ele", 55], ["Arqui", 65], ["Enfer", 75], ["Infor", 75], ["Odont", 90]],
  pill: ["💶", 0, 35, k, "Odontología"], pills: [["🩺", 0, 30, k, "Enfermería"], ["💻", 0, 30, k, "Informática"]], top: ["Ordena por", "Más sueldo"] });
let u = popIntro(t, { emoji: "💶", burst: ["💶", "💰", "🪙", "💸", "📈"], small: "¿Y cuánto se gana…", big: "¿EN CADA UNA?", bigFs: 108, fly: "💶" }, t + 9.2);
u = yellowCard(u, { nav: "Carreras · Sueldo · Nota · Jornada", items: [["💻", "22–30 mil €<br>Informática"], ["🩺", "24–30 mil €<br>Enfermería"], ["📐", "20–26 mil €<br>Arquitectura"], ["🦷", "22–35 mil €<br>Odontología"]], btn: "🔎 Ver todas" });
u = logoSun(u, "sin sorpresas.");
WHITE(u, u + 8.5);
u = appleDiag(u, ["Más de", "100", "carreras"]);
u = phoneFan(u, ["filtros", "ficha", "cmp", "res", "home"]);
u = appleClose(u, ["Sueldo.", "Jornada.", "Nota."]);
pixuryLand(u, ["filtros", "ficha", "cmp", "res"], "Mira cuánto cobrarás antes de elegir");
