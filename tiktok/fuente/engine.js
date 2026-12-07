/* Motor mínimo de animación determinista: render(t) pinta el fotograma del segundo t. */
const B = 60 / 125; // un beat a 125 BPM = 0,48 s
const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const E = {
  out: x => 1 - Math.pow(1 - x, 3),
  expo: x => x >= 1 ? 1 : 1 - Math.pow(2, -10 * x),
  back: x => { const c = 1.9, d = c + 1; return 1 + d * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); },
  inq: x => x * x * x,
  io: x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2
};
const ITEMS = [], SFX = [];
let DUR = 15;
const stage = () => document.getElementById("cam") || document.getElementById("stage");
/* añade un elemento: o = {html, css, t0, t1, in:'pop|up|down|left|right|blur|fade|zoom|none', out:'fade|up|down|zoom|blur|none', din, dout, fn:(el,t,l)=>{}} */
function add(o) {
  const el = document.createElement("div");
  el.className = "it " + (o.cls || "");
  el.innerHTML = o.html || "";
  if (o.css) el.style.cssText = o.css;
  (o.parent ? document.getElementById(o.parent) : stage()).appendChild(el);
  if (o.id) el.id = o.id;
  ITEMS.push(Object.assign({ el, din: .4, dout: .25, in: "pop", out: "fade", t1: 1e9 }, o));
  if (o.sfx) SFX.push([o.t0, o.sfx]);
  return el;
}
function sfx(t, k) { SFX.push([t, k]); }
function render(t) {
  for (const o of ITEMS) {
    const el = o.el;
    if (t < o.t0 || t > o.t1 + o.dout) { el.style.display = "none"; continue; }
    el.style.display = "";
    const pi = cl((t - o.t0) / o.din), po = o.t1 >= 1e8 ? 0 : cl((t - o.t1) / o.dout);
    let op = 1, tr = "", fl = "";
    const ei = o.in === "pop" || o.in === "zoom" ? E.back(pi) : E.expo(pi);
    switch (o.in) {
      case "pop": tr += `scale(${.3 + .7 * ei})`; op *= cl(pi * 3); break;
      case "zoom": tr += `scale(${2.2 - 1.2 * E.expo(pi)})`; op *= cl(pi * 2); fl += `blur(${(1 - E.expo(pi)) * 20}px)`; break;
      case "up": tr += `translateY(${(1 - ei) * 160}px)`; op *= cl(pi * 2); break;
      case "down": tr += `translateY(${(ei - 1) * 160}px)`; op *= cl(pi * 2); break;
      case "left": tr += `translateX(${(1 - ei) * 700}px)`; break;
      case "right": tr += `translateX(${(ei - 1) * 700}px)`; break;
      case "rise": tr += `translateY(${(1 - ei) * 1500}px)`; break;
      case "blur": fl += `blur(${(1 - E.out(pi)) * 30}px)`; op *= E.out(pi); tr += `scale(${1.15 - .15 * E.out(pi)})`; break;
      case "fade": op *= E.out(pi); break;
    }
    const eo = E.inq(po);
    switch (o.out) {
      case "fade": op *= 1 - eo; break;
      case "up": tr += ` translateY(${-eo * 300}px)`; op *= 1 - eo; break;
      case "down": tr += ` translateY(${eo * 1600}px)`; break;
      case "left": tr += ` translateX(${-eo * 1200}px)`; break;
      case "zoom": tr += ` scale(${1 + eo * 3})`; op *= 1 - eo; break;
      case "blur": fl += ` blur(${eo * 30}px)`; op *= 1 - eo; break;
    }
    el.style.opacity = op; el.style.transform = (o.base || "") + " " + tr; el.style.filter = fl;
    if (o.fn) o.fn(el, t, t - o.t0);
  }
  if (window.camFx) camFx(t);
}
/* utilidades de escena */
const phone = (id, shots, css) => `<div class="phone" id="${id}" style="${css || ""}"><div class="scr">${shots.map((s, i) => `<img src="shots/${s}.png" data-i="${i}">`).join("")}</div></div>`;
/* cambia la pantalla del móvil: lista de [t, índice] con deslizamiento */
function screens(el, t, list, opt = {}) {
  const imgs = el.querySelectorAll("img");
  let cur = 0, from = 0, k = 1;
  for (let i = 0; i < list.length; i++) if (t >= list[i][0]) { from = cur; cur = list[i][1]; k = cl((t - list[i][0]) / .35); }
  imgs.forEach((im, i) => {
    let x = 100;
    if (i === cur) x = (1 - E.expo(k)) * 100;
    else if (i === from && k < 1) x = -E.expo(k) * 100;
    im.style.transform = `translateX(${x}%)`;
  });
}
const fmtN = n => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const b = n => n * B;
/* titular superior */
const H = (txt, t0, t1, extra = "") => add({ html: txt, cls: "center k", css: `top:230px;font-size:80px;color:#fff;text-shadow:0 8px 30px rgba(0,0,0,.25);padding:0 50px;${extra}`, t0, t1, in: "up", out: "up", din: .35 });
/* cierre común: 3 claims + logo + enlace */
function closing(n0, claims, bg) {
  add({ cls: "bg", css: `background:${bg || "linear-gradient(160deg,#2a5bd7,#1f6f86 55%,#22a866)"}`, t0: b(n0), in: "fade", out: "none", din: .2 });
  sfx(b(n0), "impact");
  claims.forEach(([w, c], i) => add({ html: w, cls: "center k", css: `top:${540 + i * 170}px;font-size:${w.length > 14 ? 104 : 128}px;color:${c}`, t0: b(n0 + i), t1: b(n0 + 4), in: "up", out: "blur", din: .3, sfx: "pop" }));
  add({ html: `<div class="logo"><i></i>Tu Ruta Académica</div>`, cls: "center", css: "top:800px", t0: b(n0 + 4.5), in: "blur", din: .6, sfx: "whoosh" });
  add({ html: `<div class="pill y" style="font-size:54px">🔗 Enlace en la bio</div>`, cls: "center", css: "top:990px", t0: b(n0 + 5.5), in: "pop", sfx: "pop" });
  add({ html: "Test de universidad y de FP · Calculadora de nota · Becas", cls: "center", css: "top:1160px;font-size:36px;color:rgba(255,255,255,.85);font-weight:600", t0: b(n0 + 6), in: "fade" });
  DUR = b(n0 + 10);
}
const counter = (sel, from, to, t0, t1, fmt) => (el, t) => { el.querySelector(sel).textContent = fmt(from + (to - from) * E.out(cl((t - t0) / (t1 - t0)))); };
