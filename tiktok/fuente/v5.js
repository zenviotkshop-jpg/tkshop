/* Vídeo 5 · «Todo en uno» · versión combinada, muy dinámica (125 BPM, drop en el beat 4 = 1,92 s) */
const cam = document.createElement("div"); cam.id = "cam"; document.getElementById("stage").appendChild(cam);

/* ---------- efectos ---------- */
const CAM = { p: [], s: [] };
const punch = (t, s = .06) => CAM.p.push([t, s]);
const shake = (t, a = 30, d = .35) => CAM.s.push([t, a, d]);
window.camFx = t => {
  let sc = 1 + .012 * Math.sin(t * 1.7), x = 0, y = 0, r = .25 * Math.sin(t * .9);
  for (const [t0, s] of CAM.p) if (t >= t0 && t < t0 + .7) sc += s * E.out(cl((t - t0) / .06)) * Math.exp(-(t - t0) * 9);
  for (const [t0, a, d] of CAM.s) if (t >= t0 && t < t0 + d) { const k = Math.pow(1 - (t - t0) / d, 2); x += a * k * Math.sin(t * 97); y += a * k * Math.cos(t * 83); r += a * .04 * k * Math.sin(t * 61); }
  cam.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${sc})`;
};
let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function burst(t0, { x = 540, y = 900, n = 16, em = ["✨"], sp = 1500, g = 2800, life = 1.3, size = [70, 140] } = {}) {
  for (let i = 0; i < n; i++) {
    const a = rnd() * Math.PI * 2, v = sp * (.45 + rnd() * .75), vx = Math.cos(a) * v, vy = Math.sin(a) * v - sp * .45, rot = (rnd() - .5) * 900, s = size[0] + rnd() * (size[1] - size[0]);
    add({ html: em[i % em.length], css: `left:${x - s / 2}px;top:${y - s / 2}px;font-size:${s}px;line-height:1;z-index:30`, t0, t1: t0 + life, in: "none", out: "fade", dout: .25,
      fn: (el, t, l) => { el.style.transform = `translate(${vx * l}px,${vy * l + g * l * l / 2}px) rotate(${rot * l}deg) scale(${cl(l * 8)})`; } });
  }
}
function rain(t0, t1, em, n = 22) {
  for (let i = 0; i < n; i++) {
    const st = t0 + (t1 - t0 - .8) * rnd(), x = rnd() * 1000, s = 70 + rnd() * 80, sp = 1700 + rnd() * 900, rot = (rnd() - .5) * 500;
    add({ html: em[i % em.length], css: `left:${x}px;top:-180px;font-size:${s}px;line-height:1;z-index:2`, t0: st, t1: st + 1.4, in: "none", out: "none",
      fn: (el, t, l) => { el.style.transform = `translateY(${sp * l}px) rotate(${rot * l}deg)`; } });
  }
}
const ring = (t0, x = 540, y = 900, c = "#fff") => add({ css: `left:${x - 150}px;top:${y - 150}px;width:300px;height:300px;border-radius:50%;border:14px solid ${c};z-index:25`, t0, t1: t0 + .55, in: "none", out: "none",
  fn: (el, t, l) => { const k = E.expo(cl(l / .55)); el.style.transform = `scale(${.2 + k * 4})`; el.style.opacity = 1 - k; } });
const flash = (t0, c = "#fff", d = .28) => add({ cls: "bg", css: `background:${c};z-index:40`, t0, t1: t0, in: "none", out: "fade", dout: d });
const lines = (t0, d = .45, dir = 1) => add({ cls: "bg", css: "z-index:35;background:repeating-linear-gradient(0deg,transparent 0 46px,rgba(255,255,255,.55) 46px 50px,transparent 50px 120px)", t0, t1: t0 + d, in: "none", out: "none",
  fn: (el, t, l) => { el.style.backgroundPosition = `0 ${dir * l * 6000}px`; el.style.opacity = Math.sin(Math.PI * cl(l / d)) * .9; el.style.transform = "skewX(-20deg) scaleX(1.4)"; } });
const wipe = (t0, bg, x = 540, y = 900, d = .5, t1 = 1e9) => add({ cls: "bg", css: `background:${bg}`, t0, t1, in: "none", out: "none", dout: 0,
  fn: (el, t, l) => { el.style.clipPath = `circle(${E.expo(cl(l / d)) * 2300}px at ${x}px ${y}px)`; } });
const glitch = (t0, t1) => (el, t) => {
  if (t > t0 && t < t1 && Math.floor(t * 30) % 3 !== 0) { const d = 10 + 24 * rnd(); el.style.textShadow = `${d}px 0 #ff2d55,${-d}px 0 #00e5ff`; el.style.clipPath = rnd() < .4 ? `inset(${rnd() * 60}% 0 ${rnd() * 30}% 0)` : ""; el.style.marginLeft = (rnd() - .5) * 40 + "px"; }
  else { el.style.textShadow = ""; el.style.clipPath = ""; el.style.marginLeft = ""; }
};
const marquee = (txt, t0, t1, top, sp = 260, op = .35) => add({ html: `<div class="mega stroke" style="font-size:230px;white-space:nowrap;-webkit-text-stroke-color:rgba(255,255,255,${op})">${(txt + " ").repeat(6)}</div>`, css: `left:0;top:${top}px`, t0, t1, in: "fade", out: "fade",
  fn: (el, t) => { el.firstChild.style.transform = `translateX(${-((t * sp) % 2400)}px)`; } });
