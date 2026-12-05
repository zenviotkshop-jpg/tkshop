/* Dibujos vectoriales (SVG) de cada tipo de producto, con volumen, materiales y reflejos.
   Cada función devuelve el contenido de un <svg viewBox="0 0 W H">.
   Cuando un producto tiene foto recortada (ver img/fotos.js) se usa la foto en su lugar. */
(function () {
  let counter = 0;
  const nid = (p) => p + (++counter).toString(36);

  function shade(hex, amt) {
    let c = String(hex).replace('#', '');
    if (c.length === 3) c = c.split('').map((x) => x + x).join('');
    const n = parseInt(c, 16);
    if (isNaN(n)) return hex;
    const f = (v) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const stops = (arr) => arr.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a !== undefined ? ` stop-opacity="${a}"` : ''}/>`).join('');
  const lg = (id, arr, x2 = 0, y2 = 1) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops(arr)}</linearGradient>`;
  const rg = (id, arr, cx = 0.5, cy = 0.5, r = 0.5) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops(arr)}</radialGradient>`;
  // degradado "metálico" horizontal (oscuro-claro-oscuro) para patas, tubos, peanas
  const metal = (id, c) => lg(id, [[0, shade(c, -0.35)], [0.45, shade(c, 0.35)], [0.6, shade(c, 0.1)], [1, shade(c, -0.45)]], 1, 0);
  const blur = (id, s) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
  const rainbow = (id, vertical) => lg(id, [[0, '#ff3d71'], [0.25, '#ffb800'], [0.5, '#2ee59d'], [0.75, '#22d3ee'], [1, '#8b5cf6']], vertical ? 0 : 1, vertical ? 1 : 0);
  // color "rgb" => arcoíris
  const paint = (c, id, vertical) => (c === 'rgb' ? { def: rainbow(id, vertical), fill: `url(#${id})` } : { def: '', fill: c });
  const hash = (s) => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) | 0; return Math.abs(h); };

  const A = {};

  /* ============================== MESAS ============================== */
  // La mesa se ve un poco desde arriba: superficie en perspectiva (D) + canto frontal (t).
  const DESK_D = 36, DESK_T = 14;
  A.desk = (o, W, H) => {
    const D = DESK_D, t = DESK_T, top = o.top || '#1b1d24', leg = o.leg || '#1c1e24', u = nid('d');
    const glass = o.style === 'glass';
    let defs = lg(u + 't', [[0, shade(top, -0.18)], [1, shade(top, 0.12)]]) + lg(u + 'e', [[0, shade(top, 0.05)], [1, shade(top, -0.45)]]) + metal(u + 'l', leg);
    defs += lg(u + 'h', [[0, '#fff', 0], [0.5, '#fff', 0.22], [1, '#fff', 0]], 1, 0);
    if (o.carbon) defs += `<pattern id="${u}c" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="skewX(-35)"><rect width="10" height="10" fill="#000" opacity="0"/><rect width="5" height="5" fill="#fff" opacity=".06"/><rect x="5" y="5" width="5" height="5" fill="#fff" opacity=".06"/></pattern>`;
    defs += lg(u + 'w', [[0, '#000', 0.42], [0.35, '#000', 0.16], [1, '#000', 0]]) + blur(u + 'b', 5);
    let s = `<rect x="14" y="${D + t - 2}" width="${W - 28}" height="${Math.min(150, H - D - t)}" fill="url(#${u}w)" filter="url(#${u}b)"/>`;
    const legTop = D + t, L = `url(#${u}l)`;
    const foot = (x, w) => `<rect x="${x}" y="${H - 12}" width="${w}" height="12" rx="6" fill="${L}"/><rect x="${x + 4}" y="${H - 3}" width="10" height="3" fill="#000" opacity=".5"/><rect x="${x + w - 14}" y="${H - 3}" width="10" height="3" fill="#000" opacity=".5"/>`;
    switch (o.style) {
      case 'gaming': {
        s += `<rect x="70" y="${legTop + 6}" width="${W - 140}" height="12" fill="${shade(leg, -0.3)}"/>`;
        [52, W - 76].forEach((x) => { s += `<rect x="${x}" y="${legTop}" width="24" height="${H - legTop - 10}" fill="${L}"/>` + foot(x - 34, 92); });
        s += `<rect x="${W * 0.3}" y="${legTop}" width="${W * 0.4}" height="20" rx="3" fill="${shade(leg, -0.2)}"/>`; // bandeja de cables
        s += `<path d="M${W - 18},${legTop} v26 q0,12 -12,12" stroke="${shade(leg, 0.3)}" stroke-width="5" fill="none" stroke-linecap="round"/>`;
        s += `<ellipse cx="22" cy="${legTop + 6}" rx="16" ry="5" fill="none" stroke="${shade(leg, 0.3)}" stroke-width="4"/>`;
        if (o.accent) [57, W - 71].forEach((x) => (s += `<rect x="${x}" y="${legTop + 14}" width="4" height="${H - legTop - 60}" rx="2" fill="${o.accent}"/>`));
        break;
      }
      case 'column': {
        [70, W - 100].forEach((x) => {
          s += `<rect x="${x}" y="${legTop}" width="30" height="${(H - legTop) * 0.55}" fill="${L}"/><rect x="${x + 3}" y="${legTop + (H - legTop) * 0.55}" width="24" height="${(H - legTop) * 0.45 - 10}" fill="${L}"/>`;
          s += `<rect x="${x}" y="${legTop + (H - legTop) * 0.55 - 3}" width="30" height="4" fill="#000" opacity=".25"/>` + foot(x - 42, 114);
        });
        s += `<rect x="100" y="${legTop + 4}" width="${W - 200}" height="8" fill="${shade(leg, -0.25)}"/>`;
        s += `<rect x="${W - 170}" y="${legTop}" width="48" height="13" rx="3" fill="#15161a"/><text x="${W - 160}" y="${legTop + 10}" font-family="monospace" font-size="9" fill="#4ade80">72.5</text>`;
        break;
      }
      case 'hairpin': {
        [[34, 1], [W - 34, -1]].forEach(([x]) => {
          [[-14, 0], [0, 6], [14, 0]].forEach(([dx, dz]) => (s += `<path d="M${x},${legTop} L${x + dx},${H - dz}" stroke="${L}" stroke-width="5" stroke-linecap="round"/>`));
        });
        break;
      }
      case 'industrial': {
        [26, W - 70].forEach((x) => {
          s += `<rect x="${x}" y="${legTop}" width="44" height="${H - legTop}" fill="none" stroke="${L}" stroke-width="7"/>`;
        });
        s += `<rect x="30" y="${H - 50}" width="${W - 60}" height="12" fill="${shade(top, -0.2)}"/><rect x="30" y="${H - 40}" width="${W - 60}" height="3" fill="#000" opacity=".3"/>`;
        s += `<path d="M48,${legTop + 10} L${W - 48},${H - 56} M${W - 48},${legTop + 10} L48,${H - 56}" stroke="${shade(leg, 0.1)}" stroke-width="3" opacity=".7"/>`;
        break;
      }
      case 'drawers': {
        s += `<rect x="14" y="${legTop}" width="18" height="${H - legTop}" fill="${shade(top, -0.18)}"/>`;
        const px = W - 156, pw = 140;
        s += `<rect x="${px}" y="${legTop}" width="${pw}" height="${H - legTop}" fill="${shade(top, -0.1)}"/>`;
        const n = 3, dh = (H - legTop - 12) / n;
        for (let i = 0; i < n; i++) {
          const y = legTop + 6 + i * dh;
          s += `<rect x="${px + 6}" y="${y}" width="${pw - 12}" height="${dh - 6}" rx="2" fill="url(#${u}t)" stroke="${shade(top, -0.3)}"/>`;
          s += `<rect x="${px + pw / 2 - 20}" y="${y + 10}" width="40" height="5" rx="2.5" fill="${L}"/>`;
        }
        break;
      }
      case 'glass': {
        [40, W - 64].forEach((x) => (s += `<rect x="${x}" y="${legTop}" width="24" height="${H - legTop}" rx="3" fill="${L}"/>`));
        s += `<rect x="64" y="${H - 70}" width="${W - 128}" height="6" fill="${L}"/>`;
        break;
      }
      default:
        [30, W - 52].forEach((x) => (s += `<rect x="${x}" y="${legTop}" width="22" height="${H - legTop}" fill="${L}"/>`));
    }
    // L: tramo lateral que se va hacia atrás
    if (o.lshape) {
      s += `<path d="M${W - 230},2 L${W - 190},-44 L${W + 10},-44 L${W},2 Z" fill="url(#${u}t)"/>`;
      if (o.carbon) s += `<path d="M${W - 230},2 L${W - 190},-44 L${W + 10},-44 L${W},2 Z" fill="url(#${u}c)"/>`;
    }
    // superficie
    const face = `M18,0 L${W - 18},0 L${W},${D} L0,${D} Z`;
    if (glass) {
      s += `<path d="${face}" fill="${top}" opacity=".45"/><path d="${face}" fill="url(#${u}h)"/><path d="M18,0 L${W - 18},0" stroke="#fff" stroke-opacity=".6"/>`;
    } else {
      s += `<path d="${face}" fill="url(#${u}t)"/>`;
      // textura real del tablero (renderizada en tools/render_sala.py) multiplicada por su color
      const tex = o.carbon ? 'carbono' : o.wood ? 'madera' : 'mate';
      s += `<clipPath id="${u}k"><path d="${face}"/></clipPath><image href="img/sala/tablero-${tex}.webp" x="0" y="0" width="${W}" height="${D}" preserveAspectRatio="none" clip-path="url(#${u}k)" style="mix-blend-mode:multiply"/>`;
      if (o.wood && false) {
        for (let i = 0; i < 14; i++) {
          const y = 3 + (i * 2.4), x0 = (hash(W + i) % 200) - 60;
          s += `<path d="M${x0},${y} C${x0 + 120},${y - 1.5} ${x0 + 260},${y + 2} ${x0 + W * 0.9},${y}" stroke="${shade(top, -0.22)}" stroke-width="${0.6 + (i % 3) * 0.4}" fill="none" opacity=".55"/>`;
        }
      }
      s += `<path d="M${W * 0.15},${D * 0.2} L${W * 0.55},${D * 0.2} L${W * 0.5},${D * 0.75} L${W * 0.1},${D * 0.75} Z" fill="#fff" opacity=".05"/>`;
      if (o.mat) s += `<path d="M${W * 0.2},${D * 0.35} L${W * 0.8},${D * 0.35} L${W * 0.83},${D * 0.92} L${W * 0.17},${D * 0.92} Z" fill="${o.mat}"/>`;
    }
    s += `<rect x="0" y="${D}" width="${W}" height="${t}" rx="2" fill="${glass ? top : `url(#${u}e)`}"${glass ? ' opacity=".7"' : ''}/><rect x="0" y="${D}" width="${W}" height="1.5" fill="#fff" opacity=".3"/>`;
    if (o.accent) {
      const g = nid('f');
      defs += blur(g, 4);
      s += `<rect x="6" y="${D + t - 4}" width="${W - 12}" height="4" fill="${o.accent}" filter="url(#${g})"/><rect x="6" y="${D + t - 4}" width="${W - 12}" height="2.5" fill="${o.accent}"/>`;
    }
    return `<defs>${defs}</defs>` + s;
  };
  A.desk.surface = DESK_D * 0.72; // altura (desde arriba) donde se apoyan los objetos

  /* ============================== SILLAS ============================== */
  A.chair = (o, W, H) => {
    const c = o.color || '#1d1f26', a = o.accent || shade(c, 0.25), cx = W / 2, u = nid('c');
    let defs = lg(u + 'b', [[0, shade(c, -0.35)], [0.3, shade(c, 0.12)], [0.5, shade(c, 0.2)], [0.7, shade(c, 0.12)], [1, shade(c, -0.35)]], 1, 0);
    defs += lg(u + 'v', [[0, '#fff', 0.1], [0.4, '#fff', 0], [1, '#000', 0.25]]);
    defs += metal(u + 'm', '#3d414c') + lg(u + 's', [[0, shade(c, 0.1)], [1, shade(c, -0.35)]]);
    defs += `<pattern id="${u}p" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r=".9" fill="#000" opacity=".35"/></pattern>`;
    let s = '';
    // base: cinco radios + ruedas
    s += `<rect x="${cx - 6}" y="${H - 100}" width="12" height="70" fill="url(#${u}m)"/><rect x="${cx - 11}" y="${H - 52}" width="22" height="18" rx="4" fill="#23262e"/>`;
    s += `<path d="M${cx - 86},${H - 20} L${cx - 12},${H - 38} L${cx + 12},${H - 38} L${cx + 86},${H - 20}" stroke="#2a2d35" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    s += `<path d="M${cx - 50},${H - 18} L${cx},${H - 38} L${cx + 50},${H - 18}" stroke="#1d2027" stroke-width="8" fill="none" stroke-linecap="round"/>`;
    [cx - 86, cx - 50, cx, cx + 50, cx + 86].forEach((x, i) => (s += `<circle cx="${x}" cy="${H - 10 - (i % 2) * 3}" r="${i % 2 ? 7 : 9}" fill="#111317"/><circle cx="${x - 2}" cy="${H - 13 - (i % 2) * 3}" r="2.5" fill="#fff" opacity=".18"/>`));
    if (o.style === 'mesh') {
      defs += `<pattern id="${u}g" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0,5 L5,0 M0,0 L5,5" stroke="${shade(c, 0.35)}" stroke-width=".7"/></pattern>`;
      s += `<rect x="${cx - 64}" y="56" width="128" height="${H - 196}" rx="36" fill="#22252c"/><rect x="${cx - 58}" y="62" width="116" height="${H - 208}" rx="31" fill="${c}"/><rect x="${cx - 58}" y="62" width="116" height="${H - 208}" rx="31" fill="url(#${u}g)"/>`;
      s += `<rect x="${cx - 58}" y="62" width="116" height="${H - 208}" rx="31" fill="url(#${u}v)"/>`;
      s += `<path d="M${cx - 50},${H - 190} Q${cx},${H - 175} ${cx + 50},${H - 190}" stroke="#22252c" stroke-width="10" fill="none"/>`;
      s += `<rect x="${cx - 42}" y="12" width="84" height="36" rx="15" fill="#22252c"/><rect x="${cx - 38}" y="15" width="76" height="30" rx="13" fill="${c}"/><rect x="${cx - 38}" y="15" width="76" height="30" rx="13" fill="url(#${u}g)"/><rect x="${cx - 4}" y="46" width="8" height="14" fill="#30333b"/>`;
      s += `<rect x="${cx - 74}" y="${H - 146}" width="16" height="48" rx="4" fill="#2b2e36"/><rect x="${cx + 58}" y="${H - 146}" width="16" height="48" rx="4" fill="#2b2e36"/>`;
      s += `<rect x="${cx - 82}" y="${H - 151}" width="32" height="10" rx="5" fill="#1a1c21"/><rect x="${cx + 50}" y="${H - 151}" width="32" height="10" rx="5" fill="#1a1c21"/>`;
      s += `<rect x="${cx - 74}" y="${H - 126}" width="148" height="36" rx="15" fill="url(#${u}s)"/><rect x="${cx - 74}" y="${H - 126}" width="148" height="36" rx="15" fill="url(#${u}g)" opacity=".4"/>`;
      return `<defs>${defs}</defs>` + s;
    }
    // respaldo tipo bacquet
    const back = `M${cx - 68},${H - 118} L${cx - 82},66 Q${cx - 84},22 ${cx - 50},10 L${cx - 34},40 L${cx + 34},40 L${cx + 50},10 Q${cx + 84},22 ${cx + 82},66 L${cx + 68},${H - 118} Z`;
    s += `<path d="${back}" fill="url(#${u}b)"/><path d="${back}" fill="url(#${u}v)"/>`;
    // panel central (perforado si es polipiel)
    const panel = `M${cx - 28},${H - 122} L${cx - 32},72 Q${cx - 30},52 ${cx - 16},50 L${cx + 16},50 Q${cx + 30},52 ${cx + 32},72 L${cx + 28},${H - 122} Z`;
    s += `<path d="${panel}" fill="${shade(c, 0.06)}"/>`;
    if (o.fabric) {
      defs += `<pattern id="${u}f" width="4" height="4" patternUnits="userSpaceOnUse"><rect width="2" height="2" fill="#fff" opacity=".05"/><rect x="2" y="2" width="2" height="2" fill="#000" opacity=".08"/></pattern>`;
      s += `<path d="${back}" fill="url(#${u}f)"/>`;
    } else s += `<path d="${panel}" fill="url(#${u}p)"/>`;
    s += `<path d="${panel}" fill="none" stroke="${a}" stroke-width="1.5" stroke-dasharray="3 3" opacity=".7"/>`;
    // franjas de color
    s += `<path d="M${cx - 60},${H - 122} L${cx - 72},72 Q${cx - 72},40 ${cx - 50},26" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M${cx + 60},${H - 122} L${cx + 72},72 Q${cx + 72},40 ${cx + 50},26" stroke="${a}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="${cx - 24}" y="56" width="48" height="10" rx="2" fill="${a}" opacity=".9"/>`;
    // cojines
    const cushion = (y, w, h) => `<rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="${h / 2.2}" fill="${shade(c, -0.15)}"/><rect x="${cx - w / 2 + 3}" y="${y + 2}" width="${w - 6}" height="${h * 0.4}" rx="${h / 4}" fill="#fff" opacity=".08"/>`;
    s += cushion(76, 66, 26) + cushion(H - 182, 70, 32);
    // reposabrazos 4D
    [cx - 96, cx + 72].forEach((x) => (s += `<rect x="${x + 7}" y="${H - 160}" width="12" height="56" fill="url(#${u}m)"/><rect x="${x}" y="${H - 166}" width="26" height="11" rx="5" fill="#15171c"/><rect x="${x + 2}" y="${H - 166}" width="22" height="3" rx="1.5" fill="#fff" opacity=".12"/>`));
    // asiento
    s += `<path d="M${cx - 78},${H - 126} Q${cx},${H - 136} ${cx + 78},${H - 126} L${cx + 74},${H - 92} Q${cx},${H - 86} ${cx - 74},${H - 92} Z" fill="url(#${u}s)"/>`;
    s += `<path d="M${cx - 78},${H - 126} Q${cx},${H - 136} ${cx + 78},${H - 126}" stroke="${a}" stroke-width="4" fill="none"/>`;
    return `<defs>${defs}</defs>` + s;
  };

  A.puff = (o, W, H) => {
    const u = nid('pf'), c = o.color;
    return `<defs>${rg(u, [[0, shade(c, 0.25)], [0.7, c], [1, shade(c, -0.4)]], 0.4, 0.35, 0.7)}</defs>` +
      `<path d="M10,${H} Q-6,${H * 0.45} ${W * 0.3},${H * 0.12} Q${W * 0.55},0 ${W * 0.75},${H * 0.15} Q${W + 6},${H * 0.4} ${W - 8},${H} Z" fill="url(#${u})"/>` +
      `<path d="M${W * 0.25},${H * 0.55} Q${W * 0.5},${H * 0.42} ${W * 0.78},${H * 0.55}" stroke="${shade(c, -0.3)}" stroke-width="3" fill="none"/>` +
      (o.accent ? `<path d="M${W * 0.2},${H * 0.85} Q${W * 0.5},${H * 0.95} ${W * 0.82},${H * 0.85}" stroke="${o.accent}" stroke-width="5" fill="none"/>` : '');
  };

  /* ============================== MONITORES ============================== */
  function screenScene(kind, W, H, c1, c2, u) {
    let s = '';
    switch (kind) {
      case 'game':
        s += `<rect width="${W}" height="${H}" fill="url(#${u}g)"/>`;
        s += `<path d="M0,${H * 0.7} L${W * 0.2},${H * 0.45} L${W * 0.35},${H * 0.6} L${W * 0.55},${H * 0.35} L${W * 0.8},${H * 0.62} L${W},${H * 0.5} L${W},${H} L0,${H} Z" fill="#000" opacity=".45"/>`;
        s += `<rect x="${W * 0.04}" y="${H * 0.86}" width="${W * 0.22}" height="${H * 0.04}" fill="#111"/><rect x="${W * 0.04}" y="${H * 0.86}" width="${W * 0.15}" height="${H * 0.04}" fill="#ef4444"/>`;
        s += `<rect x="${W * 0.82}" y="${H * 0.06}" width="${W * 0.14}" height="${W * 0.14}" rx="2" fill="#000" opacity=".5" stroke="#fff" stroke-opacity=".4"/>`;
        s += `<path d="M${W / 2 - 6},${H / 2} h12 M${W / 2},${H / 2 - 6} v12" stroke="#4ade80" stroke-width="1.5"/>`;
        break;
      case 'desktop':
        s += `<rect width="${W}" height="${H}" fill="url(#${u}g)"/><circle cx="${W * 0.7}" cy="${H * 0.35}" r="${H * 0.2}" fill="#fff" opacity=".18"/>`;
        s += `<rect x="${W * 0.08}" y="${H * 0.12}" width="${W * 0.5}" height="${H * 0.55}" rx="2" fill="#f8fafc" opacity=".92"/><rect x="${W * 0.08}" y="${H * 0.12}" width="${W * 0.5}" height="${H * 0.07}" rx="2" fill="#cbd5e1"/>`;
        for (let i = 0; i < 4; i++) s += `<rect x="${W * 0.11}" y="${H * (0.26 + i * 0.09)}" width="${W * (0.3 - i * 0.04)}" height="${H * 0.03}" fill="#94a3b8"/>`;
        s += `<rect x="0" y="${H - H * 0.08}" width="${W}" height="${H * 0.08}" fill="#0f172a" opacity=".85"/>`;
        for (let i = 0; i < 5; i++) s += `<rect x="${W * 0.38 + i * W * 0.05}" y="${H - H * 0.065}" width="${W * 0.03}" height="${H * 0.05}" rx="1" fill="${['#60a5fa', '#f59e0b', '#22c55e', '#e11d48', '#a78bfa'][i]}"/>`;
        break;
      case 'code':
        s += `<rect width="${W}" height="${H}" fill="#0d1117"/>`;
        for (let i = 0; i < 12; i++) {
          const y = H * 0.08 + i * H * 0.07, ind = (i % 4) * W * 0.04;
          s += `<rect x="${W * 0.05 + ind}" y="${y}" width="${W * (0.12 + ((i * 7) % 5) * 0.06)}" height="${H * 0.025}" fill="${['#ff7b72', '#79c0ff', '#d2a8ff', '#7ee787', '#ffa657'][i % 5]}" opacity=".85"/>`;
        }
        break;
      default: // paisaje
        s += `<rect width="${W}" height="${H}" fill="url(#${u}g)"/><circle cx="${W * 0.68}" cy="${H * 0.36}" r="${H * 0.13}" fill="#fff7e0" opacity=".85"/>`;
        s += `<path d="M0,${H * 0.72} L${W * 0.22},${H * 0.42} L${W * 0.38},${H * 0.58} L${W * 0.55},${H * 0.36} L${W * 0.78},${H * 0.6} L${W},${H * 0.48} L${W},${H} L0,${H} Z" fill="#000" opacity=".25"/>`;
        s += `<path d="M0,${H * 0.82} L${W * 0.3},${H * 0.62} L${W * 0.5},${H * 0.75} L${W * 0.72},${H * 0.66} L${W},${H * 0.8} L${W},${H} L0,${H} Z" fill="#000" opacity=".3"/>`;
    }
    return s;
  }
  A.monitor = (o, W, H) => {
    const u = nid('mo'), cx = W / 2, sh = H - 42, [c1, c2] = o.screen || ['#6d28d9', '#06b6d4'];
    const frame = o.frame || '#0d0e12', stand = o.stand || '#3a3e48', b = o.thin ? 3 : 6, chin = o.thin ? 4 : 10;
    let defs = lg(u + 'g', [[0, c1], [1, c2]], 1, 1) + metal(u + 'm', stand) + lg(u + 'f', [[0, shade(frame, 0.15)], [1, shade(frame, -0.2)]]);
    defs += lg(u + 'r', [[0, '#fff', 0.14], [0.45, '#fff', 0.03], [0.46, '#fff', 0], [1, '#fff', 0]], 1, 1);
    let s = '';
    if (o.rgb) { const g = nid('f'); defs += blur(g, 10); s += `<ellipse cx="${cx}" cy="${sh * 0.6}" rx="${W * 0.45}" ry="${sh * 0.45}" fill="${o.rgb}" opacity=".55" filter="url(#${g})"/>`; }
    // peana
    if (o.arm) {
      s += `<rect x="${cx - 6}" y="${sh * 0.4}" width="12" height="${H - sh * 0.4}" fill="url(#${u}m)"/>`;
    } else {
      s += `<path d="M${cx - 9},${sh - 10} L${cx + 9},${sh - 10} L${cx + 7},${H - 9} L${cx - 7},${H - 9} Z" fill="url(#${u}m)"/>`;
      s += o.base === 'round' ? `<ellipse cx="${cx}" cy="${H - 6}" rx="46" ry="7" fill="url(#${u}m)"/>` : `<path d="M${cx - 54},${H} L${cx - 32},${H - 11} L${cx + 32},${H - 11} L${cx + 54},${H} Z" fill="url(#${u}m)"/>`;
    }
    const inner = (w, h) => `<svg x="${b}" y="${b}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none">${screenScene(o.scene, w, h, c1, c2, u)}</svg>`;
    if (o.curved) {
      const cp = `M0,10 Q${cx},-8 ${W},10 L${W},${sh - 8} Q${cx},${sh + 8} 0,${sh - 8} Z`;
      const ip = `M${b},${12} Q${cx},${-2} ${W - b},${12} L${W - b},${sh - chin - 4} Q${cx},${sh - chin + 8} ${b},${sh - chin - 4} Z`;
      defs += `<clipPath id="${u}c"><path d="${ip}"/></clipPath>`;
      s += `<path d="${cp}" fill="url(#${u}f)"/><g clip-path="url(#${u}c)">${inner(W - b * 2, sh)}</g><path d="${ip}" fill="url(#${u}r)"/>`;
    } else {
      s += `<rect x="0" y="0" width="${W}" height="${sh}" rx="5" fill="url(#${u}f)"/>${inner(W - b * 2, sh - b - chin)}`;
      s += `<rect x="${b}" y="${b}" width="${W - b * 2}" height="${sh - b - chin}" fill="url(#${u}r)"/>`;
      if (!o.thin) s += `<rect x="${cx - 8}" y="${sh - chin / 2 - 1.5}" width="16" height="3" rx="1.5" fill="${shade(frame, 0.35)}"/>`;
    }
    s += `<rect x="0" y="0" width="${W}" height="1.2" fill="#fff" opacity=".2"/>`;
    return `<defs>${defs}</defs>` + s;
  };

  /* ============================== PCs ============================== */
  A.pc = (o, W, H) => {
    const c = o.case || '#16181f', u = nid('pc'), r = paint(o.rgb || '#a855f7', nid('r'), true), g = nid('f');
    let defs = `${blur(g, 3)}${r.def}` + metal(u + 'm', c) + lg(u + 'gl', [[0, '#fff', 0.14], [0.35, '#fff', 0.02], [0.36, '#fff', 0], [1, '#fff', 0.06]], 1, 1);
    defs += lg(u + 'gpu', [[0, '#3a404f'], [1, '#14171f']]);
    let s = `<rect x="8" y="${H - 9}" width="18" height="9" rx="2" fill="#0d0e11"/><rect x="${W - 26}" y="${H - 9}" width="18" height="9" rx="2" fill="#0d0e11"/>`;
    s += `<rect x="0" y="0" width="${W}" height="${H - 6}" rx="8" fill="url(#${u}m)"/>`;
    const gx = 7, gy = 7, gw = W - 14, gh = H - 20;
    s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="5" fill="${o.glass || '#0a0c12'}"/>`;
    const fan = (x, y, rr) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${r.fill}" stroke-width="4" filter="url(#${g})"/><circle cx="${x}" cy="${y}" r="${rr}" fill="#0e1016" stroke="${r.fill}" stroke-width="2.2"/>` +
      `<g opacity=".8">${[0, 72, 144, 216, 288].map((a) => `<path d="M${x},${y} q${rr * 0.5},${-rr * 0.2} ${rr * 0.75},${rr * 0.25}" stroke="#4b5366" stroke-width="2.4" fill="none" transform="rotate(${a} ${x} ${y})"/>`).join('')}</g><circle cx="${x}" cy="${y}" r="${rr * 0.22}" fill="#262b38"/>`;
    // placa base y componentes
    const mbx = gx + 8, mby = gy + 10, mbw = gw - (o.pano ? 18 : 40), mbh = gh * 0.5;
    s += `<rect x="${mbx}" y="${mby}" width="${mbw}" height="${mbh}" rx="2" fill="#151a24"/>`;
    for (let i = 0; i < 6; i++) s += `<path d="M${mbx + 4},${mby + 8 + i * 9} h${mbw * 0.3} l6,6 h${mbw * 0.2}" stroke="#2d3646" stroke-width="1" fill="none"/>`;
    // CPU: bomba AIO con anillo RGB
    s += `<circle cx="${mbx + mbw * 0.38}" cy="${mby + mbh * 0.38}" r="${Math.min(mbw, mbh) * 0.17}" fill="#1f2430" stroke="${r.fill}" stroke-width="3"/>`;
    s += `<circle cx="${mbx + mbw * 0.38}" cy="${mby + mbh * 0.38}" r="${Math.min(mbw, mbh) * 0.09}" fill="#0b0d12"/>`;
    // RAM
    for (let i = 0; i < 4; i++) s += `<rect x="${mbx + mbw * 0.68 + i * 5.5}" y="${mby + 6}" width="4" height="${mbh * 0.58}" fill="#22262f"/><rect x="${mbx + mbw * 0.68 + i * 5.5}" y="${mby + 6}" width="4" height="7" fill="${r.fill}"/>`;
    // radiador superior
    s += `<rect x="${gx + 6}" y="${gy + 2}" width="${gw - 12}" height="8" rx="2" fill="#222733"/>`;
    // gráfica
    const gpuY = mby + mbh + 10;
    s += `<rect x="${gx + 6}" y="${gpuY}" width="${gw * 0.8}" height="26" rx="3" fill="url(#${u}gpu)"/><rect x="${gx + 6}" y="${gpuY + 20}" width="${gw * 0.8}" height="3" fill="${r.fill}"/>`;
    s += `<text x="${gx + 14}" y="${gpuY + 15}" font-family="Arial, sans-serif" font-weight="700" font-size="8" fill="#cbd5e1" opacity=".8">GEFORCE RTX</text>`;
    // fuente / cubierta
    s += `<rect x="${gx + 2}" y="${gy + gh - 34}" width="${gw - 4}" height="32" rx="2" fill="${shade(c, -0.15)}"/>`;
    if (o.pano) {
      for (let i = 0; i < 3; i++) s += fan(gx + 18 + i * ((gw - 36) / 2), gy + gh - 52, 12);
    } else {
      for (let i = 0; i < 3; i++) s += fan(W - 20, gy + 26 + i * ((gh - 70) / 2.4), 12);
    }
    // cristal: reflejo
    s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="5" fill="url(#${u}gl)"/><path d="M${gx + 6},${gy + 6} L${gx + gw * 0.45},${gy + 6} L${gx + 6},${gy + gh * 0.45} Z" fill="#fff" opacity=".06"/>`;
    s += `<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" rx="5" fill="none" stroke="#fff" stroke-opacity=".12"/>`;
    s += `<circle cx="${W - 12}" cy="12" r="2.5" fill="#e5e7eb"/>`;
    return `<defs>${defs}</defs>` + s;
  };

  A.laptop = (o, W, H) => {
    const u = nid('lp'), c = o.color || '#2a2d36', [c1, c2] = o.screen || ['#7c3aed', '#06b6d4'];
    return `<defs>${lg(u, [[0, c1], [1, c2]], 1, 1)}${lg(u + 'b', [[0, shade(c, 0.2)], [1, shade(c, -0.3)]])}</defs>` +
      `<path d="M14,0 L${W - 14},0 L${W - 20},${H - 14} L20,${H - 14} Z" fill="${shade(c, -0.2)}"/><path d="M19,4 L${W - 19},4 L${W - 24},${H - 18} L24,${H - 18} Z" fill="url(#${u})"/>` +
      `<path d="M24,${H - 18} L${W * 0.4},${H * 0.45} L${W * 0.58},${H * 0.6} L${W - 24},${H - 18} Z" fill="#000" opacity=".25"/>` +
      `<path d="M19,4 L${W * 0.45},4 L${W * 0.25},${H - 18} L24,${H - 18} Z" fill="#fff" opacity=".07"/>` +
      `<path d="M0,${H - 14} L${W},${H - 14} L${W - 6},${H} L6,${H} Z" fill="url(#${u}b)"/>` + (o.rgb ? `<rect x="10" y="${H - 3}" width="${W - 20}" height="2" fill="${o.rgb}"/>` : '');
  };

  /* ============================== CONSOLAS ============================== */
  A.ps5 = (o, W, H) => {
    const id = nid('p'), cx = W / 2, side = o.black ? '#1b1c20' : '#ffffff', core = o.black ? '#f2f3f5' : '#111318';
    return `<defs>${lg(id, [[0, shade(side, -0.15)], [0.5, side], [1, shade(side, -0.2)]], 1, 0)}</defs>` +
      `<ellipse cx="${cx}" cy="${H - 3}" rx="${W * 0.45}" ry="3" fill="#111"/>` +
      `<rect x="${cx - 9}" y="8" width="18" height="${H - 12}" rx="3" fill="${core}"/>` +
      `<path d="M${cx - 9},6 Q${cx - 30},4 ${cx - 28},20 L${cx - 22},${H - 6} L${cx - 9},${H - 6} Z" fill="url(#${id})"/>` +
      `<path d="M${cx + 9},6 Q${cx + 30},0 ${cx + 30},18 L${cx + 24},${H - 6} L${cx + 9},${H - 6} Z" fill="url(#${id})"/>` +
      `<rect x="${cx - 8}" y="20" width="2" height="${H - 40}" fill="#3b82f6" opacity=".9"/><circle cx="${cx}" cy="${H - 22}" r="2" fill="#94a3b8"/>` +
      (o.pro ? `<path d="M${cx - 26},${H * 0.4} L${cx - 10},${H * 0.4} M${cx - 26},${H * 0.45} L${cx - 10},${H * 0.45} M${cx + 10},${H * 0.4} L${cx + 27},${H * 0.4} M${cx + 10},${H * 0.45} L${cx + 26},${H * 0.45}" stroke="#000" stroke-opacity=".25" stroke-width="1.5"/>` : '');
  };
  A.switch2 = (o, W, H) => {
    const id = nid('s'), l = o.left || '#22d3ee', r = o.right || '#f43f5e';
    return `<defs>${lg(id, [[0, '#e11d48'], [1, '#2563eb']], 1, 1)}</defs>` +
      `<path d="M14,${H} L18,30 L${W - 18},30 L${W - 14},${H} Z" fill="#26282e"/>` +
      `<rect x="14" y="4" width="${W - 28}" height="44" rx="5" fill="#16171b"/><rect x="26" y="8" width="${W - 52}" height="36" rx="2" fill="url(#${id})"/>` +
      `<circle cx="${W * 0.6}" cy="22" r="7" fill="#fff" opacity=".35"/><path d="M26,8 L${W * 0.45},8 L${W * 0.32},44 L26,44 Z" fill="#fff" opacity=".08"/>` +
      `<rect x="2" y="4" width="16" height="44" rx="7" fill="${o.lite ? l : '#2b2d33'}"/><rect x="${W - 18}" y="4" width="16" height="44" rx="7" fill="${o.lite ? r : '#2b2d33'}"/>` +
      `<rect x="2" y="10" width="3" height="32" rx="1.5" fill="${l}"/><rect x="${W - 5}" y="10" width="3" height="32" rx="1.5" fill="${r}"/>` +
      `<circle cx="10" cy="18" r="4" fill="#111"/><circle cx="${W - 10}" cy="32" r="4" fill="#111"/>` +
      `<rect x="${W / 2 - 14}" y="${H - 14}" width="28" height="4" rx="2" fill="#4b4f59"/>`;
  };
  A.xbox = (o, W, H) => {
    const u = nid('x'), c = o.white ? '#eef0f3' : '#16171a';
    return `<defs>${lg(u, [[0, shade(c, 0.12)], [1, shade(c, -0.2)]], 1, 0)}</defs>` +
      `<rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="url(#${u})"/><rect x="0" y="0" width="${W * 0.16}" height="${H}" rx="4" fill="${shade(c, -0.1)}"/>` +
      (o.white ? `<circle cx="${W * 0.6}" cy="${H * 0.3}" r="${W * 0.25}" fill="#111"/>${[...Array(5)].map((_, i) => `<circle cx="${W * 0.6}" cy="${H * 0.3}" r="${W * 0.05 * (i + 1)}" fill="none" stroke="#333" stroke-width="1"/>`).join('')}`
        : `<ellipse cx="${W / 2}" cy="8" rx="${W * 0.36}" ry="5" fill="#0d0e10"/><ellipse cx="${W / 2}" cy="8" rx="${W * 0.3}" ry="3.5" fill="#22c55e" opacity=".45"/>`) +
      `<circle cx="${W * 0.82}" cy="${H - 14}" r="3" fill="#e5e7eb"/>`;
  };
  A.handheld = (o, W, H) => {
    const u = nid('h'), c = o.color || '#1f2126', [c1, c2] = o.screen || ['#0ea5e9', '#a855f7'];
    return `<defs>${lg(u, [[0, c1], [1, c2]], 1, 1)}${lg(u + 'b', [[0, shade(c, 0.15)], [1, shade(c, -0.25)]])}</defs>` +
      `<path d="M14,${H} L22,${H * 0.55} L${W - 22},${H * 0.55} L${W - 14},${H} Z" fill="#2a2c33"/>` +
      `<rect x="0" y="0" width="${W}" height="${H * 0.62}" rx="${H * 0.25}" fill="url(#${u}b)"/><rect x="${W * 0.24}" y="5" width="${W * 0.52}" height="${H * 0.5}" rx="2" fill="url(#${u})"/>` +
      `<circle cx="${W * 0.11}" cy="${H * 0.22}" r="5" fill="#111"/><circle cx="${W * 0.89}" cy="${H * 0.38}" r="5" fill="#111"/>` +
      `<circle cx="${W * 0.86}" cy="${H * 0.16}" r="2" fill="#e5e7eb"/><circle cx="${W * 0.92}" cy="${H * 0.22}" r="2" fill="#e5e7eb"/>` +
      (o.rgb ? `<circle cx="${W * 0.11}" cy="${H * 0.22}" r="6.5" fill="none" stroke="${o.rgb}" stroke-width="1.5"/><circle cx="${W * 0.89}" cy="${H * 0.38}" r="6.5" fill="none" stroke="${o.rgb}" stroke-width="1.5"/>` : '');
  };
  A.vr = (o, W, H) => {
    const u = nid('v'), c = o.color || '#eceef2';
    return `<defs>${lg(u, [[0, shade(c, 0.1)], [1, shade(c, -0.25)]])}</defs>` +
      `<path d="M4,${H * 0.3} Q${W / 2},${-H * 0.1} ${W - 4},${H * 0.3}" stroke="#2a2c33" stroke-width="5" fill="none"/>` +
      `<rect x="2" y="${H * 0.25}" width="${W - 4}" height="${H * 0.62}" rx="${H * 0.25}" fill="url(#${u})"/>` +
      `<circle cx="${W * 0.25}" cy="${H * 0.5}" r="3" fill="#333"/><circle cx="${W * 0.75}" cy="${H * 0.5}" r="3" fill="#333"/><rect x="${W * 0.42}" y="${H * 0.62}" width="${W * 0.16}" height="3" rx="1.5" fill="#333"/>` +
      `<rect x="${W * 0.3}" y="${H - 6}" width="${W * 0.4}" height="6" rx="2" fill="#2a2c33"/>`;
  };
  A.controller = (o, W, H) => {
    const u = nid('ct'), c = o.color || '#22252e';
    return `<defs>${rg(u, [[0, shade(c, 0.22)], [1, shade(c, -0.25)]], 0.4, 0.3, 0.8)}</defs>` +
      `<path d="M10,4 Q${W / 2},0 ${W - 10},4 Q${W},8 ${W - 2},${H - 4} Q${W - 8},${H} ${W - 16},${H - 8} L16,${H - 8} Q8,${H} 2,${H - 4} Q0,8 10,4 Z" fill="url(#${u})"/>` +
      `<circle cx="16" cy="11" r="3.5" fill="${shade(c, -0.45)}"/><circle cx="${W * 0.62}" cy="16" r="3" fill="${shade(c, -0.45)}"/>` +
      `<circle cx="${W - 16}" cy="8" r="1.8" fill="${o.mono ? '#9ca3af' : '#f59e0b'}"/><circle cx="${W - 12}" cy="11" r="1.8" fill="${o.mono ? '#9ca3af' : '#ef4444'}"/><circle cx="${W - 20}" cy="11" r="1.8" fill="${o.mono ? '#9ca3af' : '#3b82f6'}"/><circle cx="${W - 16}" cy="14" r="1.8" fill="${o.mono ? '#9ca3af' : '#22c55e'}"/>` +
      (o.light ? `<path d="M${W * 0.35},5 h${W * 0.3}" stroke="${o.light}" stroke-width="2" stroke-linecap="round"/>` : '');
  };

  /* ============================== PERIFÉRICOS ============================== */
  A.keyboard = (o, W, H) => {
    const r = paint(o.rgb || '#000', nid('r')), g = nid('f'), u = nid('k');
    let s = `<defs>${blur(g, 3)}${r.def}${lg(u, [[0, shade(o.base, 0.15)], [1, shade(o.base, -0.3)]])}</defs>`;
    if (o.rgb) s += `<rect x="4" y="${H - 7}" width="${W - 8}" height="7" fill="${r.fill}" filter="url(#${g})"/>`;
    s += `<path d="M9,0 L${W - 9},0 L${W},${H - 5} L0,${H - 5} Z" fill="url(#${u})"/><rect x="0" y="${H - 5}" width="${W}" height="4" fill="${shade(o.base, -0.4)}"/>`;
    const rows = 5, cols = o.tkl ? (W < 120 ? 12 : 14) : 18;
    for (let rI = 0; rI < rows; rI++) {
      const y = 1.5 + rI * ((H - 8) / rows), inset = 8 - rI * 1.6, kw = (W - inset * 2) / cols, kh = (H - 8) / rows - 0.8;
      for (let k = 0; k < cols; k++) {
        if (rI === rows - 1 && k > cols * 0.3 && k < cols * 0.65) { if (Math.abs(k - cols * 0.32) < 0.5 || k === Math.ceil(cols * 0.3) + 1) s += `<rect x="${inset + k * kw + 0.6}" y="${y}" width="${kw * (cols * 0.35) - 1.2}" height="${kh}" rx=".8" fill="${shade(o.keys, -0.25)}"/><rect x="${inset + k * kw + 1}" y="${y}" width="${kw * (cols * 0.35) - 2}" height="${kh * 0.6}" rx=".6" fill="${o.keys}"/>`; continue; }
        const acc = o.accentKeys && ((rI === 0 && k === 0) || (rI === 2 && k === cols - 1) || (rI === 3 && k === cols - 2));
        const kc = acc ? o.accentKeys : o.keys;
        s += `<rect x="${inset + k * kw + 0.6}" y="${y}" width="${kw - 1.2}" height="${kh}" rx=".8" fill="${shade(kc, -0.25)}"/><rect x="${inset + k * kw + 1}" y="${y}" width="${kw - 2}" height="${kh * 0.62}" rx=".6" fill="${kc}"/>`;
      }
    }
    if (o.knob) s += `<circle cx="${W - 8}" cy="4" r="3" fill="#9ca3af"/>`;
    if (o.rgb) s += `<rect x="2" y="${H - 5}" width="${W - 4}" height="1.5" fill="${r.fill}"/>`;
    return s;
  };

  A.mouse = (o, W, H) => {
    const r = paint(o.rgb || '#000', nid('r')), u = nid('ms');
    return `<defs>${r.def}${rg(u, [[0, shade(o.color, 0.35)], [0.6, o.color], [1, shade(o.color, -0.4)]], 0.45, 0.25, 0.8)}</defs>` +
      `<path d="M2,${H} Q1,3 ${W * 0.5},1 Q${W - 1},2 ${W - 1},${H} Z" fill="url(#${u})"/>` +
      `<path d="M${W * 0.6},2 L${W * 0.6},${H * 0.45}" stroke="${shade(o.color, -0.5)}" stroke-width="1"/><rect x="${W * 0.55}" y="2" width="${W * 0.1}" height="${H * 0.25}" rx="1" fill="#444"/>` +
      (o.rgb ? `<path d="M4,${H - 2} L${W - 3},${H - 2}" stroke="${r.fill}" stroke-width="2"/>` : '') + (o.holes ? `<circle cx="${W * 0.3}" cy="${H * 0.5}" r="1" fill="#000" opacity=".5"/><circle cx="${W * 0.4}" cy="${H * 0.42}" r="1" fill="#000" opacity=".5"/><circle cx="${W * 0.35}" cy="${H * 0.65}" r="1" fill="#000" opacity=".5"/>` : '');
  };

  A.mousepad = (o, W, H) => {
    const r = o.rgb ? paint(o.rgb, nid('r')) : null, id = nid('f');
    let s = r ? `<defs>${blur(id, 2.5)}${r.def}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="3" fill="${r.fill}" filter="url(#${id})"/>` : '';
    s += `<rect x="0" y="0" width="${W}" height="${H}" rx="3" fill="${o.color}"/><rect x="0" y="0" width="${W}" height="1.5" fill="#fff" opacity=".12"/>`;
    if (o.print) s += `<path d="M${W * 0.1},${H * 0.6} q${W * 0.1},-3 ${W * 0.2},0 t${W * 0.2},0 t${W * 0.2},0" stroke="${o.print}" stroke-width="1.5" fill="none" opacity=".7"/>`;
    if (r) s += `<rect x="0" y="${H - 2}" width="${W}" height="2" fill="${r.fill}"/>`;
    return s;
  };

  /* ============================== AUDIO ============================== */
  A.headset = (o, W, H) => {
    const cx = W / 2, c = o.color, r = o.rgb ? paint(o.rgb, nid('r')) : null, u = nid('hs');
    let s = `<defs>${r ? r.def : ''}${rg(u, [[0, shade(c, 0.3)], [0.7, c], [1, shade(c, -0.4)]], 0.35, 0.3, 0.8)}${metal(u + 'm', '#3a3e48')}</defs>`;
    if (!o.nostand) s += `<ellipse cx="${cx}" cy="${H - 5}" rx="28" ry="6" fill="url(#${u}m)"/><rect x="${cx - 3}" y="26" width="6" height="${H - 32}" fill="url(#${u}m)"/><path d="M${cx - 18},28 Q${cx},14 ${cx + 18},28" stroke="#3a3e48" stroke-width="6" fill="none"/>`;
    s += `<path d="M${cx - 29},60 Q${cx - 31},5 ${cx},5 Q${cx + 31},5 ${cx + 29},60" stroke="${shade(c, -0.25)}" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    s += `<path d="M${cx - 26},40 Q${cx - 26},10 ${cx},10 Q${cx + 26},10 ${cx + 26},40" stroke="${shade(c, 0.2)}" stroke-width="3" fill="none" opacity=".6"/>`;
    s += `<rect x="${cx - 40}" y="46" width="20" height="38" rx="9" fill="url(#${u})"/><rect x="${cx + 20}" y="46" width="20" height="38" rx="9" fill="url(#${u})"/>`;
    s += `<rect x="${cx - 22}" y="49" width="5" height="32" rx="2.5" fill="${shade(c, -0.5)}"/><rect x="${cx + 17}" y="49" width="5" height="32" rx="2.5" fill="${shade(c, -0.5)}"/>`;
    const ac = r ? r.fill : o.accent;
    if (ac) s += `<rect x="${cx - 38}" y="58" width="4" height="15" rx="2" fill="${ac}"/><rect x="${cx + 34}" y="58" width="4" height="15" rx="2" fill="${ac}"/>`;
    if (o.mic) s += `<path d="M${cx - 34},78 Q${cx - 36},96 ${cx - 16},98" stroke="${shade(c, -0.3)}" stroke-width="3" fill="none"/><circle cx="${cx - 14}" cy="98" r="3" fill="${shade(c, -0.3)}"/>`;
    return s;
  };

  A.speaker = (o, W, H) => {
    const c = o.color, u = nid('sp');
    const cone = (cy, rr) => `<circle cx="${W / 2}" cy="${cy}" r="${rr}" fill="${shade(c, -0.55)}"/><circle cx="${W / 2}" cy="${cy}" r="${rr * 0.85}" fill="url(#${u}c)"/><circle cx="${W / 2}" cy="${cy}" r="${rr * 0.3}" fill="${shade(c, -0.2)}"/>`;
    return `<defs>${lg(u, [[0, shade(c, 0.15)], [1, shade(c, -0.25)]], 1, 0)}${rg(u + 'c', [[0, '#3a3d45'], [1, '#121317']], 0.4, 0.35)}</defs>` +
      `<rect x="0" y="0" width="${W}" height="${H}" rx="5" fill="url(#${u})"/><rect x="3" y="3" width="${W - 6}" height="${H - 6}" rx="4" fill="${o.front || shade(c, -0.1)}"/>` +
      cone(H * 0.25, W * 0.15) + cone(H * 0.64, W * 0.32) +
      (o.rgb ? `<circle cx="${W / 2}" cy="${H * 0.64}" r="${W * 0.36}" fill="none" stroke="${o.rgb}" stroke-width="2"/>` : '') + `<rect x="2" y="2" width="${W * 0.12}" height="${H - 4}" fill="#fff" opacity=".06"/>`;
  };

  A.pebble = (o, W, H) => {
    const id = nid('pb');
    return `<defs>${rg(id, [[0, shade(o.color, 0.3)], [1, o.color]], 0.35, 0.3)}</defs>` +
      `<path d="M4,${H} Q0,${H * 0.15} ${W / 2},2 Q${W},${H * 0.15} ${W - 4},${H} Z" fill="url(#${id})"/>` +
      `<ellipse cx="${W / 2}" cy="${H * 0.42}" rx="${W * 0.22}" ry="${H * 0.26}" fill="${shade(o.color, -0.5)}" transform="rotate(-20 ${W / 2} ${H * 0.42})"/>` +
      `<ellipse cx="${W / 2}" cy="${H * 0.42}" rx="${W * 0.08}" ry="${H * 0.1}" fill="#9aa0ad" transform="rotate(-20 ${W / 2} ${H * 0.42})"/>` + (o.rgb ? `<path d="M6,${H - 2} L${W - 6},${H - 2}" stroke="${o.rgb}" stroke-width="2.5"/>` : '');
  };

  A.soundbar = (o, W, H) => {
    const u = nid('sb'), c = o.color || '#1b1c20';
    let s = `<defs>${lg(u, [[0, shade(c, 0.2)], [1, shade(c, -0.3)]])}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="${H / 2}" fill="url(#${u})"/>`;
    for (let i = 0; i < W / 6; i++) s += `<circle cx="${8 + i * 6}" cy="${H / 2}" r=".9" fill="#000" opacity=".5"/>`;
    if (o.rgb) s += `<rect x="${W * 0.1}" y="${H - 2.5}" width="${W * 0.8}" height="2" rx="1" fill="${o.rgb}"/>`;
    return s;
  };

  A.mic = (o, W, H) => {
    const c = o.color || '#1a1c22', u = nid('mi');
    let s = `<defs>${metal(u, '#3d414c')}${lg(u + 'b', [[0, shade(c, -0.3)], [0.5, shade(c, 0.25)], [1, shade(c, -0.35)]], 1, 0)}</defs>`;
    s += `<rect x="2" y="${H - 18}" width="22" height="18" rx="2" fill="#2a2d36"/>`;
    s += `<path d="M14,${H - 18} L44,70 L96,46" stroke="url(#${u})" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="44" cy="70" r="5" fill="#2a2d36"/>`;
    s += `<circle cx="100" cy="46" r="17" fill="none" stroke="#2a2d36" stroke-width="3"/>`;
    s += `<rect x="88" y="6" width="24" height="64" rx="12" fill="url(#${u}b)"/>`;
    for (let i = 0; i < 5; i++) s += `<line x1="91" y1="${13 + i * 6}" x2="109" y2="${13 + i * 6}" stroke="${shade(c, 0.4)}" stroke-width="1.2" opacity=".7"/>`;
    if (o.rgb) s += `<rect x="94" y="50" width="12" height="4" rx="2" fill="${o.rgb}"/>`;
    if (o.pop) s += `<circle cx="70" cy="34" r="14" fill="#111" opacity=".55" stroke="#333" stroke-width="2"/>`;
    return s;
  };

  A.tubemic = (o, W, H) => {
    const r = paint(o.glow || '#ff2d55', nid('r'), true), g = nid('f'), cx = W / 2;
    let s = `<defs>${r.def}${blur(g, 5)}</defs>`;
    s += `<ellipse cx="${cx}" cy="${H - 5}" rx="${W * 0.42}" ry="5" fill="#1d1f25"/><rect x="${cx - 3}" y="${H * 0.62}" width="6" height="${H * 0.36}" fill="#2b2e36"/>`;
    s += `<path d="M${cx - 22},${H * 0.42} Q${cx - 24},${H * 0.66} ${cx},${H * 0.66} Q${cx + 24},${H * 0.66} ${cx + 22},${H * 0.42}" stroke="#2b2e36" stroke-width="4" fill="none"/>`;
    s += `<rect x="${cx - 15}" y="6" width="30" height="${H * 0.52}" rx="14" fill="${r.fill}" filter="url(#${g})" opacity=".75"/>`;
    s += `<rect x="${cx - 14}" y="6" width="28" height="${H * 0.52}" rx="13" fill="${r.fill}" opacity=".85"/>`;
    for (let i = 0; i < 6; i++) s += `<line x1="${cx - 12}" y1="${14 + i * 9}" x2="${cx + 12}" y2="${14 + i * 9}" stroke="#000" stroke-opacity=".25" stroke-width="1.5"/>`;
    s += `<rect x="${cx - 15}" y="${H * 0.5}" width="30" height="12" rx="3" fill="#1a1c21"/><circle cx="${cx}" cy="${H * 0.5 + 6}" r="2" fill="#ef4444"/>`;
    return s;
  };

  A.webcam = (o, W, H) => {
    const u = nid('wc');
    return `<defs>${lg(u, [[0, shade(o.color, 0.25)], [1, shade(o.color, -0.3)]])}${rg(u + 'l', [[0, '#5b6ba8'], [0.5, '#141a33'], [1, '#05060a']], 0.4, 0.35)}</defs>` +
      `<rect x="${W / 2 - 8}" y="${H - 6}" width="16" height="6" fill="#222"/><rect x="0" y="0" width="${W}" height="${H - 6}" rx="${(H - 6) / 2}" fill="url(#${u})"/>` +
      `<circle cx="${W / 2}" cy="${(H - 6) / 2}" r="${(H - 6) * 0.38}" fill="url(#${u}l)"/><circle cx="${W / 2 - 2}" cy="${(H - 6) / 2 - 2}" r="1.6" fill="#fff" opacity=".8"/>` +
      (o.light ? `<circle cx="${W * 0.85}" cy="${(H - 6) / 2}" r="1.5" fill="#22c55e"/>` : '');
  };

  A.streamdeck = (o, W, H) => {
    const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#eab308', '#6366f1', '#f97316', '#06b6d4', '#84cc16', '#e11d48', '#8b5cf6', '#10b981'];
    const n = o.keys || 15, cc = n === 6 ? 3 : n === 32 ? 8 : 5, rr = Math.ceil(n / cc), kw = (W - 8) / cc - 2;
    let s = `<path d="M10,${H} L18,22 L${W - 18},22 L${W - 10},${H} Z" fill="#2a2c33"/><rect x="0" y="0" width="${W}" height="30" rx="4" fill="#15161a"/>`;
    for (let r = 0; r < rr; r++) for (let c = 0; c < cc; c++) s += `<rect x="${4 + c * (kw + 2)}" y="${3 + r * (24 / rr)}" width="${kw}" height="${24 / rr - 2}" rx="1.5" fill="${cols[(r * cc + c) % 15]}" opacity=".9"/>`;
    return s;
  };

  A.keylight = (o, W, H) => {
    const id = nid('k'), g = nid('f'), cx = W / 2;
    return `<defs>${blur(g, 8)}${lg(id, [[0, '#fffaf0'], [1, '#ffe8b8']])}</defs>` +
      `<rect x="${cx - 3}" y="70" width="6" height="${H - 80}" fill="#30333b"/><rect x="${cx - 14}" y="${H - 12}" width="28" height="12" rx="2" fill="#23252b"/>` +
      `<rect x="2" y="4" width="${W - 4}" height="64" rx="6" fill="#fff6dd" filter="url(#${g})" opacity=".9"/>` +
      `<rect x="0" y="0" width="${W}" height="70" rx="6" fill="#1f2126"/><rect x="5" y="5" width="${W - 10}" height="60" rx="4" fill="url(#${id})"/>`;
  };

  A.ringlight = (o, W, H) => {
    const g = nid('f'), cx = W / 2, R = W * 0.42, cy = R + 4;
    return `<defs>${blur(g, 6)}</defs><rect x="${cx - 2.5}" y="${cy + R}" width="5" height="${H - cy - R - 8}" fill="#30333b"/>` +
      `<path d="M${cx - 22},${H} L${cx},${H - 10} L${cx + 22},${H}" stroke="#30333b" stroke-width="3" fill="none"/>` +
      `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fff3d6" stroke-width="12" filter="url(#${g})"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#fffaf0" stroke-width="8"/>` +
      `<rect x="${cx - 8}" y="${cy - 14}" width="16" height="28" rx="3" fill="#1b1c20"/>`;
  };

  A.capture = (o, W, H) => {
    const u = nid('cp');
    return `<defs>${lg(u, [[0, '#3a3d45'], [1, '#141518']])}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="4" fill="url(#${u})"/>` +
      `<rect x="4" y="${H / 2 - 1}" width="${W - 8}" height="2" fill="${o.light || '#60a5fa'}"/><text x="${W / 2}" y="${H - 3}" text-anchor="middle" font-family="Arial" font-size="5" fill="#9ca3af">${(o.label || '').replace(/[<&>]/g, '')}</text>`;
  };

  /* ============================== LUCES ============================== */
  A.lightbar = (o, W, H) => {
    const id = nid('l');
    return `<defs>${lg(id, [[0, o.light, 0.55], [1, o.light, 0]])}</defs>` +
      `<path d="M8,10 L${W - 8},10 L${W + 30},${H} L-30,${H} Z" fill="url(#${id})"/><rect x="0" y="0" width="${W}" height="10" rx="5" fill="#1d1f26"/><rect x="4" y="7" width="${W - 8}" height="3" fill="${o.light}"/>` +
      (o.back ? `<rect x="10" y="0" width="${W - 20}" height="3" fill="${o.back}"/>` : '');
  };
  A.ledstrip = (o, W, H) => {
    const r = paint(o.color, nid('r')), id = nid('f'), t = o.thick ? 6 : 3;
    return `<defs>${blur(id, 4)}${r.def}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="${H / 2}" fill="${r.fill}" filter="url(#${id})"/><rect x="0" y="${H / 2 - t / 2}" width="${W}" height="${t}" rx="${t / 2}" fill="${r.fill}"/>${o.thick ? `<rect x="0" y="${H / 2 - 1}" width="${W}" height="2" rx="1" fill="#fff" opacity=".6"/>` : ''}`;
  };
  A.floorlamp = (o, W, H) => {
    const r = paint(o.color, nid('r'), true), id = nid('f'), cx = W / 2;
    return `<defs>${blur(id, 6)}${r.def}</defs><rect x="${cx - 10}" y="6" width="20" height="${H - 24}" rx="10" fill="${r.fill}" filter="url(#${id})"/>` +
      `<rect x="${cx - 5}" y="6" width="10" height="${H - 24}" rx="5" fill="${r.fill}"/><rect x="${cx - 30}" y="${H - 12}" width="60" height="12" rx="6" fill="#1b1d23"/><rect x="${cx - 6}" y="${H - 20}" width="12" height="10" fill="#1b1d23"/>`;
  };
  A.lightbars = (o, W, H) => {
    const r = paint(o.color, nid('r'), true), id = nid('f');
    let s = `<defs>${blur(id, 6)}${r.def}</defs>`;
    [8, W - 22].forEach((x) => (s += `<rect x="${x - 2}" y="2" width="18" height="${H - 14}" rx="7" fill="${r.fill}" filter="url(#${id})"/><rect x="${x}" y="2" width="14" height="${H - 14}" rx="6" fill="#1a1b20"/><rect x="${x + 3}" y="5" width="8" height="${H - 20}" rx="4" fill="${r.fill}"/><rect x="${x - 4}" y="${H - 12}" width="22" height="12" rx="3" fill="#1a1b20"/>`));
    return s;
  };
  A.neon = (o, W, H) => {
    const id = nid('f'), t = (o.text || 'GG').replace(/[<&>]/g, '');
    const font = `font-family="'Arial Rounded MT Bold','Trebuchet MS',Verdana,sans-serif" font-weight="700"`;
    return `<defs>${blur(id, 5)}</defs>` +
      `<text x="${W / 2}" y="${H * 0.68}" text-anchor="middle" ${font} font-size="${H * 0.58}" fill="${o.color}" filter="url(#${id})">${t}</text>` +
      `<text x="${W / 2}" y="${H * 0.68}" text-anchor="middle" ${font} font-size="${H * 0.58}" fill="#fff" stroke="${o.color}" stroke-width="1.5">${t}</text>`;
  };
  A.neonshape = (o, W, H) => {
    const id = nid('f'), c = o.color;
    const shapes = {
      rayo: `M${W * 0.55},0 L${W * 0.2},${H * 0.55} L${W * 0.48},${H * 0.55} L${W * 0.38},${H} L${W * 0.8},${H * 0.4} L${W * 0.52},${H * 0.4} Z`,
      mando: `M${W * 0.15},${H * 0.3} Q${W * 0.5},${H * 0.15} ${W * 0.85},${H * 0.3} Q${W},${H * 0.8} ${W * 0.8},${H * 0.85} Q${W * 0.7},${H * 0.6} ${W * 0.5},${H * 0.62} Q${W * 0.3},${H * 0.6} ${W * 0.2},${H * 0.85} Q0,${H * 0.8} ${W * 0.15},${H * 0.3} Z`,
      luna: `M${W * 0.6},${H * 0.05} A${H * 0.45},${H * 0.45} 0 1 0 ${W * 0.6},${H * 0.95} A${H * 0.35},${H * 0.35} 0 1 1 ${W * 0.6},${H * 0.05} Z`,
      corazon: `M${W / 2},${H * 0.9} L${W * 0.12},${H * 0.45} A${W * 0.2},${W * 0.2} 0 0 1 ${W / 2},${H * 0.25} A${W * 0.2},${W * 0.2} 0 0 1 ${W * 0.88},${H * 0.45} Z`,
    };
    const d = shapes[o.shape] || shapes.rayo;
    return `<defs>${blur(id, 5)}</defs><path d="${d}" fill="none" stroke="${c}" stroke-width="9" filter="url(#${id})"/><path d="${d}" fill="none" stroke="#fff" stroke-width="2.5"/><path d="${d}" fill="none" stroke="${c}" stroke-width="1.2" opacity=".7"/>`;
  };
  A.hexpanels = (o, W, H) => {
    const id = nid('f'), R = 26, h = R * Math.sqrt(3);
    const cells = o.cells || [[0, 1], [1, 0.5], [1, 1.5], [2, 1], [3, 0.5]];
    const hex = (x, y) => { let p = ''; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i; p += `${x + R * Math.cos(a)},${y + R * Math.sin(a)} `; } return p; };
    let s = `<defs>${blur(id, 6)}</defs>`;
    cells.forEach(([c, r], i) => {
      const x = 30 + c * R * 1.5 * 1.08, y = 20 + r * h * 1.04, col = o.colors[i % o.colors.length];
      s += `<polygon points="${hex(x, y)}" fill="${col}" filter="url(#${id})" opacity=".8"/><polygon points="${hex(x, y)}" fill="${col}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/><polygon points="${hex(x, y)}" fill="#fff" opacity=".12" transform="translate(${x} ${y}) scale(.55) translate(${-x} ${-y})"/>`;
    });
    return s;
  };
  A.triangles = (o, W, H) => {
    const id = nid('f'), s0 = 52, hh = s0 * 0.866;
    const tris = [[0, 0, 0], [1, 0, 1], [2, 0, 0], [1, 1, 0], [2, 1, 1], [3, 1, 0], [3, 0, 1]];
    let s = `<defs>${blur(id, 6)}</defs>`;
    tris.forEach(([c, r, down], i) => {
      const x = 10 + c * s0 / 2, y = 10 + r * hh, col = o.colors[i % o.colors.length];
      const pts = down ? `${x},${y} ${x + s0},${y} ${x + s0 / 2},${y + hh}` : `${x + s0 / 2},${y} ${x + s0},${y + hh} ${x},${y + hh}`;
      s += `<polygon points="${pts}" fill="${col}" filter="url(#${id})" opacity=".75"/><polygon points="${pts}" fill="${col}" stroke="#fff" stroke-opacity=".3" stroke-width="1.5"/>`;
    });
    return s;
  };
  A.lines = (o, W, H) => {
    const id = nid('f'), segs = [[20, 120, 70, 30], [70, 30, 130, 30], [130, 30, 180, 120], [180, 120, 240, 120], [240, 120, 290, 30]];
    let s = `<defs>${blur(id, 5)}</defs>`;
    segs.forEach(([x1, y1, x2, y2], i) => { const c = o.colors[i % o.colors.length]; s += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="12" stroke-linecap="round" filter="url(#${id})"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="6" stroke-linecap="round"/><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#fff" stroke-width="1.5" opacity=".6"/>`; });
    return s;
  };
  A.lavalamp = (o, W, H) => {
    const cx = W / 2, id = nid('f');
    return `<defs>${blur(id, 4)}</defs><path d="M${cx - 8},18 L${cx + 8},18 L${cx + 14},${H - 30} L${cx - 14},${H - 30} Z" fill="${o.color}" opacity=".35" filter="url(#${id})"/>` +
      `<path d="M${cx - 6},6 L${cx + 6},6 L${cx + 8},18 L${cx - 8},18 Z" fill="#9aa0ad"/><path d="M${cx - 8},18 L${cx + 8},18 L${cx + 13},${H - 30} L${cx - 13},${H - 30} Z" fill="${shade(o.color, 0.6)}"/>` +
      `<circle cx="${cx - 2}" cy="${H * 0.45}" r="5" fill="${o.color}"/><circle cx="${cx + 4}" cy="${H * 0.62}" r="7" fill="${o.color}"/><ellipse cx="${cx}" cy="${H - 34}" rx="11" ry="5" fill="${o.color}"/>` +
      `<path d="M${cx - 13},${H - 30} L${cx + 13},${H - 30} L${cx + 17},${H} L${cx - 17},${H} Z" fill="#9aa0ad"/>`;
  };
  A.moonlamp = (o, W, H) => {
    const id = nid('m'), g = nid('f'), r = W * 0.42, cx = W / 2, cy = r + 2;
    return `<defs>${blur(g, 7)}${rg(id, [[0, '#fffbea'], [1, '#f2d08a']], 0.4, 0.35)}</defs>` +
      `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#ffe7a3" filter="url(#${g})" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>` +
      `<circle cx="${cx - 7}" cy="${cy - 5}" r="5" fill="#e8c57a" opacity=".6"/><circle cx="${cx + 8}" cy="${cy + 6}" r="3.5" fill="#e8c57a" opacity=".6"/><circle cx="${cx + 4}" cy="${cy - 10}" r="2.5" fill="#e8c57a" opacity=".6"/>` +
      `<path d="M${cx - 16},${H} L${cx - 8},${H - 12} L${cx + 8},${H - 12} L${cx + 16},${H} Z" fill="#8b5a2b"/>`;
  };
  A.desklamp = (o, W, H) => {
    const u = nid('dl'), c = o.color || '#1f2126', g = nid('f');
    return `<defs>${metal(u, c)}${blur(g, 5)}</defs><ellipse cx="${W * 0.3}" cy="${H - 4}" rx="${W * 0.26}" ry="4" fill="url(#${u})"/>` +
      `<path d="M${W * 0.3},${H - 6} L${W * 0.22},${H * 0.4} L${W * 0.7},${H * 0.12}" stroke="url(#${u})" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="${W * 0.22}" cy="${H * 0.4}" r="4" fill="${c}"/>` +
      `<path d="M${W * 0.58},${H * 0.05} L${W * 0.95},${H * 0.2} L${W * 0.85},${H * 0.32} L${W * 0.55},${H * 0.18} Z" fill="url(#${u})"/>` +
      `<ellipse cx="${W * 0.76}" cy="${H * 0.28}" rx="10" ry="4" fill="#fff6dd" filter="url(#${g})" transform="rotate(25 ${W * 0.76} ${H * 0.28})"/>`;
  };
  A.bulb = (o, W, H) => {
    const g = nid('f'), r = paint(o.color, nid('r'));
    return `<defs>${blur(g, 6)}${r.def}</defs><circle cx="${W / 2}" cy="${W / 2}" r="${W * 0.45}" fill="${r.fill}" filter="url(#${g})" opacity=".8"/><circle cx="${W / 2}" cy="${W / 2}" r="${W * 0.38}" fill="${r.fill}"/><circle cx="${W * 0.4}" cy="${W * 0.38}" r="${W * 0.1}" fill="#fff" opacity=".6"/>` +
      `<rect x="${W * 0.32}" y="${W * 0.82}" width="${W * 0.36}" height="${H - W * 0.82}" rx="2" fill="#cbd5e1"/>`;
  };

  /* ============================== DECORACIÓN ============================== */
  A.plant = (o, W, H) => {
    const cx = W / 2, pot = o.pot || '#e8e2d6', u = nid('pl');
    let s = `<defs>${lg(u, [[0, '#4fb978'], [1, '#1f5e38']], 1, 1)}${lg(u + 'p', [[0, shade(pot, 0.15)], [0.5, pot], [1, shade(pot, -0.3)]], 1, 0)}</defs>`;
    if (o.kind === 'cactus') {
      s += `<rect x="${cx - 7}" y="8" width="14" height="${H - 26}" rx="7" fill="url(#${u})"/><path d="M${cx - 7},30 h-6 a4,4 0 0 1 -4,-4 v-10" stroke="#3f8f5a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      s += `<path d="M${cx},4 l0,6" stroke="#ff6b9a" stroke-width="5" stroke-linecap="round"/>`;
    } else if (o.kind === 'snake') {
      for (let i = 0; i < 7; i++) {
        const x = cx - W * 0.25 + i * W * 0.08, hgt = H * (0.45 + ((i * 37) % 5) * 0.06), tilt = (i - 3) * 4;
        s += `<path d="M${x},${H * 0.66} Q${x - 6},${H * 0.66 - hgt * 0.5} ${x + tilt},${H * 0.66 - hgt} Q${x + 6},${H * 0.66 - hgt * 0.5} ${x + 4},${H * 0.66} Z" fill="url(#${u})" stroke="#c9d77a" stroke-width="1.2"/>`;
      }
    } else if (o.kind === 'hanging') {
      s += `<path d="M${cx},0 L${cx},${H * 0.2}" stroke="#a3a3a3" stroke-width="1.5"/>`;
      for (let i = 0; i < 6; i++) {
        const x = cx - W * 0.35 + i * W * 0.14, len = H * (0.5 + (i % 3) * 0.12);
        s += `<path d="M${x},${H * 0.32} Q${x + 8},${H * 0.32 + len / 2} ${x - 4},${H * 0.32 + len}" stroke="#2c6e45" stroke-width="2" fill="none"/>`;
        for (let k = 0; k < 6; k++) s += `<ellipse cx="${x + (k % 2 ? 4 : -2)}" cy="${H * 0.36 + k * len / 6}" rx="5" ry="3.5" fill="${k % 2 ? '#3a9a5f' : '#4fb978'}"/>`;
      }
      s += `<path d="M${cx - W * 0.28},${H * 0.2} L${cx + W * 0.28},${H * 0.2} L${cx + W * 0.2},${H * 0.36} L${cx - W * 0.2},${H * 0.36} Z" fill="url(#${u}p)"/>`;
      return s;
    } else {
      const g = ['#2f7d4f', '#3a9a5f', '#276b43', '#46ad6d'];
      const n = o.kind === 'small' ? 6 : 9, top = H * 0.62;
      for (let i = 0; i < n; i++) {
        const a = -150 + (i * 120) / (n - 1), len = (o.kind === 'small' ? H * 0.42 : H * 0.6) * (0.75 + ((i * 37) % 10) / 40);
        const rad = (a * Math.PI) / 180, ex = cx + Math.cos(rad) * len * 0.55, ey = top + Math.sin(rad) * len;
        s += `<path d="M${cx},${top} Q${(cx + ex) / 2},${(top + ey) / 2 - 10} ${ex},${ey}" stroke="#2c5e3c" stroke-width="2" fill="none"/>`;
        s += `<ellipse cx="${ex}" cy="${ey}" rx="${W * 0.17}" ry="${W * 0.1}" transform="rotate(${a + 90} ${ex} ${ey})" fill="${g[i % 4]}"/>`;
        s += `<line x1="${ex - W * 0.14}" y1="${ey}" x2="${ex + W * 0.14}" y2="${ey}" transform="rotate(${a + 90} ${ex} ${ey})" stroke="#1c4a2c" stroke-width="1" opacity=".6"/>`;
        if (o.kind !== 'small') s += `<ellipse cx="${ex}" cy="${ey}" rx="${W * 0.05}" ry="${W * 0.025}" transform="rotate(${a + 90} ${ex} ${ey}) translate(${W * 0.06},${-W * 0.03})" fill="#fff" opacity=".12"/>`;
      }
    }
    const pt = o.kind === 'cactus' ? H - 22 : H * 0.62;
    s += `<path d="M${cx - W * 0.32},${pt} L${cx + W * 0.32},${pt} L${cx + W * 0.24},${H} L${cx - W * 0.24},${H} Z" fill="url(#${u}p)"/><rect x="${cx - W * 0.34}" y="${pt - 4}" width="${W * 0.68}" height="8" rx="3" fill="${shade(pot, -0.1)}"/>`;
    return s;
  };

  A.poster = (o, W, H) => {
    const id = nid('p'), f = o.frame || '#15161b', ix = 10, iy = 10, iw = W - 20, ih = H - 20;
    let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="2" fill="${f}"/><rect x="2" y="2" width="${W - 4}" height="3" fill="#fff" opacity=".12"/><clipPath id="${id}c"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#${id}c)">`;
    switch (o.art) {
      case 'sunset':
        s += `<defs>${lg(id, [[0, '#2b1055'], [1, '#d53369']])}${lg(id + 's', [[0, '#ffd86f'], [1, '#fc6262']])}</defs>`;
        s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#${id})"/><circle cx="${W / 2}" cy="${iy + ih * 0.5}" r="${iw * 0.3}" fill="url(#${id}s)"/>`;
        for (let i = 0; i < 4; i++) s += `<rect x="${ix}" y="${iy + ih * 0.42 + i * 9}" width="${iw}" height="${2 + i}" fill="#2b1055"/>`;
        s += `<rect x="${ix}" y="${iy + ih * 0.66}" width="${iw}" height="${ih * 0.34}" fill="#1a0b33"/>`;
        for (let i = 0; i < 7; i++) s += `<line x1="${W / 2}" y1="${iy + ih * 0.66}" x2="${ix + (i * iw) / 6}" y2="${H}" stroke="#ff2fd1" stroke-width="1"/>`;
        break;
      case 'space':
        s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#070a1c"/>`;
        for (let i = 0; i < 40; i++) s += `<circle cx="${ix + ((i * 53) % iw)}" cy="${iy + ((i * 97) % ih)}" r="${(i % 3) * 0.5 + 0.4}" fill="#fff" opacity=".8"/>`;
        s += `<circle cx="${W * 0.55}" cy="${H * 0.55}" r="${iw * 0.28}" fill="#f59e0b"/><circle cx="${W * 0.5}" cy="${H * 0.5}" r="${iw * 0.28}" fill="#7c3aed" opacity=".25"/>`;
        s += `<ellipse cx="${W * 0.55}" cy="${H * 0.55}" rx="${iw * 0.46}" ry="${iw * 0.09}" fill="none" stroke="#fde68a" stroke-width="3" transform="rotate(-18 ${W * 0.55} ${H * 0.55})"/>`;
        break;
      case 'city':
        s += `<defs>${lg(id, [[0, '#0f0c29'], [0.6, '#302b63'], [1, '#ff6a88']])}</defs><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#${id})"/>`;
        for (let i = 0; i < 9; i++) { const bw = iw / 9, bh = ih * (0.25 + ((i * 41) % 7) * 0.07); s += `<rect x="${ix + i * bw}" y="${H - 10 - bh}" width="${bw - 1}" height="${bh}" fill="#0a0820"/>`; for (let k = 0; k < 5; k++) s += `<rect x="${ix + i * bw + 3}" y="${H - bh + k * 9}" width="2" height="3" fill="#fde68a" opacity="${(i + k) % 3 ? 0.8 : 0.2}"/>`; }
        break;
      case 'abstract':
        s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#f4efe6"/><circle cx="${W * 0.38}" cy="${H * 0.38}" r="${iw * 0.26}" fill="#e76f51"/><rect x="${W * 0.45}" y="${H * 0.5}" width="${iw * 0.4}" height="${ih * 0.3}" fill="#264653"/><path d="M${ix},${H * 0.75} Q${W / 2},${H * 0.6} ${W - ix},${H * 0.8}" stroke="#e9c46a" stroke-width="6" fill="none"/>`;
        break;
      case 'pixel':
        s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#5c94fc"/><rect x="${ix}" y="${H - 40}" width="${iw}" height="30" fill="#c84c0c"/>`;
        for (let i = 0; i < iw / 10; i++) s += `<rect x="${ix + i * 10}" y="${H - 40}" width="9" height="9" fill="#e09050"/>`;
        s += `<rect x="${W * 0.6}" y="${H * 0.35}" width="20" height="20" fill="#f8b800"/><text x="${W * 0.6 + 10}" y="${H * 0.35 + 15}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="14" fill="#7c3f00">?</text>`;
        s += `<ellipse cx="${W * 0.3}" cy="${H * 0.25}" rx="18" ry="7" fill="#fff"/><path d="M${ix + 10},${H - 40} l20,-26 l20,26 Z" fill="#00a800"/>`;
        break;
      case 'japan':
        s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#f1e4d0"/><circle cx="${W * 0.62}" cy="${H * 0.32}" r="${iw * 0.2}" fill="#d62828"/>`;
        s += `<path d="M${ix},${H - 10} L${W * 0.4},${H * 0.45} L${W * 0.55},${H * 0.6} L${W - ix},${H - 10} Z" fill="#3d405b"/><path d="M${W * 0.34},${H * 0.53} L${W * 0.4},${H * 0.45} L${W * 0.46},${H * 0.53} Z" fill="#fff"/>`;
        break;
      default:
        s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#cfe3e8"/><circle cx="${W * 0.7}" cy="${H * 0.3}" r="${iw * 0.1}" fill="#f4a261"/>`;
        s += `<path d="M${ix},${H} L${ix + iw * 0.35},${iy + ih * 0.4} L${ix + iw * 0.55},${iy + ih * 0.65} L${ix + iw * 0.75},${iy + ih * 0.45} L${ix + iw},${H} Z" fill="#264653"/>`;
        s += `<path d="M${ix},${H} L${ix + iw * 0.2},${iy + ih * 0.7} L${ix + iw * 0.5},${H} Z" fill="#2a9d8f"/>`;
    }
    // papel con grano, sombra interior del marco, reflejo del cristal y moldura con volumen
    return s + `</g><defs>${lg(id + 'g', [[0, '#fff', 0], [0.42, '#fff', 0], [0.5, '#fff', 0.13], [0.62, '#fff', 0.03], [1, '#fff', 0]], 1, 1)}${lg(id + 'fb', [[0, '#fff', 0.22], [0.5, '#000', 0], [1, '#000', 0.35]], 0, 1)}</defs>` +
      `<image href="img/sala/tablero-mate.webp" x="${ix}" y="${iy}" width="${iw}" height="${ih}" preserveAspectRatio="none" style="mix-blend-mode:multiply" opacity=".6"/>` +
      `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="none" stroke="#000" stroke-opacity=".35" stroke-width="3"/><rect x="${ix + 1.5}" y="${iy + 1.5}" width="${iw - 3}" height="4" fill="#000" opacity=".18"/>` +
      `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#${id}g)"/><rect x="0" y="0" width="${W}" height="${H}" rx="2" fill="none" stroke="url(#${id}fb)" stroke-width="6"/>`;
  };

  A.shelf = (o, W, H) => {
    const w = o.wood || '#a0703f', u = nid('sh');
    // balda de madera con textura real, canto y sombra bajo ella
    let s = `<defs>${lg(u, [[0, shade(w, 0.15)], [1, shade(w, -0.2)]])}${lg(u + 'b', [[0, '#000', 0.35], [0.6, '#fff', 0.18], [1, '#000', 0.3]], 1, 0)}${blur(u + 'f', 3)}</defs>`;
    s += `<rect x="4" y="${H - 2}" width="${W - 8}" height="10" fill="#000" opacity=".28" filter="url(#${u}f)"/>`;
    const items = o.items || 'books';
    if (items === 'books' || items === 'mix') {
      // libros: lomo con volumen (cilíndrico), cabezada de páginas y alguna franja dorada
      const B = [['#7f2f24', 46], ['#2f5d55', 52], ['#c9a54a', 44], ['#24343f', 56], ['#5b4a7a', 48], ['#a65a3a', 42]];
      let x = 10;
      B.forEach(([c, h], i) => {
        const bw = 10 + (i % 3) * 2;
        s += `<rect x="${x}" y="${H - 10 - h}" width="${bw}" height="${h}" rx="1" fill="${c}"/><rect x="${x}" y="${H - 10 - h}" width="${bw}" height="${h}" rx="1" fill="url(#${u}b)"/>`;
        s += `<rect x="${x + 1}" y="${H - 10 - h + 6}" width="${bw - 2}" height="2" fill="#e8d18a" opacity=".55"/><rect x="${x + 1}" y="${H - 10 - h + h * 0.7}" width="${bw - 2}" height="1.5" fill="#e8d18a" opacity=".4"/>`;
        x += bw + 1;
      });
      s += `<g transform="rotate(16 ${x + 10} ${H - 10})"><rect x="${x + 4}" y="${H - 54}" width="11" height="44" rx="1" fill="#d08a4a"/><rect x="${x + 4}" y="${H - 54}" width="11" height="44" fill="url(#${u}b)"/></g>`;
    }
    s += `<rect x="0" y="${H - 10}" width="${W}" height="10" rx="1.5" fill="${w}"/><image href="img/sala/tablero-madera.webp" x="0" y="${H - 10}" width="${W}" height="10" preserveAspectRatio="none" style="mix-blend-mode:multiply"/><rect x="0" y="${H - 10}" width="${W}" height="1.5" fill="#fff" opacity=".35"/><rect x="0" y="${H - 2.5}" width="${W}" height="2.5" fill="#000" opacity=".25"/>`;
    if (items === 'figures' || items === 'mix') {
      s += `<rect x="${W - 64}" y="${H - 44}" width="32" height="34" rx="3" fill="#30343f"/><circle cx="${W - 48}" cy="${H - 27}" r="9" fill="#22d3ee"/><rect x="${W - 54}" y="${H - 30}" width="12" height="3" fill="#0a0c12"/>`;
      s += `<path d="M${W * 0.52},${H - 10} l-7,-20 h28 l-7,20 Z" fill="#e8e2d6"/><ellipse cx="${W * 0.52 + 7}" cy="${H - 36}" rx="14" ry="10" fill="#3a9a5f"/>`;
    }
    if (items === 'figures') {
      s += `<rect x="18" y="${H - 40}" width="22" height="30" rx="6" fill="#f87171"/><circle cx="29" cy="${H - 46}" r="11" fill="#fde68a"/><rect x="58" y="${H - 34}" width="20" height="24" rx="5" fill="#60a5fa"/><circle cx="68" cy="${H - 40}" r="9" fill="#fef3c7"/>`;
    }
    return s;
  };

  A.rug = (o, W, H) => {
    // color de la alfombra + textura de pelo renderizada (tools/render_sala.py) multiplicada encima
    const u = nid('rg'), c = o.color || '#777', ring = o.ring || shade(c, 0.22);
    let s = `<defs>${rg(u, [[0, shade(c, 0.06)], [1, shade(c, -0.12)]])}</defs>`;
    if (o.rect) {
      const tr = (k) => `M${W * (0.08 + k)},${6 + k * H} L${W * (0.92 - k)},${6 + k * H} L${W * (1 - k * 0.9)},${H - 8 - k * H} L${W * k * 0.9},${H - 8 - k * H} Z`;
      s += `<path d="M${W * 0.08},4 L${W * 0.92},4 L${W},${H} L0,${H} Z" fill="url(#${u})"/>`;
      if (o.ring) s += `<path d="${tr(0.035)}" fill="none" stroke="${ring}" stroke-width="${Math.max(3, W * 0.012)}" stroke-linejoin="round"/>`;
      return s + `<image href="img/sala/alfombra-rect.webp" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none" style="mix-blend-mode:multiply"/>`;
    }
    const cy = H * 0.475, ry = H * 0.46;
    s += `<ellipse cx="${W / 2}" cy="${cy + H * 0.02}" rx="${W / 2}" ry="${ry + H * 0.02}" fill="${shade(c, -0.25)}"/><ellipse cx="${W / 2}" cy="${cy}" rx="${W / 2}" ry="${ry}" fill="url(#${u})"/>`;
    s += `<ellipse cx="${W / 2}" cy="${cy}" rx="${W / 2 * 0.85}" ry="${ry * 0.85}" fill="none" stroke="${ring}" stroke-width="${Math.max(3, W * 0.018)}"/>`;
    return s + `<image href="img/sala/alfombra-redonda.webp" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none" style="mix-blend-mode:multiply"/>`;
  };

  A.acoustic = (o, W, H) => {
    let s = '';
    const n = 3, g = 6, sz = (W - g * (n - 1)) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const col = o.colors[(i + j) % o.colors.length];
      // panel de espuma: color + textura de cuñas renderizada (tools/render_sala.py)
      const x = i * (sz + g), y = j * (sz + g);
      s += `<rect x="${x}" y="${y}" width="${sz}" height="${sz}" rx="2" fill="${col}"/><image href="img/sala/espuma.webp" x="${x}" y="${y}" width="${sz}" height="${sz}" preserveAspectRatio="none" style="mix-blend-mode:multiply"/>`;
    }
    return s;
  };
  A.lavalampa = A.lavalamp;

  A.robot = (o, W, H) => {
    const c = o.color, cx = W / 2;
    return `<rect x="${cx - 16}" y="${H - 6}" width="32" height="6" rx="2" fill="#2a2d36"/><rect x="${cx - 12}" y="${H - 34}" width="24" height="28" rx="5" fill="${c}"/>` +
      `<rect x="${cx - 18}" y="6" width="36" height="28" rx="8" fill="${c}"/><rect x="${cx - 13}" y="13" width="26" height="13" rx="5" fill="#101218"/>` +
      `<circle cx="${cx - 6}" cy="19.5" r="3" fill="#22d3ee"/><circle cx="${cx + 6}" cy="19.5" r="3" fill="#22d3ee"/><line x1="${cx}" y1="6" x2="${cx}" y2="0" stroke="${c}" stroke-width="2"/><circle cx="${cx}" cy="0" r="2.5" fill="#ff3d71"/>` +
      `<rect x="${cx - 22}" y="${H - 32}" width="8" height="18" rx="4" fill="${shade(c, -0.15)}"/><rect x="${cx + 14}" y="${H - 32}" width="8" height="18" rx="4" fill="${shade(c, -0.15)}"/>`;
  };
  A.astronaut = (o, W, H) => {
    const cx = W / 2;
    return `<rect x="${cx - 18}" y="${H - 6}" width="36" height="6" rx="2" fill="#2a2d36"/><rect x="${cx - 13}" y="${H * 0.45}" width="26" height="${H * 0.45}" rx="8" fill="#f1f2f4"/>` +
      `<circle cx="${cx}" cy="${H * 0.3}" r="${W * 0.32}" fill="#f1f2f4"/><circle cx="${cx}" cy="${H * 0.3}" r="${W * 0.22}" fill="#1e293b"/><circle cx="${cx - 4}" cy="${H * 0.26}" r="${W * 0.06}" fill="#fff" opacity=".6"/>` +
      `<rect x="${cx - 6}" y="${H * 0.55}" width="12" height="8" rx="2" fill="#60a5fa"/>`;
  };
  A.dino = (o, W, H) =>
    `<path d="M${W * 0.15},${H} L${W * 0.2},${H * 0.55} Q${W * 0.2},${H * 0.35} ${W * 0.45},${H * 0.35} L${W * 0.6},${H * 0.35} L${W * 0.62},${H * 0.08} Q${W * 0.64},0 ${W * 0.78},0 L${W * 0.92},0 Q${W},0 ${W},${H * 0.1} L${W},${H * 0.2} L${W * 0.75},${H * 0.22} L${W * 0.72},${H * 0.6} L${W * 0.8},${H} L${W * 0.62},${H} L${W * 0.6},${H * 0.75} L${W * 0.4},${H * 0.75} L${W * 0.35},${H} Z" fill="${o.color || '#4ade80'}"/><circle cx="${W * 0.78}" cy="${H * 0.08}" r="2" fill="#111"/>`;

  A.pixel = (o, W, H) => {
    const grid = [
      '................', '..1111....1111..', '.122221..122221.', '.122222112222221', '.122222222222221', '.122222222222221', '..1222222222221.', '...12222222221..',
      '....122222221...', '.....1222221....', '......12221.....', '.......121......', '........1.......', '3333333333333333', '3434343434343434', '4444444444444444',
    ];
    const pal = { 1: '#ff3d71', 2: '#ff7aa2', 3: '#7c3aed', 4: '#22d3ee' };
    const s0 = 6, px = (W - 12) / 16;
    let s = `<rect x="${W / 2 - 16}" y="${H - 10}" width="32" height="10" rx="3" fill="#1d1f25"/><rect x="0" y="0" width="${W}" height="${H - 10}" rx="5" fill="#111216"/><rect x="${s0}" y="${s0}" width="${W - 12}" height="${W - 12}" fill="#05060a"/>`;
    grid.forEach((row, y) => [...row].forEach((ch, x) => { if (pal[ch]) s += `<rect x="${s0 + x * px + 0.3}" y="${s0 + y * px + 0.3}" width="${px - 0.6}" height="${px - 0.6}" fill="${pal[ch]}"/>`; }));
    return s;
  };
  A.clock = (o, W, H) => {
    const u = nid('cl'), c = o.color || '#15161b';
    return `<defs>${lg(u, [[0, shade(c, 0.2)], [1, shade(c, -0.3)]])}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="url(#${u})"/>` +
      `<text x="${W / 2}" y="${H * 0.7}" text-anchor="middle" font-family="monospace" font-weight="700" font-size="${H * 0.55}" fill="${o.digits || '#ff3d71'}">21:45</text>`;
  };
  A.bonsai = (o, W, H) => {
    let s = `<rect x="${W * 0.18}" y="${H - 22}" width="${W * 0.64}" height="22" rx="2" fill="#6b4a2e"/><rect x="${W * 0.14}" y="${H - 26}" width="${W * 0.72}" height="7" rx="2" fill="#7c5634"/>`;
    s += `<path d="M${W * 0.5},${H - 24} C${W * 0.45},${H - 40} ${W * 0.62},${H - 48} ${W * 0.48},${H * 0.42} M${W * 0.52},${H * 0.6} L${W * 0.72},${H * 0.42}" stroke="#5a3d22" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const pink = o.green ? '#86c06c' : '#f9a8d4', pink2 = o.green ? '#6aa84f' : '#f472b6';
    const blobs = [[0.3, 0.32, pink], [0.52, 0.2, pink2], [0.74, 0.32, pink], [0.4, 0.42, '#86c06c'], [0.64, 0.45, '#6aa84f'], [0.2, 0.45, '#86c06c']];
    blobs.forEach(([x, y, c]) => {
      s += `<rect x="${W * x - 13}" y="${H * y - 9}" width="26" height="18" rx="5" fill="${c}"/>`;
      for (let i = 0; i < 3; i++) s += `<circle cx="${W * x - 8 + i * 8}" cy="${H * y - 9}" r="2.6" fill="${shade(c, 0.2)}"/>`;
    });
    return s;
  };
  A.flowers = (o, W, H) => {
    const cols = o.colors || ['#f472b6', '#fbbf24', '#a78bfa', '#fb7185', '#60a5fa'];
    let s = `<path d="M${W * 0.3},${H * 0.6} L${W * 0.7},${H * 0.6} L${W * 0.64},${H} L${W * 0.36},${H} Z" fill="#cbd5e1" opacity=".7"/>`;
    cols.forEach((c, i) => {
      const x = W * (0.2 + i * 0.15), y = H * (0.12 + (i % 2) * 0.12);
      s += `<path d="M${W / 2},${H * 0.62} Q${(x + W / 2) / 2},${H * 0.4} ${x},${y}" stroke="#3a9a5f" stroke-width="2" fill="none"/>`;
      for (let k = 0; k < 5; k++) s += `<ellipse cx="${x}" cy="${y - 5}" rx="3.5" ry="6" fill="${c}" transform="rotate(${k * 72} ${x} ${y})"/>`;
      s += `<circle cx="${x}" cy="${y}" r="3" fill="#fde68a"/>`;
    });
    return s;
  };
  // ventana renderizada con aspecto fotográfico (tools/render_sala.py) + cortinas de tela
  A.window = (o, W, H) => {
    const id = nid('w');
    let s = `<defs>${lg(id, [[0, '#efe6d8'], [0.5, '#e2d6c4'], [1, '#d3c4ae']], 1, 0)}${blur(id + 'b', 3)}</defs>`;
    s += `<image href="img/sala/ventana.webp" x="0" y="0" width="${W}" height="${H}" preserveAspectRatio="none"/>`;
    // cortinas con pliegues: franjas verticales de luz y sombra
    const curtain = (x0, dir) => {
      let c = `<path d="M${x0},-8 L${x0 + dir * 46},-8 Q${x0 + dir * 38},${H * 0.5} ${x0 + dir * 50},${H - 22} L${x0},${H - 22} Z" fill="url(#${id})" opacity=".97"/>`;
      for (let i = 1; i < 5; i++) c += `<path d="M${x0 + dir * i * 10},-8 Q${x0 + dir * (i * 9)},${H * 0.5} ${x0 + dir * i * 11},${H - 22}" stroke="#000" stroke-opacity=".09" stroke-width="3" fill="none"/>`;
      return c + `<path d="M${x0 + dir * 46},-8 Q${x0 + dir * 38},${H * 0.5} ${x0 + dir * 50},${H - 22}" stroke="#000" stroke-opacity=".18" stroke-width="5" fill="none" filter="url(#${id}b)"/>`;
    };
    s += curtain(-22, 1) + curtain(W + 22, -1);
    s += `<rect x="-30" y="-14" width="${W + 60}" height="6" rx="3" fill="#6f7480"/><circle cx="-30" cy="-11" r="5" fill="#5b606b"/><circle cx="${W + 30}" cy="-11" r="5" fill="#5b606b"/>`;
    return s;
  };

  /* ============================== ACCESORIOS ============================== */
  A.arm = (o, W, H) => {
    const u = nid('ar'), c = o.color || '#2a2c33';
    return `<defs>${metal(u, c)}</defs><rect x="${W * 0.45}" y="${H - 14}" width="${W * 0.2}" height="14" rx="2" fill="url(#${u})"/><rect x="${W * 0.52}" y="${H * 0.3}" width="8" height="${H * 0.7}" fill="url(#${u})"/>` +
      `<path d="M${W * 0.55},${H * 0.32} L${W * 0.1},${H * 0.15} M${W * 0.55},${H * 0.32} L${W * 0.92},${H * 0.12}" stroke="url(#${u})" stroke-width="7" stroke-linecap="round"/>` +
      `<rect x="0" y="${H * 0.05}" width="14" height="22" rx="2" fill="${c}"/><rect x="${W - 14}" y="${H * 0.02}" width="14" height="22" rx="2" fill="${c}"/>`;
  };
  A.hstand = (o, W, H) => {
    const u = nid('st'), c = o.color || '#2a2c33', r = o.rgb ? paint(o.rgb, nid('r')) : null;
    return `<defs>${metal(u, c)}${r ? r.def : ''}</defs><ellipse cx="${W / 2}" cy="${H - 6}" rx="${W * 0.45}" ry="6" fill="url(#${u})"/>` +
      (r ? `<ellipse cx="${W / 2}" cy="${H - 6}" rx="${W * 0.45}" ry="6" fill="none" stroke="${r.fill}" stroke-width="2"/>` : '') +
      `<rect x="${W / 2 - 3}" y="16" width="6" height="${H - 22}" fill="url(#${u})"/><path d="M${W / 2 - 18},20 Q${W / 2},6 ${W / 2 + 18},20" stroke="url(#${u})" stroke-width="6" fill="none"/>` + (o.usb ? `<rect x="${W / 2 + 8}" y="${H - 16}" width="12" height="6" rx="1" fill="#111"/>` : '');
  };
  A.mug = (o, W, H) => {
    const u = nid('mg'), c = o.color || '#f4f4f5';
    return `<defs>${lg(u, [[0, shade(c, -0.15)], [0.4, shade(c, 0.1)], [1, shade(c, -0.3)]], 1, 0)}</defs>` +
      `<path d="M${W * 0.72},${H * 0.3} q${W * 0.3},0 ${W * 0.26},${H * 0.3} q-${W * 0.04},${H * 0.22} -${W * 0.26},${H * 0.2}" stroke="${shade(c, -0.2)}" stroke-width="4" fill="none"/>` +
      `<rect x="0" y="${H * 0.15}" width="${W * 0.75}" height="${H * 0.85}" rx="4" fill="url(#${u})"/><ellipse cx="${W * 0.375}" cy="${H * 0.15}" rx="${W * 0.375}" ry="3" fill="#5b3a1e"/>` +
      (o.logo ? `<text x="${W * 0.375}" y="${H * 0.65}" text-anchor="middle" font-family="Arial" font-weight="700" font-size="${H * 0.3}" fill="${o.logo}">GG</text>` : '');
  };
  A.organizer = (o, W, H) => {
    const u = nid('og'), c = o.color || '#c4a27a';
    return `<defs>${lg(u, [[0, shade(c, 0.12)], [1, shade(c, -0.2)]])}</defs>` +
      `<rect x="${W * 0.05}" y="${H * 0.1}" width="2" height="${H * 0.3}" fill="#333"/><rect x="${W * 0.1}" y="0" width="2" height="${H * 0.4}" fill="#e11d48"/><rect x="${W * 0.16}" y="${H * 0.05}" width="2" height="${H * 0.35}" fill="#2563eb"/>` +
      `<rect x="0" y="${H * 0.35}" width="${W * 0.3}" height="${H * 0.65}" rx="2" fill="url(#${u})"/><rect x="${W * 0.32}" y="${H * 0.55}" width="${W * 0.68}" height="${H * 0.45}" rx="2" fill="url(#${u})"/>` +
      `<rect x="${W * 0.4}" y="${H * 0.35}" width="${W * 0.45}" height="${H * 0.22}" rx="2" fill="#1f2937" transform="rotate(-8 ${W * 0.6} ${H * 0.45})"/>`;
  };
  A.box = (o, W, H) => {
    const u = nid('bx'), c = o.color || '#1d1f25';
    return `<defs>${lg(u, [[0, shade(c, 0.18)], [1, shade(c, -0.25)]])}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="${Math.min(6, H / 3)}" fill="url(#${u})"/>` +
      (o.light ? `<rect x="${W * 0.15}" y="${H - 3}" width="${W * 0.7}" height="1.5" fill="${o.light}"/>` : '') + (o.ports ? [...Array(o.ports)].map((_, i) => `<rect x="${6 + i * ((W - 12) / o.ports)}" y="${H * 0.35}" width="${(W - 12) / o.ports - 3}" height="${H * 0.3}" rx="1" fill="#0b0c0f"/>`).join('') : '');
  };
  A.footrest = (o, W, H) => {
    const u = nid('fr'), c = o.color || '#2a2c33';
    return `<defs>${lg(u, [[0, shade(c, 0.2)], [1, shade(c, -0.3)]])}</defs><path d="M10,0 L${W - 10},0 L${W},${H * 0.55} L0,${H * 0.55} Z" fill="url(#${u})"/>` +
      `<rect x="14" y="${H * 0.55}" width="10" height="${H * 0.45}" fill="${shade(c, -0.3)}"/><rect x="${W - 24}" y="${H * 0.55}" width="10" height="${H * 0.45}" fill="${shade(c, -0.3)}"/>`;
  };

  function render(p, opts = {}) {
    const fn = A[p.art];
    const inner = fn ? fn(p.o || {}, p.w, p.h) : `<rect width="${p.w}" height="${p.h}" fill="#555"/>`;
    const attrs = opts.attrs || '';
    const pad = p.art === 'desk' && p.o && p.o.lshape ? 0.14 : 0.08;
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opts.pad ? `${-p.w * pad} ${-p.h * pad} ${p.w * (1 + pad * 2)} ${p.h * (1 + pad * 2)}` : `0 0 ${p.w} ${p.h}`}" ${attrs} overflow="visible">${inner}</svg>`;
  }

    // fondo de pantalla limpio para poner encima de las fotos de monitores
  function screen(p) {
    // fondo de pantalla tipo "bloom": manchas de luz difuminadas, como un wallpaper real
    const u = nid('sc'), W = 320, H = 180, [c1, c2] = (p.o && p.o.screen) || ['#7c3aed', '#06b6d4'];
    const k = hash(p.id || p.name);
    return `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" width="100%" height="100%"><defs>${blur(u + 'b', 22)}${lg(u + 'r', [[0, '#fff', 0.1], [0.4, '#fff', 0.02], [0.41, '#fff', 0], [1, '#fff', 0]], 1, 1)}</defs>` +
      `<rect width="${W}" height="${H}" fill="#070815"/>` +
      `<g filter="url(#${u}b)"><ellipse cx="${80 + (k % 120)}" cy="${60 + (k % 50)}" rx="120" ry="45" fill="${c1}" transform="rotate(${-20 + (k % 40)} 160 90)"/>` +
      `<ellipse cx="${200 + (k % 70)}" cy="${110}" rx="110" ry="38" fill="${c2}" transform="rotate(${15 - (k % 30)} 160 90)"/><ellipse cx="160" cy="95" rx="60" ry="14" fill="#fff" opacity=".55"/></g>` +
      `<rect width="${W}" height="${H}" fill="url(#${u}r)"/></svg>`;
  }
  window.SetupArt = { render, screen, inner: (p) => (A[p.art] ? A[p.art](p.o || {}, p.w, p.h) : ''), shade, has: (k) => !!A[k], deskSurface: A.desk.surface };
})();
