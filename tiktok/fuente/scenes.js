/* ===== Escenas reutilizables (estilo del vídeo 6). Todos los tiempos en beats; T(x)=b(x). ===== */
let _pid = 0; const PID = () => "q" + (_pid++);

/* ---------- Apple: logo + palabras + frase con zoom a través de una «o» ({o} marca la letra) ---------- */
function appleIntro(t0, words, phrase, o = {}) {
  const fs = o.fs || 64;
  BG("#fff", t0 === 0 ? -1 : b(t0), b(t0 + 2 + words.length));
  C(logoIco(120), "left:50%;top:880px;z-index:5", t0 === 0 ? 0 : b(t0), b(t0 + 1), { base: CEN, in: "pop", out: "blur", din: .3, dout: .15, sfx: "pop" });
  words.forEach((w, i) => C(w, `left:0;right:0;top:850px;text-align:center;font-size:${i === words.length - 1 ? 68 : 60}px;font-weight:${i === words.length - 1 ? 800 : 600}`, b(t0 + 1 + i), b(t0 + 2 + i - (i === words.length - 1 ? .25 : 0)), { cls: "ap", in: "blur", out: "fade", din: .28, dout: .1 }));
  const s = t0 + 1 + words.length - .25, z0 = s + .55, z1 = s + 1.25, id = PID();
  C(phrase.replace("{o}", `<span id="${id}">`).replace("{/o}", "</span>"), `left:0;right:0;top:850px;text-align:center;font-size:${fs}px;font-weight:700;z-index:6`, b(s), b(z1), {
    cls: "ap", in: "blur", din: .25,
    fn: (el, t) => {
      if (t < b(z0)) return;
      const q = el.querySelector("#" + id), up = q.textContent === q.textContent.toUpperCase();
      el.style.transformOrigin = `${q.offsetLeft + fs * (up ? .07 : .055)}px ${q.offsetTop + q.offsetHeight * (up ? .52 : .62)}px`;
      el.style.transform = `scale(${1 + (up ? 260 : 380) * E.inq(cl((t - b(z0)) / (b(z1) - b(z0))))})`; el.style.filter = "";
    } });
  sfx(b(s + .35), "riser"); sfx(b(z0 + .2), "whoosh");
  return z1;
}

/* ---------- Opal: gráfico 3D → buceo en la última barra → píldora contador → más píldoras → corchetes → titular ---------- */
const DARK = "radial-gradient(80% 50% at 50% 40%,#2b2443 0%,#0b0a12 72%)";
function opalChart(t0, o) {
  const n = o.bars.length, bw = (760 - 26 * (n - 1)) / n, ox = 50 + 760 - bw / 2;
  C(`<div class="glass" style="width:860px;height:720px;padding:46px 50px;box-sizing:border-box;position:relative">
  <div style="font-size:38px;color:rgba(255,255,255,.55);font-weight:600">${o.title}</div>
  <div style="font-size:72px;font-weight:800">${o.big}</div>
  <div style="position:absolute;left:50px;right:50px;top:300px;border-top:4px dashed rgba(255,255,255,.3)"></div>
  <div style="position:absolute;right:54px;top:256px;font-size:30px;color:rgba(255,255,255,.5)">${o.line || ""}</div>
  <div style="position:absolute;left:50px;right:50px;bottom:90px;height:420px;display:flex;align-items:flex-end;gap:26px">
  ${o.bars.map(([l, h], i) => `<div style="flex:1;display:flex;flex-direction:column;align-items:center;height:100%;justify-content:flex-end"><div class="bb" data-h="${h}" style="width:100%;border-radius:16px;background:${i === n - 1 ? "#2a2a3a" : "rgba(255,255,255,.2)"};height:0"></div></div>`).join("")}
  </div>
  <div style="position:absolute;left:50px;right:50px;bottom:30px;display:flex;gap:26px">${o.bars.map(([l]) => `<div style="flex:1;text-align:center;font-size:${n > 6 ? 30 : 34}px;color:rgba(255,255,255,.55);font-weight:700;white-space:nowrap">${l}</div>`).join("")}</div>
</div>`, "left:110px;top:560px;z-index:5", b(t0), b(t0 + 3), {
    fn: (el, t) => {
      const k = kf(t, [[b(t0), { rx: 62, rz: -12, s: .8, y: 260, op: 0 }], [b(t0 + .6), { rx: 52, rz: -9, s: .88, y: 140, op: 1 }, "out"], [b(t0 + 1.6), { rx: 26, rz: -3, s: 1, y: 0, op: 1 }, "io"], [b(t0 + 3), { rx: 0, rz: 0, s: 5.5, y: 0, op: 1 }, "inq"]]);
      el.style.transformOrigin = `${ox}px 470px`; el.style.opacity = k.op;
      el.style.transform = `translateY(${k.y}px) perspective(1600px) rotateX(${k.rx}deg) rotateZ(${k.rz}deg) scale(${k.s})`;
      el.querySelectorAll(".bb").forEach((bb, i) => {
        bb.style.height = (+bb.dataset.h) * E.back(cl((t - b(t0 + .3) - i * .06) / .45)) + "%";
        if (i === n - 1) { const f = cl((t - b(t0 + 1.4)) / (b(t0 + 2.7) - b(t0 + 1.4))), c = [Math.round(255 * f), Math.round(229 - 91 * f), Math.round(255 - 255 * f)];
          bb.style.background = f > 0 ? `linear-gradient(0deg,rgb(${c}) ${f * 100}%,#2a2a3a ${f * 100}%)` : "#2a2a3a"; bb.style.boxShadow = f > 0 ? `0 0 ${40 + 60 * f}px rgba(${c},.8)` : ""; }
      });
    } });
  for (let i = 0; i < n; i++) sfx(b(t0 + .3) + i * .06, "tick");
  sfx(b(t0 + 1.6), "whoosh"); sfx(b(t0 + 2.3), "riser");
  const D = t0 + 3; flash(b(D), "#fff", .3); punch(b(D), .1); shake(b(D), 30, .3); sfx(b(D), "impact");
  const P = [[...o.pill, b(D)], ...o.pills.map((p, i) => [...p, b(D + 2 + i * .25)])];
  const end = D + 4.75;
  P.forEach(([ic, a, z, f, lab, st], i) => {
    const fx = [215, 540, 865][i];
    C(`<div class="opill">${ic}<span class="v">${f(a)}</span></div><div class="olab">${lab}</div>`, "left:0;top:0;z-index:10", st, b(end), {
      out: "blur", dout: .25, sfx: i ? "pop" : null,
      fn: (el, t) => {
        const k = i === 0 ? kf(t, [[b(D), { x: 540, y: 860, s: .4 }], [b(D + .3), { x: 540, y: 860, s: 1.7 }, "back"], [b(D + 1.6), { x: 540, y: 860, s: 1.7 }], [b(D + 2), { x: fx, y: 1180, s: 1 }, "expo"]])
          : kf(t, [[st, { x: fx, y: 1180, s: .3 }], [st + .35, { x: fx, y: 1180, s: 1 }, "back"]]);
        el.style.transform = `translate(${k.x}px,${k.y}px) translate(-50%,-50%) scale(${k.s})`;
        el.querySelector(".v").textContent = f(a + (z - a) * E.out(cl((t - st - .05) / (i ? .6 : 1.4))));
      } });
  });
  for (let x = D + .1; x < D + 2.8; x += .25) sfx(b(x), "tick");
  C(`<svg width="1080" height="1920" style="position:absolute;left:0;top:0"><g fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".85">
<path class="br" d="M215 1110 V1050 H540 V990"/><path class="br" d="M865 1110 V1050 H540"/><path class="br" d="M540 1110 V1050"/></g></svg>`, "left:0;top:0;width:1080px;height:1920px;z-index:9", b(D + 2.75), b(end), {
    out: "fade", dout: .2, fn: (el, t) => el.querySelectorAll(".br").forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L * (1 - E.out(cl((t - b(D + 2.75)) / .45))); }) });
  sfx(b(D + 2.75), "whoosh");
  C(`<div class="olab" style="margin:0 0 6px">${o.top[0]}</div><div style="font-size:${o.top[2] || 120}px;font-weight:850;color:#fff;letter-spacing:-.03em;text-shadow:0 0 40px rgba(140,180,255,.6);white-space:nowrap">${o.top[1]} <span style="color:#43d189;font-size:80px">▲</span></div>`,
    "left:0;right:0;top:760px;text-align:center;z-index:10", b(D + 3.25), b(end), { in: "blur", out: "blur", din: .4, dout: .25, sfx: "impact" });
  punch(b(D + 3.25), .06);
  return end;
}