/* móvil 3D: entra girando y luego flota */
function ph3d(id, shots, left, top, t0, t1, list, o = {}) {
  const ry0 = o.ry0 ?? -110, sc = o.sc ?? 1;
  return add({ html: phone(id, shots), css: `left:${left}px;top:${top}px;z-index:${o.z ?? 10}`, t0, t1, in: o.in ?? "up", out: o.out ?? "left", din: .5, dout: o.dout ?? .35,
    fn: (el, t, l) => {
      const k = E.back(cl(l / .6)), p = el.firstChild;
      const ry = ry0 * (1 - k) + 7 * Math.sin(t * 2.1 + left), rx = 5 * Math.sin(t * 1.6 + 1), rz = (o.rz ?? -3) * (1 - k) * 4 + 2 * Math.sin(t * 1.3);
      p.style.transform = `perspective(2200px) rotateY(${ry}deg) rotateX(${rx}deg) rotateZ(${rz}deg) scale(${sc})`;
      if (list) screens(el, t, list);
    } });
}
/* palabra gigante con fondo de color */
const slam = (w, t0, t1, bg, c, size = 210, extra = "") => {
  if (bg) add({ cls: "bg", css: `background:${bg}`, t0, t1, in: "none", out: "none", dout: 0 });
  const rot = (rnd() - .5) * 10;
  return add({ html: w, cls: "center mega", css: `top:${820 - size * .45}px;font-size:${size}px;color:${c};${extra}`, t0, t1, in: "zoom", out: "none", din: .18, dout: 0, base: `rotate(${rot}deg)`, sfx: "pop" });
};
const head = (txt, t0, t1, top = 235, size = 84, c = "#fff") => add({ html: txt, cls: "center mega", css: `top:${top}px;font-size:${size}px;color:${c};padding:0 60px;text-shadow:0 10px 30px rgba(0,0,0,.3);z-index:20`, t0, t1, in: "up", out: "up", din: .3, dout: .18 });
const tagc = (n, txt, t0, t1) => add({ html: `<div class="tag"><b>${n}</b>${txt}</div>`, css: "left:60px;top:110px;z-index:21", t0, t1, in: "left", out: "left", din: .4, sfx: "whoosh" });
const pillAt = (cls, txt, css, t0, t1, side) => add({ html: `<div class="pill ${cls}">${txt}</div>`, css: css + ";z-index:22", t0, t1, in: side, out: "fade", din: .35, sfx: "pop" });
const hit = (t, s = .07, a = 26) => { punch(t, s); shake(t, a, .3); sfx(t, "impact"); };

