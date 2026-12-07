/* V10 · «La FP» */
let t = popIntro(0, { wipe: false, emoji: "🛠️", burst: ["🛠️", "⚡", "🔧", "💻", "🍳", "🩺"], small: "¿Alguien ha dicho…", big: "¡FP?", fly: "🔧" }, 7.9);
t = yellowCard(t, { nav: "Grado Básico · Medio · Superior", items: [["⏱️", "2 años<br>y a trabajar"], ["🏭", "Prácticas<br>en empresa"], ["🏫", "Gratis en<br>lo público"], ["💶", "18–22k €<br>al empezar"]], btn: "🛠️ Test de FP" });
BG(DARK, b(t), b(t + 6.6));
glitchLogo(t, "🤔");
t = cardButton(t + 3, { title: "Test de FP", sub: "Básico, Medio y Superior", rows: ["🛠️ Qué familia te encaja", "⚙️ Qué ciclo hacer", "💶 Cuánto cobrarás", "🎓 Cómo seguir a la uni"], btn: "▶&nbsp; Empezar el test" });
t = uberWords(t, ["Básico", "Medio", "Superior", "Universidad"], t + 11);
t = slotCard(t, { label: "🛠️ Tu familia de FP", icon: "🛠️", slotFs: 58, list: ["Informática", "Sanidad", "Hostelería", "Administración", "Comercio", "Imagen y Sonido", "Mecánica"], final: "Electricidad",
  head: "Tu resultado", title: "Electricidad y<br>Electrónica", titleFs: 68, emoji: "⚡", rows: [["⏱️", "2 años · con prácticas"], ["💶", "18.000–22.000 €/año al empezar"], ["🏭", "Instaladoras eléctricas, industria"], ["🆓", "Gratis en centros públicos"]],
  btn: "Ver salidas", calc: ["Cargando salidas…", "Dónde se trabaja"], ok: ["¡Con salida! ✅", "Instaladoras eléctricas e industria"], after: ["🎓", "Y luego, a la universidad", "Desde el Grado Superior"] });
WHITE(t, t + 9);
t = appleDiag(t, ["Hay más", "caminos que", "la uni"]);
t = orbit(t, ["fp", "home", "res", "ficha", "guias", "becas"], [["23", "familias de FP"], ["3", "niveles"], ["1", "test"]]);
t = appleClose(t, ["Práctica.", "Rápida.", "Con salida."], ["Eso es la", "FP."]);
pixuryLand(t, ["fp", "home", "res", "guias"], "La FP también es un camino top");
