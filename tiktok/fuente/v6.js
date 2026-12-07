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

/* ===== Vídeo 6 · «La campaña» · técnicas de las 5 referencias con el contenido de la web ===== */
const C = (html, css, t0, t1, o = {}) => add(Object.assign({ html, css, t0, t1, in: "none", out: "none", dout: 0 }, o));
const BG = (bg, t0, t1, o = {}) => add(Object.assign({ cls: "bg", css: `background:${bg}`, t0, t1, in: "none", out: "none", dout: 0 }, o));
/* interpolación por claves: [[t,{props},ease?],...] */
function kf(t, keys) {
  if (t <= keys[0][0]) return Object.assign({}, keys[0][1]);
  let acc = Object.assign({}, keys[0][1]);
  for (let i = 0; i < keys.length - 1; i++) {
    const [ta, A] = keys[i], [tb, Bk, ez] = keys[i + 1];
    acc = Object.assign(acc, A);
    if (t <= tb) {
      const k = (E[ez || "io"])(cl((t - ta) / (tb - ta))), o = Object.assign({}, acc);
      for (const p in Bk) { const x = acc[p] ?? Bk[p]; o[p] = typeof Bk[p] === "number" ? x + (Bk[p] - x) * k : (k < .5 ? x : Bk[p]); }
      return o;
    }
  }
  return Object.assign(acc, keys[keys.length - 1][1]);
}
let _mc; const mw = (txt, font) => { _mc = _mc || document.createElement("canvas").getContext("2d"); _mc.font = font; return _mc.measureText(txt).width; };
const CEN = "translate(-50%,-50%)";
const cursor = (fill = "#111", stroke = "#fff") => `<svg width="90" height="110" viewBox="0 0 18 22"><path d="M1 1 L1 17 L5.5 13 L8.5 20 L11.5 18.6 L8.6 12 L14.5 12 Z" fill="${fill}" stroke="${stroke}" stroke-width="1.4" stroke-linejoin="round"/></svg>`;
const logoIco = (s = 240) => `<div style="width:${s}px;height:${s}px;border-radius:${s * .26}px;background:linear-gradient(135deg,#2a5bd7,#1f6f86 55%,#2fbf71);display:grid;place-items:center"><div style="width:${s * .42}px;height:${s * .42}px;border-radius:50%;background:transparent;box-shadow:inset 0 0 0 ${s * .085}px #fff"></div></div>`;
const extra = document.createElement("style"); extra.textContent = `
.ap{font-weight:600;color:#111;letter-spacing:-.02em;white-space:nowrap}
.opill{display:inline-flex;align-items:center;gap:16px;padding:16px 28px;border-radius:999px;background:rgba(22,20,34,.9);border:5px solid rgba(255,255,255,.92);box-shadow:0 0 34px rgba(255,255,255,.35),inset 0 0 22px rgba(255,255,255,.22);color:#fff;font-weight:800;font-size:46px;white-space:nowrap}
.olab{color:rgba(255,255,255,.6);font-weight:600;font-size:36px;text-align:center;margin-top:16px}
.glass{background:linear-gradient(180deg,rgba(255,255,255,.09),rgba(255,255,255,.03));border:3px solid rgba(255,255,255,.22);box-shadow:inset 0 0 40px rgba(255,255,255,.06),0 40px 90px -30px rgba(0,0,0,.8);border-radius:48px;color:#fff;overflow:hidden}
.ub{background:#fff;border-radius:34px;box-shadow:0 30px 70px -25px rgba(0,0,0,.28);color:#111;overflow:hidden}
.row{display:flex;align-items:center;gap:18px;font-size:40px;font-weight:700;padding:18px 0;border-top:2px solid #eee}
.mc{background:#ffd23f;border-radius:50px;border:8px solid #fff;box-shadow:0 40px 90px -30px rgba(0,0,0,.6);overflow:hidden;color:#0f2a3d}
`; document.head.appendChild(extra);

/* ============ A · 0–4 · estilo Apple: texto mínimo + zoom a través de la «O» ============ */
BG("#fff", -1, b(4));
C(logoIco(120), "left:50%;top:880px;z-index:5", 0, b(1), { base: CEN, in: "pop", out: "blur", din: .3, dout: .15, sfx: "pop" });
C("Presentamos", "left:0;right:0;top:850px;text-align:center;font-size:60px", b(1), b(2), { cls: "ap", in: "blur", out: "fade", din: .3, dout: .12 });
C("Tu Ruta Académica", "left:0;right:0;top:846px;text-align:center;font-size:68px;font-weight:800", b(2), b(2.75), { cls: "ap", in: "blur", out: "fade", din: .25, dout: .1 });
C(`¿Y después de la ES<span id="oo">O</span>?`, "left:0;right:0;top:850px;text-align:center;font-size:64px;font-weight:700;z-index:6", b(2.75), b(4), { cls: "ap", in: "blur", din: .25,
  fn: (el, t) => {
    if (t < b(3.3)) return;
    const o = el.querySelector("#oo"), fs = 64;
    el.style.transformOrigin = `${o.offsetLeft + fs * .07}px ${o.offsetTop + o.offsetHeight * .52}px`;
    el.style.transform = `scale(${1 + 260 * E.inq(cl((t - b(3.3)) / (b(4) - b(3.3))))})`; el.style.filter = "";
  } });
sfx(b(3.1), "riser"); sfx(b(3.5), "whoosh");

