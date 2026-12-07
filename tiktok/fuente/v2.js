/* Vídeo 2 · «¿Cuánto vas a cobrar?» · sueldos, filtros, ficha, comparador */
add({ cls: "bg cream", t0: 0, t1: b(4), in: "none", out: "none", dout: 0 });
[["¿Cuánto", 0], ["vas a", 1], ["cobrar?", 2]].forEach(([w, n], i) =>
  add({ html: w, cls: "center k", css: `top:${520 + i * 190}px;font-size:${i === 2 ? 200 : 160}px;color:${i === 2 ? "#0f6b43" : "#0f2a3d"}`, t0: b(n), t1: b(4), in: "pop", out: "zoom", din: .3, sfx: "pop" }));
add({ html: `<div class="pill g" style="font-size:72px;padding:30px 50px">💶 <span class="m">0</span> €/año</div>`, cls: "center", css: "top:1170px", t0: b(2.5), t1: b(4), in: "pop", out: "zoom",
  fn: counter(".m", 0, 30000, b(2.5), b(3.9), fmtN) });
for (let n = 2.6; n < 3.9; n += .25) sfx(b(n), "tick");
sfx(b(3.3), "riser");
/* drop */
add({ cls: "bg grad", t0: b(4), t1: b(26), in: "none", out: "none", dout: 0 });
add({ cls: "bg", css: "background:#fff", t0: b(4), t1: b(4), in: "none", out: "fade", dout: .3 });
sfx(b(4), "impact");
add({ html: phone("ph", ["filtros", "ficha", "cmp"]), css: "left:260px;top:470px", t0: b(4), t1: b(26), in: "rise", out: "down", din: .55, dout: .4,
  fn: (el, t) => screens(el, t, [[b(4), 0], [b(12), 1], [b(19), 2]]) });
sfx(b(12), "whoosh"); sfx(b(19), "whoosh");
H("Filtra carreras por sueldo 💶", b(4), b(12));
add({ cls: "tap", css: "left:300px;top:810px", t0: b(6), t1: b(6) + .3, in: "pop", out: "fade", din: .15 }); sfx(b(6), "click");
[["pill g", "💶 Sueldo", "left:40px;top:1000px", 7], ["pill b", "🕘 Jornada", "right:40px;top:1140px", 8], ["pill o", "🎯 Nota de corte", "left:40px;top:1280px", 9], ["pill p", "📚 Bachillerato", "right:40px;top:1420px", 10]]
  .forEach(([c, t, css, n]) => add({ html: `<div class="${c}">${t}</div>`, css, t0: b(n), t1: b(12), in: css.startsWith("left") ? "left" : "right", out: "fade", sfx: "pop" }));
/* ficha */
H("Cada carrera, al grano 👌", b(12), b(19));
add({ html: `<div class="tile" style="text-align:center"><div style="font-size:40px;font-weight:700;color:#5a6b78">Enfermería · al empezar</div><div class="money" style="font-size:96px"><span class="m">0</span> €</div></div>`, cls: "", css: "left:120px;right:120px;top:1240px", t0: b(13), t1: b(16.5), in: "pop", out: "fade", sfx: "pop",
  fn: counter(".m", 0, 24000, b(13), b(15), n => fmtN(n)) });
for (let n = 13.2; n < 15; n += .25) sfx(b(n), "tick");
[["pill y", "🎯 Nota de corte", "left:40px;top:1060px"], ["pill w", "⏱️ Duración", "right:40px;top:1220px"], ["pill b", "🕘 Turnos", "left:40px;top:1380px"]]
  .forEach(([c, t, css], i) => add({ html: `<div class="${c}">${t}</div>`, css, t0: b(16.5 + i * .7), t1: b(19), in: css.startsWith("left") ? "left" : "right", out: "fade", sfx: "pop" }));
/* comparador */
H("¿Dudas entre dos? Compáralas ⚖️", b(19), b(26), "font-size:72px");
add({ html: `<div class="tile" style="display:flex;gap:30px;align-items:center;font-size:44px;font-weight:800"><span>🩺 Enfermería</span><span style="color:#e0761b">VS</span><span>🦴 Fisio</span></div>`, cls: "", css: "left:110px;top:1300px", t0: b(20.5), t1: b(26), in: "pop", out: "fade", sfx: "impact" });
add({ html: `<div class="pill g">Sueldo · nota · años · coste</div>`, cls: "center", css: "top:1480px", t0: b(22), t1: b(26), in: "up", out: "fade", sfx: "pop" });
closing(26, [["Más de 100 carreras.", "#fff"], ["Con sueldos reales.", "#ffd23f"], ["Gratis.", "#fff"]]);
