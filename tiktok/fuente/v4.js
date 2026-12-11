/* Vídeo 4 · «Y hay más» · FP, becas, guías, compartir · estilo pop */
add({ cls: "bg", css: "background:#ffd23f", t0: 0, t1: b(4), in: "none", out: "none", dout: 0 });
add({ html: "", cls: "", css: "left:-460px;top:-0px;width:2000px;height:2000px;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.45) 0 10deg,transparent 10deg 20deg)", t0: 0, t1: b(4), in: "fade", out: "none", dout: 0,
  fn: (el, t) => el.style.transform = `rotate(${t * 18}deg)` });
[["Cosas que", 0], ["nadie te", 1], ["cuenta", 2], ["en la ESO", 3]].forEach(([w, n], i) =>
  add({ html: w, cls: "center k", css: `top:${500 + i * 180}px;font-size:150px;color:${i === 3 ? "#e0381b" : "#0f2a3d"};text-shadow:6px 6px 0 #fff`, t0: b(n), t1: b(4), in: "pop", out: "zoom", din: .3, sfx: "pop" }));
add({ html: "🤫", cls: "center", css: "top:1260px;font-size:200px", t0: b(3.4), t1: b(4), in: "pop", out: "zoom", din: .25 });
sfx(b(3.3), "riser");
add({ cls: "bg grad", t0: b(4), t1: b(26), in: "none", out: "none", dout: 0 });
add({ cls: "bg", css: "background:#fff", t0: b(4), t1: b(4), in: "none", out: "fade", dout: .3 }); sfx(b(4), "impact");
add({ html: phone("ph", ["fp", "becas", "guias"]), css: "left:260px;top:470px", t0: b(4), t1: b(26), in: "rise", out: "down", din: .55, dout: .4,
  fn: (el, t) => screens(el, t, [[b(4), 0], [b(11), 1], [b(19), 2]]) });
sfx(b(11), "whoosh"); sfx(b(19), "whoosh");
/* 1: FP */
H("1️⃣ La FP también mola 🛠️", b(4), b(11), "font-size:74px");
[["pill p", "🛠️ Test de FP", "left:40px;top:1040px", 5.5], ["pill g", "💶 Sueldo al empezar", "right:30px;top:1200px", 6.5], ["pill b", "🎓 Y luego, Universidad", "left:30px;top:1360px", 7.5]]
  .forEach(([c, t, css, n]) => add({ html: `<div class="${c}">${t}</div>`, css, t0: b(n), t1: b(11), in: css.startsWith("left") ? "left" : "right", out: "fade", sfx: "pop" }));
/* 2: becas */
H("2️⃣ Te pueden pagar por estudiar 💸", b(11), b(19), "font-size:70px");
add({ html: `<div class="tile" style="text-align:center"><div style="font-size:42px;font-weight:700;color:#5a6b78">Beca del Ministerio</div><div class="money k" style="font-size:120px">hasta <span class="m">0</span> €</div><div style="font-size:40px;font-weight:700;color:#2a5bd7">+ matrícula gratis</div></div>`, css: "left:90px;right:90px;top:1080px", t0: b(12.5), t1: b(19), in: "pop", out: "fade", sfx: "impact",
  fn: counter(".m", 0, 4560, b(12.5), b(15), fmtN) });
for (let n = 12.7; n < 15; n += .25) sfx(b(n), "tick");
add({ html: `<div class="pill y">🧮 Calcula la tuya</div>`, cls: "center", css: "top:1440px", t0: b(16), t1: b(19), in: "up", out: "fade", sfx: "pop" });
/* 3: guías */
H("3️⃣ Todo explicado fácil 📚", b(19), b(26), "font-size:74px");
[["📅 Calendario PAU", "left:40px;top:1020px", "pill"], ["🏫 Qué Bachillerato", "right:40px;top:1160px", "pill o"], ["💰 Cuánto cuesta", "left:40px;top:1300px", "pill g"], ["👪 Para familias", "right:40px;top:1440px", "pill p"]]
  .forEach(([t, css, c], i) => add({ html: `<div class="${c}">${t}</div>`, css, t0: b(20 + i * .75), t1: b(26), in: css.startsWith("left") ? "left" : "right", out: "fade", sfx: "pop" }));
closing(26, [["Guárdalo.", "#fff"], ["Compártelo.", "#ffd23f"], ["Pásaselo a tu clase.", "#fff"]]);