/* ============ B · 4–12 · estilo Opal: gráfico 3D → barra → píldora contador → corchetes ============ */
BG("radial-gradient(80% 50% at 50% 40%,#2b2443 0%,#0b0a12 72%)", b(4), b(18.6));
const BARS = [["Mat", 62], ["Len", 70], ["Ing", 55], ["His", 78], ["Bio", 66], ["Quí", 72], ["PAU", 90]];
C(`<div class="glass" style="width:860px;height:720px;padding:46px 50px;box-sizing:border-box;position:relative">
  <div style="font-size:38px;color:rgba(255,255,255,.55);font-weight:600">Tus notas</div>
  <div style="font-size:72px;font-weight:800">7,8 <span style="font-size:40px;color:rgba(255,255,255,.5)">media</span></div>
  <div style="position:absolute;left:50px;right:50px;top:300px;border-top:4px dashed rgba(255,255,255,.3)"></div>
  <div style="position:absolute;right:54px;top:256px;font-size:30px;color:rgba(255,255,255,.5)">corte</div>
  <div style="position:absolute;left:50px;right:50px;bottom:90px;height:420px;display:flex;align-items:flex-end;gap:26px">
  ${BARS.map(([l, h], i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end"><div class="bb" data-h="${h}" style="width:100%;border-radius:16px;background:${i === 6 ? "#2a2a3a" : "rgba(255,255,255,.2)"};height:0"></div></div>`).join("")}
  </div>
  <div style="position:absolute;left:50px;right:50px;bottom:30px;display:flex;gap:26px">${BARS.map(([l]) => `<div style="flex:1;text-align:center;font-size:30px;color:rgba(255,255,255,.55);font-weight:700">${l}</div>`).join("")}</div>
</div>`, "left:110px;top:560px;z-index:5", b(4), b(7), {
  fn: (el, t) => {
    const k = kf(t, [[b(4), { rx: 62, rz: -12, s: .8, y: 260, op: 0 }], [b(4.6), { rx: 52, rz: -9, s: .88, y: 140, op: 1 }, "out"], [b(5.6), { rx: 26, rz: -3, s: 1, y: 0, op: 1 }, "io"], [b(7), { rx: 0, rz: 0, s: 5.5, y: 0, op: 1 }, "inq"]]);
    el.style.transformOrigin = "765px 470px"; el.style.opacity = k.op;
    el.style.transform = `translateY(${k.y}px) perspective(1600px) rotateX(${k.rx}deg) rotateZ(${k.rz}deg) scale(${k.s})`;
    el.querySelectorAll(".bb").forEach((bb, i) => {
      bb.style.height = (+bb.dataset.h) * E.back(cl((t - b(4.3) - i * .06) / .45)) + "%";
      if (i === 6) { const f = cl((t - b(5.4)) / (b(6.7) - b(5.4))), c = [Math.round(0 + 255 * f), Math.round(229 - 91 * f), Math.round(255 - 255 * f)];
        bb.style.background = f > 0 ? `linear-gradient(0deg,rgb(${c}) ${f * 100}%,#2a2a3a ${f * 100}%)` : "#2a2a3a"; bb.style.boxShadow = f > 0 ? `0 0 ${40 + 60 * f}px rgba(${c},.8)` : ""; }
    });
  } });
for (let i = 0; i < 7; i++) sfx(b(4.3) + i * .06, "tick");
sfx(b(5.6), "whoosh"); sfx(b(6.3), "riser");
flash(b(7), "#fff", .3); punch(b(7), .1); shake(b(7), 30, .3); sfx(b(7), "impact");
const P3 = [["🎯", 0, 10.92, n => n.toFixed(2).replace(".", ","), "Tu nota", b(7)], ["💶", 0, 24, n => Math.round(n) + "k", "Sueldo", b(9)], ["🎓", 0, 56, n => Math.round(n), "Carreras", b(9.25)]];
P3.forEach(([ic, a, z, f, lab, t0], i) => {
  const fx = [215, 540, 865][i];
  C(`<div class="opill">${ic}<span class="v">0</span></div><div class="olab">${lab}</div>`, "left:0;top:0;z-index:10", t0, b(11.75), {
    out: "blur", dout: .25, sfx: i ? "pop" : null,
    fn: (el, t, l) => {
      const k = i === 0 ? kf(t, [[b(7), { x: 540, y: 860, s: .4 }], [b(7.3), { x: 540, y: 860, s: 1.7 }, "back"], [b(8.6), { x: 540, y: 860, s: 1.7 }], [b(9), { x: fx, y: 1180, s: 1 }, "expo"]])
        : kf(t, [[t0, { x: fx, y: 1180, s: .3 }], [t0 + .35, { x: fx, y: 1180, s: 1 }, "back"]]);
      el.style.transform = `translate(${k.x}px,${k.y}px) translate(-50%,-50%) scale(${k.s})`;
      el.querySelector(".v").textContent = f(a + (z - a) * E.out(cl((t - t0 - .05) / (i ? .6 : 1.4))));
    } });
});
for (let n = 7.1; n < 9.8; n += .25) sfx(b(n), "tick");
/* corchetes */
C(`<svg width="1080" height="1920" style="position:absolute;left:0;top:0"><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85">
<path class="br" d="M215 1110 V1050 H540 V990"/><path class="br" d="M865 1110 V1050 H540"/><path class="br" d="M540 1110 V1050"/></g></svg>`, "left:0;top:0;width:1080px;height:1920px;z-index:9", b(9.75), b(11.75), {
  out: "fade", dout: .2, fn: (el, t) => el.querySelectorAll(".br").forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L * (1 - E.out(cl((t - b(9.75)) / .45))); }) });
sfx(b(9.75), "whoosh");
C(`<div class="olab" style="margin:0 0 6px">Tu carrera</div><div style="font-size:120px;font-weight:850;color:#fff;letter-spacing:-.03em;text-shadow:0 0 40px rgba(140,180,255,.6)">Enfermería <span style="color:#43d189;font-size:80px">▲</span></div>`,
  "left:0;right:0;top:760px;text-align:center;z-index:10", b(10.25), b(11.75), { in: "blur", out: "blur", din: .4, dout: .25, sfx: "impact" });
punch(b(10.25), .06);