/* ================= 0–4 · gancho: palabras a ráfaga ================= */
const HK = [["¿No", "#fff", "#0f2a3d"], ["sabes", "#0f2a3d", "#fff"], ["qué", "#2a5bd7", "#fff"], ["hacer", "#ffd23f", "#0f2a3d"], ["después", "#fff", "#2a5bd7"], ["de la", "#0f2a3d", "#ffd23f"], ["ESO?", "#e0381b", "#fff"]];
HK.forEach(([w, bg, c], i) => { const t0 = i === 0 ? -1 : b(i * .5); slam(w, t0, b(i * .5 + .5), bg, c, i === 4 ? 200 : 250); punch(b(i * .5), .05); });
add({ html: "🤯", cls: "center", css: "top:1150px;font-size:230px;z-index:5", t0: b(3), t1: b(4), in: "pop", out: "zoom", din: .2 });
sfx(b(3.2), "riser");

/* ================= 4–6 · drop + marca ================= */
add({ cls: "bg grad", t0: b(4), t1: b(16), in: "none", out: "none", dout: 0 });
marquee("UNIVERSIDAD · FP · NOTA · BECAS · SUELDOS ·", b(4), b(16), 1400, 300);
flash(b(4)); hit(b(4), .14, 45); ring(b(4), 540, 820); lines(b(4), .4);
burst(b(4), { y: 820, n: 18, em: ["🎓", "📚", "💶", "🎯", "🛠️", "💸"] });
add({ html: `<div class="logo" style="font-size:96px"><i></i>Tu Ruta Académica</div>`, cls: "center", css: "top:740px;z-index:20", t0: b(4), t1: b(6), in: "zoom", out: "up", din: .3, fn: glitch(b(4), b(4.6)) });
add({ html: `<div class="pill y" style="font-size:58px">te lo resuelve 👇</div>`, cls: "center", css: "top:920px;z-index:20", t0: b(4.75), t1: b(6), in: "pop", out: "up", sfx: "pop" });

/* ================= 6–16 · 01 el test ================= */
tagc("01", "El test 🎓", b(6), b(16));
ph3d("p1", ["home", "test", "res", "save"], 260, 420, b(6), b(16), [[b(6), 0], [b(7.5), 1], [b(11.5), 2], [b(14.5), 3]]);
sfx(b(6), "whoosh"); lines(b(6), .35, -1);
head("50 preguntas", b(6.5), b(9.5)); head("10 minutos ⏱️", b(9.5), b(11.5));
[7, 8, 8.5, 9, 9.5, 10, 10.5].forEach((n, i) => { add({ cls: "tap", css: `left:${330 + (i % 3) * 150}px;top:1200px;z-index:23`, t0: b(n), t1: b(n) + .2, in: "pop", out: "fade", din: .12, dout: .15 }); sfx(b(n), "click"); });
add({ html: `<div class="pill y" style="font-size:56px">✍️ <span class="cnt">1</span>/50</div>`, cls: "center", css: "top:1380px;z-index:22", t0: b(8), t1: b(11.5), in: "pop", out: "zoom",
  fn: (el, t) => { el.querySelector(".cnt").textContent = Math.round(1 + 49 * E.io(cl((t - b(8)) / (b(11.2) - b(8))))); } });
for (let n = 8; n < 11.2; n += .25) sfx(b(n), "tick");
hit(b(11.5), .1, 30); flash(b(11.5), "#fff", .2); sfx(b(11.5), "whoosh");
head("Y te dice…", b(11.5), b(14.5));
[["b", "🎓 Qué carrera", "left:30px;top:640px", 12, "left"], ["g", "📚 Qué Bachillerato", "right:30px;top:860px", 12.5, "right"], ["o", "💶 Cuánto cobrarás", "left:30px;top:1080px", 13, "left"], ["", "🎯 La nota de corte", "right:30px;top:1300px", 13.5, "right"]]
  .forEach(([c, t, css, n, s]) => { pillAt(c, t, css, b(n), b(14.5), s); punch(b(n), .045); });
