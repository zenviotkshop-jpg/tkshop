/* V11 · «Becas y guías» */
let t = appleIntro(0, ["Presentamos", "Becas"], "Te lo contamos t{o}do.");
BG(DARK, b(4), b(12));
const eu = n => fmtN(n) + " €";
t = opalChart(4, { title: "Tu beca", big: "estimación", line: "", bars: [["Matr.", 40], ["Renta", 55], ["Resid.", 70], ["Var.", 30], ["Total", 92]],
  pill: ["💸", 0, 4560, eu, "Hasta"], pills: [["💶", 0, 1700, eu, "Fija por renta"], ["🏠", 0, 2700, eu, "Residencia"]], top: ["Tu beca estimada", "+ matrícula gratis", 100] });
t = uberWords(t, ["Sin líos", "En 1 minuto", "Gratis", "Al día"], t + 11);
t = slotCard(t, { label: "👪 Ingresos de tu familia", icon: "👪", list: ["Altos", "Medios", "Medios-bajos", "Bajos"], final: "Muy bajos",
  head: "Calculadora de becas", title: "Tu beca", emoji: "💸", rows: [["📚", "Primer curso · nota 9,2"], ["🏠", "Vives fuera de casa"], ["👪", "Ingresos muy bajos"], ["🎓", "Estudios universitarios"]],
  btn: "Calcular", calc: ["Calculando…", "Con las cuantías del Ministerio"], ok: ["Hasta 4.560 € ✅", "+ matrícula gratis"], after: ["⏰", "Pídela a tiempo", "Fechas en la guía del calendario"] });
let u = popIntro(t, { emoji: "📚", burst: ["📚", "✏️", "💰", "🏫", "👪", "🧮"], small: "¿Y además…", big: "¡8 GUÍAS!", bigFs: 190, fly: "📚" }, t + 9.2);
u = yellowCard(u, { nav: "Guías · Becas · PAU · Costes", items: [["⏰", "Calendario<br>PAU"], ["🏫", "Qué<br>Bachillerato"], ["💰", "Cuánto<br>cuesta"], ["👪", "Para<br>familias"]], btn: "📚 Ver las guías" });
u = logoSun(u, "sin letra pequeña.");
WHITE(u, u + 6.1);
u = phoneFan(u, ["becas", "guias", "nota", "home", "fp"]);
u = appleClose(u, ["Claro.", "Gratis.", "Al día."]);
pixuryLand(u, ["becas", "guias", "nota0", "home"], "Descubre cuánto te pueden dar de beca");