/* ============ C · 12–18 · icono con glitch → píxeles → logo → tarjeta → botón «Empezar» ============ */
C(`<div class="glass" style="width:240px;height:240px;border-radius:62px;display:grid;place-items:center;font-size:170px;font-weight:900">?</div>`, "left:50%;top:860px;z-index:10", b(12), b(13.6), {
  out: "fade", dout: .15,
  fn: (el, t, l) => {
    const y = -1100 * (1 - E.back(cl(l / .45)));
    let g = ""; if (t < b(12.7) && Math.floor(t * 60) % 3) { const d = 8 + 20 * rnd(); g = `drop-shadow(${d}px 0 #ff2d55) drop-shadow(${-d}px 0 #00e5ff)`; }
    el.style.filter = g; el.style.transform = `${CEN} translate(${g ? (rnd() - .5) * 30 : 0}px,${y}px)`;
  } });
sfx(b(12), "glitch"); sfx(b(12.4), "glitch");
C(`<div style="width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 0 30px 10px rgba(255,255,255,.8)"></div>`, "left:525px;top:0;z-index:12", b(12.9), b(13.5), {
  out: "fade", dout: .1, fn: (el, t, l) => { el.style.transform = `translateY(${-40 + 680 * E.inq(cl(l / (b(13.5) - b(12.9))))}px)`; } });
for (let i = 0; i < 144; i++) {
  const gx = i % 12, gy = Math.floor(i / 12), st = b(13.5) + rnd() * .25, vx = (rnd() - .5) * 500, vy = (rnd() - .5) * 500, col = ["#ff2d55", "#00e5ff", "#fff", "#8a8aa0", "#2a5bd7"][Math.floor(rnd() * 5)];
  C("", `left:${420 + gx * 20}px;top:${740 + gy * 20}px;width:18px;height:18px;background:${col};z-index:11`, st, st + .5, {
    fn: (el, t, l) => { el.style.opacity = l < .1 ? 1 : 1 - (l - .1) / .4; el.style.transform = `translate(${vx * E.out(l / .5)}px,${vy * E.out(l / .5)}px)`; } });
}
sfx(b(13.5), "glitch");
C(logoIco(240), "left:50%;top:860px;z-index:10", b(14), b(15.2), { base: CEN, in: "zoom", out: "none", din: .35,
  fn: (el, t) => { el.firstChild.style.boxShadow = `0 0 ${80 + 40 * Math.sin(t * 8)}px rgba(61,127,240,.9)`; } });
sfx(b(14), "impact"); punch(b(14), .07); ring(b(14), 540, 860, "#3d7ff0");
/* tarjeta que se convierte en botón */
C(`<div class="glass cardm" style="position:relative;box-sizing:border-box">
 <div class="ca" style="padding:44px 48px">
  <div style="display:flex;gap:26px;align-items:center">${logoIco(96)}<div><div style="font-size:52px;font-weight:800">Test de universidad</div><div style="font-size:34px;color:rgba(255,255,255,.6);font-weight:600">50 preguntas · 10 minutos</div></div></div>
  <div style="margin-top:34px;font-size:30px;color:rgba(255,255,255,.5);font-weight:700">TE DICE</div>
  ${["🎓 Qué carrera te encaja", "📚 Qué Bachillerato coger", "💶 Cuánto cobrarás", "🎯 Qué nota necesitas"].map(x => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:40px;font-weight:700;padding:20px 0;border-top:2px solid rgba(255,255,255,.1)">${x}<span style="width:70px;height:40px;border-radius:20px;background:#43d189;box-shadow:inset -32px 0 0 4px #fff"></span></div>`).join("")}
 </div>
 <div class="cb" style="position:absolute;inset:0;display:grid;place-items:center;font-size:58px;font-weight:800;opacity:0">▶&nbsp; Empezar el test</div>
 <div class="sh" style="position:absolute;top:-20%;bottom:-20%;width:140px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);left:-200px"></div>