head("Pásaselo a tu grupo 📲", b(14.5), b(16), 210, 76);
add({ html: `<div class="pill w" style="font-size:62px;padding:28px 46px">💬 WhatsApp</div>`, cls: "center", css: "top:1360px;z-index:22", t0: b(14.75), t1: b(16), in: "pop", out: "zoom", sfx: "pop",
  fn: (el, t, l) => { el.firstChild.style.transform = `scale(${1 + .08 * Math.abs(Math.sin(l * Math.PI / B))})`; } });
add({ cls: "tap", css: "left:560px;top:1380px;z-index:23", t0: b(15.25), t1: b(15.25) + .3, in: "pop", out: "fade", din: .12 }); sfx(b(15.25), "click");
burst(b(15.25), { x: 600, y: 1420, n: 10, em: ["💬", "📲", "🔥"], sp: 1200, size: [60, 100] });

/* ================= 16–26 · 02 sueldos ================= */
lines(b(16), .45); sfx(b(16), "whoosh");
wipe(b(16), "radial-gradient(60% 40% at 80% 15%,#43d189,transparent 60%),linear-gradient(160deg,#0f6b43,#17955a 60%,#1f6f86)", 900, 300, .45, b(26));
marquee("€ € € € € € € €", b(16), b(26), 1450, -340, .25);
tagc("02", "Sueldos 💶", b(16), b(26));
[["¿Cuánto", 16], ["vas a", 16.5], ["cobrar?", 17]].forEach(([w, n], i) => add({ html: w, cls: "center mega", css: `top:${300 + i * 170}px;font-size:${i === 2 ? 190 : 150}px;color:${i === 2 ? "#ffd23f" : "#fff"};z-index:20`, t0: b(n), t1: b(20), in: "zoom", out: "up", din: .2, sfx: "pop" }));
add({ html: `<div class="tile" style="text-align:center;padding:40px 30px"><div style="font-size:40px;font-weight:700;color:#5a6b78">Enfermería · al empezar</div><div class="money mega" style="font-size:150px"><span class="m">0</span>€</div></div>`, css: "left:90px;right:90px;top:900px;z-index:20", t0: b(17.5), t1: b(20), in: "pop", out: "zoom",
  fn: counter(".m", 0, 24000, b(17.5), b(19.5), fmtN) });
for (let n = 17.5; n < 19.5; n += .25) sfx(b(n), "tick");
rain(b(17.5), b(20.5), ["💶", "💰", "🪙", "💸"], 26);
hit(b(19.5), .1, 35); ring(b(19.5), 540, 1050, "#ffd23f");
ph3d("p2", ["filtros", "ficha", "cmp"], 260, 420, b(20), b(26), [[b(20), 0], [b(22.5), 1], [b(24), 2]], { ry0: 110, rz: 3 });
sfx(b(20), "whoosh");
head("Filtra por sueldo", b(20), b(22.5));
[["g", "💶 Sueldo", "left:30px;top:900px", 20.5, "left"], ["b", "🕘 Jornada", "right:30px;top:1040px", 21, "right"], ["o", "🎯 Nota", "left:30px;top:1180px", 21.5, "left"], ["p", "📚 Bachillerato", "right:30px;top:1320px", 22, "right"]]
  .forEach(([c, t, css, n, s]) => pillAt(c, t, css, b(n), b(22.5), s));
add({ cls: "tap", css: "left:300px;top:760px;z-index:23", t0: b(20.75), t1: b(20.75) + .25, in: "pop", out: "fade", din: .12 }); sfx(b(20.75), "click");
sfx(b(22.5), "whoosh"); punch(b(22.5), .06); head("Cada carrera, al grano 👌", b(22.5), b(24), 210, 76);
sfx(b(24), "whoosh"); head("Compara ⚖️", b(24), b(26));
add({ html: `<div class="tile" style="display:flex;gap:26px;align-items:center;font-size:50px;font-weight:900;padding:34px 40px"><span>🩺 Enfermería</span><span style="color:#e0381b;font-size:70px">VS</span><span>🦴 Fisio</span></div>`, css: "left:80px;top:1200px;z-index:22", t0: b(24.5), t1: b(26), in: "zoom", out: "left", din: .25 });
hit(b(24.5), .1, 40); flash(b(24.5), "#fff", .15);

