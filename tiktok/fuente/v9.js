/* V9 · «La nota» */
BG(DARK, -1, b(10.9));
C("¿Te llega la nota?", "left:0;right:0;top:420px;text-align:center;font-size:96px;font-weight:850;color:#fff;z-index:12;text-shadow:0 0 40px rgba(140,180,255,.6)", -1, b(3), { out: "blur", dout: .2, fn: glitch(0, b(.7)) });
glitchLogo(0, "?");
const f2 = n => n.toFixed(2).replace(".", ","), pc = n => Math.round(n) + "%";
let t = opalChart(3, { title: "Tus notas", big: "7,8 <span style='font-size:40px;color:rgba(255,255,255,.5)'>media</span>", line: "corte", bars: [["Mat", 62], ["Len", 70], ["Ing", 55], ["His", 78], ["Bio", 66], ["Quí", 72], ["PAU", 90]],
  pill: ["🎯", 0, 10.92, f2, "Tu nota"], pills: [["📘", 0, 60, pc, "Bachillerato"], ["📝", 0, 40, pc, "PAU"]], top: ["Nota de admisión", "Sobre 14"] });
t = uberWords(t, ["Bach 60%", "PAU 40%", "+4 puntos", "Sobre 14"], t + 11);
t = slotCard(t, { label: "🎯 Elige carrera", icon: "🎯", list: ["Medicina", "Psicología", "Derecho", "Biología", "Fisioterapia", "Magisterio", "Veterinaria"], final: "Enfermería",
  head: "Tu nota vs nota de corte", title: "Enfermería", emoji: "🩺", rows: [["🎯", "Tu nota: 10,92 / 14"], ["📉", "Nota de corte 10,5–12,7"], ["⏱️", "4 años"], ["📍", "A Coruña · 124 km"]],
  btn: "¿Me llega?", calc: ["Comprobando…", "Comparando con la nota de corte"], ok: ["¡Te llega! ✅", "Tu nota 10,92 · corte 10,5"], after: ["🔓", "56 carreras a tu alcance", "Con esta nota de ejemplo"] });
let u = popIntro(t, { emoji: "📉", burst: ["🚀", "📈", "🛠️", "🎓", "✨"], small: "¿Y si no te llega…", big: "¡PLAN B!", fly: "🚀" }, t + 8.5);
u = yellowCard(u, { nav: "FP Superior · PAU · Universidad", items: [["🛠️", "Haz un<br>FP Superior"], ["📈", "Sube nota<br>en la PAU"], ["🎓", "Y entra<br>en la uni"]], btn: "🧮 Calcular mi nota" });
u = logoSun(u, "siempre hay camino.");
WHITE(u, u + 6.6);
u = orbit(u, ["nota", "nota0", "res", "ficha", "fp", "home"], [["14", "puntos máx."], ["60%", "Bachillerato"], ["40%", "PAU"]]);
u = appleClose(u, ["Calcula.", "Compara.", "Decide."]);
pixuryLand(u, ["nota0", "nota", "ficha", "fp"], "Calcula tu nota sobre 14 en 1 minuto");