</div>`, "left:50%;top:900px;z-index:10", b(15), b(18.3), { out: "zoom", dout: .25,
  fn: (el, t) => {
    const k = kf(t, [[b(15), { w: 860, h: 760, r: 48, s: 1.9, op: 0 }], [b(15.6), { w: 860, h: 760, r: 48, s: 1, op: 1 }, "expo"], [b(16.5), { w: 860, h: 760, r: 48, s: 1, op: 1 }], [b(17.1), { w: 640, h: 150, r: 75, s: 1, op: 1 }, "io"], [b(17.6), { s: 1 }], [b(17.7), { s: .92 }, "out"], [b(17.9), { s: 1 }, "back"]]);
    const c = el.firstElementChild; c.style.width = k.w + "px"; c.style.height = k.h + "px"; c.style.borderRadius = k.r + "px";
    el.style.opacity = k.op; el.style.transform = `${CEN} scale(${k.s})`;
    c.querySelector(".ca").style.opacity = 1 - cl((t - b(16.4)) / .2);
    c.querySelector(".cb").style.opacity = cl((t - b(17)) / .2);
    c.querySelector(".sh").style.left = (-200 + 1000 * cl((t - b(17.1)) / .45)) + "px";
    if (t > b(17.4)) c.style.background = "linear-gradient(90deg,#2a5bd7,#3d7ff0)";
  } });
sfx(b(15), "whoosh"); sfx(b(16.6), "whoosh"); sfx(b(17.7), "click"); ring(b(17.7), 540, 900, "#3d7ff0");

/* ============ D · 18–34 · estilo Uber: palabras + bola → logo → carrusel → tragaperras → tarjetas ============ */
const UW = [["Rápido", "#fff", "#111"], ["Gratis", "#111", "#fff"], ["Sin registro", "#fff", "#111"], ["Sin rollos", "#111", "#fff"]];
UW.forEach(([w, bg, c], i) => {
  const t0 = b(18.6 + i * .75), t1 = b(19.35 + i * .75);
  BG(bg, t0, i === 3 ? b(22) : t1);
  C(`${w} <span style="display:inline-grid;place-items:center;width:62px;height:62px;border-radius:50%;background:${c};color:${bg};font-size:40px;vertical-align:middle">✓</span>`, `left:0;right:0;top:800px;text-align:center;font-size:96px;font-weight:700;color:${c}`, t0, t1, { in: "up", din: .2, sfx: "pop" });
});
C(`<div style="width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#c9c9d2 60%,#8d8d99)"></div>`, "left:0;top:0;z-index:20", b(18.6), b(22.3), {
  fn: (el, t) => {
    const p = (t - b(18.6)) / b(.75), x = 260 + 560 * cl((t - b(18.6)) / (b(21.6) - b(18.6))), y = 1260 - 240 * Math.abs(Math.sin(Math.PI * p));
    const g = t > b(21.6) ? 1 + 70 * E.inq(cl((t - b(21.6)) / (b(22.2) - b(21.6)))) : 1;
    const gy = t > b(21.6) ? y + (860 - y) * cl((t - b(21.6)) / .3) : y;
    el.style.transform = `translate(${x - 40}px,${gy - 40}px) scale(${g})`;
    if (t > b(21.6)) el.firstChild.style.background = "#f2f2f4";
  } });
for (let i = 1; i < 5; i++) sfx(b(18.6 + i * .75), "click");
sfx(b(21.6), "whoosh");
BG("linear-gradient(180deg,#f7f7f9,#e7e7ec)", b(22.2), b(34.6));
/* icono → píldora con texto a máquina → carrusel */
const TXT = "Tu Ruta Académica";
C(`<div class="pl" style="background:#111;color:#fff;display:flex;align-items:center;justify-content:center;gap:22px;overflow:hidden;white-space:nowrap;font-size:56px;font-weight:700"><span class="ic" style="width:56px;height:56px;border-radius:50%;box-shadow:inset 0 0 0 12px #fff;flex:none"></span><span class="tx"></span></div>`, "left:50%;top:860px;z-index:10", b(22.2), b(24.6), {
  out: "fade", dout: .15,
  fn: (el, t) => {
    const k = kf(t, [[b(22.2), { w: 40, h: 40, r: 12, s: 1 }], [b(22.5), { w: 170, h: 170, r: 44 }, "back"], [b(23), { w: 170, h: 170, r: 44 }], [b(23.4), { w: 640, h: 140, r: 70 }, "expo"]]);
    const p = el.firstChild; p.style.width = k.w + "px"; p.style.height = k.h + "px"; p.style.borderRadius = k.r + "px"; el.style.transform = CEN;
    const n = Math.floor(TXT.length * cl((t - b(23.3)) / (b(24.3) - b(23.3)))); p.querySelector(".tx").textContent = TXT.slice(0, n);
    p.querySelector(".tx").style.display = t > b(23.25) ? "" : "none";
  } });
for (let i = 0; i < TXT.length; i++) sfx(b(23.3) + i * (b(1) / TXT.length), "type");
const CAR = ["🎓 Universidad", "🛠️ FP", "🧮 Nota sobre 14", "💸 Becas"];
C(`<div style="width:620px;overflow:hidden;border-radius:70px;background:#fff;box-shadow:0 30px 60px -25px rgba(0,0,0,.3)"><div class="st" style="display:flex">${CAR.map(c => `<div style="flex:0 0 620px;height:140px;display:grid;place-items:center;font-size:58px;font-weight:700">${c}</div>`).join("")}</div></div>
<div style="display:flex;gap:16px;justify-content:center;margin-top:28px">${CAR.map(() => `<i class="dt" style="width:18px;height:18px;border-radius:50%;background:#bbb;display:block"></i>`).join("")}</div>`, "left:50%;top:900px;z-index:10", b(24.6), b(27), {
  in: "fade", din: .15, out: "up", dout: .25,
  fn: (el, t) => {
    el.style.transform = CEN + (t > b(27) ? ` translateY(${-300 * E.inq(cl((t - b(27)) / .25))}px)` : "");
    let x = 0; for (let i = 1; i < 4; i++) x += E.expo(cl((t - b(24.6 + i * .6)) / .3));
    el.querySelector(".st").style.transform = `translateX(${-620 * x}px)`;
    el.querySelectorAll(".dt").forEach((d, i) => d.style.background = Math.round(x) === i ? "#111" : "#c4c4cc");
  } });
for (let i = 1; i < 4; i++) sfx(b(24.6 + i * .6), "whoosh");
/* tragaperras */
const SL = ["Medicina", "Derecho", "Psicología", "Arquitectura", "Informática", "Magisterio", "Biología", "Periodismo", "ADE", "Fisioterapia", "Turismo", "Veterinaria", "Química", "Historia", "Enfermería"];
const SLOTS = [].concat(SL, SL, SL); const FIN = SLOTS.length - 1;
C(`<div style="font-size:40px;font-weight:700;color:#111;margin:0 0 18px 10px">📍 Tu carrera ideal</div>
<div class="ub" style="width:840px;height:170px;display:flex;align-items:center;gap:26px;padding:0 40px;box-sizing:border-box"><span style="font-size:60px">🎓</span><div style="height:90px;overflow:hidden;flex:1"><div class="rl">${SLOTS.map(s => `<div style="height:90px;line-height:90px;font-size:62px;font-weight:800">${s}</div>`).join("")}</div></div><span style="width:34px;height:34px;border-radius:50%;border:6px solid #111"></span></div>`,
  "left:50%;top:880px;z-index:10", b(27), b(28.6), { base: CEN, in: "up", din: .3,
  fn: (el, t) => { const p = E.expo(cl((t - b(27)) / (b(28.4) - b(27)))); el.querySelector(".rl").style.transform = `translateY(${-90 * FIN * p}px)`; } });
{ let last = -1; for (let t = b(27); t < b(28.4); t += 1 / 120) { const i = Math.floor(FIN * E.expo(cl((t - b(27)) / (b(28.4) - b(27))))); if (i !== last && (t - (sfx.lt || 0)) > .035) { sfx(t, "tick"); sfx.lt = t; } last = i; } }
/* cursor */
C(cursor(), "left:0;top:0;z-index:30", b(28.2), b(31), { out: "fade", dout: .15,
  fn: (el, t) => {
    const k = kf(t, [[b(28.2), { x: 1000, y: 1500, s: 1 }], [b(28.8), { x: 760, y: 900, s: 1 }, "io"], [b(28.9), { s: .8 }], [b(29.05), { s: 1 }], [b(29.9), { x: 760, y: 900 }], [b(30.4), { x: 600, y: 1300 }, "io"], [b(30.5), { s: .8 }], [b(30.65), { s: 1 }]]);
    el.style.transform = `translate(${k.x}px,${k.y}px) scale(${k.s})`;
  } });
sfx(b(28.9), "click"); sfx(b(30.5), "click");
/* tarjeta que se expande → gira → progreso → aprobado */
const RT = (i, t) => `<div class="row">${i}<span>${t}</span></div>`;
C(`<div class="ub cardu" style="position:relative;box-sizing:border-box">
 <div class="f1" style="position:absolute;inset:0;padding:44px 50px">
  <div style="font-size:36px;color:#777;font-weight:700">Tu carrera</div>
  <div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:84px;font-weight:850;letter-spacing:-.03em">Enfermería</div><div style="font-size:120px">🩺</div></div>
  ${RT("💶", "24.000–30.000 €/año al empezar")}${RT("🎯", "Nota de corte 10,5–12,7")}${RT("⏱️", "4 años · 🕘 turnos")}${RT("📚", "Bach. Ciencias y Tecnología")}
  <div class="btn" style="margin-top:26px;height:110px;border-radius:22px;background:#111;color:#fff;display:grid;place-items:center;font-size:46px;font-weight:700">Calcular mi nota</div>
 </div>
 <div class="f2" style="position:absolute;inset:0;padding:54px 54px;opacity:0">
  <div class="tt" style="font-size:66px;font-weight:800;letter-spacing:-.02em">Calculando tu nota…</div>
  <div class="ts" style="font-size:38px;color:#777;font-weight:600;margin-top:6px">Comparando con la nota de corte</div>
  <div style="margin-top:40px;height:16px;border-radius:8px;background:#e6e6ea;overflow:hidden"><div class="pb" style="height:100%;width:0;background:#2a5bd7;border-radius:8px"></div></div>
 </div>
