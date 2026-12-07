/* Vídeo 1 · «¿No sabes qué estudiar?» · test de universidad */
DUR = 34 * B;

/* 0 – 4 beats: gancho en blanco */
add({ cls: "bg", css: "background:#fff", t0: 0, t1: b(4), in: "none", out: "none", dout: 0 });
[["¿No", 0], ["sabes", 1], ["qué", 2], ["estudiar?", 3]].forEach(([w, n], i) =>
  add({ html: w, cls: "center k", css: `top:${560 + i * 190}px;font-size:${i === 3 ? 190 : 170}px;color:${i === 3 ? "#2a5bd7" : "#0f2a3d"}`, t0: b(n), t1: b(4), in: "pop", out: "zoom", din: .3, sfx: "pop" }));
add({ html: "🤯", cls: "center", css: "top:1380px;font-size:210px", t0: b(3.5), t1: b(4), in: "pop", out: "zoom", din: .25 });
sfx(b(3.3), "riser");

/* drop */
add({ cls: "bg grad", t0: b(4), t1: b(24), in: "none", out: "none", dout: 0 });
add({ cls: "bg", css: "background:#fff", t0: b(4), t1: b(4), in: "none", out: "fade", dout: .3 });
sfx(b(4), "impact");
H("Haz este test 👇", b(4), b(8));
add({ html: phone("ph", ["home", "test", "res", "save"]), css: "left:244px;top:470px", t0: b(4), t1: b(24), in: "rise", out: "down", din: .55, dout: .4,
  fn: (el, t) => screens(el, t, [[b(4), 0], [b(8), 1], [b(14), 2], [b(20), 3]]) });
sfx(b(8), "whoosh"); sfx(b(14), "whoosh"); sfx(b(20), "whoosh");

/* el test */
H("50 preguntas · 10 min ⏱️", b(8), b(14));
[9, 10, 11].forEach((n, i) => { add({ cls: "tap", css: `left:${330 + i * 150}px;top:${1250}px`, t0: b(n), t1: b(n) + .25, in: "pop", out: "fade", din: .15, dout: .2 }); sfx(b(n), "click"); });
add({ html: `<div class="pill y" style="font-size:52px">✍️ Pregunta <span class="cnt">8</span> de 50</div>`, cls: "center", css: "top:1400px", t0: b(10), t1: b(14), in: "pop", out: "fade",
  fn: (el, t) => { const p = cl((t - b(11)) / (b(13.5) - b(11))); el.querySelector(".cnt").textContent = Math.round(8 + 42 * E.io(p)); } });
for (let n = 11; n < 13.5; n += .5) sfx(b(n), "tick");

/* resultado */
H("Y en 10 minutos te dice…", b(14), b(20));
add({ html: `<div class="pill b">🎓 Qué carrera te encaja</div>`, css: "left:60px;top:760px", t0: b(15), t1: b(20), in: "left", out: "fade", sfx: "pop" });
add({ html: `<div class="pill g">📚 Qué Bachillerato coger</div>`, css: "right:60px;top:1000px", t0: b(16), t1: b(20), in: "right", out: "fade", sfx: "pop" });
add({ html: `<div class="pill o">💶 Cuánto cobrarás</div>`, css: "left:80px;top:1260px", t0: b(17), t1: b(20), in: "left", out: "fade", sfx: "pop" });
add({ html: `<div class="pill">🎯 Y la nota de corte</div>`, css: "right:70px;top:1480px", t0: b(18), t1: b(20), in: "right", out: "fade", sfx: "pop" });

/* compartir */
H("Pásaselo a tu grupo 📲", b(20), b(24));
add({ html: `<div class="pill w" style="font-size:58px;padding:28px 44px">💬 WhatsApp</div>`, cls: "center", css: "top:1380px", t0: b(21), t1: b(24), in: "pop", out: "fade", sfx: "pop",
  fn: (el, t, l) => { el.firstChild.style.transform = `scale(${1 + .06 * Math.max(0, Math.sin(l * Math.PI * 2 / B))})`; } });
add({ cls: "tap", css: "left:560px;top:1400px", t0: b(22.5), t1: b(22.5) + .3, in: "pop", out: "fade", din: .15 }); sfx(b(22.5), "click");

/* cierre */
add({ cls: "bg dark", css: "background:linear-gradient(160deg,#2a5bd7,#1f6f86 55%,#22a866)", t0: b(24), in: "fade", out: "none", din: .2 });
sfx(b(24), "impact");
[["Gratis.", 24, "#fff"], ["Sin registrarte.", 25, "#ffd23f"], ["Sin rollos.", 26, "#fff"]].forEach(([w, n, c], i) =>
  add({ html: w, cls: "center k", css: `top:${560 + i * 170}px;font-size:130px;color:${c}`, t0: b(n), t1: b(28), in: "up", out: "blur", din: .3, sfx: "pop" }));
add({ html: `<div class="logo"><i></i>Tu Ruta Académica</div>`, cls: "center", css: "top:820px", t0: b(28.5), in: "blur", din: .6, sfx: "whoosh" });
add({ html: `<div class="pill y" style="font-size:54px">🔗 Enlace en la bio</div>`, cls: "center", css: "top:1010px", t0: b(29.5), in: "pop", sfx: "pop" });
add({ html: "Test de universidad y de FP · Calculadora de nota · Becas", cls: "center", css: "top:1180px;font-size:38px;color:rgba(255,255,255,.85);font-weight:600", t0: b(30), in: "fade" });