/* ================= 26–36 · 03 la nota ================= */
wipe(b(26), "radial-gradient(70% 45% at 50% 40%,#24305e 0%,#0b1022 70%)", 540, 900, .45, b(36)); sfx(b(26), "whoosh");
tagc("03", "Tu nota 🎯", b(26), b(36));
add({ html: "¿Te llega", cls: "center mega glow", css: "top:620px;font-size:180px;color:#fff;z-index:20", t0: b(26.25), t1: b(28), in: "blur", out: "zoom", din: .3, fn: glitch(b(27.2), b(28)) });
add({ html: "la nota?", cls: "center mega glow", css: "top:810px;font-size:180px;color:#ffd23f;z-index:20", t0: b(26.75), t1: b(28), in: "blur", out: "zoom", din: .3, fn: glitch(b(27.2), b(28)) });
sfx(b(26.25), "whoosh"); sfx(b(26.75), "whoosh"); sfx(b(27.2), "riser");
hit(b(28), .14, 45); flash(b(28)); ring(b(28), 540, 800, "#9fb4ff"); lines(b(28), .4);
add({ html: `<div style="font-size:54px;font-weight:700;color:#9fb4ff">Tu nota de admisión</div><div class="mega glow" style="font-size:310px;color:#fff"><span class="m">0,00</span><span style="font-size:110px;color:#9fb4ff">/14</span></div>`, cls: "center", css: "top:560px;z-index:20", t0: b(28), t1: b(31), in: "zoom", out: "up", din: .25,
  fn: counter(".m", 0, 10.92, b(28), b(30.5), n => n.toFixed(2).replace(".", ",")) });
for (let n = 28; n < 30.5; n += .25) sfx(b(n), "tick");
add({ html: `<div class="bar" style="width:780px;margin:0 auto;height:40px"><b></b></div>`, cls: "center", css: "top:1000px;z-index:20", t0: b(28.25), t1: b(31), in: "fade", out: "fade",
  fn: (el, t) => { el.querySelector("b").style.width = 78 * E.out(cl((t - b(28.25)) / (b(30.5) - b(28.25)))) + "%"; } });
add({ html: `<div class="pill g" style="font-size:62px">✅ Llegas a 56 carreras</div>`, cls: "center", css: "top:1150px;z-index:22", t0: b(30.5), t1: b(31), in: "pop", out: "up", din: .2 });
hit(b(30.5), .08, 25); burst(b(30.5), { y: 1200, n: 14, em: ["🎉", "✨", "🎓"] });
const CAR = ["Enfermería", "Turismo", "Historia", "Magisterio", "Óptica", "Geología", "Ing. Civil", "Ciencias del Mar", "Podología", "Ing. Eléctrica", "Biología", "Periodismo", "Química", "Derecho"];
CAR.forEach((c, i) => {
  const col = i % 2, row = Math.floor(i / 2), n = 31 + i * .14;
  add({ html: `<div class="chip">${c}</div>`, css: `left:${col ? 560 : 70}px;top:${330 + row * 120}px;z-index:20`, t0: b(n), t1: b(33), in: "down", out: "fade", din: .3, dout: .15 });
  sfx(b(n), "tick");
});
ph3d("p3", ["nota0", "nota"], 260, 420, b(33), b(36), [[b(33), 0], [b(34.5), 1]], { ry0: -90 });
sfx(b(33), "whoosh"); punch(b(33), .06); sfx(b(34.5), "whoosh");
head("Calcula tu nota sobre 14", b(33), b(36), 210, 76);
add({ html: `<div class="tile" style="text-align:center;padding:30px;background:#0f2a3d;color:#fff;border:4px solid #9fb4ff"><div class="mega" style="font-size:64px">60% Bach + 40% PAU</div><div class="mega" style="font-size:52px;color:#ffd23f;margin-top:10px">+ hasta 4 puntos extra</div></div>`, css: "left:70px;right:70px;top:1260px;z-index:22", t0: b(34), t1: b(36), in: "up", out: "fade", sfx: "pop" });