/* ---------- Opal: «?» con glitch → luz → píxeles → logo ---------- */
function glitchLogo(t0, glyph = "?") {
  C(`<div class="glass" style="width:240px;height:240px;border-radius:62px;display:grid;place-items:center;font-size:${glyph.length > 1 ? 130 : 170}px;font-weight:900">${glyph}</div>`, "left:50%;top:860px;z-index:10", b(t0), b(t0 + 1.6), {
    out: "fade", dout: .15,
    fn: (el, t, l) => {
      const y = -1100 * (1 - E.back(cl(l / .45)));
      let g = ""; if (t < b(t0 + .7) && Math.floor(t * 60) % 3) { const d = 8 + 20 * rnd(); g = `drop-shadow(${d}px 0 #ff2d55) drop-shadow(${-d}px 0 #00e5ff)`; }
      el.style.filter = g; el.style.transform = `${CEN} translate(${g ? (rnd() - .5) * 30 : 0}px,${y}px)`;
    } });
  sfx(b(t0), "glitch"); sfx(b(t0 + .4), "glitch");
  C(`<div style="width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 0 30px 10px rgba(255,255,255,.8)"></div>`, "left:525px;top:0;z-index:12", b(t0 + .9), b(t0 + 1.5), {
    out: "fade", dout: .1, fn: (el, t, l) => { el.style.transform = `translateY(${-40 + 680 * E.inq(cl(l / (b(t0 + 1.5) - b(t0 + .9))))}px)`; } });
  for (let i = 0; i < 144; i++) {
    const gx = i % 12, gy = Math.floor(i / 12), st = b(t0 + 1.5) + rnd() * .25, vx = (rnd() - .5) * 500, vy = (rnd() - .5) * 500, col = ["#ff2d55", "#00e5ff", "#fff", "#8a8aa0", "#2a5bd7"][Math.floor(rnd() * 5)];
    C("", `left:${420 + gx * 20}px;top:${740 + gy * 20}px;width:18px;height:18px;background:${col};z-index:11`, st, st + .5, {
      fn: (el, t, l) => { el.style.opacity = l < .1 ? 1 : 1 - (l - .1) / .4; el.style.transform = `translate(${vx * E.out(l / .5)}px,${vy * E.out(l / .5)}px)`; } });
  }
  sfx(b(t0 + 1.5), "glitch");
  C(logoIco(240), "left:50%;top:860px;z-index:10", b(t0 + 2), b(t0 + 3.2), { base: CEN, in: "zoom", out: "none", din: .35,
    fn: (el, t) => { el.firstChild.style.boxShadow = `0 0 ${80 + 40 * Math.sin(t * 8)}px rgba(61,127,240,.9)`; } });
  sfx(b(t0 + 2), "impact"); punch(b(t0 + 2), .07); ring(b(t0 + 2), 540, 860, "#3d7ff0");
  return t0 + 3;
}

