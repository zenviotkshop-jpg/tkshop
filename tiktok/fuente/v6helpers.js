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

