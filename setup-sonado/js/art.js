/* Dibujos vectoriales (SVG) de cada tipo de producto.
   Cada función devuelve el contenido de un <svg viewBox="0 0 W H">.
   No usamos fotos de Amazon (su acuerdo de afiliados no permite copiarlas
   sin su API), así que todo se dibuja aquí y encaja en el creador de setups. */
(function () {
  let counter = 0;
  const nid = (p) => p + (++counter).toString(36);

  function shade(hex, amt) {
    let c = hex.replace('#', '');
    if (c.length === 3) c = c.split('').map((x) => x + x).join('');
    const n = parseInt(c, 16);
    const f = (v) => Math.max(0, Math.min(255, Math.round(amt < 0 ? v * (1 + amt) : v + (255 - v) * amt)));
    const r = f(n >> 16), g = f((n >> 8) & 255), b = f(n & 255);
    return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  }
  const blur = (id, s) => `<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="${s}"/></filter>`;
  const rainbow = (id, vertical) => `<linearGradient id="${id}" x1="0" y1="0" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">
    <stop offset="0" stop-color="#ff3d71"/><stop offset=".25" stop-color="#ffb800"/><stop offset=".5" stop-color="#2ee59d"/>
    <stop offset=".75" stop-color="#22d3ee"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>`;
  // color "rgb" => arcoíris
  const paint = (c, id, vertical) => (c === 'rgb' ? { def: rainbow(id, vertical), fill: `url(#${id})` } : { def: '', fill: c });

  const A = {};

  A.desk = (o, W, H) => {
    const t = 16, top = o.top, leg = o.leg || '#1c1e24';
    let s = '';
    if (o.style === 'gaming') {
      s += `<rect x="44" y="${t}" width="22" height="${H - t - 10}" fill="${leg}"/><rect x="${W - 66}" y="${t}" width="22" height="${H - t - 10}" fill="${leg}"/>`;
      s += `<rect x="12" y="${H - 12}" width="86" height="12" rx="5" fill="${leg}"/><rect x="${W - 98}" y="${H - 12}" width="86" height="12" rx="5" fill="${leg}"/>`;
      s += `<rect x="66" y="${t + 34}" width="${W - 132}" height="9" fill="${shade(leg, -0.25)}"/>`;
      s += `<path d="M${W - 16},${t} v22 q0,10 -10,10" stroke="${shade(leg, 0.25)}" stroke-width="4" fill="none"/>`;
      if (o.accent) s += `<rect x="49" y="${t + 10}" width="4" height="${H - t - 40}" fill="${o.accent}" opacity=".9"/><rect x="${W - 53}" y="${t + 10}" width="4" height="${H - t - 40}" fill="${o.accent}" opacity=".9"/>`;
    } else if (o.style === 'hairpin') {
      [[34, 20, 52], [W - 34, W - 52, W - 20]].forEach(([x, a, b]) => {
        s += `<path d="M${x},${t} L${a},${H} M${x},${t} L${b},${H}" stroke="${leg}" stroke-width="4" stroke-linecap="round"/>`;
      });
    } else if (o.style === 'column') {
      [70, W - 96].forEach((x) => {
        s += `<rect x="${x}" y="${t}" width="26" height="${H - t - 10}" fill="${leg}"/><rect x="${x + 4}" y="${t}" width="18" height="${(H - t) * 0.45}" fill="${shade(leg, 0.12)}"/>`;
        s += `<rect x="${x - 38}" y="${H - 11}" width="102" height="11" rx="5" fill="${shade(leg, -0.1)}"/>`;
      });
      s += `<rect x="${W - 150}" y="${t}" width="36" height="9" rx="2" fill="${shade(leg, -0.3)}"/><circle cx="${W - 120}" cy="${t + 4.5}" r="2" fill="#4ade80"/>`;
    } else if (o.style === 'drawers') {
      s += `<rect x="14" y="${t}" width="16" height="${H - t}" fill="${shade(top, -0.15)}"/>`;
      s += `<rect x="${W - 150}" y="${t}" width="136" height="${H - t}" fill="${shade(top, -0.08)}"/>`;
      for (let i = 0; i < 3; i++) {
        const y = t + 8 + i * ((H - t - 16) / 3);
        s += `<rect x="${W - 144}" y="${y}" width="124" height="${(H - t - 16) / 3 - 6}" rx="2" fill="${shade(top, 0.05)}" stroke="${shade(top, -0.25)}"/>`;
        s += `<rect x="${W - 100}" y="${y + 10}" width="36" height="4" rx="2" fill="${leg}"/>`;
      }
    }
    if (o.lshape) s += `<path d="M${W - 190},0 L${W - 150},-34 L${W + 6},-34 L${W},0 Z" fill="${shade(top, 0.08)}"/><path d="M${W},0 L${W + 6},-34 L${W + 6},-28 L${W},${t} Z" fill="${shade(top, -0.3)}"/>`;
    s += `<rect x="0" y="0" width="${W}" height="${t}" rx="3" fill="${top}"/><rect x="0" y="${t - 3}" width="${W}" height="3" fill="${shade(top, -0.35)}"/>`;
    if (o.wood) for (let i = 0; i < 6; i++) s += `<path d="M${20 + i * 85},3 q30,4 70,1" stroke="${shade(top, -0.15)}" stroke-width="1" fill="none" opacity=".6"/>`;
    if (o.accent) {
      const id = nid('g');
      s = `<defs>${blur(id, 3)}</defs>` + s + `<rect x="6" y="${t - 4}" width="${W - 12}" height="3" fill="${o.accent}" filter="url(#${id})"/><rect x="6" y="${t - 4}" width="${W - 12}" height="2" fill="${o.accent}"/>`;
    }
    return s;
  };

  A.chair = (o, W, H) => {
    const c = o.color, a = o.accent || shade(c, 0.25), cx = W / 2;
    let s = '';
    s += `<rect x="${cx - 7}" y="${H - 96}" width="14" height="66" fill="#4b5060"/><rect x="${cx - 10}" y="${H - 50}" width="20" height="16" rx="3" fill="#2b2f3a"/>`;
    s += `<path d="M${cx - 82},${H - 22} L${cx - 10},${H - 36} L${cx + 10},${H - 36} L${cx + 82},${H - 22}" stroke="#2b2f3a" stroke-width="9" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="${cx - 6}" y="${H - 36}" width="12" height="16" fill="#2b2f3a"/>`;
    [cx - 82, cx, cx + 82].forEach((x) => (s += `<circle cx="${x}" cy="${H - 10}" r="9" fill="#14161c"/>`));
    if (o.style === 'mesh') {
      const id = nid('m');
      s += `<defs><pattern id="${id}" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M0,6 L6,0" stroke="${shade(c, 0.25)}" stroke-width="1"/></pattern></defs>`;
      s += `<rect x="${cx - 62}" y="54" width="124" height="${H - 190}" rx="34" fill="${c}"/><rect x="${cx - 54}" y="62" width="108" height="${H - 206}" rx="28" fill="url(#${id})"/>`;
      s += `<rect x="${cx - 40}" y="14" width="80" height="34" rx="14" fill="${c}"/><rect x="${cx - 4}" y="44" width="8" height="14" fill="#333"/>`;
      s += `<rect x="${cx - 70}" y="${H - 142}" width="18" height="44" rx="4" fill="#2b2f3a"/><rect x="${cx + 52}" y="${H - 142}" width="18" height="44" rx="4" fill="#2b2f3a"/>`;
      s += `<rect x="${cx - 78}" y="${H - 146}" width="30" height="9" rx="4" fill="#1e2027"/><rect x="${cx + 48}" y="${H - 146}" width="30" height="9" rx="4" fill="#1e2027"/>`;
      s += `<rect x="${cx - 70}" y="${H - 122}" width="140" height="34" rx="14" fill="${shade(c, -0.15)}"/>`;
    } else {
      s += `<path d="M${cx - 68},${H - 118} L${cx - 80},64 Q${cx - 82},22 ${cx - 48},12 L${cx - 34},40 L${cx + 34},40 L${cx + 48},12 Q${cx + 82},22 ${cx + 80},64 L${cx + 68},${H - 118} Z" fill="${c}"/>`;
      s += `<path d="M${cx - 26},${H - 120} L${cx - 30},70 L${cx - 18},50 L${cx + 18},50 L${cx + 30},70 L${cx + 26},${H - 120} Z" fill="${shade(c, 0.08)}"/>`;
      s += `<path d="M${cx - 60},${H - 122} L${cx - 70},70" stroke="${a}" stroke-width="7"/><path d="M${cx + 60},${H - 122} L${cx + 70},70" stroke="${a}" stroke-width="7"/>`;
      s += `<rect x="${cx - 38}" y="20" width="76" height="14" rx="6" fill="${a}"/>`;
      s += `<rect x="${cx - 30}" y="60" width="60" height="26" rx="10" fill="${shade(c, -0.25)}"/><rect x="${cx - 32}" y="${H - 175}" width="64" height="30" rx="12" fill="${shade(c, -0.25)}"/>`;
      s += `<rect x="${cx - 86}" y="${H - 160}" width="16" height="52" rx="4" fill="#23262f"/><rect x="${cx + 70}" y="${H - 160}" width="16" height="52" rx="4" fill="#23262f"/>`;
      s += `<rect x="${cx - 94}" y="${H - 164}" width="32" height="10" rx="4" fill="#15171d"/><rect x="${cx + 62}" y="${H - 164}" width="32" height="10" rx="4" fill="#15171d"/>`;
      s += `<rect x="${cx - 76}" y="${H - 124}" width="152" height="36" rx="14" fill="${shade(c, -0.12)}"/><rect x="${cx - 76}" y="${H - 124}" width="152" height="8" rx="4" fill="${a}" opacity=".85"/>`;
    }
    return s;
  };

  A.monitor = (o, W, H) => {
    const sh = H - 40, id = nid('s'), cx = W / 2, [c1, c2] = o.screen || ['#6d28d9', '#06b6d4'];
    let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c2}"/></linearGradient></defs>`;
    s += `<rect x="${cx - 8}" y="${sh - 6}" width="16" height="32" fill="${o.stand || '#454a58'}"/>`;
    s += o.base === 'round' ? `<ellipse cx="${cx}" cy="${H - 6}" rx="44" ry="6" fill="${o.stand || '#454a58'}"/>` : `<path d="M${cx - 50},${H} L${cx - 30},${H - 12} L${cx + 30},${H - 12} L${cx + 50},${H} Z" fill="${o.stand || '#454a58'}"/>`;
    const frame = o.frame || '#0d0e12';
    if (o.curved) {
      s += `<path d="M0,8 Q${cx},-6 ${W},8 L${W},${sh - 8} Q${cx},${sh + 6} 0,${sh - 8} Z" fill="${frame}"/>`;
      s += `<path d="M5,12 Q${cx},-1 ${W - 5},12 L${W - 5},${sh - 12} Q${cx},${sh + 1} 5,${sh - 12} Z" fill="url(#${id})"/>`;
    } else {
      const b = o.thin ? 2.5 : 5;
      s += `<rect x="0" y="0" width="${W}" height="${sh}" rx="5" fill="${frame}"/><rect x="${b}" y="${b}" width="${W - b * 2}" height="${sh - b - (o.thin ? 6 : 9)}" rx="2" fill="url(#${id})"/>`;
    }
    // "fondo de pantalla": montañas + sol
    s += `<circle cx="${W * 0.7}" cy="${sh * 0.38}" r="${sh * 0.12}" fill="#fff" opacity=".35"/>`;
    s += `<path d="M10,${sh - 14} L${W * 0.3},${sh * 0.45} L${W * 0.48},${sh * 0.68} L${W * 0.62},${sh * 0.52} L${W - 10},${sh - 14} Z" fill="#000" opacity=".25"/>`;
    s += `<path d="M6,6 L${W * 0.45},6 L${W * 0.25},${sh - 12} L6,${sh - 12} Z" fill="#fff" opacity=".06"/>`;
    if (o.rgb) s += `<rect x="${cx - 30}" y="${sh - 3}" width="60" height="3" fill="${o.rgb}"/>`;
    return s;
  };

  A.pc = (o, W, H) => {
    const c = o.case, id = nid('f'), r = paint(o.rgb, nid('r'), true);
    let s = `<defs>${blur(id, 3)}${r.def}</defs>`;
    s += `<rect x="6" y="${H - 8}" width="16" height="8" rx="2" fill="#111"/><rect x="${W - 22}" y="${H - 8}" width="16" height="8" rx="2" fill="#111"/>`;
    s += `<rect x="0" y="0" width="${W}" height="${H - 6}" rx="7" fill="${c}"/>`;
    s += `<rect x="8" y="8" width="${W - 16}" height="${H - 22}" rx="4" fill="${o.glass || '#0b0d14'}" opacity=".92"/>`;
    if (o.pano) {
      s += `<rect x="14" y="16" width="${W - 30}" height="${H * 0.42}" rx="2" fill="#1d2230"/><rect x="24" y="26" width="26" height="26" rx="3" fill="#2d3446"/>`;
      s += `<rect x="56" y="24" width="5" height="34" fill="${r.fill}"/><rect x="64" y="24" width="5" height="34" fill="${r.fill}"/>`;
      s += `<rect x="18" y="${H * 0.5}" width="${W - 36}" height="24" rx="3" fill="#2a2f3d"/><rect x="22" y="${H * 0.5 + 18}" width="${W - 44}" height="3" fill="${r.fill}"/>`;
      for (let i = 0; i < 3; i++) {
        const cxf = 26 + i * ((W - 52) / 2), cy = H - 40;
        s += `<circle cx="${cxf}" cy="${cy}" r="14" fill="none" stroke="${r.fill}" stroke-width="4" filter="url(#${id})"/><circle cx="${cxf}" cy="${cy}" r="14" fill="#0f1118" stroke="${r.fill}" stroke-width="2"/>`;
        s += `<path d="M${cxf},${cy - 9} q6,5 0,9 q-6,4 0,9 M${cxf - 9},${cy} q5,-6 9,0 q4,6 9,0" stroke="#3a4152" stroke-width="2" fill="none"/>`;
      }
      s += `<rect x="8" y="8" width="${W - 16}" height="${H - 22}" rx="4" fill="#fff" opacity=".05"/><path d="M14,12 L60,12 L14,90 Z" fill="#fff" opacity=".07"/><rect x="${W - 10}" y="8" width="2" height="${H - 22}" fill="#fff" opacity=".15"/>`;
      return s;
    }
    // placa base, gráfica y RAM
    s += `<rect x="14" y="16" width="${W - 52}" height="${H * 0.45}" rx="2" fill="#1d2230"/>`;
    s += `<rect x="24" y="26" width="26" height="26" rx="3" fill="#2d3446"/><rect x="56" y="24" width="5" height="34" fill="${r.fill}"/><rect x="64" y="24" width="5" height="34" fill="${r.fill}"/>`;
    s += `<rect x="14" y="${H * 0.52}" width="${W - 46}" height="22" rx="3" fill="#2a2f3d"/><rect x="18" y="${H * 0.52 + 16}" width="${W - 54}" height="3" fill="${r.fill}"/>`;
    s += `<rect x="14" y="${H - 52}" width="${W - 46}" height="34" rx="3" fill="#161a24"/>`;
    // ventiladores
    for (let i = 0; i < 3; i++) {
      const cy = 34 + i * ((H - 70) / 3), cxf = W - 22;
      s += `<circle cx="${cxf}" cy="${cy}" r="13" fill="none" stroke="${r.fill}" stroke-width="4" filter="url(#${id})"/>`;
      s += `<circle cx="${cxf}" cy="${cy}" r="13" fill="#0f1118" stroke="${r.fill}" stroke-width="2"/>`;
      s += `<path d="M${cxf},${cy - 9} q6,5 0,9 q-6,4 0,9 M${cxf - 9},${cy} q5,-6 9,0 q4,6 9,0" stroke="#3a4152" stroke-width="2" fill="none"/>`;
    }
    s += `<rect x="8" y="8" width="${W - 16}" height="${H - 22}" rx="4" fill="#fff" opacity=".05"/><path d="M14,12 L40,12 L14,60 Z" fill="#fff" opacity=".06"/>`;
    return s;
  };

  A.keyboard = (o, W, H) => {
    const r = paint(o.rgb || '#000', nid('r')), id = nid('f');
    let s = `<defs>${blur(id, 3)}${r.def}</defs>`;
    if (o.rgb) s += `<rect x="4" y="${H - 6}" width="${W - 8}" height="6" fill="${r.fill}" filter="url(#${id})"/>`;
    s += `<path d="M8,0 L${W - 8},0 L${W},${H - 4} L0,${H - 4} Z" fill="${o.base}"/>`;
    const rows = 4, cols = o.tkl ? 13 : 17;
    for (let rI = 0; rI < rows; rI++) {
      const y = 2 + rI * ((H - 8) / rows), inset = 10 - rI * 2.2, kw = (W - inset * 2) / cols;
      for (let k = 0; k < cols; k++) {
        const acc = o.accentKeys && ((rI === 0 && k === 0) || (rI === 2 && k === cols - 1) || (rI === 3 && k > cols / 2 - 2 && k < cols / 2 + 2));
        s += `<rect x="${inset + k * kw + 0.8}" y="${y}" width="${kw - 1.6}" height="${(H - 8) / rows - 1.2}" rx="1" fill="${acc ? o.accentKeys : o.keys}"/>`;
      }
    }
    if (o.rgb) s += `<rect x="2" y="${H - 5}" width="${W - 4}" height="1.5" fill="${r.fill}"/>`;
    return s;
  };

  A.mouse = (o, W, H) => {
    const r = paint(o.rgb || '#000', nid('r'));
    let s = `<defs>${r.def}</defs><path d="M2,${H} Q1,3 ${W * 0.5},1 Q${W - 1},2 ${W - 1},${H} Z" fill="${o.color}"/>`;
    s += `<path d="M${W * 0.62},2 L${W * 0.62},${H * 0.5}" stroke="${shade(o.color, -0.4)}" stroke-width="1"/>`;
    if (o.rgb) s += `<path d="M4,${H - 2} L${W - 3},${H - 2}" stroke="${r.fill}" stroke-width="2"/>`;
    return s;
  };

  A.headset = (o, W, H) => {
    const cx = W / 2, c = o.color, r = o.rgb ? paint(o.rgb, nid('r')) : null;
    let s = r ? `<defs>${r.def}</defs>` : '';
    s += `<rect x="${cx - 26}" y="${H - 8}" width="52" height="8" rx="4" fill="#22252e"/><rect x="${cx - 3}" y="26" width="6" height="${H - 32}" fill="#2c303b"/>`;
    s += `<path d="M${cx - 16},28 Q${cx},16 ${cx + 16},28" stroke="#2c303b" stroke-width="6" fill="none"/>`;
    s += `<path d="M${cx - 28},58 Q${cx - 30},6 ${cx},6 Q${cx + 30},6 ${cx + 28},58" stroke="${c}" stroke-width="7" fill="none" stroke-linecap="round"/>`;
    s += `<rect x="${cx - 38}" y="48" width="18" height="34" rx="8" fill="${c}"/><rect x="${cx + 20}" y="48" width="18" height="34" rx="8" fill="${c}"/>`;
    const ac = r ? r.fill : o.accent;
    if (ac) s += `<rect x="${cx - 36}" y="58" width="4" height="14" rx="2" fill="${ac}"/><rect x="${cx + 32}" y="58" width="4" height="14" rx="2" fill="${ac}"/>`;
    s += `<rect x="${cx - 35}" y="51" width="5" height="10" rx="2.5" fill="#fff" opacity=".12"/>`;
    return s;
  };

  A.mousepad = (o, W, H) => {
    const r = o.rgb ? paint(o.rgb, nid('r')) : null, id = nid('f');
    let s = r ? `<defs>${blur(id, 2.5)}${r.def}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="3" fill="${r.fill}" filter="url(#${id})"/>` : '';
    s += `<rect x="0" y="0" width="${W}" height="${H}" rx="3" fill="${o.color}"/>`;
    if (r) s += `<rect x="0" y="${H - 2}" width="${W}" height="2" fill="${r.fill}"/>`;
    return s;
  };

  A.mic = (o, W, H) => {
    const c = o.color || '#1a1c22';
    let s = `<rect x="2" y="${H - 18}" width="22" height="18" rx="2" fill="#2a2d36"/>`;
    s += `<path d="M14,${H - 18} L44,70 L96,46" stroke="#3a3e4a" stroke-width="5" fill="none" stroke-linejoin="round"/><circle cx="44" cy="70" r="5" fill="#2a2d36"/>`;
    s += `<circle cx="100" cy="46" r="17" fill="none" stroke="#2a2d36" stroke-width="3"/>`;
    s += `<rect x="88" y="6" width="24" height="64" rx="12" fill="${c}"/>`;
    for (let i = 0; i < 4; i++) s += `<line x1="91" y1="${14 + i * 7}" x2="109" y2="${14 + i * 7}" stroke="${shade(c, 0.3)}" stroke-width="1.5"/>`;
    if (o.rgb) s += `<rect x="96" y="46" width="8" height="3" rx="1" fill="${o.rgb}"/>`;
    return s;
  };

  A.speaker = (o, W, H) => {
    const c = o.color;
    let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="${c}"/>`;
    s += `<circle cx="${W / 2}" cy="${H * 0.25}" r="${W * 0.15}" fill="${shade(c, -0.45)}"/><circle cx="${W / 2}" cy="${H * 0.25}" r="${W * 0.06}" fill="${shade(c, -0.2)}"/>`;
    s += `<circle cx="${W / 2}" cy="${H * 0.64}" r="${W * 0.32}" fill="${shade(c, -0.45)}"/><circle cx="${W / 2}" cy="${H * 0.64}" r="${W * 0.12}" fill="${shade(c, -0.15)}"/>`;
    if (o.rgb) s += `<circle cx="${W / 2}" cy="${H * 0.64}" r="${W * 0.34}" fill="none" stroke="${o.rgb}" stroke-width="2"/>`;
    return s;
  };

  A.webcam = (o, W, H) =>
    `<rect x="${W / 2 - 8}" y="${H - 6}" width="16" height="6" fill="#222"/><rect x="0" y="0" width="${W}" height="${H - 6}" rx="${(H - 6) / 2}" fill="${o.color}"/>` +
    `<circle cx="${W / 2}" cy="${(H - 6) / 2}" r="${(H - 6) * 0.36}" fill="#0b0c10"/><circle cx="${W / 2 - 1.5}" cy="${(H - 6) / 2 - 1.5}" r="2" fill="#6b7aa8"/>`;

  A.lightbar = (o, W, H) => {
    const id = nid('l');
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${o.light}" stop-opacity=".55"/><stop offset="1" stop-color="${o.light}" stop-opacity="0"/></linearGradient></defs>` +
      `<path d="M8,10 L${W - 8},10 L${W + 30},${H} L-30,${H} Z" fill="url(#${id})"/><rect x="0" y="0" width="${W}" height="10" rx="5" fill="#1d1f26"/><rect x="4" y="7" width="${W - 8}" height="3" fill="${o.light}"/>`;
  };

  A.ledstrip = (o, W, H) => {
    const r = paint(o.color, nid('r')), id = nid('f');
    const t = o.thick ? 6 : 3;
    return `<defs>${blur(id, 4)}${r.def}</defs><rect x="0" y="0" width="${W}" height="${H}" rx="${H / 2}" fill="${r.fill}" filter="url(#${id})"/><rect x="0" y="${H / 2 - t / 2}" width="${W}" height="${t}" rx="${t / 2}" fill="${r.fill}"/>${o.thick ? `<rect x="0" y="${H / 2 - 1}" width="${W}" height="2" rx="1" fill="#fff" opacity=".6"/>` : ''}`;
  };

  A.floorlamp = (o, W, H) => {
    const r = paint(o.color, nid('r'), true), id = nid('f'), cx = W / 2;
    return `<defs>${blur(id, 6)}${r.def}</defs><rect x="${cx - 10}" y="6" width="20" height="${H - 24}" rx="10" fill="${r.fill}" filter="url(#${id})"/>` +
      `<rect x="${cx - 5}" y="6" width="10" height="${H - 24}" rx="5" fill="${r.fill}"/><rect x="${cx - 30}" y="${H - 12}" width="60" height="12" rx="6" fill="#1b1d23"/><rect x="${cx - 6}" y="${H - 20}" width="12" height="10" fill="#1b1d23"/>`;
  };

  A.neon = (o, W, H) => {
    const id = nid('f');
    const t = (o.text || 'GG').replace(/[<&>]/g, '');
    return `<defs>${blur(id, 5)}</defs>` +
      `<text x="${W / 2}" y="${H * 0.68}" text-anchor="middle" font-family="'Arial Rounded MT Bold','Trebuchet MS',Verdana,sans-serif" font-weight="700" font-size="${H * 0.58}" fill="${o.color}" filter="url(#${id})">${t}</text>` +
      `<text x="${W / 2}" y="${H * 0.68}" text-anchor="middle" font-family="'Arial Rounded MT Bold','Trebuchet MS',Verdana,sans-serif" font-weight="700" font-size="${H * 0.58}" fill="#fff" stroke="${o.color}" stroke-width="1.5">${t}</text>`;
  };

  A.hexpanels = (o, W, H) => {
    const id = nid('f'), R = 26, h = R * Math.sqrt(3);
    const cells = [[0, 1], [1, 0.5], [1, 1.5], [2, 1], [3, 0.5]];
    const hex = (x, y) => { let p = ''; for (let i = 0; i < 6; i++) { const a = (Math.PI / 3) * i; p += `${x + R * Math.cos(a)},${y + R * Math.sin(a)} `; } return p; };
    let s = `<defs>${blur(id, 6)}</defs>`;
    cells.forEach(([c, r], i) => {
      const x = 30 + c * R * 1.5 * 1.08, y = 20 + r * h * 1.04, col = o.colors[i % o.colors.length];
      s += `<polygon points="${hex(x, y)}" fill="${col}" filter="url(#${id})" opacity=".8"/><polygon points="${hex(x, y)}" fill="${col}" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>`;
    });
    return s;
  };

  A.plant = (o, W, H) => {
    const cx = W / 2, pot = o.pot || '#e8e2d6';
    let s = '';
    if (o.kind === 'cactus') {
      s += `<rect x="${cx - 7}" y="8" width="14" height="${H - 26}" rx="7" fill="#3f8f5a"/><path d="M${cx - 7},30 h-6 a4,4 0 0 1 -4,-4 v-10" stroke="#3f8f5a" stroke-width="7" fill="none" stroke-linecap="round"/>`;
      s += `<path d="M${cx},4 l0,6" stroke="#ff6b9a" stroke-width="5" stroke-linecap="round"/>`;
    } else {
      const g = ['#2f7d4f', '#3a9a5f', '#276b43', '#46ad6d'];
      const n = o.kind === 'small' ? 6 : 9, top = H * 0.62;
      for (let i = 0; i < n; i++) {
        const a = -150 + (i * 120) / (n - 1), len = (o.kind === 'small' ? H * 0.42 : H * 0.6) * (0.75 + ((i * 37) % 10) / 40);
        const rad = (a * Math.PI) / 180, ex = cx + Math.cos(rad) * len * 0.55, ey = top + Math.sin(rad) * len;
        s += `<path d="M${cx},${top} Q${(cx + ex) / 2},${(top + ey) / 2 - 10} ${ex},${ey}" stroke="#2c5e3c" stroke-width="2" fill="none"/>`;
        s += `<ellipse cx="${ex}" cy="${ey}" rx="${W * 0.16}" ry="${W * 0.09}" transform="rotate(${a + 90} ${ex} ${ey})" fill="${g[i % 4]}"/>`;
      }
    }
    const pt = o.kind === 'cactus' ? H - 22 : H * 0.62;
    s += `<path d="M${cx - W * 0.32},${pt} L${cx + W * 0.32},${pt} L${cx + W * 0.24},${H} L${cx - W * 0.24},${H} Z" fill="${pot}"/><rect x="${cx - W * 0.34}" y="${pt - 4}" width="${W * 0.68}" height="8" rx="3" fill="${shade(pot, -0.1)}"/>`;
    return s;
  };

  A.poster = (o, W, H) => {
    const id = nid('p'), f = o.frame || '#15161b', ix = 10, iy = 10, iw = W - 20, ih = H - 20;
    let s = `<rect x="0" y="0" width="${W}" height="${H}" rx="2" fill="${f}"/><clipPath id="${id}c"><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}"/></clipPath><g clip-path="url(#${id}c)">`;
    if (o.art === 'sunset') {
      s += `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1055"/><stop offset="1" stop-color="#d53369"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd86f"/><stop offset="1" stop-color="#fc6262"/></linearGradient></defs>`;
      s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="url(#${id})"/><circle cx="${W / 2}" cy="${iy + ih * 0.5}" r="${iw * 0.3}" fill="url(#${id}s)"/>`;
      for (let i = 0; i < 4; i++) s += `<rect x="${ix}" y="${iy + ih * 0.42 + i * 9}" width="${iw}" height="${2 + i}" fill="#2b1055"/>`;
      s += `<rect x="${ix}" y="${iy + ih * 0.66}" width="${iw}" height="${ih * 0.34}" fill="#1a0b33"/>`;
      for (let i = 0; i < 7; i++) s += `<line x1="${W / 2}" y1="${iy + ih * 0.66}" x2="${ix + (i * iw) / 6}" y2="${H}" stroke="#ff2fd1" stroke-width="1"/>`;
      for (let i = 1; i < 5; i++) s += `<line x1="${ix}" y1="${iy + ih * 0.66 + i * i * 3.5}" x2="${ix + iw}" y2="${iy + ih * 0.66 + i * i * 3.5}" stroke="#ff2fd1" stroke-width="1"/>`;
    } else if (o.art === 'space') {
      s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#070a1c"/>`;
      for (let i = 0; i < 40; i++) s += `<circle cx="${ix + ((i * 53) % iw)}" cy="${iy + ((i * 97) % ih)}" r="${(i % 3) * 0.5 + 0.4}" fill="#fff" opacity=".8"/>`;
      s += `<circle cx="${W * 0.55}" cy="${H * 0.55}" r="${iw * 0.28}" fill="#f59e0b"/><circle cx="${W * 0.5}" cy="${H * 0.5}" r="${iw * 0.28}" fill="#7c3aed" opacity=".25"/>`;
      s += `<ellipse cx="${W * 0.55}" cy="${H * 0.55}" rx="${iw * 0.46}" ry="${iw * 0.09}" fill="none" stroke="#fde68a" stroke-width="3" transform="rotate(-18 ${W * 0.55} ${H * 0.55})"/>`;
    } else {
      s += `<rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="#cfe3e8"/><circle cx="${W * 0.7}" cy="${H * 0.3}" r="${iw * 0.1}" fill="#f4a261"/>`;
      s += `<path d="M${ix},${H} L${ix + iw * 0.35},${iy + ih * 0.4} L${ix + iw * 0.55},${iy + ih * 0.65} L${ix + iw * 0.75},${iy + ih * 0.45} L${ix + iw},${H} Z" fill="#264653"/>`;
      s += `<path d="M${ix},${H} L${ix + iw * 0.2},${iy + ih * 0.7} L${ix + iw * 0.5},${H} Z" fill="#2a9d8f"/>`;
    }
    return s + `</g><rect x="${ix}" y="${iy}" width="${iw}" height="${ih}" fill="none" stroke="#000" stroke-opacity=".3"/>`;
  };

  A.shelf = (o, W, H) => {
    const w = o.wood || '#a0703f';
    let s = `<rect x="0" y="${H - 10}" width="${W}" height="10" rx="2" fill="${w}"/><rect x="0" y="${H - 3}" width="${W}" height="3" fill="${shade(w, -0.3)}"/>`;
    const books = ['#e76f51', '#2a9d8f', '#e9c46a', '#264653', '#8b5cf6'];
    books.forEach((b, i) => (s += `<rect x="${12 + i * 13}" y="${H - 10 - (44 + (i % 3) * 8)}" width="11" height="${44 + (i % 3) * 8}" rx="1" fill="${b}"/>`));
    s += `<rect x="82" y="${H - 52}" width="10" height="44" rx="1" fill="#f4a261" transform="rotate(14 92 ${H - 10})"/>`;
    s += `<rect x="${W - 60}" y="${H - 40}" width="30" height="30" rx="3" fill="#30343f"/><circle cx="${W - 45}" cy="${H - 25}" r="8" fill="#22d3ee"/>`;
    s += `<path d="M${W * 0.52},${H - 10} l-7,-20 h28 l-7,20 Z" fill="#e8e2d6"/><ellipse cx="${W * 0.52 + 7}" cy="${H - 36}" rx="14" ry="10" fill="#3a9a5f"/>`;
    return s;
  };

  A.rug = (o, W, H) => {
    const r = o.rgb ? paint(o.rgb, nid('r')) : null;
    let s = r ? `<defs>${r.def}</defs>` : '';
    s += `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W / 2}" ry="${H / 2}" fill="${o.color}"/>`;
    s += `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W / 2 - 18}" ry="${H / 2 - 7}" fill="none" stroke="${o.ring || shade(o.color, 0.2)}" stroke-width="5"/>`;
    s += `<ellipse cx="${W / 2}" cy="${H / 2}" rx="${W / 2 - 60}" ry="${H / 2 - 20}" fill="none" stroke="${o.ring || shade(o.color, 0.2)}" stroke-width="2" stroke-dasharray="8 6"/>`;
    return s;
  };

  A.lavalamp = (o, W, H) => {
    const cx = W / 2, id = nid('f');
    return `<defs>${blur(id, 4)}</defs><path d="M${cx - 8},18 L${cx + 8},18 L${cx + 14},${H - 30} L${cx - 14},${H - 30} Z" fill="${o.color}" opacity=".35" filter="url(#${id})"/>` +
      `<path d="M${cx - 6},6 L${cx + 6},6 L${cx + 8},18 L${cx - 8},18 Z" fill="#9aa0ad"/><path d="M${cx - 8},18 L${cx + 8},18 L${cx + 13},${H - 30} L${cx - 13},${H - 30} Z" fill="${shade(o.color, 0.6)}"/>` +
      `<circle cx="${cx - 2}" cy="${H * 0.45}" r="5" fill="${o.color}"/><circle cx="${cx + 4}" cy="${H * 0.62}" r="7" fill="${o.color}"/><ellipse cx="${cx}" cy="${H - 34}" rx="11" ry="5" fill="${o.color}"/>` +
      `<path d="M${cx - 13},${H - 30} L${cx + 13},${H - 30} L${cx + 17},${H} L${cx - 17},${H} Z" fill="#9aa0ad"/>`;
  };

  A.robot = (o, W, H) => {
    const c = o.color, cx = W / 2;
    return `<rect x="${cx - 16}" y="${H - 6}" width="32" height="6" rx="2" fill="#2a2d36"/><rect x="${cx - 12}" y="${H - 34}" width="24" height="28" rx="5" fill="${c}"/>` +
      `<rect x="${cx - 18}" y="6" width="36" height="28" rx="8" fill="${c}"/><rect x="${cx - 13}" y="13" width="26" height="13" rx="5" fill="#101218"/>` +
      `<circle cx="${cx - 6}" cy="19.5" r="3" fill="#22d3ee"/><circle cx="${cx + 6}" cy="19.5" r="3" fill="#22d3ee"/><line x1="${cx}" y1="6" x2="${cx}" y2="0" stroke="${c}" stroke-width="2"/><circle cx="${cx}" cy="0" r="2.5" fill="#ff3d71"/>` +
      `<rect x="${cx - 22}" y="${H - 32}" width="8" height="18" rx="4" fill="${shade(c, -0.15)}"/><rect x="${cx + 14}" y="${H - 32}" width="8" height="18" rx="4" fill="${shade(c, -0.15)}"/>`;
  };

  A.controller = (o, W, H) =>
    `<path d="M10,4 Q${W / 2},0 ${W - 10},4 Q${W},8 ${W - 2},${H - 4} Q${W - 8},${H} ${W - 16},${H - 8} L16,${H - 8} Q8,${H} 2,${H - 4} Q0,8 10,4 Z" fill="${o.color}"/>` +
    `<circle cx="16" cy="11" r="3.5" fill="${shade(o.color, -0.4)}"/><circle cx="${W - 16}" cy="11" r="1.8" fill="#22d3ee"/><circle cx="${W - 12}" cy="14" r="1.8" fill="#ff3d71"/><circle cx="${W - 20}" cy="14" r="1.8" fill="#4ade80"/>`;

  A.laptop = (o, W, H) =>
    `<path d="M14,0 L${W - 14},0 L${W - 20},${H - 12} L20,${H - 12} Z" fill="${o.color}"/><path d="M19,5 L${W - 19},5 L${W - 24},${H - 16} L24,${H - 16} Z" fill="#141a2e"/>` +
    `<path d="M24,${H - 16} L${W * 0.4},${H * 0.4} L${W * 0.6},${H * 0.6} L${W - 24},${H - 16} Z" fill="#7c3aed" opacity=".5"/>` +
    `<path d="M0,${H - 12} L${W},${H - 12} L${W - 6},${H} L6,${H} Z" fill="${shade(o.color, -0.15)}"/>`;

  A.acoustic = (o, W, H) => {
    let s = '';
    const n = 3, g = 6, sz = (W - g * (n - 1)) / n;
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
      const col = o.colors[(i + j) % o.colors.length];
      s += `<rect x="${i * (sz + g)}" y="${j * (sz + g)}" width="${sz}" height="${sz}" rx="3" fill="${col}"/>`;
      for (let k = 1; k < 4; k++) s += `<line x1="${i * (sz + g) + (k * sz) / 4}" y1="${j * (sz + g) + 4}" x2="${i * (sz + g) + (k * sz) / 4}" y2="${j * (sz + g) + sz - 4}" stroke="${shade(col, -0.2)}" stroke-width="2"/>`;
    }
    return s;
  };

  A.console = (o, W, H) =>
    `<rect x="0" y="0" width="${W}" height="${H}" rx="8" fill="${o.color}"/><rect x="${W * 0.35}" y="4" width="${W * 0.3}" height="${H - 8}" rx="4" fill="${shade(o.color, -0.6)}"/>` +
    `<rect x="${W * 0.45}" y="${H * 0.3}" width="${W * 0.1}" height="3" rx="1.5" fill="#60a5fa"/>`;

  A.ps5 = (o, W, H) => {
    const id = nid('p'), cx = W / 2;
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9dce2"/><stop offset=".5" stop-color="#ffffff"/><stop offset="1" stop-color="#cfd3da"/></linearGradient></defs>` +
      `<ellipse cx="${cx}" cy="${H - 3}" rx="${W * 0.45}" ry="3" fill="#111"/>` +
      `<rect x="${cx - 9}" y="8" width="18" height="${H - 12}" rx="3" fill="#111318"/>` +
      `<path d="M${cx - 9},6 Q${cx - 30},4 ${cx - 28},20 L${cx - 22},${H - 6} L${cx - 9},${H - 6} Z" fill="url(#${id})"/>` +
      `<path d="M${cx + 9},6 Q${cx + 30},0 ${cx + 30},18 L${cx + 24},${H - 6} L${cx + 9},${H - 6} Z" fill="url(#${id})"/>` +
      `<rect x="${cx - 8}" y="20" width="2" height="${H - 40}" fill="#3b82f6" opacity=".9"/><circle cx="${cx}" cy="${H - 22}" r="2" fill="#94a3b8"/>`;
  };

  A.switch2 = (o, W, H) => {
    const id = nid('s');
    return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e11d48"/><stop offset="1" stop-color="#2563eb"/></linearGradient></defs>` +
      `<rect x="12" y="4" width="${W - 24}" height="44" rx="6" fill="#16171b"/><rect x="26" y="8" width="${W - 52}" height="34" rx="2" fill="url(#${id})"/>` +
      `<circle cx="${W * 0.62}" cy="22" r="7" fill="#fff" opacity=".35"/>` +
      `<rect x="2" y="4" width="16" height="44" rx="7" fill="#2b2d33"/><rect x="${W - 18}" y="4" width="16" height="44" rx="7" fill="#2b2d33"/>` +
      `<rect x="2" y="10" width="3" height="32" rx="1.5" fill="#22d3ee"/><rect x="${W - 5}" y="10" width="3" height="32" rx="1.5" fill="#f43f5e"/>` +
      `<path d="M14,${H} L18,30 L${W - 18},30 L${W - 14},${H} Z" fill="#26282e"/><rect x="${W / 2 - 14}" y="${H - 14}" width="28" height="4" rx="2" fill="#4b4f59"/>`;
  };

  A.xbox = (o, W, H) =>
    `<rect x="0" y="0" width="${W}" height="${H}" rx="6" fill="#16171a"/><rect x="0" y="0" width="${W * 0.18}" height="${H}" rx="4" fill="#202226"/>` +
    `<ellipse cx="${W / 2}" cy="8" rx="${W * 0.36}" ry="5" fill="#0d0e10"/><ellipse cx="${W / 2}" cy="8" rx="${W * 0.3}" ry="3.5" fill="#22c55e" opacity=".35"/>` +
    `<circle cx="${W * 0.78}" cy="24" r="3" fill="#e5e7eb"/>`;

  A.streamdeck = (o, W, H) => {
    const cols = ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899', '#14b8a6', '#eab308', '#6366f1', '#f97316', '#06b6d4', '#84cc16', '#e11d48', '#8b5cf6', '#10b981'];
    let s = `<path d="M10,${H} L18,22 L${W - 18},22 L${W - 10},${H} Z" fill="#2a2c33"/><rect x="0" y="0" width="${W}" height="30" rx="4" fill="#15161a" transform="skewX(-4) translate(1,0)"/>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) s += `<rect x="${4 + c * 11}" y="${3 + r * 8.5}" width="9" height="7" rx="1.5" fill="${cols[r * 5 + c]}" opacity=".9"/>`;
    return s;
  };

  A.keylight = (o, W, H) => {
    const id = nid('k'), g = nid('f'), cx = W / 2;
    return `<defs>${blur(g, 8)}<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffaf0"/><stop offset="1" stop-color="#ffe8b8"/></linearGradient></defs>` +
      `<rect x="${cx - 3}" y="70" width="6" height="${H - 80}" fill="#30333b"/><rect x="${cx - 14}" y="${H - 12}" width="28" height="12" rx="2" fill="#23252b"/>` +
      `<rect x="2" y="4" width="${W - 4}" height="64" rx="6" fill="#fff6dd" filter="url(#${g})" opacity=".9"/>` +
      `<rect x="0" y="0" width="${W}" height="70" rx="6" fill="#1f2126"/><rect x="5" y="5" width="${W - 10}" height="60" rx="4" fill="url(#${id})"/>`;
  };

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

  A.bonsai = (o, W, H) => {
    let s = `<rect x="${W * 0.18}" y="${H - 22}" width="${W * 0.64}" height="22" rx="2" fill="#6b4a2e"/><rect x="${W * 0.14}" y="${H - 26}" width="${W * 0.72}" height="7" rx="2" fill="#7c5634"/>`;
    s += `<path d="M${W * 0.5},${H - 24} C${W * 0.45},${H - 40} ${W * 0.62},${H - 48} ${W * 0.48},${H * 0.42} M${W * 0.52},${H * 0.6} L${W * 0.72},${H * 0.42}" stroke="#5a3d22" stroke-width="6" fill="none" stroke-linecap="round"/>`;
    const blobs = [[0.3, 0.32, '#f9a8d4'], [0.52, 0.2, '#f472b6'], [0.74, 0.32, '#f9a8d4'], [0.4, 0.42, '#86c06c'], [0.64, 0.45, '#6aa84f'], [0.2, 0.45, '#86c06c']];
    blobs.forEach(([x, y, c]) => {
      s += `<rect x="${W * x - 13}" y="${H * y - 9}" width="26" height="18" rx="5" fill="${c}"/>`;
      for (let i = 0; i < 3; i++) s += `<circle cx="${W * x - 8 + i * 8}" cy="${H * y - 9}" r="2.6" fill="${shade(c, 0.2)}"/>`;
    });
    return s;
  };

  A.moonlamp = (o, W, H) => {
    const id = nid('m'), g = nid('f'), r = W * 0.42, cx = W / 2, cy = r + 2;
    return `<defs>${blur(g, 7)}<radialGradient id="${id}" cx=".4" cy=".35"><stop offset="0" stop-color="#fffbea"/><stop offset="1" stop-color="#f2d08a"/></radialGradient></defs>` +
      `<circle cx="${cx}" cy="${cy}" r="${r + 4}" fill="#ffe7a3" filter="url(#${g})" opacity=".8"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${id})"/>` +
      `<circle cx="${cx - 7}" cy="${cy - 5}" r="5" fill="#e8c57a" opacity=".6"/><circle cx="${cx + 8}" cy="${cy + 6}" r="3.5" fill="#e8c57a" opacity=".6"/><circle cx="${cx + 4}" cy="${cy - 10}" r="2.5" fill="#e8c57a" opacity=".6"/>` +
      `<path d="M${cx - 16},${H} L${cx - 8},${H - 12} L${cx + 8},${H - 12} L${cx + 16},${H} Z" fill="#8b5a2b"/>`;
  };

  A.pebble = (o, W, H) => {
    const id = nid('pb');
    return `<defs><radialGradient id="${id}" cx=".35" cy=".3"><stop offset="0" stop-color="${shade(o.color, 0.25)}"/><stop offset="1" stop-color="${o.color}"/></radialGradient></defs>` +
      `<path d="M4,${H} Q0,${H * 0.15} ${W / 2},2 Q${W},${H * 0.15} ${W - 4},${H} Z" fill="url(#${id})"/>` +
      `<ellipse cx="${W / 2}" cy="${H * 0.42}" rx="${W * 0.22}" ry="${H * 0.26}" fill="${shade(o.color, -0.5)}" transform="rotate(-20 ${W / 2} ${H * 0.42})"/>` +
      `<ellipse cx="${W / 2}" cy="${H * 0.42}" rx="${W * 0.08}" ry="${H * 0.1}" fill="#9aa0ad" transform="rotate(-20 ${W / 2} ${H * 0.42})"/>`;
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

  A.window = (o, W, H) => {
    const id = nid('w');
    let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb8f0"/><stop offset="1" stop-color="#d6ecff"/></linearGradient></defs>`;
    s += `<rect x="0" y="0" width="${W}" height="${H - 14}" rx="3" fill="#f5f5f2"/><rect x="12" y="12" width="${W - 24}" height="${H - 38}" fill="url(#${id})"/>`;
    s += `<ellipse cx="${W * 0.32}" cy="${H * 0.3}" rx="30" ry="10" fill="#fff" opacity=".85"/><ellipse cx="${W * 0.42}" cy="${H * 0.27}" rx="22" ry="12" fill="#fff" opacity=".85"/>`;
    s += `<path d="M12,${H - 26} L${W * 0.3},${H * 0.62} L${W * 0.5},${H * 0.72} L${W * 0.75},${H * 0.55} L${W - 12},${H * 0.68} L${W - 12},${H - 26} Z" fill="#8fb3a0" opacity=".7"/>`;
    s += `<rect x="${W / 2 - 4}" y="12" width="8" height="${H - 38}" fill="#f5f5f2"/><rect x="12" y="${(H - 14) / 2 - 3}" width="${W - 24}" height="6" fill="#f5f5f2"/>`;
    s += `<rect x="-8" y="${H - 18}" width="${W + 16}" height="10" rx="2" fill="#e9e7e2"/>`;
    s += `<path d="M-14,-6 L26,-6 Q20,${H * 0.5} 30,${H - 30} L-14,${H - 30} Z" fill="#e8dccb" opacity=".95"/><path d="M${W + 14},-6 L${W - 26},-6 Q${W - 20},${H * 0.5} ${W - 30},${H - 30} L${W + 14},${H - 30} Z" fill="#e8dccb" opacity=".95"/>`;
    s += `<rect x="-20" y="-12" width="${W + 40}" height="7" rx="3" fill="#8a8f99"/>`;
    return s;
  };

  function render(p, opts = {}) {
    const fn = A[p.art];
    const inner = fn ? fn(p.o || {}, p.w, p.h) : `<rect width="${p.w}" height="${p.h}" fill="#555"/>`;
    const attrs = opts.attrs || '';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${opts.pad ? `${-p.w * 0.08} ${-p.h * 0.08} ${p.w * 1.16} ${p.h * 1.16}` : `0 0 ${p.w} ${p.h}`}" ${attrs} overflow="visible">${inner}</svg>`;
  }

  window.SetupArt = { render, inner: (p) => (A[p.art] ? A[p.art](p.o || {}, p.w, p.h) : ''), shade };
})();