/* ---------- Opal: tarjeta de cristal que se convierte en botón ---------- */
function cardButton(t0, o) {
  C(`<div class="glass" style="position:relative;box-sizing:border-box">
 <div class="ca" style="padding:44px 48px">
  <div style="display:flex;gap:26px;align-items:center">${logoIco(96)}<div><div style="font-size:52px;font-weight:800">${o.title}</div><div style="font-size:34px;color:rgba(255,255,255,.6);font-weight:600">${o.sub}</div></div></div>
  <div style="margin-top:34px;font-size:30px;color:rgba(255,255,255,.5);font-weight:700">${o.label || "TE DICE"}</div>
  ${o.rows.map(x => `<div style="display:flex;justify-content:space-between;align-items:center;font-size:40px;font-weight:700;padding:20px 0;border-top:2px solid rgba(255,255,255,.1)">${x}<span style="width:70px;height:40px;border-radius:20px;background:#43d189;box-shadow:inset -32px 0 0 4px #fff;flex:none"></span></div>`).join("")}
 </div>
 <div class="cb" style="position:absolute;inset:0;display:grid;place-items:center;font-size:56px;font-weight:800;opacity:0;white-space:nowrap">${o.btn}</div>
 <div class="sh" style="position:absolute;top:-20%;bottom:-20%;width:140px;background:linear-gradient(90deg,transparent,rgba(255,255,255,.55),transparent);transform:skewX(-20deg);left:-200px"></div>
</div>`, "left:50%;top:900px;z-index:10", b(t0), b(t0 + 3.3), { out: "zoom", dout: .25,
    fn: (el, t) => {
      const k = kf(t, [[b(t0), { w: 860, h: 760, r: 48, s: 1.9, op: 0 }], [b(t0 + .6), { w: 860, h: 760, r: 48, s: 1, op: 1 }, "expo"], [b(t0 + 1.5), { w: 860, h: 760, r: 48, s: 1, op: 1 }], [b(t0 + 2.1), { w: 680, h: 150, r: 75, s: 1, op: 1 }, "io"], [b(t0 + 2.6), { s: 1 }], [b(t0 + 2.7), { s: .92 }, "out"], [b(t0 + 2.9), { s: 1 }, "back"]]);
      const c = el.firstElementChild; c.style.width = k.w + "px"; c.style.height = k.h + "px"; c.style.borderRadius = k.r + "px";
      el.style.opacity = k.op; el.style.transform = `${CEN} scale(${k.s})`;
      c.querySelector(".ca").style.opacity = 1 - cl((t - b(t0 + 1.4)) / .2);
      c.querySelector(".cb").style.opacity = cl((t - b(t0 + 2)) / .2);
      c.querySelector(".sh").style.left = (-200 + 1000 * cl((t - b(t0 + 2.1)) / .45)) + "px";
      c.style.background = t > b(t0 + 2.4) ? "linear-gradient(90deg,#2a5bd7,#3d7ff0)" : "";
    } });
  sfx(b(t0), "whoosh"); sfx(b(t0 + 1.6), "whoosh"); sfx(b(t0 + 2.7), "click"); ring(b(t0 + 2.7), 540, 900, "#3d7ff0");
  return t0 + 3.3;
}

