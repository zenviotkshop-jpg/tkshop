/* Torres de PC en 3D.
   Cada torre es una caja con sus caras reales (lateral de cristal y frontal, sacadas de la foto del producto y enderezadas)
   que se proyecta con la MISMA cámara que la habitación: punto de fuga (600,330), focal 1400 y la cámara a 210 unidades
   del suelo (1 unidad = 1 px en la pared del fondo). Así la torre tiene la perspectiva exacta del sitio donde la pones:
   en el suelo se le ve un poco la tapa, sobre la mesa queda a la altura de la cámara, y a la derecha se ve el cristal
   mirando hacia el centro (como se colocan en la vida real), a la izquierda al revés.
   Se dibuja en un <canvas> (malla de triángulos con perspectiva correcta) y se cachea como imagen. */
(function () {
  const VPX = 600, VPY = 330, F = 1400, HC = 210;
  const imgs = {}; // url -> HTMLImageElement
  const cache = new Map();
  let onLoad = null;

  function load(url) {
    let im = imgs[url];
    if (!im) {
      im = imgs[url] = new Image();
      im.decoding = 'async';
      im.onload = () => { im._ok = true; if (onLoad) onLoad(); };
      im.src = url;
    }
    return im._ok ? im : null;
  }
  const proj = (P) => [VPX + (F * P[0]) / P[2], VPY + (F * (HC - P[1])) / P[2]];
  const add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k];

  // dibuja la imagen img (completa) en la cara 3D con esquinas A (arriba-izq), B (arriba-der), C (abajo-der), D (abajo-izq)
  function face(ctx, img, r, A, B, C, D, ox, oy, sc, shade, mirror) {
    const NU = 10, NV = 6;
    const pt = (u, v) => {
      const top = add(A, add(B, A, -1), u), bot = add(D, add(C, D, -1), u);
      const P = add(top, add(bot, top, -1), v);
      const s = proj(P);
      return [(s[0] - ox) * sc, (s[1] - oy) * sc];
    };
    const grid = [];
    for (let j = 0; j <= NV; j++) { const row = []; for (let i = 0; i <= NU; i++) row.push(pt(i / NU, j / NV)); grid.push(row); }
    // coordenadas dentro de la hoja (r = recorte de la cara), un pelín hacia dentro para no coger el borde
    const tex = (u, v) => [r.x + 0.5 + (mirror ? 1 - u : u) * (r.w - 1), r.y + 0.5 + v * (r.h - 1)];
    for (let j = 0; j < NV; j++) for (let i = 0; i < NU; i++) {
      const u0 = i / NU, u1 = (i + 1) / NU, v0 = j / NV, v1 = (j + 1) / NV;
      tri(ctx, img, grid[j][i], grid[j][i + 1], grid[j + 1][i + 1], tex(u0, v0), tex(u1, v0), tex(u1, v1));
      tri(ctx, img, grid[j][i], grid[j + 1][i + 1], grid[j + 1][i], tex(u0, v0), tex(u1, v1), tex(u0, v1));
    }
    if (shade) { // luz de la cara (y oclusión abajo)
      ctx.save(); ctx.beginPath();
      const q = [grid[0][0], grid[0][NU], grid[NV][NU], grid[NV][0]];
      ctx.moveTo(q[0][0], q[0][1]); q.slice(1).forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.clip();
      if (shade.k !== 1) { ctx.globalCompositeOperation = shade.k < 1 ? 'multiply' : 'screen'; const g = Math.round(255 * (shade.k < 1 ? shade.k : shade.k - 1)); ctx.fillStyle = `rgb(${g},${g},${g})`; ctx.fill(); }
      // oclusión de contacto: más oscuro abajo
      ctx.globalCompositeOperation = 'source-over';
      const yb = Math.max(q[2][1], q[3][1]), yt = Math.min(q[0][1], q[1][1]);
      const gr = ctx.createLinearGradient(0, yb - (yb - yt) * 0.1, 0, yb);
      gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,.45)');
      ctx.fillStyle = gr; ctx.fill();
      ctx.restore();
    }
    return grid;
  }
  // triángulo con textura: transformación afín exacta para sus tres vértices (malla fina = perspectiva correcta)
  function tri(ctx, img, p0, p1, p2, t0, t1, t2) {
    const cx = (p0[0] + p1[0] + p2[0]) / 3, cy = (p0[1] + p1[1] + p2[1]) / 3;
    const grow = (p) => { const dx = p[0] - cx, dy = p[1] - cy, d = Math.hypot(dx, dy) || 1; return [p[0] + (dx / d) * 0.7, p[1] + (dy / d) * 0.7]; };
    const a = grow(p0), b = grow(p1), c = grow(p2);
    ctx.save(); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.lineTo(c[0], c[1]); ctx.closePath(); ctx.clip();
    const [u0, v0] = t0, [u1, v1] = t1, [u2, v2] = t2;
    const den = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0);
    if (Math.abs(den) < 1e-6) { ctx.restore(); return; }
    const m11 = ((p1[0] - p0[0]) * (v2 - v0) - (p2[0] - p0[0]) * (v1 - v0)) / den;
    const m12 = ((p2[0] - p0[0]) * (u1 - u0) - (p1[0] - p0[0]) * (u2 - u0)) / den;
    const m21 = ((p1[1] - p0[1]) * (v2 - v0) - (p2[1] - p0[1]) * (v1 - v0)) / den;
    const m22 = ((p2[1] - p0[1]) * (u1 - u0) - (p1[1] - p0[1]) * (u2 - u0)) / den;
    ctx.setTransform(m11, m21, m12, m22, p0[0] - m11 * u0 - m12 * v0, p0[1] - m21 * u0 - m22 * v0);
    ctx.drawImage(img, 0, 0);
    ctx.restore();
  }
  // color de la tapa: el del borde de arriba del frontal, algo más oscuro
  const tops = {};
  function topColor(img, rc) {
    const k = img.src + '|' + rc.x + '|' + rc.y;
    if (tops[k]) return tops[k];
    try {
      const c = document.createElement('canvas'); c.width = 8; c.height = 1;
      const x = c.getContext('2d'); x.drawImage(img, rc.x, rc.y + 1, rc.w, Math.max(2, rc.h * 0.05), 0, 0, 8, 1);
      const d = x.getImageData(0, 0, 8, 1).data; let R = 0, G = 0, B = 0;
      for (let i = 0; i < 32; i += 4) { R += d[i]; G += d[i + 1]; B += d[i + 2]; }
      tops[k] = `rgb(${Math.round(R / 8 * 0.82)},${Math.round(G / 8 * 0.82)},${Math.round(B / 8 * 0.84)})`;
    } catch (e) { tops[k] = '#1a1b20'; }
    return tops[k];
  }
  function poly(ctx, pts, fill) { ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); pts.slice(1).forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }

  /* opts: { side, front: urls; fa, sa: ancho y fondo / alto; bx, by: punto de apoyo en pantalla (centro abajo);
             h: alto en pantalla; z0: profundidad del apoyo (null = suelo); flip; phi: giro (0 = cristal de cara, 90 = frontal de cara);
             light: [r,g,b] luz ambiente; top: color de la tapa } */
  function render(o) {
    const side = load(o.side.src), front = load(o.front.src);
    if (!side || !front) return null;
    const key = [o.side.src, o.side.x, o.side.y, o.flip ? 1 : 0, Math.round(o.bx / 4), Math.round(o.by / 3), Math.round(o.h / 3), Math.round((o.z0 || 0) / 5), o.light.map((v) => v.toFixed(2)).join(','), o.phi].join('|');
    if (cache.has(key)) return cache.get(key);
    // a la izquierda del punto de fuga se calcula como su imagen en espejo y luego se refleja (la proyección es simétrica)
    // sin girar: el cristal mira hacia el centro; girada (flip): hacia fuera
    const left = (o.bx < VPX) !== !!o.flip;
    const bx = left ? 2 * VPX - o.bx : o.bx;
    const Z0 = o.z0 || (F * HC) / Math.max(4, o.by - VPY);
    const Y0 = o.z0 ? HC - ((o.by - VPY) * Z0) / F : 0;
    const Hw = (o.h * Z0) / F, Ww = Hw * o.fa, Dw = Hw * o.sa;
    const phi = (o.phi == null ? 58 : o.phi) * Math.PI / 180;
    // normales: cristal hacia el centro de la habitación, frontal hacia la cámara
    const ng = [-Math.sin(phi), 0, -Math.cos(phi)], nf = [Math.cos(phi), 0, -Math.sin(phi)];
    // centro de la caja: el borde más cercano del suelo queda en Z0
    const X0 = ((bx - VPX) * Z0) / F;
    const zNear = Math.abs(ng[2]) * Ww / 2 + Math.abs(nf[2]) * Dw / 2;
    const c = [X0, Y0, Z0 + zNear];
    const up = [0, Hw, 0];
    // caras: cristal (u: de atrás hacia el frontal) y frontal (u: del lado del cristal hacia el otro)
    const gC = add(c, ng, Ww / 2), fC = add(c, nf, Dw / 2);
    const gA = add(add(gC, nf, -Dw / 2), up), gB = add(add(gC, nf, Dw / 2), up), gCc = add(gC, nf, Dw / 2), gD = add(gC, nf, -Dw / 2);
    const fA = add(add(fC, ng, Ww / 2), up), fB = add(add(fC, ng, -Ww / 2), up), fCc = add(fC, ng, -Ww / 2), fD = add(fC, ng, Ww / 2);
    // tapa
    const t = [gA, gB, fB, add(add(add(c, nf, -Dw / 2), ng, -Ww / 2), up)];
    const corners = [gA, gB, gCc, gD, fA, fB, fCc, fD, t[3], add(t[3], up, -1)];
    const P = corners.map(proj);
    const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
    const pad = 3, x0 = Math.min(...xs) - pad, y0 = Math.min(...ys) - pad, x1 = Math.max(...xs) + pad, y1 = Math.max(...ys) + pad;
    const sc = Math.min(2, Math.max(1, window.devicePixelRatio || 1)) * Math.min(1.6, Math.max(1, 360 / Math.max(60, o.h)));
    const cv = document.createElement('canvas');
    cv.width = Math.ceil((x1 - x0) * sc); cv.height = Math.ceil((y1 - y0) * sc);
    const ctx = cv.getContext('2d');
    ctx.imageSmoothingQuality = 'high';
    const vis = (n, pc) => { const v = [-pc[0], HC - pc[1], -pc[2]]; return n[0] * v[0] + n[1] * v[1] + n[2] * v[2] > 0; };
    const L = o.light || [1, 1, 1];
    const lum = (L[0] + L[1] + L[2]) / 3;
    // tapa (si la cámara la ve desde arriba)
    if (Y0 + Hw < HC) {
      const tp = t.map((p) => { const s = proj(p); return [(s[0] - x0) * sc, (s[1] - y0) * sc]; });
      poly(ctx, tp, topColor(front, o.front));
      const gr = ctx.createLinearGradient(tp[0][0], tp[0][1], tp[2][0], tp[2][1]);
      gr.addColorStop(0, 'rgba(255,255,255,.10)'); gr.addColorStop(1, 'rgba(0,0,0,.12)');
      poly(ctx, tp, gr);
    }
    // costado opuesto / trasera, por si se ven (torre muy a un lado y girada)
    const bC = add(c, nf, -Dw / 2), rC = add(c, ng, -Ww / 2);
    if (vis([-nf[0], 0, -nf[2]], bC)) {
      const q = [add(add(bC, ng, -Ww / 2), up), add(add(bC, ng, Ww / 2), up), add(bC, ng, Ww / 2), add(bC, ng, -Ww / 2)].map((p) => { const s = proj(p); return [(s[0] - x0) * sc, (s[1] - y0) * sc]; });
      poly(ctx, q, topColor(front, o.front));
    }
    if (vis([-ng[0], 0, -ng[2]], rC)) {
      const q = [add(add(rC, nf, Dw / 2), up), add(add(rC, nf, -Dw / 2), up), add(rC, nf, -Dw / 2), add(rC, nf, Dw / 2)].map((p) => { const s = proj(p); return [(s[0] - x0) * sc, (s[1] - y0) * sc]; });
      poly(ctx, q, topColor(front, o.front));
    }
    const gVis = vis(ng, gC), fVis = vis(nf, fC);
    if (gVis) face(ctx, side, o.side, gA, gB, gCc, gD, x0, y0, sc, { k: 0.93 }, left);
    if (fVis) face(ctx, front, o.front, fA, fB, fCc, fD, x0, y0, sc, { k: 0.86 }, left);
    // arista vertical entre cristal y frontal: brillo fino
    if (gVis && fVis) {
      const a = proj(gB), b = proj(gCc);
      ctx.save(); ctx.globalCompositeOperation = 'screen'; ctx.strokeStyle = `rgba(255,255,255,${0.18 * lum})`; ctx.lineWidth = 1.2 * sc;
      ctx.beginPath(); ctx.moveTo((a[0] - x0) * sc, (a[1] - y0) * sc); ctx.lineTo((b[0] - x0) * sc, (b[1] - y0) * sc); ctx.stroke(); ctx.restore();
    }
    // reflejo del cristal: banda diagonal muy suave
    if (gVis) {
      const q = [gA, gB, gCc, gD].map((p) => { const s = proj(p); return [(s[0] - x0) * sc, (s[1] - y0) * sc]; });
      ctx.save(); ctx.beginPath(); ctx.moveTo(q[0][0], q[0][1]); q.slice(1).forEach((p) => ctx.lineTo(p[0], p[1])); ctx.closePath(); ctx.clip();
      const gr = ctx.createLinearGradient(q[0][0], q[0][1], q[2][0], q[2][1]);
      gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.32, 'rgba(255,255,255,0)'); gr.addColorStop(0.4, `rgba(255,255,255,${0.09 * lum})`); gr.addColorStop(0.5, 'rgba(255,255,255,0)');
      ctx.fillStyle = gr; ctx.globalCompositeOperation = 'screen'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.restore();
    }
    let out = cv;
    if (left) { // reflejar
      const m = document.createElement('canvas'); m.width = cv.width; m.height = cv.height;
      const mc = m.getContext('2d'); mc.translate(cv.width, 0); mc.scale(-1, 1); mc.drawImage(cv, 0, 0); out = m;
    }
    let href;
    try { href = out.toDataURL('image/webp', 0.9); if (!href.startsWith('data:image/webp')) href = out.toDataURL('image/png'); } catch (e) { return null; }
    const r = { href, x: left ? 2 * VPX - x1 : x0, y: y0, w: x1 - x0, h: y1 - y0, base: Math.max(...[P[2][1], P[3][1], P[6][1], P[7][1]]) };
    if (cache.size > 60) cache.delete(cache.keys().next().value);
    cache.set(key, r);
    return r;
  }
  window.Caja3D = { render, set onLoad(fn) { onLoad = fn; } };
})();