</div>`, "left:50%;top:920px;z-index:10", b(28.95), b(34), { out: "zoom", dout: .3,
  fn: (el, t) => {
    const k = kf(t, [[b(28.95), { w: 840, h: 170, y: 0, ry: 0 }], [b(29.5), { w: 880, h: 960, y: 40 }, "expo"], [b(31), { ry: 0, w: 880, h: 960 }], [b(31.4), { ry: 90, w: 860, h: 600 }, "inq"], [b(31.8), { ry: 0, w: 840, h: 330 }, "out"]]);
    const c = el.firstElementChild; c.style.width = k.w + "px"; c.style.height = k.h + "px";
    el.style.transform = `${CEN} translateY(${k.y}px) perspective(2000px) rotateY(${k.ry}deg)`; el.style.opacity = cl((t - b(28.95)) / .08);
    const back = t > b(31.4); c.querySelector(".f1").style.opacity = back ? 0 : cl((t - b(29.3)) / .2); c.querySelector(".f2").style.opacity = back ? 1 : 0;
    const bt = c.querySelector(".btn"); if (t > b(30.6) && !back) { bt.innerHTML = `<span style="width:50px;height:50px;border-radius:50%;border:7px solid rgba(255,255,255,.3);border-top-color:#fff;display:block;transform:rotate(${t * 900}deg)"></span>`; }
    else if (!back) bt.textContent = "Calcular mi nota";
    const pr = cl((t - b(31.8)) / (b(32.8) - b(31.8))), ok = t > b(32.9);
    c.querySelector(".pb").style.width = (ok ? 100 : E.io(pr) * 78) + "%"; c.querySelector(".pb").style.background = ok ? "#17955a" : "#2a5bd7";
    c.querySelector(".tt").innerHTML = ok ? "¡Te llega! ✅" : "Calculando tu nota…";
    c.querySelector(".ts").textContent = ok ? "Tu nota: 10,92 / 14 · corte 10,5" : "Comparando con la nota de corte";
  } });
sfx(b(29), "whoosh"); sfx(b(31.2), "whoosh"); sfx(b(32.9), "impact"); punch(b(32.9), .06);
C(`<div class="ub" style="width:840px;height:160px;display:flex;align-items:center;gap:24px;padding:0 40px;box-sizing:border-box"><span style="font-size:80px">🏫</span><div><div style="font-size:46px;font-weight:800">Universidade da Coruña</div><div style="font-size:34px;color:#777;font-weight:600">La más cercana · 124 km</div></div></div>`,
  "left:50%;top:1200px;z-index:11", b(33.25), b(34), { base: CEN, in: "left", out: "fade", din: .35, sfx: "whoosh" });

/* ============ E · 34–42 · estilo cartoon pop: pedestal → explosión → «¿BECAS?» → tarjeta amarilla → botón ============ */
wipe(b(34), "radial-gradient(60% 45% at 50% 45%,#3d7ff0,#163a9a 72%)", 600, 1300, .4, b(42.6)); sfx(b(34), "whoosh");
["left:-200px", "right:-200px"].forEach((s, i) => C("", `${s};top:-200px;width:700px;height:1600px;background:linear-gradient(180deg,rgba(255,240,180,.55),rgba(255,240,180,0));clip-path:polygon(${i ? "60% 0,100% 0,62% 100%,18% 100%" : "0 0,40% 0,82% 100%,38% 100%"});filter:blur(14px);z-index:3`, b(34.2), b(36), { in: "fade", din: .3, out: "fade", dout: .1 }));
C(`<div style="width:560px;height:140px;border-radius:50%;background:radial-gradient(#fff,#cfe0ff 70%);box-shadow:0 60px 0 -10px #102a7a,0 30px 80px rgba(0,0,0,.5)"></div>`, "left:260px;top:1150px;z-index:4", b(34.2), b(36), { in: "up", din: .4, out: "fade", dout: .1 });
C("🎓", "left:50%;top:1010px;font-size:330px;line-height:1;z-index:5", b(34.2), b(36), { out: "zoom", dout: .15,
  fn: (el, t, l) => { el.style.transform = `${CEN} translateY(${-20 * Math.sin(t * 5) - 900 * (1 - E.back(cl(l / .5)))}px) scaleX(${Math.cos(t * 5)})`; } });
sfx(b(34.6), "whoosh");
const sunburst = (t0, t1, c = "rgba(255,210,63,.95)") => C("", `left:-460px;top:-100px;width:2000px;height:2000px;background:repeating-conic-gradient(from 0deg at 50% 50%,${c} 0 9deg,transparent 9deg 18deg);z-index:2`, t0, t1, { in: "zoom", din: .3, fn: (el, t) => el.style.transform = `rotate(${t * 22}deg)` });
sunburst(b(36), b(37.8));
C(`<svg width="900" height="900" viewBox="0 0 100 100"><polygon fill="#fff" points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35"/></svg>`, "left:50%;top:960px;z-index:6", b(36), b(36.6), {
  fn: (el, t, l) => { const k = E.expo(cl(l / .35)); el.style.transform = `${CEN} rotate(${l * 90}deg) scale(${.1 + 1.2 * k})`; el.style.opacity = 1 - cl((l - .3) / .3); } });
