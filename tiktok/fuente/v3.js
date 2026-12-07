/* Vídeo 3 · «¿Te llega la nota?» · estilo oscuro con glow */
add({ cls: "bg dark", t0: 0, t1: b(30), in: "none", out: "none", dout: 0 });
[["¿Te llega", 0], ["la nota?", 1.5]].forEach(([w, n], i) =>
  add({ html: w, cls: "center k glow", css: `top:${640 + i * 200}px;font-size:170px;color:#fff`, t0: b(n), t1: b(4), in: "blur", out: "zoom", din: .4, sfx: "whoosh" }));
add({ html: "🎯", cls: "center", css: "top:1120px;font-size:200px", t0: b(3), t1: b(4), in: "pop", out: "zoom", din: .25, sfx: "pop" });
sfx(b(3.3), "riser");
/* drop: contador gigante */
add({ cls: "bg", css: "background:#fff", t0: b(4), t1: b(4), in: "none", out: "fade", dout: .3 }); sfx(b(4), "impact");
add({ html: `<div style="font-size:52px;font-weight:700;color:#9fb4ff">Tu nota de admisión</div><div class="k glow" style="font-size:300px;color:#fff"><span class="m">0,00</span><span style="font-size:110px;color:#9fb4ff"> /14</span></div>`, cls: "center", css: "top:620px", t0: b(4), t1: b(10), in: "zoom", out: "up",
  fn: counter(".m", 0, 10.92, b(4), b(7), n => n.toFixed(2).replace(".", ",")) });
for (let n = 4.2; n < 7; n += .25) sfx(b(n), "tick");
add({ html: `<div class="bar" style="width:760px;margin:0 auto"><b></b></div>`, cls: "center", css: "top:1120px", t0: b(4.5), t1: b(10), in: "fade", out: "fade",
  fn: (el, t) => { el.querySelector("b").style.width = (78 * E.out(cl((t - b(4.5)) / (b(7) - b(4.5))))) + "%"; } });
add({ html: `<div class="pill y">✅ Te llega para Enfermería</div>`, cls: "center", css: "top:1260px", t0: b(7.5), t1: b(10), in: "pop", out: "fade", sfx: "impact" });
/* calculadora */
H("Mete tus notas ✍️", b(10), b(14));
add({ html: phone("ph", ["nota0", "nota"]), css: "left:260px;top:470px", t0: b(10), t1: b(20), in: "rise", out: "down", din: .55, dout: .4,
  fn: (el, t) => screens(el, t, [[b(10), 0], [b(14), 1]]) });
[11, 12, 13].forEach((n, i) => { add({ cls: "tap", css: `left:${420}px;top:${880 + i * 230}px`, t0: b(n), t1: b(n) + .25, in: "pop", out: "fade", din: .15 }); sfx(b(n), "click"); });
sfx(b(14), "whoosh");
H("…y ves a qué carreras llegas 🔓", b(14), b(20), "font-size:70px");
add({ html: `<div class="pill g" style="font-size:60px">🎓 <span class="m">0</span> carreras</div>`, cls: "center", css: "top:1380px", t0: b(15), t1: b(20), in: "pop", out: "fade", sfx: "pop",
  fn: counter(".m", 0, 56, b(15), b(17), n => Math.round(n)) });
for (let n = 15.2; n < 17; n += .25) sfx(b(n), "tick");
/* fórmula + plan B */
add({ html: `<div class="tile" style="background:rgba(255,255,255,.08);color:#fff;border:3px solid rgba(160,190,255,.5);text-align:center"><div style="font-size:42px;color:#9fb4ff;font-weight:700">Así se calcula</div><div class="k" style="font-size:76px;margin-top:16px">60% Bach + 40% PAU</div><div class="k" style="font-size:60px;color:#ffd23f;margin-top:12px">+ hasta 4 puntos extra</div></div>`, css: "left:80px;right:80px;top:600px", t0: b(20), t1: b(24), in: "blur", out: "up", sfx: "whoosh" });
add({ html: "¿No te llega? Hay plan B 👇", cls: "center k", css: "top:1000px;font-size:74px;color:#fff", t0: b(24), t1: b(28), in: "up", out: "up", sfx: "pop" });
add({ html: `<div class="pill p" style="font-size:54px">🛠️ FP Superior</div>`, cls: "center", css: "top:1170px", t0: b(25), t1: b(28), in: "left", out: "fade", sfx: "whoosh" });
add({ html: "⬇️", cls: "center", css: "top:1300px;font-size:90px", t0: b(25.7), t1: b(28), in: "pop", out: "fade" });
add({ html: `<div class="pill b" style="font-size:54px">🎓 Universidad</div>`, cls: "center", css: "top:1420px", t0: b(26.3), t1: b(28), in: "right", out: "fade", sfx: "impact" });
closing(28, [["Calcula tu nota.", "#fff"], ["Sobre 14.", "#9fb4ff"], ["En 1 minuto.", "#ffd23f"]], "radial-gradient(70% 45% at 50% 35%,#24305e 0%,#0b1022 70%)");
