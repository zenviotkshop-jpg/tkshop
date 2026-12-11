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