hit(b(36), .14, 45); burst(b(36), { y: 960, n: 22, em: ["💶", "📚", "✏️", "📐", "💸", "🎓"], sp: 1900, size: [90, 170] });
C("¿Alguien ha dicho…", "left:0;right:0;top:620px;text-align:center;font-size:76px;font-weight:850;color:#fff;text-shadow:0 6px 0 #0f2a3d;z-index:8", b(36.5), b(37.9), { in: "up", din: .25, out: "zoom", dout: .2, sfx: "pop" });
C(`${"¡BECAS?".split("").map((ch, i) => `<span class="lt" style="display:inline-block">${ch}</span>`).join("")}`, "left:0;right:0;top:740px;text-align:center;font-size:230px;font-weight:900;letter-spacing:-.04em;color:#ffd23f;text-shadow:8px 10px 0 #0f2a3d;z-index:8", b(37), b(37.9), {
  out: "zoom", dout: .2, fn: (el, t) => el.querySelectorAll(".lt").forEach((s, i) => { const k = E.back(cl((t - b(37) - i * .045) / .25)); s.style.transform = `scale(${k}) rotate(${(1 - k) * -30}deg)`; s.style.opacity = cl(k * 3); }) });
for (let i = 0; i < 7; i++) sfx(b(37) + i * .045, "pop");
for (let i = 0; i < 6; i++) { const st = b(36.6) + i * .1, y0 = 300 + rnd() * 1000, r = -30 + rnd() * 60;
  C("💶", `left:0;top:${y0}px;font-size:120px;z-index:7`, st, st + .8, { fn: (el, t, l) => el.style.transform = `translate(${-200 + 1600 * l / .8}px,${-500 * l}px) rotate(${r + 300 * l}deg)` }); }