/* ================= 36–46 · 04 FP y becas ================= */
wipe(b(36), "radial-gradient(60% 40% at 20% 20%,#a67cff,transparent 60%),linear-gradient(160deg,#5b33b8,#7a4fd1 55%,#2a5bd7)", 100, 300, .45, b(40)); sfx(b(36), "whoosh"); lines(b(36), .4);
tagc("04", "FP y becas 🛠️", b(36), b(46));
ph3d("p4", ["fp"], 260, 420, b(36), b(40), null, { ry0: 100, out: "down" });
head("¿Prefieres FP?", b(36.25), b(38));
head("También hay test 🛠️", b(38), b(40));
[["p", "🛠️ Grado Medio y Superior", "left:30px;top:960px", 37, "left"], ["g", "💶 Sueldo al empezar", "right:30px;top:1120px", 37.5, "right"], ["b", "🎓 Y luego, Universidad", "left:30px;top:1280px", 38.5, "left"]]
  .forEach(([c, t, css, n, s]) => { pillAt(c, t, css, b(n), b(40), s); punch(b(n), .04); });
/* becas */
const BW = [["Te", "#ffd23f", "#0f2a3d"], ["pueden", "#0f2a3d", "#ffd23f"], ["PAGAR", "#17955a", "#fff"], ["por estudiar", "#ffd23f", "#0f2a3d"]];
BW.forEach(([w, bg, c], i) => { slam(w, b(40 + i * .5), b(40.5 + i * .5), bg, c, i === 3 ? 160 : 230); punch(b(40 + i * .5), .06); });
sfx(b(40), "impact");
add({ cls: "bg", css: "background:#ffd23f", t0: b(42), t1: b(46), in: "none", out: "none", dout: 0 });
add({ html: "", css: "left:-460px;top:-40px;width:2000px;height:2000px;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.5) 0 10deg,transparent 10deg 20deg)", t0: b(42), t1: b(46), in: "fade", out: "none", dout: 0, din: .2,
  fn: (el, t) => el.style.transform = `rotate(${t * 25}deg)` });
add({ html: `<div class="tile" style="text-align:center;padding:44px 30px"><div style="font-size:44px;font-weight:700;color:#5a6b78">Beca del Ministerio</div><div class="money mega" style="font-size:140px">hasta <span class="m">0</span>€</div><div style="font-size:46px;font-weight:800;color:#2a5bd7;margin-top:8px">+ matrícula gratis</div></div>`, css: "left:70px;right:70px;top:520px;z-index:20", t0: b(42), t1: b(46), in: "zoom", out: "zoom", din: .25,
  fn: counter(".m", 0, 4560, b(42), b(44), fmtN) });
for (let n = 42; n < 44; n += .25) sfx(b(n), "tick");
hit(b(44), .12, 40); ring(b(44), 540, 720, "#17955a"); burst(b(44), { y: 720, n: 20, em: ["💸", "💶", "🪙", "🎉"] });
add({ html: `<div class="pill" style="font-size:60px;background:#0f2a3d;color:#ffd23f">🧮 Calcula la tuya</div>`, cls: "center", css: "top:1060px;z-index:22", t0: b(44.5), t1: b(46), in: "pop", out: "fade", sfx: "pop" });
add({ html: `<div class="pill b" style="font-size:46px">📚 + 8 guías: PAU, calendario, costes…</div>`, cls: "center", css: "top:1220px;z-index:22", t0: b(45), t1: b(46), in: "up", out: "fade", sfx: "pop" });