/* ---------- Uber: palabras con fondo alterno y bola que acaba en cortinilla clara ---------- */
const LIGHT = "linear-gradient(180deg,#f7f7f9,#e7e7ec)";
function uberWords(t0, words, lightEnd) {
  words.forEach((w, i) => {
    const bg = i % 2 ? "#111" : "#fff", c = i % 2 ? "#fff" : "#111", a = b(t0 + i * .75), z = b(t0 + .75 + i * .75);
    BG(bg, a, i === words.length - 1 ? b(t0 + words.length * .75 + .8) : z);
    C(`${w} <span style="display:inline-grid;place-items:center;width:62px;height:62px;border-radius:50%;background:${c};color:${bg};font-size:40px;vertical-align:middle">✓</span>`, `left:0;right:0;top:800px;text-align:center;font-size:92px;font-weight:700;color:${c};white-space:nowrap`, a, z, { in: "up", din: .2, sfx: "pop" });
  });
  const e = t0 + words.length * .75;
  C(`<div style="width:80px;height:80px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#c9c9d2 60%,#8d8d99)"></div>`, "left:0;top:0;z-index:20", b(t0), b(e + .7), {
    fn: (el, t) => {
      const p = (t - b(t0)) / b(.75), x = 260 + 560 * cl((t - b(t0)) / (b(e) - b(t0))), y = 1260 - 240 * Math.abs(Math.sin(Math.PI * p));
      const g = t > b(e) ? 1 + 70 * E.inq(cl((t - b(e)) / (b(e + .6) - b(e)))) : 1, gy = t > b(e) ? y + (860 - y) * cl((t - b(e)) / .3) : y;
      el.style.transform = `translate(${x - 40}px,${gy - 40}px) scale(${g})`; el.firstChild.style.background = t > b(e) ? "#f2f2f4" : "";
    } });
  for (let i = 1; i < words.length; i++) sfx(b(t0 + i * .75), "click");
  sfx(b(e), "whoosh");
  BG(LIGHT, b(e + .6), b(lightEnd));
  return e + .6;
}
/* icono negro → píldora con texto a máquina */
function typePill(t0, txt) {
  C(`<div style="background:#111;color:#fff;display:flex;align-items:center;justify-content:center;gap:22px;overflow:hidden;white-space:nowrap;font-size:54px;font-weight:700"><span style="width:56px;height:56px;border-radius:50%;box-shadow:inset 0 0 0 12px #fff;flex:none"></span><span class="tx"></span></div>`, "left:50%;top:860px;z-index:10", b(t0), b(t0 + 2.4), {
    out: "fade", dout: .15,
    fn: (el, t) => {
      const k = kf(t, [[b(t0), { w: 40, h: 40, r: 12 }], [b(t0 + .3), { w: 170, h: 170, r: 44 }, "back"], [b(t0 + .8), { w: 170, h: 170, r: 44 }], [b(t0 + 1.2), { w: 700, h: 140, r: 70 }, "expo"]]);
      const p = el.firstChild; p.style.width = k.w + "px"; p.style.height = k.h + "px"; p.style.borderRadius = k.r + "px"; el.style.transform = CEN;
      const tx = p.querySelector(".tx"); tx.textContent = txt.slice(0, Math.floor(txt.length * cl((t - b(t0 + 1.1)) / b(1)))); tx.style.display = t > b(t0 + 1.05) ? "" : "none";
    } });
  for (let i = 0; i < txt.length; i++) sfx(b(t0 + 1.1) + i * (b(1) / txt.length), "type");
  return t0 + 2.4;
}
/* carrusel de píldoras con puntos */
function carousel(t0, items) {
  const W = 680, e = t0 + items.length * .6;
  C(`<div style="width:${W}px;overflow:hidden;border-radius:70px;background:#fff;box-shadow:0 30px 60px -25px rgba(0,0,0,.3)"><div class="st" style="display:flex">${items.map(c => `<div style="flex:0 0 ${W}px;height:140px;display:grid;place-items:center;font-size:54px;font-weight:700;white-space:nowrap">${c}</div>`).join("")}</div></div>
<div style="display:flex;gap:16px;justify-content:center;margin-top:28px">${items.map(() => `<i class="dt" style="width:18px;height:18px;border-radius:50%;background:#bbb;display:block"></i>`).join("")}</div>`, "left:50%;top:900px;z-index:10", b(t0), b(e), {
    in: "fade", din: .15, out: "up", dout: .25,
    fn: (el, t) => {
      el.style.transform = CEN + (t > b(e) ? ` translateY(${-300 * E.inq(cl((t - b(e)) / .25))}px)` : "");
      let x = 0; for (let i = 1; i < items.length; i++) x += E.expo(cl((t - b(t0 + i * .6)) / .3));
      el.querySelector(".st").style.transform = `translateX(${-W * x}px)`;
      el.querySelectorAll(".dt").forEach((d, i) => d.style.background = Math.round(x) === i ? "#111" : "#c4c4cc");
    } });
  for (let i = 1; i < items.length; i++) sfx(b(t0 + i * .6), "whoosh");
  return e;
}
/* tragaperras + cursor + tarjeta que se expande, gira, progresa y aprueba */
function slotCard(t0, o) {
  const SLOTS = [].concat(o.list, o.list, o.list, [o.final]), FIN = SLOTS.length - 1;
  C(`<div style="font-size:40px;font-weight:700;color:#111;margin:0 0 18px 10px">${o.label}</div>
<div class="ub" style="width:840px;height:170px;display:flex;align-items:center;gap:26px;padding:0 40px;box-sizing:border-box"><span style="font-size:60px">${o.icon}</span><div style="height:90px;overflow:hidden;flex:1"><div class="rl">${SLOTS.map(s => `<div style="height:90px;line-height:90px;font-size:${o.slotFs || 62}px;font-weight:800;white-space:nowrap">${s}</div>`).join("")}</div></div><span style="width:34px;height:34px;border-radius:50%;border:6px solid #111;flex:none"></span></div>`,
    "left:50%;top:880px;z-index:10", b(t0), b(t0 + 1.6), { base: CEN, in: "up", din: .3,
    fn: (el, t) => { el.querySelector(".rl").style.transform = `translateY(${-90 * FIN * E.expo(cl((t - b(t0)) / b(1.4)))}px)`; } });
  { let lt = 0; for (let t = b(t0); t < b(t0 + 1.4); t += 1 / 120) { const i = Math.floor(FIN * E.expo(cl((t - b(t0)) / b(1.4)))); if (i !== (slotCard.li ?? -1) && t - lt > .035) { sfx(t, "tick"); lt = t; } slotCard.li = i; } }
  const c0 = t0 + 1.2;
  C(cursor(), "left:0;top:0;z-index:30", b(c0), b(c0 + 2.8), { out: "fade", dout: .15,
    fn: (el, t) => {
      const k = kf(t, [[b(c0), { x: 1000, y: 1500, s: 1 }], [b(c0 + .6), { x: 760, y: 900, s: 1 }, "io"], [b(c0 + .7), { s: .8 }], [b(c0 + .85), { s: 1 }], [b(c0 + 1.7), { x: 760, y: 900 }], [b(c0 + 2.2), { x: 600, y: 1300 }, "io"], [b(c0 + 2.3), { s: .8 }], [b(c0 + 2.45), { s: 1 }]]);
      el.style.transform = `translate(${k.x}px,${k.y}px) scale(${k.s})`;
    } });
  sfx(b(c0 + .7), "click"); sfx(b(c0 + 2.3), "click");
  const a = c0 + .75, RT = ([i, t]) => `<div class="row">${i}<span>${t}</span></div>`;
  C(`<div class="ub" style="position:relative;box-sizing:border-box">
 <div class="f1" style="position:absolute;inset:0;padding:44px 50px">
  <div style="font-size:36px;color:#777;font-weight:700">${o.head}</div>
  <div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:${o.titleFs || 84}px;font-weight:850;letter-spacing:-.03em;line-height:1.05">${o.title}</div><div style="font-size:120px">${o.emoji}</div></div>
  ${o.rows.map(RT).join("")}
  <div class="btn" style="margin-top:26px;height:110px;border-radius:22px;background:#111;color:#fff;display:grid;place-items:center;font-size:46px;font-weight:700">${o.btn}</div>
 </div>
 <div class="f2" style="position:absolute;inset:0;padding:54px 54px;opacity:0">
  <div class="tt" style="font-size:66px;font-weight:800;letter-spacing:-.02em"></div>
  <div class="ts" style="font-size:38px;color:#777;font-weight:600;margin-top:6px"></div>
  <div style="margin-top:40px;height:16px;border-radius:8px;background:#e6e6ea;overflow:hidden"><div class="pb" style="height:100%;width:0;background:#2a5bd7;border-radius:8px"></div></div>
 </div>
</div>`, "left:50%;top:920px;z-index:10", b(a), b(a + 5.05), { out: "zoom", dout: .3,
    fn: (el, t) => {
      const k = kf(t, [[b(a), { w: 840, h: 170, y: 0, ry: 0 }], [b(a + .55), { w: 880, h: 960, y: 40 }, "expo"], [b(a + 2.05), { ry: 0, w: 880, h: 960 }], [b(a + 2.45), { ry: 90, w: 860, h: 600 }, "inq"], [b(a + 2.85), { ry: 0, w: 840, h: 330 }, "out"]]);
      const c = el.firstElementChild; c.style.width = k.w + "px"; c.style.height = k.h + "px";
      el.style.transform = `${CEN} translateY(${k.y}px) perspective(2000px) rotateY(${k.ry}deg)`; el.style.opacity = cl((t - b(a)) / .08);
      const back = t > b(a + 2.45); c.querySelector(".f1").style.opacity = back ? 0 : cl((t - b(a + .35)) / .2); c.querySelector(".f2").style.opacity = back ? 1 : 0;
      const bt = c.querySelector(".btn"); if (t > b(a + 1.65) && !back) bt.innerHTML = `<span style="width:50px;height:50px;border-radius:50%;border:7px solid rgba(255,255,255,.3);border-top-color:#fff;display:block;transform:rotate(${t * 900}deg)"></span>`; else if (!back) bt.textContent = o.btn;
      const pr = cl((t - b(a + 2.85)) / b(1)), ok = t > b(a + 3.95);
      c.querySelector(".pb").style.width = (ok ? 100 : E.io(pr) * 78) + "%"; c.querySelector(".pb").style.background = ok ? "#17955a" : "#2a5bd7";
      c.querySelector(".tt").innerHTML = ok ? o.ok[0] : o.calc[0]; c.querySelector(".ts").textContent = ok ? o.ok[1] : o.calc[1];
    } });
  sfx(b(a), "whoosh"); sfx(b(a + 2.25), "whoosh"); sfx(b(a + 3.95), "impact"); punch(b(a + 3.95), .06);
  if (o.after) C(`<div class="ub" style="width:840px;height:160px;display:flex;align-items:center;gap:24px;padding:0 40px;box-sizing:border-box"><span style="font-size:80px">${o.after[0]}</span><div><div style="font-size:44px;font-weight:800;white-space:nowrap">${o.after[1]}</div><div style="font-size:34px;color:#777;font-weight:600">${o.after[2]}</div></div></div>`,
    "left:50%;top:1200px;z-index:11", b(a + 4.3), b(a + 5.05), { base: CEN, in: "left", out: "fade", din: .35, sfx: "whoosh" });
  return a + 5.05;
}

