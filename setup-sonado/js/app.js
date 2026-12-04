(function () {
  const CFG = window.SITE_CONFIG;
  const P = window.PRODUCTS;
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const TIER = { 0: 'Gratis', 1: 'Barato', 2: 'Calidad-precio', 3: 'Premium' };
  const BADGE = { popular: 'Muy popular', calidad: 'Mejor calidad-precio' };
  const SCENE_W = 1200, SCENE_H = 700, FLOOR_Y = 540;

  // Colores de pared: los típicos de una habitación real
  const WALLS = [
    ['#ffffff', 'Blanco'], ['#eceae6', 'Blanco roto'], ['#e7dccb', 'Beige'], ['#d6c3a5', 'Arena'], ['#b9b4ad', 'Gris piedra'], ['#8e939b', 'Gris'],
    ['#4a4f58', 'Gris oscuro'], ['#1f2128', 'Negro'], ['#cfe3f3', 'Azul cielo'], ['#8fc1e3', 'Azul claro'], ['#3b82c4', 'Azul'], ['#1e3a6e', 'Azul marino'],
    ['#1d2033', 'Azul noche'], ['#b9d8c2', 'Verde menta'], ['#a3b18a', 'Verde salvia'], ['#4f7a5a', 'Verde'], ['#1f3b2f', 'Verde bosque'], ['#16232b', 'Petróleo'],
    ['#f3d4e0', 'Rosa'], ['#e88bb0', 'Rosa fuerte'], ['#d9c8ef', 'Lila'], ['#7b4fb8', 'Morado'], ['#2b1f3a', 'Morado oscuro'], ['#f6e3a1', 'Amarillo'],
    ['#f1a65c', 'Naranja'], ['#c2553f', 'Terracota'], ['#b3263a', 'Rojo'], ['#5a2230', 'Granate'],
  ];
  const WALL_STYLES = { liso: 'Lisa', ladrillo: 'Ladrillo', madera: 'Listones de madera', paneles: 'Zócalo de paneles', rayas: 'Papel de rayas', hormigon: 'Microcemento' };
  const FLOORS = {
    light: { base: '#d9bf9b', line: '#c4a67f', kind: 'wood', name: 'Parquet claro' },
    oak: { base: '#b98a5a', line: '#a07548', kind: 'wood', name: 'Roble' },
    dark: { base: '#3a2c22', line: '#2c2119', kind: 'wood', name: 'Nogal oscuro' },
    gray: { base: '#7c7f86', line: '#6d7077', kind: 'wood', name: 'Tarima gris' },
    white: { base: '#e7e4df', line: '#d4d0c9', kind: 'tile', name: 'Baldosa blanca' },
    tile: { base: '#9a9da3', line: '#85888e', kind: 'tile', name: 'Baldosa gris' },
    carpet: { base: '#3c4152', line: '#3c4152', kind: 'carpet', name: 'Moqueta' },
    black: { base: '#202227', line: '#18191d', kind: 'tile', name: 'Suelo negro' },
  };
  const LIGHTS = { dia: 'Día', tarde: 'Tarde', noche: 'Noche' };

  // ---------- Utilidades ----------
  function amazonUrl(p) {
    if (p.url) {
      const u = new URL(p.url);
      u.searchParams.set('tag', CFG.amazonTag);
      return u.toString();
    }
    return `https://${CFG.amazonDomain}/s?k=${encodeURIComponent(p.q || p.name)}&tag=${encodeURIComponent(CFG.amazonTag)}`;
  }
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  };
  let toastTimer;
  function toast(html) {
    const t = $('#toast');
    t.innerHTML = html;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2600);
  }

  // ---------- Favoritos ----------
  let favs = new Set(store.get('ms_favs', []).filter((id) => byId[id]));
  function toggleFav(id) {
    favs.has(id) ? favs.delete(id) : favs.add(id);
    store.set('ms_favs', [...favs]);
    updateFavUI();
    toast(favs.has(id) ? '♥ Guardado en favoritos' : 'Quitado de favoritos');
  }
  function updateFavUI() {
    $('#favCount').textContent = favs.size;
    $$('.fav-btn').forEach((b) => b.classList.toggle('on', favs.has(b.dataset.id)));
    if (currentRoute === 'favoritos') renderFavs();
    if (currentRoute === 'crear') renderPicker();
  }

  const imgData = {}; // fotos convertidas a dataURL para poder descargar la imagen
  // dibujo o foto real (si existe en img/fotos/)
  function artHTML(p) {
    const f = p.photo;
    return f ? `<svg class="ph" viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="${esc(p.name)}"><svg width="${f.w}" height="${f.h}" viewBox="${f.x} ${f.y} ${f.w} ${f.h}">${photoImg(p)}</svg></svg>` : SetupArt.render(p, { pad: true });
  }
  function photoImg(p) {
    const f = p.photo;
    return `<image href="${imgData[f.src] || f.src}" width="${f.sw}" height="${f.sh}"/>`;
  }
  // ---------- Tarjetas de producto ----------
  function card(p) {
    return `<article class="card" data-id="${p.id}">
      <button class="fav-btn ${favs.has(p.id) ? 'on' : ''}" data-id="${p.id}" aria-label="Favorito">♥</button>
      <div class="card-art${p.photo ? '' : ' drawn'}">${artHTML(p)}</div>
      <div class="card-body">
        <span class="tag t${p.tier}">${TIER[p.tier]}</span>${p.badge ? ` <span class="tag badge-${p.badge}">${BADGE[p.badge]}</span>` : ''}
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
      </div>
      <div class="card-actions">
        <button class="btn btn-small add-btn" data-id="${p.id}">+ Al setup</button>
        ${p.noBuy ? '' : `<a class="btn btn-small btn-amazon" href="${amazonUrl(p)}" target="_blank" rel="sponsored noopener">Ver en Amazon</a>`}
      </div>
    </article>`;
  }
  document.addEventListener('click', (e) => {
    const f = e.target.closest('.fav-btn');
    if (f) { e.preventDefault(); toggleFav(f.dataset.id); return; }
    const a = e.target.closest('.add-btn');
    if (a) {
      addItem(a.dataset.id);
      if (currentRoute !== 'crear') toast(`Añadido a tu setup · <a href="#/crear">Ver setup →</a>`);
    }
  });

  // ---------- Catálogo ----------
  let catFilter = 'todos', shown = 48;
  function renderCatalog(more) {
    if (more !== true) shown = 48;
    const q = $('#search').value.trim().toLowerCase();
    const fl = $('#tierFilter').value;
    const okF = (p) => !fl || (fl === 'popular' || fl === 'calidad' ? p.badge === fl : p.tier === +fl);
    const list = P.filter((p) => (catFilter === 'todos' || p.cat === catFilter) && okF(p) &&
      (!q || (p.name + ' ' + p.desc + ' ' + p.q).toLowerCase().includes(q)));
    let html = '';
    list.slice(0, shown).forEach((p, i) => {
      html += card(p);
      if ((i + 1) % 8 === 0 && i < list.length - 1) html += `<div class="ad ad-feed" data-ad="feed"></div>`;
    });
    if (list.length > shown) html += `<div class="more-wrap"><button class="btn" id="moreBtn">Ver más (${list.length - shown} restantes)</button></div>`;
    $('#catalogGrid').innerHTML = html || '<p class="muted">No hay productos con ese filtro.</p>';
    $('#resultCount').textContent = `${list.length} productos`;
    fillAds($('#catalogGrid'));
  }
  function renderChips() {
    const chips = [{ id: 'todos', name: 'Todo' }, ...CATEGORIES];
    $('#catChips').innerHTML = chips.map((c) => `<button class="chip ${c.id === catFilter ? 'on' : ''}" data-cat="${c.id}">${c.name}</button>`).join('');
  }
  $('#catChips').addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    catFilter = c.dataset.cat;
    renderChips(); renderCatalog();
  });
  $('#search').addEventListener('input', renderCatalog);
  $('#catalogGrid').addEventListener('click', (e) => { if (e.target.id === 'moreBtn') { shown += 48; renderCatalog(true); } });
  $('#tierFilter').addEventListener('change', renderCatalog);

  function renderFavs() {
    const list = P.filter((p) => favs.has(p.id));
    $('#favGrid').innerHTML = list.map(card).join('');
    $('#favEmpty').style.display = list.length ? 'none' : '';
    $('#favToSetup').style.display = list.length ? '' : 'none';
  }
  $('#favToSetup').addEventListener('click', () => {
    const present = new Set(setup.items.map((i) => i.pid));
    const toAdd = P.filter((p) => favs.has(p.id) && !present.has(p.id)).sort((a, b) => a.layer - b.layer);
    toAdd.forEach((p) => addItem(p.id, null, true));
    commit();
    location.hash = '#/crear';
  });

  // ---------- Inicio ----------
  function renderHome() {
    $('#homeCats').innerHTML = CATEGORIES.map((c) => {
      const p = P.find((x) => x.cat === c.id);
      return `<a class="cat-card" href="#/catalogo" data-cat="${c.id}"><div class="cat-art">${artHTML(p)}</div><span>${c.name}</span></a>`;
    }).join('');
    $('#homePresets').innerHTML = Object.entries(PRESETS).map(([k, pr]) =>
      `<div class="preset-card"><div class="preset-art">${sceneSVG(presetToSetup(pr), false)}</div>
       <div class="preset-foot"><b>${pr.name}</b><button class="btn btn-small btn-primary" data-preset="${k}">Usar este setup</button></div></div>`).join('');
    $('#heroScene').innerHTML = sceneSVG(presetToSetup(PRESETS.gaming), false);
  }
  $('#homeCats').addEventListener('click', (e) => {
    const c = e.target.closest('.cat-card');
    if (c) { catFilter = c.dataset.cat; renderChips(); }
  });
  $('#homePresets').addEventListener('click', (e) => {
    const b = e.target.closest('[data-preset]');
    if (b) { loadPreset(b.dataset.preset); location.hash = '#/crear'; }
  });

  // =====================================================================
  //                       CREADOR DE SETUPS
  // =====================================================================
  let setup = store.get('ms_setup', { wall: '#eceae6', floor: 'oak', wallStyle: 'liso', light: 'dia', items: [] });
  if (!FLOORS[setup.floor]) setup.floor = 'oak';
  setup.items = (setup.items || []).filter((i) => byId[i.pid]);
  let selected = null;
  const undoStack = [];
  let uidN = Date.now();
  const newUid = () => (uidN++).toString(36);

  function commit(skipHistory) {
    if (!skipHistory) { undoStack.push(lastSaved); if (undoStack.length > 60) undoStack.shift(); }
    lastSaved = JSON.stringify(setup);
    store.set('ms_setup', setup);
    renderScene(); renderShopList(); renderSelPanel();
  }
  let lastSaved = JSON.stringify(setup);
  function undo() {
    if (!undoStack.length) return toast('No hay nada que deshacer');
    setup = JSON.parse(undoStack.pop());
    selected = null;
    commit(true);
  }

  function presetToSetup(pr) {
    return {
      wall: pr.wall, floor: pr.floor, wallStyle: pr.wallStyle || 'liso', light: pr.light || 'dia',
      items: (() => {
        let desk = null, mon = null;
        return pr.items.filter(([pid]) => byId[pid]).map(([pid, cx, b, s = 1]) => {
          const p = byId[pid];
          if (b === 'D') b = desk ? desk.y + SetupArt.deskSurface * desk.s : 420;
          else if (b === 'M') b = mon ? mon.y - 4 + p.h * s : 250; // barra de luz encima del monitor
          else if (b === 'W') b = mon ? mon.y + 3 : 230; // webcam encima del monitor
          const it = { uid: newUid(), pid, x: cx - (p.w * s) / 2, y: b - p.h * s, s, flip: false };
          if (p.cat === 'mesas') desk = it;
          if (p.cat === 'monitores' && !mon) mon = it;
          return it;
        });
      })(),
    };
  }
  function loadPreset(k) {
    undoStack.push(JSON.stringify(setup));
    setup = presetToSetup(PRESETS[k]);
    selected = null;
    commit(true);
  }

  function deskSurface() {
    const desks = setup.items.filter((i) => byId[i.pid].cat === 'mesas');
    if (!desks.length) return null;
    const d = desks[desks.length - 1], p = byId[d.pid];
    return { y: d.y + SetupArt.deskSurface * d.s, x1: d.x + 20 * d.s, x2: d.x + (p.w - 20) * d.s };
  }
  function defaultPos(p) {
    const jitter = () => (Math.random() - 0.5) * 160;
    let cx = SCENE_W / 2 + jitter(), b;
    switch (p.place) {
      case 'desk': {
        const ds = deskSurface();
        if (ds) { b = ds.y; cx = ds.x1 + p.w / 2 + Math.random() * Math.max(0, ds.x2 - ds.x1 - p.w); } else b = 420;
        if (p.cat === 'monitores') cx = ds ? (ds.x1 + ds.x2) / 2 + jitter() / 3 : cx;
        break;
      }
      case 'wall': b = p.art === 'ledstrip' ? 210 : 120 + p.h; cx = p.art === 'ledstrip' ? 600 : 200 + Math.random() * 800; break;
      case 'front': b = 700; break;
      case 'rug': b = 690; cx = 600; break;
      default: b = 615; cx = Math.random() < 0.5 ? 150 + Math.random() * 120 : 950 + Math.random() * 120;
    }
    if (p.cat === 'mesas') { cx = 600; b = 615; }
    return { x: cx - p.w / 2, y: b - p.h };
  }

  function addItem(pid, at, noCommit) {
    const p = byId[pid];
    const pos = at ? { x: at.x - p.w / 2, y: at.y - p.h / 2 } : defaultPos(p);
    const it = { uid: newUid(), pid, x: pos.x, y: pos.y, s: 1, flip: false };
    if (!noCommit) { undoStack.push(lastSaved); }
    // se inserta respetando capas: alfombra < pared < suelo < mesa < encima de la mesa < silla
    let idx = setup.items.findIndex((i) => byId[i.pid].layer > p.layer);
    if (idx < 0) idx = setup.items.length;
    setup.items.splice(idx, 0, it);
    selected = it.uid;
    if (!noCommit) commit(true);
    return it;
  }

  // ---------- Dibujo de la escena ----------
  const GLOW_STRENGTH = { dia: 0.22, tarde: 0.4, noche: 0.75 };
  // fondo con foto real: la subida por el usuario ('mia') o una de img/habitaciones (ROOM_PHOTOS en config.js)
  let myRoom = store.get('ms_room', null);
  function roomPhotoSrc(st) {
    if (!st.photo) return null;
    if (st.photo === 'mia') return myRoom;
    return st.photo;
  }
  function bgSVG(st, pfx) {
    const ph = roomPhotoSrc(st);
    if (ph) {
      const src = imgData[ph] || ph;
      return `<defs><radialGradient id="${pfx}vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></radialGradient>
        <filter id="${pfx}sh" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
        <filter id="${pfx}ds" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="5" dy="9" stdDeviation="7" flood-color="#000" flood-opacity=".35"/></filter>
        <filter id="${pfx}dim"><feComponentTransfer><feFuncR type="linear" slope=".42"/><feFuncG type="linear" slope=".42"/><feFuncB type="linear" slope=".5"/></feComponentTransfer></filter></defs>
        <image href="${src}" x="0" y="0" width="${SCENE_W}" height="${SCENE_H}" preserveAspectRatio="xMidYMid slice"/>`;
    }
    const f = FLOORS[st.floor] || FLOORS.dark;
    const wall = st.wall, ws = st.wallStyle || 'liso';
    const W = SCENE_W, sh = SetupArt.shade;
    let defs = `<linearGradient id="${pfx}wv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".55" stop-color="#000" stop-opacity=".06"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <linearGradient id="${pfx}fv" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop offset="1" stop-color="#000" stop-opacity="0"/></linearGradient>
      <radialGradient id="${pfx}vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      <filter id="${pfx}sh" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${pfx}ds" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="5" dy="9" stdDeviation="7" flood-color="#000" flood-opacity=".35"/></filter>
      <filter id="${pfx}grain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 -.2"/></filter>
      <filter id="${pfx}plaster" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".006 .009" numOctaves="4" seed="3"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .2 -.07"/></filter>
      <filter id="${pfx}woodg" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".0035 .22" numOctaves="3" seed="11"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .7 -.25"/></filter>
      <radialGradient id="${pfx}sun" cx=".18" cy=".1" r=".9"><stop offset="0" stop-color="#fff6e0" stop-opacity=".28"/><stop offset=".55" stop-color="#fff6e0" stop-opacity=".06"/><stop offset="1" stop-color="#fff6e0" stop-opacity="0"/></radialGradient>
      <linearGradient id="${pfx}ao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient>
      <linearGradient id="${pfx}sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".35" stop-color="#fff" stop-opacity=".09"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <filter id="${pfx}dim"><feComponentTransfer><feFuncR type="linear" slope=".42"/><feFuncG type="linear" slope=".42"/><feFuncB type="linear" slope=".5"/></feComponentTransfer></filter>`;
    let wallFx = '';
    if (ws === 'ladrillo') {
      const m = sh(wall, 0.18), d = sh(wall, -0.08);
      defs += `<pattern id="${pfx}pat" width="84" height="36" patternUnits="userSpaceOnUse"><rect width="84" height="36" fill="${wall}"/><rect x="2" y="2" width="38" height="14" fill="${d}" opacity=".5"/><rect x="44" y="20" width="38" height="14" fill="${d}" opacity=".35"/>
        <path d="M0,18 H84 M0,36 H84 M42,0 V18 M0,18 V36 M84,18 V36 M21,18 V36 M63,18 V36" stroke="${m}" stroke-width="3" opacity=".8"/></pattern>`;
      wallFx = `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="url(#${pfx}pat)"/>`;
    } else if (ws === 'madera') {
      defs += `<pattern id="${pfx}pat" width="46" height="540" patternUnits="userSpaceOnUse"><rect width="46" height="540" fill="${wall}"/><rect x="0" width="40" height="540" fill="${sh(wall, 0.06)}"/><rect x="40" width="6" height="540" fill="${sh(wall, -0.35)}"/></pattern>`;
      wallFx = `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="url(#${pfx}pat)"/>`;
    } else if (ws === 'rayas') {
      defs += `<pattern id="${pfx}pat" width="70" height="10" patternUnits="userSpaceOnUse"><rect width="70" height="10" fill="${wall}"/><rect width="30" height="10" fill="${sh(wall, 0.12)}"/><rect x="30" width="3" height="10" fill="${sh(wall, -0.12)}"/></pattern>`;
      wallFx = `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="url(#${pfx}pat)"/>`;
    } else if (ws === 'paneles') {
      const top = 300, lite = sh(wall, 0.14), dk = sh(wall, -0.18);
      wallFx = `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="${wall}"/><rect x="0" y="${top}" width="${W}" height="10" fill="${lite}"/><rect x="0" y="${top + 10}" width="${W}" height="3" fill="${dk}" opacity=".6"/>`;
      for (let x = 20; x < W; x += 150) wallFx += `<rect x="${x}" y="${top + 34}" width="128" height="${FLOOR_Y - top - 70}" rx="2" fill="none" stroke="${lite}" stroke-width="4"/><rect x="${x + 3}" y="${top + 37}" width="122" height="${FLOOR_Y - top - 76}" fill="none" stroke="${dk}" stroke-width="2" opacity=".5"/>`;
    } else if (ws === 'hormigon') {
      defs += `<filter id="${pfx}noise" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="3" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.18"/></filter>`;
      wallFx = `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="${wall}"/><rect x="0" y="0" width="${W}" height="${FLOOR_Y}" filter="url(#${pfx}noise)"/>`;
      for (let x = 300; x < W; x += 300) wallFx += `<line x1="${x}" y1="0" x2="${x}" y2="${FLOOR_Y}" stroke="${sh(wall, -0.2)}" stroke-width="1.5" opacity=".6"/>`;
      for (let y = 180; y < FLOOR_Y; y += 180) wallFx += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${sh(wall, -0.2)}" stroke-width="1.5" opacity=".6"/>`;
    } else {
      wallFx = `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="${wall}"/>`;
    }
    let s = `<defs>${defs}</defs>` + wallFx +
      `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" filter="url(#${pfx}plaster)"/><rect x="0" y="0" width="${W}" height="${FLOOR_Y}" filter="url(#${pfx}grain)" opacity=".28"/>` +
      `<rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="url(#${pfx}wv)"/><rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="url(#${pfx}sun)"/>` +
      `<rect x="0" y="${FLOOR_Y - 90}" width="${W}" height="90" fill="url(#${pfx}ao)"/>`;
    // suelo
    s += `<rect x="0" y="${FLOOR_Y}" width="${W}" height="${SCENE_H - FLOOR_Y}" fill="${f.base}"/>`;
    if (f.kind === 'wood') {
      // tablas en perspectiva, cada una con su tono, y veta encima
      const rows = 9, FH = SCENE_H - FLOOR_Y;
      for (let i = 0; i < rows; i++) {
        const y1 = FLOOR_Y + Math.pow(i / rows, 1.6) * FH, y2 = FLOOR_Y + Math.pow((i + 1) / rows, 1.6) * FH;
        const pl = 170 + i * 40;
        for (let x0 = -((i * 97) % pl); x0 < W; x0 += pl) {
          const v = (((i * 7 + Math.round(x0)) * 2654435761) >>> 0) % 100 / 100;
          const c = sh(f.base, (v - 0.5) * 0.16);
          const sk = (x) => x + (x - 600) * ((y2 - y1) / 700);
          s += `<path d="M${x0},${y1} L${x0 + pl},${y1} L${sk(x0 + pl)},${y2} L${sk(x0)},${y2} Z" fill="${c}" stroke="${f.line}" stroke-width="1.1"/>`;
        }
      }
      s += `<rect x="0" y="${FLOOR_Y}" width="${W}" height="${FH}" filter="url(#${pfx}woodg)"/>`;
    } else if (f.kind === 'tile') {
      for (let i = 1; i < 6; i++) { const y = FLOOR_Y + i * i * 5.5; s += `<line x1="0" y1="${y}" x2="${W}" y2="${y}" stroke="${f.line}" stroke-width="2"/>`; }
      for (let i = -8; i <= 8; i++) s += `<line x1="${600 + i * 80}" y1="${FLOOR_Y}" x2="${600 + i * 210}" y2="${SCENE_H}" stroke="${f.line}" stroke-width="2"/>`;
    }
    s += `<rect x="0" y="${FLOOR_Y}" width="${W}" height="${SCENE_H - FLOOR_Y}" filter="url(#${pfx}grain)" opacity=".45"/>`;
    s += `<rect x="0" y="${FLOOR_Y}" width="${W}" height="${SCENE_H - FLOOR_Y}" fill="url(#${pfx}sheen)"/><rect x="0" y="${FLOOR_Y}" width="${W}" height="${SCENE_H - FLOOR_Y}" fill="url(#${pfx}fv)"/>`;
    // rodapié
    s += `<rect x="0" y="${FLOOR_Y - 14}" width="${W}" height="14" fill="${sh(wall, 0.35)}"/><rect x="0" y="${FLOOR_Y - 14}" width="${W}" height="2" fill="#fff" opacity=".25"/><rect x="0" y="${FLOOR_Y}" width="${W}" height="3" fill="#000" opacity=".25"/>`;
    return s;
  }
  // brillo de las luces sobre la pared
  function glowsSVG(st, pfx) {
    const k = GLOW_STRENGTH[st.light || 'dia'];
    let defs = '', s = '';
    st.items.forEach((it, i) => {
      const p = byId[it.pid];
      if (!p.glow) return;
      const w = p.w * it.s, h = p.h * it.s, cx = it.x + w / 2, cy = it.y + h / 2;
      const rx = Math.max(w * 0.75, 110) * (p.softGlow ? 0.8 : 1), ry = Math.max(h * 0.9, 100) * (p.softGlow ? 0.7 : 1);
      const id = `${pfx}gl${i}`;
      defs += `<radialGradient id="${id}"><stop offset="0" stop-color="${p.glow}" stop-opacity="${(p.softGlow ? 0.5 : 1) * k}"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>`;
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
    });
    return `<defs>${defs}</defs><g style="mix-blend-mode:screen">${s}</g>`;
  }
  function lightOverlay(st) {
    const l = st.light || 'dia';
    if (l === 'noche') return `<rect x="0" y="0" width="${SCENE_W}" height="${SCENE_H}" fill="#050713" opacity=".62"/>`;
    if (l === 'tarde') return `<rect x="0" y="0" width="${SCENE_W}" height="${SCENE_H}" fill="#3a1d0a" opacity=".22"/>`;
    return '';
  }
  function itemSVG(it, interactive, st, pfx) {
    const p = byId[it.pid];
    const w = p.w * it.s, h = p.h * it.s;
    let inner = p.img ? `<svg width="${p.w}" height="${p.h}" viewBox="${p.photo.x} ${p.photo.y} ${p.photo.w} ${p.photo.h}" preserveAspectRatio="none">${photoImg(p)}</svg>` : SetupArt.inner(p);
    if (p.img && p.screen) { const [a, b, c, d] = p.screen; inner += `<svg x="${a * p.w}" y="${b * p.h}" width="${(c - a) * p.w}" height="${(d - b) * p.h}" overflow="hidden">${SetupArt.screen(p)}</svg>`; }
    const body = it.flip ? `<g transform="translate(${p.w},0) scale(-1,1)">${inner}</g>` : inner;
    const night = st.light === 'noche' && !p.glow;
    const evening = st.light === 'tarde' && !p.glow;
    let shadow = '';
    if (p.img && p.place === 'desk') shadow = `<ellipse cx="${w / 2}" cy="${h - 1}" rx="${w * 0.42}" ry="${Math.max(3, 4 * it.s)}" fill="#000" opacity=".55" filter="url(#${pfx}sh)"/>`;
    else if (p.place === 'floor' || p.place === 'front' || (p.cat === 'mesas')) shadow = `<ellipse cx="${w / 2}" cy="${h - 2}" rx="${w * 0.46}" ry="${Math.max(6, 11 * it.s)}" fill="#000" opacity=".45" filter="url(#${pfx}sh)"/>`;
    else if (p.place === 'desk' && p.art !== 'mousepad') shadow = `<ellipse cx="${w / 2}" cy="${h}" rx="${w * 0.5}" ry="${3 * it.s}" fill="#000" opacity=".4" filter="url(#${pfx}sh)"/>`;
    const wallShadow = p.place === 'wall' && !p.glow;
    return `<g class="${interactive ? 'it' : ''}" data-uid="${it.uid}" transform="translate(${it.x},${it.y})">${shadow}
      <g${night ? ` filter="url(#${pfx}dim)"` : evening ? ' opacity=".92"' : ''}><g${wallShadow ? ` filter="url(#${pfx}ds)"` : ''}><svg width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}" overflow="visible">${body}</svg></g></g>
      ${interactive ? `<rect class="hit" x="0" y="0" width="${w}" height="${Math.max(h, 10)}" fill="transparent"/>` : ''}</g>`;
  }
  let pfxN = 0;
  function sceneSVG(st, interactive, extra = '') {
    const pfx = 's' + (++pfxN) + '_';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SCENE_W} ${SCENE_H}">${bgSVG(st, pfx)}${lightOverlay(st)}${glowsSVG(st, pfx)}<g>${st.items.map((i) => itemSVG(i, interactive, st, pfx)).join('')}</g><rect width="${SCENE_W}" height="${SCENE_H}" fill="url(#${pfx}vig)" pointer-events="none"/>${extra}</svg>`;
  }

  const scene = $('#scene');
  const liveItem = (it) => itemSVG(it, true, setup, 'b_');
  function selBox() {
    const it = setup.items.find((i) => i.uid === selected);
    if (!it) return '';
    const p = byId[it.pid], w = p.w * it.s, h = Math.max(p.h * it.s, 8);
    return `<g id="selbox" transform="translate(${it.x},${it.y})" pointer-events="none">
      <rect x="-4" y="-4" width="${w + 8}" height="${h + 8}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 4" rx="4"/>
      <circle class="handle" cx="${w + 4}" cy="${h + 4}" r="11" fill="#7c5cff" stroke="#fff" stroke-width="3" pointer-events="all"/></g>`;
  }
  function renderScene() {
    scene.innerHTML = bgSVG(setup, 'b_') + lightOverlay(setup) + glowsSVG(setup, 'b_') + `<g id="items">${setup.items.map(liveItem).join('')}</g>` +
      `<rect width="${SCENE_W}" height="${SCENE_H}" fill="url(#b_vig)" pointer-events="none"/>` + selBox();
    $('#stageEmpty').style.display = setup.items.length ? 'none' : '';
    syncRoomUI();
  }

  // ---------- Arrastrar, seleccionar y escalar ----------
  function toScene(e) {
    const pt = scene.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    return pt.matrixTransform(scene.getScreenCTM().inverse());
  }
  let drag = null;
  scene.addEventListener('pointerdown', (e) => {
    const handle = e.target.closest('.handle');
    const g = e.target.closest('.it');
    const pt = toScene(e);
    if (handle) {
      const it = setup.items.find((i) => i.uid === selected);
      drag = { mode: 'scale', it, start: pt, s0: it.s, before: JSON.stringify(setup) };
    } else if (g) {
      selected = g.dataset.uid;
      const it = setup.items.find((i) => i.uid === selected);
      drag = { mode: 'move', it, dx: pt.x - it.x, dy: pt.y - it.y, before: JSON.stringify(setup), moved: false };
      renderScene(); renderSelPanel();
    } else {
      selected = null; renderScene(); renderSelPanel(); return;
    }
    scene.setPointerCapture(e.pointerId);
    e.preventDefault();
  });
  scene.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const pt = toScene(e), it = drag.it, p = byId[it.pid];
    if (drag.mode === 'move') {
      it.x = Math.round(Math.min(SCENE_W - 20, Math.max(20 - p.w * it.s, pt.x - drag.dx)));
      it.y = Math.round(Math.min(SCENE_H - 10, Math.max(-p.h * it.s + 10, pt.y - drag.dy)));
      drag.moved = true;
    } else {
      const s = Math.max((pt.x - it.x) / p.w, (pt.y - it.y) / Math.max(p.h, 30));
      it.s = Math.round(Math.min(3, Math.max(0.3, s)) * 100) / 100;
    }
    const g = scene.querySelector(`.it[data-uid="${it.uid}"]`);
    if (drag.mode === 'move') {
      g.setAttribute('transform', `translate(${it.x},${it.y})`);
      const sb = $('#selbox'); if (sb) sb.setAttribute('transform', `translate(${it.x},${it.y})`);
    } else {
      g.outerHTML = liveItem(it);
      const sb = $('#selbox'); if (sb) sb.outerHTML = selBox();
    }
  });
  const endDrag = () => {
    if (!drag) return;
    if (drag.mode === 'scale' || drag.moved) { undoStack.push(drag.before); lastSaved = drag.before; commit(true); }
    drag = null;
  };
  scene.addEventListener('pointerup', endDrag);
  scene.addEventListener('pointercancel', endDrag);

  // Soltar desde el panel lateral
  const stage = $('#stage');
  stage.addEventListener('dragover', (e) => { e.preventDefault(); stage.classList.add('drop'); });
  stage.addEventListener('dragleave', () => stage.classList.remove('drop'));
  stage.addEventListener('drop', (e) => {
    e.preventDefault(); stage.classList.remove('drop');
    const pid = e.dataTransfer.getData('text/plain');
    if (byId[pid]) addItem(pid, toScene(e));
  });

  document.addEventListener('keydown', (e) => {
    if (currentRoute !== 'crear' || /INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z') { e.preventDefault(); undo(); return; }
    const it = setup.items.find((i) => i.uid === selected);
    if (!it) return;
    const step = e.shiftKey ? 20 : 4;
    const mv = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (mv) { e.preventDefault(); undoStack.push(lastSaved); it.x += mv[0]; it.y += mv[1]; commit(true); }
    if (e.key === 'Delete' || e.key === 'Backspace') { e.preventDefault(); act('delete'); }
  });

  // ---------- Panel del objeto seleccionado ----------
  function renderSelPanel() {
    const box = $('#selPanel');
    const it = setup.items.find((i) => i.uid === selected);
    if (!it) { box.innerHTML = '<p class="muted small">Selecciona un objeto de la habitación para moverlo, cambiar su tamaño o borrarlo. Arrastra el círculo morado para hacerlo más grande o más pequeño.</p>'; return; }
    const p = byId[it.pid];
    box.innerHTML = `<div class="sel-head"><div class="sel-art">${artHTML(p)}</div><div><b>${esc(p.name)}</b><span class="tag t${p.tier}">${TIER[p.tier]}</span></div></div>
      <label class="small">Tamaño <input type="range" id="sizeRange" min="30" max="300" value="${Math.round(it.s * 100)}"> <span id="sizeVal">${Math.round(it.s * 100)}%</span></label>
      <div class="sel-btns">
        <button class="btn btn-small" data-act="flip" title="Dar la vuelta">⇋ Girar</button>
        <button class="btn btn-small" data-act="front" title="Poner delante">⬆ Delante</button>
        <button class="btn btn-small" data-act="back" title="Poner detrás">⬇ Detrás</button>
        <button class="btn btn-small" data-act="dup">⧉ Duplicar</button>
        <button class="btn btn-small btn-danger" data-act="delete">🗑 Borrar</button>
      </div>
      ${p.noBuy ? '' : `<a class="btn btn-amazon btn-block" href="${amazonUrl(p)}" target="_blank" rel="sponsored noopener">Ver en Amazon</a>`}`;
    const r = $('#sizeRange');
    r.addEventListener('pointerdown', () => undoStack.push(JSON.stringify(setup)));
    r.addEventListener('input', () => {
      it.s = r.value / 100; $('#sizeVal').textContent = r.value + '%';
      const g = scene.querySelector(`.it[data-uid="${it.uid}"]`); if (g) g.outerHTML = liveItem(it);
      const sb = $('#selbox'); if (sb) sb.outerHTML = selBox();
    });
    r.addEventListener('change', () => { lastSaved = JSON.stringify(setup); store.set('ms_setup', setup); renderShopList(); });
  }
  function act(a) {
    const idx = setup.items.findIndex((i) => i.uid === selected);
    if (idx < 0) return;
    undoStack.push(lastSaved);
    const it = setup.items[idx];
    if (a === 'flip') it.flip = !it.flip;
    if (a === 'front' && idx < setup.items.length - 1) setup.items.splice(idx + 1, 0, ...setup.items.splice(idx, 1));
    if (a === 'back' && idx > 0) setup.items.splice(idx - 1, 0, ...setup.items.splice(idx, 1));
    if (a === 'dup') { const c = { ...it, uid: newUid(), x: it.x + 30, y: it.y }; setup.items.splice(idx + 1, 0, c); selected = c.uid; }
    if (a === 'delete') { setup.items.splice(idx, 1); selected = null; }
    commit(true);
  }
  $('#selPanel').addEventListener('click', (e) => { const b = e.target.closest('[data-act]'); if (b) act(b.dataset.act); });

  // ---------- Lista de la compra ----------
  function renderShopList() {
    const counts = {};
    setup.items.forEach((i) => { if (!byId[i.pid].noBuy) counts[i.pid] = (counts[i.pid] || 0) + 1; });
    const ids = Object.keys(counts);
    $('#shopList').innerHTML = ids.length
      ? ids.map((id) => { const p = byId[id]; return `<div class="shop-row"><div class="shop-art">${artHTML(p)}</div><div class="shop-name">${esc(p.name)}${counts[id] > 1 ? ` <span class="muted">×${counts[id]}</span>` : ''}</div><a class="btn btn-small btn-amazon" href="${amazonUrl(p)}" target="_blank" rel="sponsored noopener">Amazon</a></div>`; }).join('')
      : '<p class="muted small">Aquí aparecerá cada producto de tu setup con su enlace para comprarlo.</p>';
  }

  // ---------- Panel de productos (izquierda) ----------
  let pickerSrc = 'favs', pickerCat = 'todos';
  function renderPicker() {
    $('#pickerCat').innerHTML = `<option value="todos">Todas las categorías</option>` + CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === pickerCat ? 'selected' : ''}>${c.name}</option>`).join('');
    let list = P.filter((p) => pickerCat === 'todos' || p.cat === pickerCat);
    if (pickerSrc === 'favs') list = list.filter((p) => favs.has(p.id));
    $('#pickerList').innerHTML = list.length
      ? list.map((p) => `<div class="pick" draggable="true" data-id="${p.id}" title="${esc(p.name)}"><div class="pick-art">${artHTML(p)}</div><span>${esc(p.name)}</span><button class="fav-btn mini ${favs.has(p.id) ? 'on' : ''}" data-id="${p.id}">♥</button></div>`).join('')
      : `<div class="pick-empty"><p class="small muted">${pickerSrc === 'favs' ? 'No tienes favoritos aquí todavía.' : 'Sin productos.'}</p>${pickerSrc === 'favs' ? '<button class="btn btn-small" id="seeAll">Ver todos los productos</button>' : ''}</div>`;
  }
  $$('.tabs .tab').forEach((t) => t.addEventListener('click', () => {
    $$('.tabs .tab').forEach((x) => x.classList.toggle('active', x === t));
    pickerSrc = t.dataset.src; renderPicker();
  }));
  $('#pickerCat').addEventListener('change', (e) => { pickerCat = e.target.value; renderPicker(); });
  $('#pickerList').addEventListener('click', (e) => {
    if (e.target.id === 'seeAll') { $$('.tabs .tab')[1].click(); return; }
    if (e.target.closest('.fav-btn')) return;
    const pk = e.target.closest('.pick');
    if (pk) addItem(pk.dataset.id);
  });
  $('#pickerList').addEventListener('dragstart', (e) => {
    const pk = e.target.closest('.pick');
    if (pk) e.dataTransfer.setData('text/plain', pk.dataset.id);
  });
  $('#startDesk').addEventListener('click', () => {
    pickerCat = 'mesas'; $$('.tabs .tab')[1].click();
    toast('Elige una mesa de la lista de la izquierda');
  });

  // ---------- Barra de herramientas ----------
  $('#wallSwatches').innerHTML = WALLS.map(([c, n]) => `<button class="sw" style="background:${c}" data-wall="${c}" title="${n}" aria-label="Pared ${n}"></button>`).join('') +
    `<label class="sw sw-custom" title="Elige cualquier color"><input type="color" id="wallCustom" aria-label="Color personalizado">🎨</label>`;
  $('#floorSwatches').innerHTML = Object.entries(FLOORS).map(([k, f]) => `<button class="sw" style="background:${f.base}" data-floor="${k}" title="${f.name}" aria-label="Suelo ${f.name}"></button>`).join('');
  $('#wallStyle').innerHTML = Object.entries(WALL_STYLES).map(([k, n]) => `<option value="${k}">${n}</option>`).join('');
  $('#lightBtns').innerHTML = Object.entries(LIGHTS).map(([k, n]) => `<button class="seg" data-light="${k}">${n}</button>`).join('');
  function setRoom(key, val) { if (setup[key] === val) return; undoStack.push(lastSaved); setup[key] = val; commit(true); }
  $('#roomPanel').addEventListener('click', (e) => {
    const w = e.target.closest('[data-wall]'), f = e.target.closest('[data-floor]');
    if (w) setRoom('wall', w.dataset.wall);
    if (f) setRoom('floor', f.dataset.floor);
  });
  $('#lightBtns').addEventListener('click', (e) => { const l = e.target.closest('[data-light]'); if (l) setRoom('light', l.dataset.light); });
  $('#wallCustom').addEventListener('input', (e) => { setup.wall = e.target.value; renderScene(); });
  $('#wallCustom').addEventListener('change', (e) => { undoStack.push(lastSaved); setup.wall = e.target.value; commit(true); });
  $('#wallStyle').addEventListener('change', (e) => setRoom('wallStyle', e.target.value));
  $('#roomToggle').addEventListener('click', () => { const rp = $('#roomPanel'); rp.hidden = !rp.hidden; $('#roomToggle').classList.toggle('on', !rp.hidden); });
  $('#roomUpload').addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const im = new Image();
    im.onload = () => {
      // se reduce a 1600 px para que quepa en el navegador
      const k = Math.min(1, 1600 / Math.max(im.width, im.height)), c = document.createElement('canvas');
      c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
      c.getContext('2d').drawImage(im, 0, 0, c.width, c.height);
      myRoom = c.toDataURL('image/jpeg', 0.82);
      store.set('ms_room', myRoom);
      URL.revokeObjectURL(im.src);
      undoStack.push(lastSaved); setup.photo = 'mia'; commit(true);
      toast('Foto de tu habitación puesta de fondo. Arrastra y escala los muebles para encajarlos.');
    };
    im.src = URL.createObjectURL(file);
    e.target.value = '';
  });
  $('#roomPhotos').addEventListener('click', (e) => {
    const b = e.target.closest('[data-photo]');
    if (b) setRoom('photo', b.dataset.photo || null);
  });
  function renderRoomPhotos() {
    const list = window.ROOM_PHOTOS || [];
    $('#roomPhotos').innerHTML = `<button class="rp ${!setup.photo ? 'on' : ''}" data-photo="">Dibujada</button>` +
      list.map((r) => `<button class="rp ${setup.photo === r.src ? 'on' : ''}" data-photo="${esc(r.src)}" style="background-image:url('${esc(r.src)}')" title="${esc(r.name)}"></button>`).join('') +
      (myRoom ? `<button class="rp ${setup.photo === 'mia' ? 'on' : ''}" data-photo="mia" style="background-image:url('${myRoom}')" title="Tu habitación"></button>` : '');
  }
  function syncRoomUI() {
    renderRoomPhotos();
    $('#roomPanel').classList.toggle('has-photo', !!setup.photo);
    $$('#wallSwatches .sw[data-wall]').forEach((b) => b.classList.toggle('on', b.dataset.wall.toLowerCase() === (setup.wall || '').toLowerCase()));
    $$('#floorSwatches .sw').forEach((b) => b.classList.toggle('on', b.dataset.floor === setup.floor));
    $$('#lightBtns .seg').forEach((b) => b.classList.toggle('on', b.dataset.light === (setup.light || 'dia')));
    $('#wallStyle').value = setup.wallStyle || 'liso';
    const named = WALLS.find(([c]) => c.toLowerCase() === (setup.wall || '').toLowerCase());
    $('#wallName').textContent = named ? named[1] : 'Personalizado';
    if (document.activeElement !== $('#wallCustom')) $('#wallCustom').value = /^#[0-9a-f]{6}$/i.test(setup.wall) ? setup.wall : '#888888';
  }
  $('#presetSelect').innerHTML += Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join('');
  $('#presetSelect').addEventListener('change', (e) => { if (e.target.value) loadPreset(e.target.value); e.target.value = ''; });
  $('#undoBtn').addEventListener('click', undo);
  $('#clearBtn').addEventListener('click', () => {
    if (!setup.items.length || !confirm('¿Vaciar la habitación?')) return;
    undoStack.push(lastSaved); setup.items = []; selected = null; commit(true);
  });

  // ---------- Descargar imagen ----------
  async function inlineOne(u) {
    try {
      const b = await (await fetch(u)).blob();
      imgData[u] = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
    } catch { /* se queda el enlace */ }
  }
  async function inlinePhotos(st) {
    const bg = roomPhotoSrc(st);
    if (bg && !bg.startsWith('data:') && !imgData[bg]) await inlineOne(bg);
    const srcs = [...new Set(st.items.map((i) => byId[i.pid]).filter((p) => p.img).map((p) => p.photo.src).filter((u) => !imgData[u]))];
    await Promise.all(srcs.map(async (u) => {
      try {
        const b = await (await fetch(u)).blob();
        imgData[u] = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(b); });
      } catch { /* sin foto: se queda el enlace */ }
    }));
  }
  $('#downloadBtn').addEventListener('click', async () => {
    await inlinePhotos(setup);
    const mark = `<text x="${SCENE_W - 16}" y="${SCENE_H - 16}" text-anchor="end" font-family="Arial, sans-serif" font-size="20" font-weight="700" fill="#fff" opacity=".75">${esc(CFG.siteName)}</text>`;
    const svg = sceneSVG(setup, false, mark);
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml;charset=utf-8' }));
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = SCENE_W * 2; c.height = SCENE_H * 2;
      const ctx = c.getContext('2d');
      ctx.scale(2, 2); ctx.drawImage(img, 0, 0, SCENE_W, SCENE_H);
      URL.revokeObjectURL(url);
      c.toBlob((b) => {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(b); a.download = 'mi-setup-sonado.png';
        document.body.appendChild(a); a.click(); a.remove();
        toast('Imagen descargada. ¡Compártela!');
      });
    };
    img.src = url;
  });

  // ---------- Compartir por enlace ----------
  function encodeSetup(st) {
    const data = { w: st.wall, f: st.floor, ws: st.wallStyle, l: st.light, ph: st.photo && st.photo !== 'mia' ? st.photo : undefined, i: st.items.map((i) => [i.pid, Math.round(i.x), Math.round(i.y), i.s, i.flip ? 1 : 0]) };
    return btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeSetup(str) {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(str.replace(/-/g, '+').replace(/_/g, '/')))));
      return { wall: d.w, floor: d.f, wallStyle: d.ws || 'liso', light: d.l || 'dia', photo: d.ph || null, items: d.i.filter((a) => byId[a[0]]).map(([pid, x, y, s, f]) => ({ uid: newUid(), pid, x, y, s, flip: !!f })) };
    } catch { return null; }
  }
  $('#shareBtn').addEventListener('click', async () => {
    const link = location.href.split('#')[0] + '#/crear?s=' + encodeSetup(setup);
    try { await navigator.clipboard.writeText(link); toast('Enlace copiado ✅ Pégalo donde quieras'); }
    catch { prompt('Copia este enlace:', link); }
  });

  // =====================================================================
  //                       ANUNCIOS (Google AdSense)
  // =====================================================================
  const adsReady = () => !!CFG.adsenseClient;
  let adsLoaded = false;
  function loadAdsense(personalized) {
    if (!adsReady() || adsLoaded) return;
    adsLoaded = true;
    window.adsbygoogle = window.adsbygoogle || [];
    if (!personalized) window.adsbygoogle.requestNonPersonalizedAds = 1;
    const s = document.createElement('script');
    s.async = true; s.crossOrigin = 'anonymous';
    s.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CFG.adsenseClient}`;
    document.head.appendChild(s);
    fillAds(document);
  }
  function fillAds(root) {
    $$('.ad:not([data-filled])', root).forEach((el) => {
      if (el.offsetParent === null && !el.closest('.view.active') && el.closest('.view')) return; // se rellena al mostrarse
      const slot = CFG.adSlots[el.dataset.ad];
      if (adsLoaded && slot) {
        el.innerHTML = `<span class="ad-label">Publicidad</span><ins class="adsbygoogle" style="display:block" data-ad-client="${CFG.adsenseClient}" data-ad-slot="${slot}" data-ad-format="auto" data-full-width-responsive="true"></ins>`;
        el.dataset.filled = '1';
        try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
      } else if (!adsReady()) {
        el.innerHTML = `<span class="ad-label">Publicidad</span><div class="ad-placeholder">Espacio para anuncio de Google AdSense</div>`;
      }
    });
  }

  // ---------- Cookies ----------
  function initConsent() {
    const c = store.get('ms_consent', null);
    if (c === null) $('#cookieBanner').hidden = false;
    else loadAdsense(c === 'all');
  }
  $('#cookieAccept').addEventListener('click', () => { store.set('ms_consent', 'all'); $('#cookieBanner').hidden = true; loadAdsense(true); });
  $('#cookieReject').addEventListener('click', () => { store.set('ms_consent', 'necessary'); $('#cookieBanner').hidden = true; loadAdsense(false); });
  $('#cookieSettings').addEventListener('click', (e) => { e.preventDefault(); $('#cookieBanner').hidden = false; });

  // =====================================================================
  //                       RUTAS
  // =====================================================================
  let currentRoute = '';
  function route() {
    const [path, query] = location.hash.replace(/^#\/?/, '').split('?');
    const r = { '': 'inicio', catalogo: 'catalogo', favoritos: 'favoritos', crear: 'crear' }[path] || 'inicio';
    if (r === 'crear' && query) {
      const s = new URLSearchParams(query).get('s');
      const shared = s && decodeSetup(s);
      if (shared) { undoStack.push(JSON.stringify(setup)); setup = shared; selected = null; commit(true); toast('Setup compartido cargado 🎉'); }
      window.history.replaceState(null, "", "#/crear");
    }
    currentRoute = r;
    $$('.view').forEach((v) => v.classList.toggle('active', v.id === 'view-' + r));
    $$('.nav a').forEach((a) => a.classList.toggle('active', a.dataset.route === r));
    if (r === 'inicio') renderHome();
    if (r === 'catalogo') { renderChips(); renderCatalog(); }
    if (r === 'favoritos') renderFavs();
    if (r === 'crear') { renderPicker(); renderScene(); renderShopList(); renderSelPanel(); }
    fillAds(document);
    window.scrollTo(0, 0);
  }
  window.addEventListener('hashchange', route);

  // ---------- Arranque ----------
  $('#brandName').textContent = CFG.siteName;
  $('#footName').textContent = CFG.siteName;
  if (!favs.size) pickerSrc = 'all', $$('.tabs .tab').forEach((t) => t.classList.toggle('active', t.dataset.src === 'all'));
  updateFavUI();
  route();
  initConsent();
})();