/* ================= 46–52 · montaje ================= */
add({ cls: "bg grad", t0: b(46), t1: b(52), in: "none", out: "none", dout: 0 });
flash(b(46), "#fff", .2); sfx(b(46), "impact");
marquee("TODO · EN · UNA · WEB ·", b(46), b(52), 1450, 600, .4);
const MS = [["home", "Inicio"], ["res", "Test"], ["filtros", "Sueldos"], ["ficha", "Fichas"], ["cmp", "Comparar"], ["nota", "Nota"], ["fp", "FP"], ["becas", "Becas"], ["guias", "Guías"]];
MS.forEach(([s, lab], i) => {
  const n = 46 + i * .5, rot = (i % 2 ? 1 : -1) * (4 + rnd() * 8), dx = (rnd() - .5) * 160, from = i % 2 ? 1 : -1;
  add({ html: `<div class="card"><img src="shots/${s}.png"></div>`, css: `left:${320 + dx}px;top:${330 + (rnd() - .5) * 80}px;z-index:${10 + i}`, t0: b(n), t1: b(50.5), in: "none", out: "none",
    fn: (el, t, l) => {
      const k = E.back(cl(l / .3)); let x = from * 1300 * (1 - k), y = 0, r = rot + from * 40 * (1 - k), s = 1;
      if (t > b(50.5) - .4) { const q = E.inq(cl((t - (b(50.5) - .4)) / .4)); const a = i / MS.length * Math.PI * 2; x += Math.cos(a) * 2200 * q; y += Math.sin(a) * 2200 * q; r += 200 * q; }
      el.style.transform = `translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
    } });
  add({ html: lab, cls: "center mega", css: `top:150px;font-size:120px;color:#ffd23f;text-shadow:0 10px 30px rgba(0,0,0,.35);z-index:30`, t0: b(n), t1: b(n + .5), in: "zoom", out: "none", din: .15, dout: 0 });
  sfx(b(n), i % 2 ? "whoosh" : "pop"); punch(b(n), .035);
});
hit(b(50.5), .12, 50); lines(b(50.5), .5);
add({ html: "Y mucho<br>más 🔥", cls: "center mega", css: "top:620px;font-size:190px;color:#fff;text-shadow:0 14px 40px rgba(0,0,0,.35);z-index:30", t0: b(50.5), t1: b(52), in: "zoom", out: "none", din: .2, dout: 0, fn: glitch(b(51.5), b(52)) });
burst(b(50.75), { y: 820, n: 14, em: ["🔥", "✨", "🚀"] });

/* ================= 52–62 · cierre ================= */
const CW = [["Gratis.", "#fff", "#2a5bd7"], ["Sin registro.", "#0f2a3d", "#ffd23f"], ["Sin rollos.", "#ffd23f", "#0f2a3d"]];
CW.forEach(([w, bg, c], i) => { slam(w, b(52 + i), b(53 + i), bg, c, i === 1 ? 160 : 190); hit(b(52 + i), .07, 20); });
wipe(b(55), "linear-gradient(160deg,#2a5bd7,#1f6f86 55%,#22a866)", 540, 860, .45);
add({ html: "", css: "left:-460px;top:-40px;width:2000px;height:2000px;background:repeating-conic-gradient(from 0deg at 50% 50%,rgba(255,255,255,.08) 0 8deg,transparent 8deg 16deg)", t0: b(55), in: "fade", din: .5,
  fn: (el, t) => el.style.transform = `rotate(${t * 10}deg)` });
hit(b(55), .1, 30); ring(b(55), 540, 860); burst(b(55), { y: 860, n: 18, em: ["🎓", "🛠️", "🎯", "💶", "📚", "✨"] });
add({ html: `<div class="logo" style="font-size:92px"><i></i>Tu Ruta Académica</div>`, cls: "center", css: "top:790px;z-index:20", t0: b(55), in: "blur", din: .5, sfx: "whoosh" });
add({ html: `<div class="pill y" style="font-size:62px;padding:26px 46px">🔗 Enlace en la bio</div>`, cls: "center", css: "top:990px;z-index:20", t0: b(56), in: "pop", sfx: "pop",
  fn: (el, t, l) => { el.firstChild.style.transform = `scale(${1 + .06 * Math.abs(Math.sin(l * Math.PI / B))})`; } });
add({ html: "Test de universidad y FP · Nota sobre 14 · Sueldos · Becas", cls: "center", css: "top:1170px;font-size:36px;color:rgba(255,255,255,.9);font-weight:700;z-index:20", t0: b(56.5), in: "fade" });
add({ html: "Pásaselo a quien lo necesite 📲", cls: "center mega", css: "top:560px;font-size:64px;color:#fff;z-index:20", t0: b(57), in: "down", sfx: "pop" });
DUR = b(63);