/* ---------- Pop: pedestal con focos → estrella y rayos → «¿Alguien ha dicho… X?» ---------- */
const POPBG = "radial-gradient(60% 45% at 50% 45%,#3d7ff0,#163a9a 72%)";
const sunburst = (t0, t1, c = "rgba(255,210,63,.95)") => C("", `left:-460px;top:-100px;width:2000px;height:2000px;background:repeating-conic-gradient(from 0deg at 50% 50%,${c} 0 9deg,transparent 9deg 18deg);z-index:2`, t0, t1, { in: "zoom", din: .3, fn: (el, t) => el.style.transform = `rotate(${t * 22}deg)` });
function popIntro(t0, o, bgEnd) {
  if (o.wipe !== false) { wipe(b(t0), POPBG, 600, 1300, .4, b(bgEnd)); sfx(b(t0), "whoosh"); } else BG(POPBG, t0 === 0 ? -1 : b(t0), b(bgEnd));
  ["left:-200px", "right:-200px"].forEach((s, i) => C("", `${s};top:-200px;width:700px;height:1600px;background:linear-gradient(180deg,rgba(255,240,180,.55),rgba(255,240,180,0));clip-path:polygon(${i ? "60% 0,100% 0,62% 100%,18% 100%" : "0 0,40% 0,82% 100%,38% 100%"});filter:blur(14px);z-index:3`, b(t0 + .2), b(t0 + 2), { in: "fade", din: .3, out: "fade", dout: .1 }));
  C(`<div style="width:560px;height:140px;border-radius:50%;background:radial-gradient(#fff,#cfe0ff 70%);box-shadow:0 60px 0 -10px #102a7a,0 30px 80px rgba(0,0,0,.5)"></div>`, "left:260px;top:1150px;z-index:4", b(t0 + .2), b(t0 + 2), { in: "up", din: .4, out: "fade", dout: .1 });
  C(o.emoji, "left:50%;top:1010px;font-size:330px;line-height:1;z-index:5", b(t0 + .2), b(t0 + 2), { out: "zoom", dout: .15,
    fn: (el, t, l) => { el.style.transform = `${CEN} translateY(${-20 * Math.sin(t * 5) - 900 * (1 - E.back(cl(l / .5)))}px) scaleX(${Math.cos(t * 5)})`; } });
  sfx(b(t0 + .6), "whoosh");
  const X = t0 + 2;
  sunburst(b(X), b(X + 1.8));
  C(`<svg width="900" height="900" viewBox="0 0 100 100"><polygon fill="#fff" points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35"/></svg>`, "left:50%;top:960px;z-index:6", b(X), b(X + .6), {
    fn: (el, t, l) => { const k = E.expo(cl(l / .35)); el.style.transform = `${CEN} rotate(${l * 90}deg) scale(${.1 + 1.2 * k})`; el.style.opacity = 1 - cl((l - .3) / .3); } });
  hit(b(X), .14, 45); burst(b(X), { y: 960, n: 22, em: o.burst, sp: 1900, size: [90, 170] });
  C(o.small, "left:0;right:0;top:620px;text-align:center;font-size:76px;font-weight:850;color:#fff;text-shadow:0 6px 0 #0f2a3d;z-index:8", b(X + .5), b(X + 1.9), { in: "up", din: .25, out: "zoom", dout: .2, sfx: "pop" });
  C(o.big.split("").map(ch => `<span class="lt" style="display:inline-block;white-space:pre">${ch}</span>`).join(""), `left:0;right:0;top:740px;text-align:center;font-size:${o.bigFs || 230}px;font-weight:900;letter-spacing:-.04em;color:#ffd23f;text-shadow:8px 10px 0 #0f2a3d;z-index:8;white-space:nowrap`, b(X + 1), b(X + 1.9), {
    out: "zoom", dout: .2, fn: (el, t) => el.querySelectorAll(".lt").forEach((s, i) => { const k = E.back(cl((t - b(X + 1) - i * .045) / .25)); s.style.transform = `scale(${k}) rotate(${(1 - k) * -30}deg)`; s.style.opacity = cl(k * 3); }) });
  for (let i = 0; i < Math.min(o.big.length, 9); i++) sfx(b(X + 1) + i * .045, "pop");
  for (let i = 0; i < 6; i++) { const st = b(X + .6) + i * .1, y0 = 300 + rnd() * 1000, r = -30 + rnd() * 60;
    C(o.fly, `left:0;top:${y0}px;font-size:120px;z-index:7`, st, st + .8, { fn: (el, t, l) => el.style.transform = `translate(${-200 + 1600 * l / .8}px,${-500 * l}px) rotate(${r + 300 * l}deg)` }); }
  return X + 1.9;
}
/* tarjeta amarilla que cambia a cada golpe + botón con cursor */
function yellowCard(t0, o) {
  const N = o.items.length, B0 = t0 + .5 + N * .5;
  C(`<div class="mc" style="width:900px;height:640px;position:relative">
 <div style="display:flex;align-items:center;gap:24px;padding:26px 36px;font-size:26px;font-weight:800;color:rgba(15,42,61,.6);white-space:nowrap"><span style="width:44px;height:44px;border-radius:12px;background:#2a5bd7;display:inline-block;flex:none"></span>${o.nav}</div>
 ${o.items.map(([e, t], i) => `<div class="bi" style="position:absolute;left:0;right:0;top:110px;bottom:0;display:flex;align-items:center;justify-content:center;gap:40px;opacity:0"><span class="be" style="font-size:230px">${e}</span><span style="font-size:${i === N - 1 ? 104 : 90}px;font-weight:900;line-height:.95;letter-spacing:-.03em;color:${i === N - 1 ? "#0f6b43" : "#0f2a3d"}">${t}</span></div>`).join("")}
 <div class="bt" style="position:absolute;left:50%;bottom:44px;padding:26px 54px;border-radius:26px;background:#2a5bd7;color:#fff;font-size:50px;font-weight:900;border:6px solid #fff;white-space:nowrap;opacity:0">${o.btn}</div>
</div>`, "left:50%;top:960px;z-index:9", b(t0), b(B0 + 1.4), { out: "zoom", dout: .2,
    fn: (el, t) => {
      const k = kf(t, [[b(t0), { s: .1, y: 0 }], [b(t0 + .4), { s: 1 }, "back"], [b(B0), { s: 1, y: 0 }], [b(B0 + .3), { s: 1.12, y: -60 }, "out"]]);
      el.style.transform = `${CEN} translateY(${k.y}px) scale(${k.s})`;
      let cur = -1; for (let i = 0; i < N; i++) if (t >= b(t0 + .5 + i * .5)) cur = i;
      el.querySelectorAll(".bi").forEach((d, i) => { const on = i === cur && t < b(B0); d.style.opacity = on ? 1 : 0; d.querySelector(".be").style.transform = `scale(${on ? E.back(cl((t - b(t0 + .5 + i * .5)) / .2)) : 0})`; });
      const bt = el.querySelector(".bt"); bt.style.opacity = cl((t - b(B0)) / .15);
      const sq = t > b(B0 + .75) && t < b(B0 + .95) ? "scale(1.08,.86)" : "scale(1)"; bt.style.transform = `translateX(-50%) translateY(${t < b(B0) ? 0 : -200}px) ${sq}`;
    } });
  for (let i = 0; i < N; i++) { sfx(b(t0 + .5 + i * .5), "pop"); punch(b(t0 + .5 + i * .5), .04); }
  sfx(b(t0), "whoosh");
  C(cursor("#ffd23f", "#0f2a3d"), "left:0;top:0;z-index:30", b(B0 + .2), b(B0 + 1.3), {
    fn: (el, t) => { const k = kf(t, [[b(B0 + .2), { x: 1000, y: 1550, s: 1.3 }], [b(B0 + .7), { x: 620, y: 1060, s: 1.3 }, "io"], [b(B0 + .75), { s: 1.05 }], [b(B0 + .95), { s: 1.3 }]]); el.style.transform = `translate(${k.x}px,${k.y}px) scale(${k.s})`; } });
  sfx(b(B0 + .75), "click");
  return B0 + 1.65;
}
/* logo sobre rayos + lema letra a letra */
function logoSun(t0, tag) {
  sunburst(b(t0), b(t0 + 1.2));
  C(logoIco(300), "left:50%;top:860px;z-index:9", b(t0), b(t0 + 1.2), { base: CEN, in: "pop", din: .35, out: "zoom", dout: .2, sfx: "impact" });
  C(tag.split("").map(c => `<span class="lt" style="display:inline-block;white-space:pre">${c}</span>`).join(""), "left:0;right:0;top:1080px;text-align:center;font-size:90px;font-weight:900;color:#fff;text-shadow:0 6px 0 #0f2a3d;z-index:9;white-space:nowrap", b(t0 + .35), b(t0 + 1.2), {
    out: "fade", dout: .1, fn: (el, t) => el.querySelectorAll(".lt").forEach((s, i) => { const k = cl((t - b(t0 + .35) - i * .025) / .1); s.style.opacity = k; s.style.transform = `translateY(${(1 - k) * 30}px)`; }) });
  punch(b(t0), .1);
  return t0 + 1.2;
}

/* ---------- Apple: palabras en diagonal que se juntan, abanico de móviles, órbita ---------- */
function appleDiag(t0, words) {
  const FNT = "700 96px Archivo", full = words.join(" ");
  const P = [[210, 760], [520, 880], [800, 1000]];
  words.forEach((w, i) => C(w, "left:0;top:0;font-size:96px;font-weight:700;color:#111;white-space:nowrap;z-index:5", b(t0 + i * .5), b(t0 + 2.4), {
    out: "fade", dout: .15,
    fn: (el, t) => {
      const sp = mw(" ", FNT), tw = mw(full, FNT), off = words.slice(0, i).reduce((a, d) => a + mw(d, FNT) + sp, 0), q = Math.min(1, 960 / tw), fx = 540 + (-tw / 2 + off + mw(w, FNT) / 2) * q, [x, y] = P[i];
      const k = kf(t, [[b(t0 + i * .5), { x, y, o: 0, s: .9 }], [b(t0 + i * .5) + .25, { x, y, o: 1, s: 1 }, "out"], [b(t0 + 1.5), { x, y, o: 1, s: 1 }], [b(t0 + 1.9), { x: fx, y: 880, s: Math.min(1, 960 / tw) }, "expo"], [b(t0 + 2.4), { s: Math.min(1.2, 960 / tw), o: 1 }, "io"]]);
      el.style.opacity = k.o; el.style.transform = `translate(${k.x}px,${k.y}px) translate(-50%,-50%) scale(${k.s})`;
    } }));
  words.forEach((d, i) => sfx(b(t0 + i * .5), "pop")); sfx(b(t0 + 1.5), "whoosh");
  return t0 + 2.4;
}
function phoneFan(t0, shots) {
  shots.forEach((s, i) => C(phone(PID(), [s], "transform:scale(.5);transform-origin:0 0"), "left:0;top:0;width:280px;height:606px;z-index:" + (10 - Math.abs(i - 2)), b(t0) + i * .05, b(t0 + 2), {
    out: "fade", dout: .15,
    fn: (el, t, l) => {
      const k = E.expo(cl(l / .6)), sp = 1 + .25 * cl((t - b(t0)) / b(2)), d = i - 2;
      el.style.transform = `translate(${540 + d * 200 * sp - 140}px,${640 + Math.abs(d) * 30 + 1300 * (1 - k)}px) perspective(1400px) rotateY(${-d * 16}deg) scale(${1 - Math.abs(d) * .08})`;
    } }));
  sfx(b(t0), "whoosh"); punch(b(t0), .04);
  return t0 + 2;
}
function orbit(t0, shots, words) {
  const cols = ["#2a5bd7", "#7a4fd1", "#17955a", "#e0761b"], L = words.length * .85;
  words.forEach(([n, w], i) => C(`<span style="color:${cols[i]};font-weight:850">${n}</span> ${w}`, "left:0;right:0;top:850px;text-align:center;font-size:92px;font-weight:700;color:#111;z-index:30;white-space:nowrap;text-shadow:0 0 30px #fff,0 0 60px #fff", b(t0 + i * .85), b(t0 + (i + 1) * .85), { in: "zoom", din: .2, out: "none", sfx: "pop" }));
  shots.forEach((s, i) => C(phone(PID(), [s], "transform:scale(.3);transform-origin:0 0"), "left:0;top:0;width:168px;height:364px", b(t0), b(t0 + L), {
    out: "zoom", dout: .2,
    fn: (el, t) => {
      const a = (t - b(t0)) * 2.2 + i / shots.length * Math.PI * 2, z = Math.sin(a), sc = .75 + .35 * (z + 1) / 2, r = 430 * E.expo(cl((t - b(t0)) / .5));
      el.style.zIndex = z > 0 ? 20 : 5; el.style.transform = `translate(${540 + Math.cos(a) * r - 84}px,${900 + z * 160 - 182}px) rotateY(${-Math.cos(a) * 40}deg) rotate(${Math.cos(a) * 12}deg) scale(${sc})`;
      el.style.opacity = .55 + .45 * (z + 1) / 2;
    } }));
  return t0 + L;
}

/* ---------- Apple: tres líneas + «Eso es Tu Ruta.» ---------- */
function appleClose(t0, lines, last = ["Eso es", "Tu Ruta."]) {
  lines.forEach((w, i) => C(w, `left:330px;top:${800 + i * 90}px;font-size:76px;font-weight:600;color:#111;z-index:5;white-space:nowrap`, b(t0 + i * .75), b(t0 + 2.45), { in: "blur", din: .3, out: "fade", dout: .15, sfx: "pop" }));
  C(`${last[0]} <span class="tr" style="color:#2a5bd7;font-weight:800;opacity:0">${last[1]}</span>`, "left:0;right:0;top:880px;text-align:center;font-size:84px;font-weight:600;color:#111;z-index:5;white-space:nowrap", b(t0 + 2.65), b(t0 + 4.05), {
    in: "blur", din: .3, fn: (el, t) => el.querySelector(".tr").style.opacity = cl((t - b(t0 + 3.3)) / .2) });
  sfx(b(t0 + 3.3), "pop");
  return t0 + 4.05;
}
/* ---------- Pixury: mármol oscuro, rayos, burbujas doradas, móviles que caen y aterrizan + logo ---------- */
function pixuryLand(t0, shots, headline) {
  BG("radial-gradient(90% 60% at 50% 20%,#1c2233 0%,#05060a 70%)", b(t0), 1e9);
  C(`<svg width="1080" height="1920"><g fill="none" stroke="rgba(255,255,255,.12)" stroke-width="3"><path d="M-50 1300 C 200 1250, 380 1450, 620 1380 S 980 1500, 1150 1420"/><path d="M-50 1500 C 260 1560, 420 1430, 700 1560 S 1000 1600, 1150 1540"/><path d="M200 1920 C 300 1700, 520 1660, 560 1450"/><path d="M900 1920 C 860 1760, 760 1650, 820 1450"/></g></svg>`, "left:0;top:0;z-index:1", b(t0), 1e9, { in: "fade", din: .3 });
  C("", "left:0;right:0;top:1180px;bottom:0;background:linear-gradient(180deg,rgba(255,255,255,.06),rgba(255,255,255,0));z-index:1", b(t0), 1e9);
  [[220, -14], [540, 0], [860, 14]].forEach(([x, r], i) => C("", `left:${x - 120}px;top:-200px;width:240px;height:1500px;background:linear-gradient(180deg,rgba(200,220,255,.55),rgba(200,220,255,0));filter:blur(26px);transform-origin:50% 0;z-index:2`, b(t0), 1e9, {
    fn: (el, t) => { el.style.transform = `rotate(${r}deg)`; el.style.opacity = .45 + .25 * Math.sin(t * 3 + i * 2); } }));
  for (let i = 0; i < 26; i++) { const x = rnd() * 1080, s = 14 + rnd() * 40, sp = 40 + rnd() * 120, y0 = 300 + rnd() * 1500, ph = rnd() * 6;
    C("", `left:${x}px;top:0;width:${s}px;height:${s}px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff7d0,#e0b040 55%,rgba(224,176,64,0) 72%);z-index:3`, b(t0), 1e9, {
      fn: (el, t) => { el.style.transform = `translate(${12 * Math.sin(t * 1.5 + ph)}px,${y0 - (t - b(t0)) * sp}px)`; el.style.opacity = .35 + .4 * Math.sin(t * 2 + ph) ** 2; } }); }
  shots.forEach((s, i) => {
    const land = b(t0 + 1.4) + i * .14, x = 540 + (i - 1.5) * 232 - 106;
    C(`<div style="position:relative">${phone(PID(), [s], "transform:scale(.38);transform-origin:0 0")}<div style="position:absolute;left:0;top:466px;width:213px;height:461px;overflow:hidden;opacity:.22;transform:scaleY(-1);transform-origin:50% 0;-webkit-mask-image:linear-gradient(0deg,#000 0%,transparent 40%)">${phone(PID(), [s], "transform:scale(.38);transform-origin:0 0")}</div></div>`,
      `left:0;top:0;width:213px;height:461px;z-index:${10 + i}`, b(t0) + i * .14, 1e9, {
      fn: (el, t) => {
        const p = cl((t - (land - .75)) / .75), r = (1 - p) * (i % 2 ? 60 : -60), bo = t > land ? Math.exp(-(t - land) * 12) * Math.sin((t - land) * 40) * 14 : 0;
        el.style.transform = `translate(${x}px,${p < 1 ? 560 - 1900 * (1 - E.inq(p)) : 560 - Math.abs(bo)}px) rotate(${r}deg)`;
      } });
    sfx(land, "impact"); punch(land, .04);
    C("", `left:${x + 106 - 160}px;top:1010px;width:320px;height:60px;border-radius:50%;border:6px solid rgba(255,255,255,.7);z-index:9`, land, land + .5, {
      fn: (el, t, l) => { const k = E.expo(cl(l / .5)); el.style.transform = `scale(${.3 + 1.4 * k})`; el.style.opacity = 1 - k; } });
    burst(land, { x: x + 106, y: 1030, n: 8, em: ["✨"], sp: 700, g: 1800, life: .7, size: [26, 50] });
  });
  shake(b(t0 + 1.4) + .42, 34, .35); sfx(b(t0 + .6), "whoosh");
  C(headline, "left:90px;right:90px;top:300px;text-align:center;font-size:58px;font-weight:800;color:#fff;line-height:1.1;z-index:12", b(t0 + 2.6), 1e9, { in: "blur", din: .5 });
  C(`<div class="logo" style="font-size:78px"><i></i>Tu Ruta Académica</div>`, "left:0;right:0;top:1180px;z-index:12", b(t0 + 3.1), 1e9, { in: "blur", din: .6, sfx: "whoosh" });
  C(`<div class="pill y" style="font-size:56px">🔗 Enlace en la bio</div>`, "left:0;right:0;top:1330px;text-align:center;z-index:12", b(t0 + 4.1), 1e9, { in: "pop", sfx: "pop",
    fn: (el, t, l) => { el.firstChild.style.transform = `scale(${1 + .05 * Math.abs(Math.sin(l * Math.PI / B))})`; } });
  DUR = b(t0 + 10);
  return t0 + 10;
}
/* fondo blanco para escenas Apple */
const WHITE = (a, z) => BG("#fff", b(a), b(z));