/* tarjeta amarilla con cambios a cada golpe */
const BEC = [["🎓", "Matrícula<br>gratis"], ["🏠", "2.700 €<br>residencia"], ["💶", "1.700 €<br>por renta"], ["💸", "Hasta<br>4.560 €"]];
C(`<div class="mc" style="width:900px;height:640px;position:relative">
 <div style="display:flex;align-items:center;gap:24px;padding:26px 36px;font-size:26px;font-weight:800;color:rgba(15,42,61,.6)"><span style="width:44px;height:44px;border-radius:12px;background:#2a5bd7;display:inline-block"></span>Becas · Matrícula · Residencia · Renta</div>
 ${BEC.map(([e, t], i) => `<div class="bi" style="position:absolute;left:0;right:0;top:110px;bottom:0;display:flex;align-items:center;justify-content:center;gap:40px;opacity:0"><span class="be" style="font-size:250px">${e}</span><span style="font-size:${i === 3 ? 112 : 96}px;font-weight:900;line-height:.95;letter-spacing:-.03em;color:${i === 3 ? "#0f6b43" : "#0f2a3d"}">${t}</span></div>`).join("")}
 <div class="bt" style="position:absolute;left:50%;bottom:44px;transform:translateX(-50%);padding:26px 54px;border-radius:26px;background:#2a5bd7;color:#fff;font-size:52px;font-weight:900;border:6px solid #fff;white-space:nowrap;opacity:0">🧮 Calcular mi beca</div>
</div>`, "left:50%;top:960px;z-index:9", b(37.9), b(41.5), { out: "zoom", dout: .2,
  fn: (el, t) => {
    const k = kf(t, [[b(37.9), { s: .1 }], [b(38.3), { s: 1 }, "back"], [b(40.1), { s: 1, y: 0 }], [b(40.4), { s: 1.12, y: -60 }, "out"]]);
    el.style.transform = `${CEN} translateY(${k.y || 0}px) scale(${k.s})`;
    let cur = -1; for (let i = 0; i < 4; i++) if (t >= b(38.4 + i * .5)) cur = i;
    el.querySelectorAll(".bi").forEach((d, i) => { const on = i === cur && t < b(40.1); d.style.opacity = on ? 1 : 0; const p = E.back(cl((t - b(38.4 + i * .5)) / .2)); d.querySelector(".be").style.transform = `scale(${on ? p : 0})`; });
    const bt = el.querySelector(".bt"); bt.style.opacity = cl((t - b(40.1)) / .15);
    const sq = t > b(40.85) && t < b(41.05) ? "scale(1.08,.86)" : "scale(1)"; bt.style.transform = `translateX(-50%) translateY(${t < b(40.1) ? 0 : -200}px) ${sq}`;
  } });
for (let i = 0; i < 4; i++) { sfx(b(38.4 + i * .5), "pop"); punch(b(38.4 + i * .5), .04); }
sfx(b(37.9), "whoosh");
C(cursor("#ffd23f", "#0f2a3d"), "left:0;top:0;z-index:30", b(40.3), b(41.4), {
  fn: (el, t) => { const k = kf(t, [[b(40.3), { x: 1000, y: 1550, s: 1.3 }], [b(40.8), { x: 620, y: 1060, s: 1.3 }, "io"], [b(40.85), { s: 1.05 }], [b(41.05), { s: 1.3 }]]); el.style.transform = `translate(${k.x}px,${k.y}px) scale(${k.s})`; } });
sfx(b(40.85), "click");
sunburst(b(41.4), b(42.6));
C(logoIco(300), "left:50%;top:860px;z-index:9", b(41.4), b(42.6), { base: CEN, in: "pop", din: .35, out: "zoom", dout: .2, sfx: "impact" });
C(`${"tú solo estudia.".split("").map(c => `<span class="lt" style="display:inline-block;white-space:pre">${c}</span>`).join("")}`, "left:0;right:0;top:1080px;text-align:center;font-size:90px;font-weight:900;color:#fff;text-shadow:0 6px 0 #0f2a3d;z-index:9", b(41.75), b(42.6), {
  out: "fade", dout: .1, fn: (el, t) => el.querySelectorAll(".lt").forEach((s, i) => { const k = cl((t - b(41.75) - i * .025) / .1); s.style.opacity = k; s.style.transform = `translateY(${(1 - k) * 30}px)`; }) });
punch(b(41.4), .1);

/* ============ F · 42.6–49.5 · Apple: palabras en diagonal → fila de móviles → órbita ============ */
BG("#fff", b(42.6), b(53.6));
const DW = [["Todo", 210, 760], ["en una", 520, 880], ["sola web", 800, 1000]];
const FNT = "700 96px Archivo";
DW.forEach(([w, x, y], i) => C(w, "left:0;top:0;font-size:96px;font-weight:700;color:#111;white-space:nowrap;z-index:5", b(42.6 + i * .5), b(45), {
  in: "none", out: "fade", dout: .15,
  fn: (el, t) => {
    const full = "Todo en una sola web", sp = mw(" ", FNT), tw = mw(full, FNT);
    const off = DW.slice(0, i).reduce((a, d) => a + mw(d[0], FNT) + sp, 0), fx = 540 - tw / 2 + off + mw(w, FNT) / 2;
    const k = kf(t, [[b(42.6 + i * .5), { x, y, o: 0, s: .9 }], [b(42.6 + i * .5) + .25, { x, y, o: 1, s: 1 }, "out"], [b(44.1), { x, y, o: 1, s: 1 }], [b(44.5), { x: fx, y: 880, s: 1 }, "expo"], [b(45), { s: 1.25, o: 1 }, "io"]]);
    el.style.opacity = k.o; el.style.transform = `translate(${k.x}px,${k.y}px) translate(-50%,-50%) scale(${k.s})`;
  } }));
DW.forEach((d, i) => sfx(b(42.6 + i * .5), "pop")); sfx(b(44.1), "whoosh");
const LS = ["res", "filtros", "nota", "fp", "becas"];
LS.forEach((s, i) => C(phone("l" + i, [s], "transform:scale(.5);transform-origin:0 0"), "left:0;top:0;width:280px;height:606px;z-index:" + (10 - Math.abs(i - 2)), b(45) + i * .05, b(47), {
  out: "fade", dout: .15,
  fn: (el, t, l) => {
    const k = E.expo(cl(l / .6)), sp = 1 + .25 * cl((t - b(45)) / (b(47) - b(45))), d = i - 2;
    const x = 540 + d * 200 * sp - 140, y = 640 + Math.abs(d) * 30 + 1300 * (1 - k);
    el.style.transform = `translate(${x}px,${y}px) perspective(1400px) rotateY(${-d * 16}deg) scale(${1 - Math.abs(d) * .08})`;
  } }));
sfx(b(45), "whoosh"); punch(b(45), .04);
const OW = [["120", "carreras", b(47)], ["23", "familias de FP", b(47.85)], ["8", "guías", b(48.7)]];
OW.forEach(([n, w, t0], i) => C(`<span style="color:${["#2a5bd7", "#7a4fd1", "#17955a"][i]};font-weight:850">${n}</span> ${w}`, "left:0;right:0;top:850px;text-align:center;font-size:96px;font-weight:700;color:#111;z-index:30;text-shadow:0 0 30px #fff,0 0 60px #fff", t0, t0 + b(.85), { in: "zoom", din: .2, out: "none", sfx: "pop" }));
["home", "res", "ficha", "nota", "fp", "guias"].forEach((s, i) => C(phone("o" + i, [s], "transform:scale(.3);transform-origin:0 0"), "left:0;top:0;width:168px;height:364px", b(47), b(49.55), {
  out: "zoom", dout: .2,
  fn: (el, t) => {
    const a = (t - b(47)) * 2.2 + i / 6 * Math.PI * 2, z = Math.sin(a), sc = .75 + .35 * (z + 1) / 2;
    const r = 430 * E.expo(cl((t - b(47)) / .5));
    el.style.zIndex = z > 0 ? 20 : 5; el.style.transform = `translate(${540 + Math.cos(a) * r - 84}px,${900 + z * 160 - 182}px) rotateY(${-Math.cos(a) * 40}deg) rotate(${Math.cos(a) * 12}deg) scale(${sc})`;
    el.style.opacity = .55 + .45 * (z + 1) / 2;
  } }));

/* ============ G · cierre Apple + aterrizaje estilo Pixury ============ */
[["Rápida.", 49.55], ["Gratis.", 50.3], ["Tuya.", 51.05]].forEach(([w, n], i) => C(w, `left:330px;top:${800 + i * 90}px;font-size:76px;font-weight:600;color:#111;z-index:5`, b(n), b(52), { in: "blur", din: .3, out: "fade", dout: .15, sfx: "pop" }));
C(`Eso es <span class="tr" style="color:#2a5bd7;font-weight:800;opacity:0">Tu Ruta.</span>`, "left:0;right:0;top:880px;text-align:center;font-size:84px;font-weight:600;color:#111;z-index:5", b(52.2), b(53.6), {
  in: "blur", din: .3, fn: (el, t) => el.querySelector(".tr").style.opacity = cl((t - b(52.85)) / .2) });
sfx(b(52.85), "pop");
/* escena oscura de mármol con rayos de luz */
BG("radial-gradient(90% 60% at 50% 20%,#1c2233 0%,#05060a 70%)", b(53.6), 1e9);
C(`<svg width="1080" height="1920"><g fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"><path d="M-50 1300 C 200 1250, 380 1450, 620 1380 S 980 1500, 1150 1420"/><path d="M-50 1500 C 260 1560, 420 1430, 700 1560 S 1000 1600, 1150 1540"/><path d="M200 1920 C 300 1700, 520 1660, 560 1450"/><path d="M900 1920 C 860 1760, 760 1650, 820 1450"/></g></svg>`, "left:0;top:0;z-index:1", b(53.6), 1e9, { in: "fade", din: .3 });
C("", "left:0;right:0;top:1180px;bottom:0;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,0));z-index:1", b(53.6), 1e9);
[[220, -14], [540, 0], [860, 14]].forEach(([x, r], i) => C("", `left:${x - 120}px;top:-200px;width:240px;height:1500px;background:linear-gradient(180deg,rgba(200,220,255,.55),rgba(200,220,255,0));filter:blur(26px);transform-origin:50% 0;z-index:2`, b(53.6), 1e9, {
  fn: (el, t) => { el.style.transform = `rotate(${r}deg)`; el.style.opacity = .45 + .25 * Math.sin(t * 3 + i * 2); } }));
for (let i = 0; i < 26; i++) { const x = rnd() * 1080, s = 14 + rnd() * 40, sp = 40 + rnd() * 120, y0 = 300 + rnd() * 1500, ph = rnd() * 6;
  C("", `left:${x}px;top:0;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d0,#e0b040 55%,rgba(224,176,64,0) 72%);z-index:3`, b(53.6), 1e9, {
    fn: (el, t) => { el.style.transform = `translate(${12 * Math.sin(t * 1.5 + ph)}px,${y0 - (t - b(53.6)) * sp}px)`; el.style.opacity = .35 + .4 * Math.sin(t * 2 + ph) ** 2; } }); }
const FALL = ["res", "filtros", "nota", "becas"];
FALL.forEach((s, i) => {
  const land = b(55) + i * .14, x = 540 + (i - 1.5) * 232 - 106;
  C(`<div style="position:relative">${phone("f" + i, [s], "transform:scale(.38);transform-origin:0 0")}<div style="position:absolute;left:0;top:466px;width:213px;height:461px;overflow:hidden;opacity:.22;transform:scaleY(-1);transform-origin:50% 0;-webkit-mask-image:linear-gradient(0deg,#000 0%,transparent 40%)">${phone("fr" + i, [s], "transform:scale(.38);transform-origin:0 0")}</div></div>`,
    `left:0;top:0;width:213px;height:461px;z-index:${10 + i}`, b(53.6) + i * .14, 1e9, {
    fn: (el, t) => {
      const p = cl((t - (land - .75)) / .75), y = 560 - 1900 * (1 - E.inq(p) ** .9 * 1) * (p < 1 ? 1 : 0);
      const r = (1 - p) * (i % 2 ? 60 : -60), bounce = t > land ? Math.exp(-(t - land) * 12) * Math.sin((t - land) * 40) * 14 : 0;
      el.style.transform = `translate(${x}px,${p < 1 ? 560 - 1900 * (1 - E.inq(p)) : 560 - Math.abs(bounce)}px) rotate(${r}deg)`;
    } });
  sfx(land, "impact"); punch(land, .04);
  C("", `left:${x + 106 - 160}px;top:1010px;width:320px;height:60px;border-radius:50%;border:6px solid rgba(255,255,255,.7);z-index:9`, land, land + .5, {
    fn: (el, t, l) => { const k = E.expo(cl(l / .5)); el.style.transform = `scale(${.3 + 1.4 * k})`; el.style.opacity = 1 - k; } });
  burst(land, { x: x + 106, y: 1030, n: 8, em: ["✨"], sp: 700, g: 1800, life: .7, size: [26, 50] });
});
shake(b(55) + .42, 34, .35);
sfx(b(54.2), "whoosh");
C("Todo lo que necesitas para decidir qué estudiar", "left:90px;right:90px;top:300px;text-align:center;font-size:58px;font-weight:800;color:#fff;line-height:1.1;z-index:12", b(56.2), 1e9, { in: "blur", din: .5 });
C(`<div class="logo" style="font-size:78px"><i></i>Tu Ruta Académica</div>`, "left:0;right:0;top:1180px;z-index:12", b(56.7), 1e9, { in: "blur", din: .6, sfx: "whoosh" });
C(`<div class="pill y" style="font-size:56px">🔗 Enlace en la bio</div>`, "left:0;right:0;top:1330px;text-align:center;z-index:12", b(57.7), 1e9, { in: "pop", sfx: "pop",
  fn: (el, t, l) => { el.firstChild.style.transform = `scale(${1 + .05 * Math.abs(Math.sin(l * Math.PI / B))})`; } });
DUR = b(64);
