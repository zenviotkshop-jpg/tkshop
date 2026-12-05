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
    // recorte de su hoja; la imagen se pide solo cuando la tarjeta está a la vista (ver lazyPhotos)
    return f ? `<svg class="ph lz" viewBox="0 0 ${f.w} ${f.h}" role="img" aria-label="${esc(p.name)}"><svg width="${f.w}" height="${f.h}" viewBox="${f.x} ${f.y} ${f.w} ${f.h}"><image data-src="${f.src}" width="${f.sw}" height="${f.sh}"/></svg></svg>` : SetupArt.render(p, { pad: true });
  }
  // carga diferida de las fotos de las tarjetas: evita decodificar cientos de hojas a la vez (memoria del móvil)
  const photoObs = 'IntersectionObserver' in window ? new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    const im = e.target.querySelector('image[data-src]');
    if (im) { im.setAttribute('href', im.getAttribute('data-src')); im.removeAttribute('data-src'); }
    e.target.classList.remove('lz'); photoObs.unobserve(e.target);
  }), { rootMargin: '250px' }) : null;
  function lazyPhotos(root) {
    (root || document).querySelectorAll('svg.lz').forEach((el) => {
      if (photoObs) photoObs.observe(el);
      else { const im = el.querySelector('image[data-src]'); if (im) im.setAttribute('href', im.getAttribute('data-src')); el.classList.remove('lz'); }
    });
  }
  new MutationObserver((ms) => { if (ms.some((m) => m.addedNodes.length)) lazyPhotos(); }).observe(document.body, { childList: true, subtree: true });
  function photoImg(p, f = p.photo) {
    return `<svg width="${p.w}" height="${p.h}" viewBox="${f.x} ${f.y} ${f.w} ${f.h}" preserveAspectRatio="none"><image href="${imgData[f.src] || f.src}" width="${f.sw}" height="${f.sh}"/></svg>`;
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
    // Mosaico de categorías: cada una con su color, su lema y el producto más llamativo flotando sobre su luz
    const META = {
      consolas: ['Juega a lo grande', '#8b5cf6', 'big'], pcs: ['El corazón del setup', '#ec4899', 'big'], monitores: ['Más píxeles, más hercios', '#22d3ee', 'wide'],
      sillas: ['Tu espalda lo agradecerá', '#f97316'], mesas: ['La base de todo', '#eab308'], teclados: ['Clic, clac, RGB', '#a855f7'],
      ratones: ['Precisión al píxel', '#14b8a6'], audio: ['Escucha cada paso', '#f43f5e'], portatiles: ['Tu setup en la mochila', '#6366f1'],
      iluminacion: ['Pinta la habitación', '#d946ef'], streaming: ['Sal en directo', '#ef4444'], decoracion: ['Que se note que es tuyo', '#84cc16'], accesorios: ['Los detalles cuentan', '#0ea5e9'],
    };
    const ORDER = Object.keys(META);
    $('#homeCats').innerHTML = ORDER.map((id, i) => {
      const c = CATEGORIES.find((x) => x.id === id); if (!c) return '';
      const [tag, col, size] = META[id];
      const list = P.filter((x) => x.cat === id);
      const shown = list.filter((x) => x.photo).slice(0, size === 'big' ? 3 : 1);
      const art = shown.map((p, j) => `<div class="cat-ph cat-ph-${j}">${artHTML(p)}</div>`).join('');
      return `<a class="cat-card ${size || ''}" href="#/catalogo" data-cat="${c.id}" style="--c:${col}">
        <span class="cat-num">${String(i + 1).padStart(2, '0')}</span>
        <div class="cat-stage">${art}</div>
        <div class="cat-text"><b>${c.name}</b><small>${tag}</small><em>${list.length} productos →</em></div></a>`;
    }).join('');
    // Setups de ejemplo: el primero grande, cada uno con su "vibra" y las miniaturas de lo que lleva
    const VIBE = { gaming: ['RGB a tope', '#ff4fa3'], rosa: ['Pastel y cuqui', '#f9a8d4'], streamer: ['En directo', '#22d3ee'], consola: ['Sofá y mando', '#ffc21c'], minimal: ['Blanco nórdico', '#e5e7eb'] };
    $('#homePresets').innerHTML = Object.entries(PRESETS).map(([k, pr], i) => {
      const prods = pr.items.map(([pid]) => byId[pid]).filter((p) => p && p.photo);
      const heroes = prods.filter((p) => ['monitores', 'pcs', 'consolas', 'sillas', 'teclados', 'audio', 'ratones'].includes(p.cat)).slice(0, i ? 4 : 6);
      const [vibe, col] = VIBE[k] || ['Setup', '#ff4fa3'];
      return `<article class="preset-card${i ? '' : ' hero-card'}" style="--v:${col}">
        <div class="preset-art"><div class="lazy-scene" data-scene="${k}"></div><span class="vibe">${vibe}</span></div>
        <div class="preset-foot"><div><b>${pr.name}</b><small>${pr.items.length} productos reales</small>
        <div class="preset-thumbs">${heroes.map((p) => `<span title="${esc(p.name)}">${artHTML(p)}</span>`).join('')}</div></div>
        <button class="btn btn-small btn-primary" data-preset="${k}">Usar este setup</button></div></article>`;
    }).join('');
    // Cómo funciona: tres paradas de una ruta, cada una con objetos reales
    const pick = (...ids) => ids.map((id) => byId[id]).filter((p) => p && p.photo);
    const fan = pick('playstation-5-pro', 'logitech-g502-x-plus', 'steelseries-arctis-nova-pro-wireless');
    const silla = pick('cougar-armor-titan-pro', 'secretlab-titan-evo-blanca')[0];
    const STEPS = [
      ['Explora', `Más de ${Math.floor(P.length / 50) * 50} productos reales de Amazon. Guarda en favoritos lo que te flipe.`, `<div class="fan">${fan.map((p) => `<span>${artHTML(p)}</span>`).join('')}<i class="heart">♥</i></div>`],
      ['Colócalo', 'Arrastra cada cosa por tu habitación: muévela, gírala, ponla delante o detrás.', `<div class="drag">${silla ? `<span>${artHTML(silla)}</span>` : ''}<svg viewBox="0 0 120 60"><path d="M6 50 C30 0 80 0 112 30" /><path d="M104 22 L113 31 L101 35" class="tip"/></svg><svg class="cursor" viewBox="0 0 24 24"><path d="M4 2 L20 12 L12.5 13.5 L16 21 L13 22.5 L9.5 15 L4 19 Z"/></svg></div>`],
      ['Hazlo real', 'Descarga tu setup en imagen, enséñaselo a tus amigos y consigue cada pieza.', `<div class="polaroid"><div class="lazy-scene" data-scene="${PRESETS.rosa ? 'rosa' : 'gaming'}"></div><em>mi setup ♡</em></div>`],
    ];
    $('#homeSteps').innerHTML = STEPS.map(([t, d, vis], i) => `<li class="parada"><div class="parada-vis">${vis}</div><span class="parada-n">${i + 1}</span><h3>${t}</h3><p>${d}</p></li>`).join('');
    const MARCAS = ['PlayStation', 'Logitech G', 'Razer', 'ASUS ROG', 'Corsair', 'Secretlab', 'Elgato', 'Govee', 'Nanoleaf', 'SteelSeries', 'HyperX', 'NZXT', 'Samsung Odyssey', 'Alienware', 'LEGO', 'Xbox', 'Nintendo'];
    const fila = MARCAS.map((m, i) => `<span>${m}</span><b>${['✦', '◆', '●'][i % 3]}</b>`).join('');
    $('#brandTrack').innerHTML = fila + fila;
    $('#heroScene').innerHTML = '<div class="lazy-scene" data-scene="gaming"></div>';
    // las habitaciones de ejemplo se dibujan solo cuando están a punto de verse (en el móvil, dibujarlas todas a la vez gastaba mucha memoria)
    if (sceneObs) sceneObs.disconnect();
    const fill = (el) => { if (!el.dataset.done) { el.dataset.done = 1; el.innerHTML = sceneSVG(presetToSetup(PRESETS[el.dataset.scene]), false); } };
    if ('IntersectionObserver' in window) {
      sceneObs = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { fill(e.target); sceneObs.unobserve(e.target); } }), { rootMargin: '300px 0px' });
      $$('.lazy-scene').forEach((el) => sceneObs.observe(el));
    } else $$('.lazy-scene').forEach(fill);
  }
  let sceneObs = null;
  // al salir del inicio se vacía (libera las imágenes de las habitaciones de ejemplo)
  function clearHome() {
    if (sceneObs) { sceneObs.disconnect(); sceneObs = null; }
    ['#homePresets', '#homeSteps', '#heroScene', '#homeCats'].forEach((q) => { const el = document.querySelector(q); if (el) el.innerHTML = ''; });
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
  // Grano fotográfico: un poco de ruido encima de todo para que no parezca un render liso
  const GRAIN = 'data:image/png;base64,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';
  const GRADE = { dia: ['#ffd9a8', 0.07], tarde: ['#ff9a5a', 0.1], noche: ['#2a3cff', 0.08] };
  const gradeSVG = (st) => { const [c, o] = GRADE[st.light || 'dia']; return st.photo ? '' : `<rect width="${SCENE_W}" height="${SCENE_H}" fill="${c}" opacity="${o}" style="mix-blend-mode:soft-light" pointer-events="none"/>`; };
  const grainSVG = (pfx) => `<defs><pattern id="${pfx}gr" width="96" height="96" patternUnits="userSpaceOnUse"><image href="${GRAIN}" width="96" height="96"/></pattern></defs><rect width="${SCENE_W}" height="${SCENE_H}" fill="url(#${pfx}gr)" opacity=".07" style="mix-blend-mode:overlay" pointer-events="none"/>`;
  // fondo con foto real: la subida por el usuario ('mia') o una de img/habitaciones (ROOM_PHOTOS en config.js)
  let myRoom = store.get('ms_room', null);
  const salaSrc = (n) => imgData['img/sala/' + n + '.webp'] || 'img/sala/' + n + '.webp';
  const salaFiles = (st) => st.photo ? [] : ['pared-' + (st.wallStyle === 'rayas' ? 'liso' : st.wallStyle || 'liso'), 'suelo-' + (FLOORS[st.floor] ? st.floor : 'dark')].concat((st.light || 'dia') !== 'noche' ? ['luz-' + (st.light || 'dia')] : []).map((n) => 'img/sala/' + n + '.webp');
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
        <filter id="${pfx}sh2" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="1.6"/></filter>
        <filter id="${pfx}ds" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="5" dy="9" stdDeviation="7" flood-color="#000" flood-opacity=".35"/></filter>
        <filter id="${pfx}dim"><feComponentTransfer><feFuncR type="linear" slope=".42"/><feFuncG type="linear" slope=".42"/><feFuncB type="linear" slope=".5"/></feComponentTransfer></filter>
        <filter id="${pfx}bloom" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
        <filter id="${pfx}hot" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix values="1.86 -1.25 -0.23 0 0  -0.64 1.25 -0.23 0 0  -0.64 -1.25 2.27 0 0  0 0 0 1 0"/><feComponentTransfer><feFuncR type="gamma" exponent="1.6" amplitude="1.3"/><feFuncG type="gamma" exponent="1.6" amplitude="1.3"/><feFuncB type="gamma" exponent="1.6" amplitude="1.3"/></feComponentTransfer><feGaussianBlur stdDeviation="4"/></filter>
        <filter id="${pfx}crush" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="gamma" exponent="2.4"/><feFuncG type="gamma" exponent="2.4"/><feFuncB type="gamma" exponent="2.4"/></feComponentTransfer></filter></defs>
        <image href="${src}" x="0" y="0" width="${SCENE_W}" height="${SCENE_H}" preserveAspectRatio="xMidYMid slice"/>`;
    }
    // Habitación "fotográfica": texturas renderizadas (tools/render_sala.py) con la luz ya horneada.
    // La pared es luminancia en gris que se multiplica por el color elegido.
    const wall = st.wall, ws = st.wallStyle || 'liso', W = SCENE_W, sh = SetupArt.shade, l = st.light || 'dia';
    const floor = FLOORS[st.floor] ? st.floor : 'dark';
    const defs = `<radialGradient id="${pfx}vig" cx=".5" cy=".45" r=".75"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></radialGradient>
      <filter id="${pfx}sh" x="-50%" y="-200%" width="200%" height="500%"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="${pfx}sh2" x="-50%" y="-300%" width="200%" height="700%"><feGaussianBlur stdDeviation="1.6"/></filter>
      <filter id="${pfx}bloom" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
      <filter id="${pfx}hot" x="-20%" y="-20%" width="140%" height="140%" color-interpolation-filters="sRGB"><feColorMatrix values="1.86 -1.25 -0.23 0 0  -0.64 1.25 -0.23 0 0  -0.64 -1.25 2.27 0 0  0 0 0 1 0"/><feComponentTransfer><feFuncR type="gamma" exponent="1.6" amplitude="1.3"/><feFuncG type="gamma" exponent="1.6" amplitude="1.3"/><feFuncB type="gamma" exponent="1.6" amplitude="1.3"/></feComponentTransfer><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="${pfx}crush" color-interpolation-filters="sRGB"><feComponentTransfer><feFuncR type="gamma" exponent="2.4"/><feFuncG type="gamma" exponent="2.4"/><feFuncB type="gamma" exponent="2.4"/></feComponentTransfer></filter>
      <filter id="${pfx}rfb" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.2"/></filter>
      <linearGradient id="${pfx}rfg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <mask id="${pfx}rfm" maskContentUnits="objectBoundingBox"><rect width="1" height="1" fill="url(#${pfx}rfg)"/></mask>
      <filter id="${pfx}ds" x="-20%" y="-20%" width="150%" height="150%"><feDropShadow dx="5" dy="9" stdDeviation="7" flood-color="#000" flood-opacity=".35"/></filter>
      <filter id="${pfx}dim"><feComponentTransfer><feFuncR type="linear" slope=".42"/><feFuncG type="linear" slope=".42"/><feFuncB type="linear" slope=".5"/></feComponentTransfer></filter>
      <pattern id="${pfx}ray" width="70" height="10" patternUnits="userSpaceOnUse"><rect width="70" height="10" fill="${wall}"/><rect width="30" height="10" fill="${sh(wall, 0.1)}"/><rect x="30" width="2" height="10" fill="${sh(wall, -0.12)}"/></pattern>
      <linearGradient id="${pfx}rod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".15" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".12"/></linearGradient>`;
    const tex = ws === 'rayas' ? 'liso' : ws;
    let s = `<defs>${defs}</defs><rect x="0" y="0" width="${W}" height="${FLOOR_Y}" fill="${ws === 'rayas' ? `url(#${pfx}ray)` : wall}"/>` +
      `<image href="${salaSrc('pared-' + tex)}" x="0" y="0" width="${W}" height="${FLOOR_Y}" preserveAspectRatio="none" style="mix-blend-mode:multiply"/>` +
      `<image href="${salaSrc('suelo-' + floor)}" x="0" y="${FLOOR_Y}" width="${W}" height="${SCENE_H - FLOOR_Y}" preserveAspectRatio="none"/>`;
    // paredes laterales en perspectiva (fugan hacia el punto de fuga 600,330): dan profundidad de habitación real
    const SW = 58, fy = (x, y0) => 330 + (y0 - 330) * (600 - x) / (600 - SW); // y en el borde x de una recta que pasa por (SW, y0)
    const side = (flip) => {
      const X = (x) => (flip ? W - x : x);
      const pts = `${X(0)},${fy(0, -10)} ${X(SW)},-10 ${X(SW)},${FLOOR_Y} ${X(0)},${fy(0, FLOOR_Y)}`;
      return `<polygon points="${pts}" fill="${sh(wall, -0.22)}"/><polygon points="${pts}" fill="url(#${pfx}sd${flip ? 'r' : 'l'})"/>` +
        `<polygon points="${X(0)},${fy(0, FLOOR_Y - 16)} ${X(SW)},${FLOOR_Y - 15} ${X(SW)},${FLOOR_Y} ${X(0)},${fy(0, FLOOR_Y)}" fill="${sh(wall, 0.2)}"/>`;
    };
    s += `<defs><linearGradient id="${pfx}sdl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".06"/><stop offset=".85" stop-color="#000" stop-opacity=".12"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient>
      <linearGradient id="${pfx}sdr" x1="1" x2="0"><stop offset="0" stop-color="#fff" stop-opacity=".02"/><stop offset=".85" stop-color="#000" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs>`;
    // rodapié con canto iluminado y sombra de contacto en el suelo
    const rod = sh(wall, ws === 'ladrillo' ? 0.55 : 0.4);
    s += `<rect x="0" y="${FLOOR_Y + 1}" width="${W}" height="5" fill="#000" opacity=".22"/><rect x="0" y="${FLOOR_Y - 15}" width="${W}" height="16" fill="${rod}"/><rect x="0" y="${FLOOR_Y - 15}" width="${W}" height="16" fill="url(#${pfx}rod)"/><rect x="0" y="${FLOOR_Y - 17}" width="${W}" height="2" fill="#000" opacity=".18"/>`;
    s += side(false) + side(true);
    // luz de ventana (de día y al atardecer) que entra desde la izquierda
    if (l !== 'noche') s += `<image href="${salaSrc('luz-' + l)}" x="0" y="0" width="${W}" height="${SCENE_H}" preserveAspectRatio="none" style="mix-blend-mode:screen" pointer-events="none"/>`;
    return s;
  }
  // brillo de las luces sobre la pared
  function glowsSVG(st, pfx) {
    const k = GLOW_STRENGTH[st.light || 'dia'];
    let defs = '', s = '';
    st.items.forEach((it, i) => {
      const p = byId[it.pid];
      if (p.cat === 'monitores' || p.cat === 'portatiles') {
        // la pantalla encendida tiñe la pared de detrás y deja un reflejo frío sobre la mesa
        const w = p.w * it.s, h = p.h * it.s, cx = it.x + w / 2, sid = `${pfx}sc${i}`;
        defs += `<radialGradient id="${sid}"><stop offset="0" stop-color="#8fb8ff" stop-opacity="${0.55 * k}"/><stop offset="1" stop-color="#8fb8ff" stop-opacity="0"/></radialGradient>`;
        s += `<ellipse cx="${cx}" cy="${it.y + h * 0.4}" rx="${w * 0.85}" ry="${h * 0.75}" fill="url(#${sid})"/><ellipse cx="${cx}" cy="${it.y + h + 4}" rx="${w * 0.6}" ry="${Math.max(8, h * 0.12)}" fill="url(#${sid})"/>`;
      }
      if (!p.glow) return;
      const w = p.w * it.s, h = p.h * it.s, cx = it.x + w / 2, cy = it.y + h / 2;
      const rx = Math.max(w * 0.75, 110) * (p.softGlow ? 0.8 : 1), ry = Math.max(h * 0.9, 100) * (p.softGlow ? 0.7 : 1);
      const id = `${pfx}gl${i}`;
      defs += `<radialGradient id="${id}"><stop offset="0" stop-color="${p.glow}" stop-opacity="${(p.softGlow ? 0.5 : 1) * k}"/><stop offset="1" stop-color="${p.glow}" stop-opacity="0"/></radialGradient>`;
      s += `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${id})"/>`;
    });
    // las luces también se reflejan en el suelo (difuminadas), sobre todo en suelos brillantes
    let fl = '';
    const gl = st.photo ? 0 : 0.35 + (FLOOR_GLOSS[st.floor] || 0) * 3;
    if (gl > 0.35) fl = `<g clip-path="url(#${pfx}fcl)" opacity="${Math.min(0.9, gl * k * 1.4).toFixed(2)}">` + s.replace(/<ellipse cx="([\d.e-]+)" cy="([\d.e-]+)" rx="([\d.e-]+)" ry="([\d.e-]+)"/g, (m, x, y, rx, ry) => `<ellipse cx="${x}" cy="${2 * FLOOR_Y - +y}" rx="${rx}" ry="${+ry * 0.45}"`) + '</g>';
    return `<defs>${defs}<clipPath id="${pfx}fcl"><rect x="0" y="${FLOOR_Y}" width="${SCENE_W}" height="${SCENE_H - FLOOR_Y}"/></clipPath></defs><g style="mix-blend-mode:screen">${s}${fl}</g>`;
  }
  function lightOverlay(st) {
    const l = st.light || 'dia';
    if (l === 'noche') return `<rect x="0" y="0" width="${SCENE_W}" height="${SCENE_H}" fill="#050713" opacity=".62"/>`;
    if (l === 'tarde') return `<rect x="0" y="0" width="${SCENE_W}" height="${SCENE_H}" fill="#3a1d0a" opacity=".22"/>`;
    return '';
  }
  // Brillo del suelo (cuánto refleja) y luz ambiente de cada modo
  const FLOOR_GLOSS = { light: 0.1, oak: 0.1, dark: 0.15, gray: 0.1, white: 0.14, tile: 0.12, carpet: 0, black: 0.24 };
  const AMBIENT = { dia: [1, 1, 1], tarde: [1, 0.9, 0.78], noche: [0.42, 0.45, 0.56] };
  // Color de la luz que le llega a un objeto: ambiente + las luces RGB que tenga cerca
  function lightAt(it, st) {
    const p = byId[it.pid], l = st.light || 'dia', k = GLOW_STRENGTH[l];
    rimBest = null; lightAt.rim = null;
    const amb = AMBIENT[l].slice();
    if (st.photo) return [1, 1, 1];
    const cx = it.x + (p.w * it.s) / 2, cy = it.y + (p.h * it.s) / 2;
    st.items.forEach((o) => {
      if (o === it) return;
      const q = byId[o.pid];
      const c = q.glow || ((q.cat === 'monitores' || q.cat === 'portatiles') ? '#8fb8ff' : null);
      if (!c || c.length < 7) return;
      const ox = o.x + (q.w * o.s) / 2, oy = o.y + (q.h * o.s) / 2;
      const r = Math.max(160, Math.max(q.w, q.h) * o.s * 0.9);
      const f = Math.exp(-(((cx - ox) ** 2 + (cy - oy) ** 2) / (r * r))) * k * (q.glow ? 0.4 : 0.2);
      const rgb = [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255);
      for (let i = 0; i < 3; i++) amb[i] += rgb[i] * f;
      if (q.glow && f > (rimBest ? rimBest.f : 0.03)) rimBest = { f, c, dx: ox - cx, dy: oy - cy };
    });
    lightAt.rim = rimBest;
    return amb.map((v) => Math.min(1.25, v));
  }
  let rimBest = null;
  function itemSVG(it, interactive, st, pfx) {
    const p = byId[it.pid];
    const w = p.w * it.s, h = p.h * it.s;
    const ph = p.photoRoom || p.photo;
    const l = st.light || 'dia';
    let inner = p.img ? photoImg(p, ph) : SetupArt.inner(p);
    let box3d = null;
    if (p.box && window.Caja3D) {
      const bx = it.x + w / 2, by = it.y + h;
      // ¿encima de una mesa? entonces se apoya a la profundidad de la mesa (un poco por detrás de su borde)
      let z0 = null;
      st.items.forEach((o) => {
        const q = byId[o.pid]; if (q.cat !== 'mesas' || z0) return;
        const dw = q.w * o.s, dh = q.h * o.s;
        if (bx > o.x && bx < o.x + dw && by > o.y - 30 && by < o.y + dh * 0.6) z0 = (1400 * 210) / Math.max(20, o.y + dh - 330) + 28;
      });
      box3d = Caja3D.render({ side: p.box.side, front: p.box.front, fa: p.box.fa, sa: p.box.sa, bx, by, h, z0, flip: it.flip, light: [1, 1, 1] });
      if (!box3d) inner = inner.replace('preserveAspectRatio="none"', 'preserveAspectRatio="xMidYMax meet"');
      if (box3d) inner = `<image href="${box3d.href}" x="${((bx - box3d.w / 2 - it.x) / it.s).toFixed(1)}" y="${((box3d.y - it.y) / it.s).toFixed(1)}" width="${(box3d.w / it.s).toFixed(1)}" height="${(box3d.h / it.s).toFixed(1)}" preserveAspectRatio="none"/>`;
    }
    const body = it.flip && !box3d ? `<g transform="translate(${p.w},0) scale(-1,1)">${inner}</g>` : inner;
    const onFloor = p.place === 'floor' || p.place === 'front' || p.cat === 'mesas';
    const flat = p.art === 'rug' || p.art === 'mousepad';
    // sombras de contacto: una muy pegada y oscura + una penumbra amplia desplazada (la luz viene de la ventana, a la izquierda)
    const dx = l === 'noche' ? 0 : w * 0.06;
    let shadow = '';
    if (flat) shadow = '';
    // (degradados radiales en vez de desenfoque: mismo aspecto y mucho más ligero en el móvil)
    else if (onFloor) shadow = `<ellipse cx="${w / 2 + dx}" cy="${h - 3}" rx="${w * 0.6}" ry="${Math.max(9, 17 * it.s)}" fill="url(#${pfx}shg)" opacity="${l === 'noche' ? 0.75 : 0.45}"/><ellipse cx="${w / 2}" cy="${h - 1}" rx="${w * 0.46}" ry="${Math.max(3, 4.5 * it.s)}" fill="url(#${pfx}shg)" opacity=".7"/>`;
    else if (p.place === 'desk') shadow = `<ellipse cx="${w / 2 + dx * 0.6}" cy="${h - 1}" rx="${w * 0.56}" ry="${Math.max(4, 7 * it.s)}" fill="url(#${pfx}shg)" opacity=".5"/><ellipse cx="${w / 2}" cy="${h}" rx="${w * 0.48}" ry="${Math.max(1.6, 2.4 * it.s)}" fill="url(#${pfx}shg)" opacity=".75"/>`;
    // reflejo en el suelo (más en suelos brillantes)
    const gloss = st.photo ? 0 : FLOOR_GLOSS[st.floor] || 0;
    let refl = '';
    if (gloss && onFloor && !flat && it.y + h > FLOOR_Y + 10) {
      refl = `<g mask="url(#${pfx}rfm)" opacity="${gloss}"><g transform="translate(0,${2 * h - 2}) scale(1,-1)"><svg width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}" overflow="visible">${body}</svg></g></g>`;
    }
    // luz que recibe el objeto (ambiente + RGB cercanas); los que emiten luz no se oscurecen
    // las pantallas emiten su propia luz: solo se oscurecen un poco de noche
    const half = (v) => v.map((x) => x + (1 - x) * 0.4); // PCs y mesas con RGB: el chasis sí recibe la luz de la habitación
    lightAt.rim = null;
    const L = (p.cat === 'monitores' || p.cat === 'portatiles') ? (l === 'noche' ? [0.9, 0.9, 0.92] : [1, 1, 1])
      : (p.art === 'pc' || p.art === 'desk') ? half(lightAt(it, st)) : p.glow ? [1, 1, 1] : lightAt(it, st);
    const tint = Math.abs(L[0] - 1) + Math.abs(L[1] - 1) + Math.abs(L[2] - 1) > 0.02;
    const fid = `${pfx}lt${it.uid}`;
    // luz de borde: el lado que mira a la luz RGB más cercana se tiñe de su color
    const rim = (!p.glow || p.art === 'pc') && lightAt.rim && l !== 'dia' && p.img ? lightAt.rim : null;
    let rimFx = '';
    if (rim) {
      const d = Math.hypot(rim.dx, rim.dy) || 1, ox = (-rim.dx / d) * 3 / it.s, oy = (-rim.dy / d) * 3 / it.s;
      rimFx = `<feOffset in="SourceAlpha" dx="${ox.toFixed(2)}" dy="${oy.toFixed(2)}" result="o"/><feComposite in="SourceAlpha" in2="o" operator="out" result="e"/><feGaussianBlur in="e" stdDeviation="${(1.4 / it.s).toFixed(2)}" result="eb"/>` +
        `<feFlood flood-color="${rim.c}" flood-opacity="${Math.min(0.95, rim.f * 2.2).toFixed(2)}"/><feComposite in2="eb" operator="in"/><feComposite in2="SourceAlpha" operator="in" result="r"/>`;
    }
    const filt = tint || rim ? `<filter id="${fid}" color-interpolation-filters="sRGB" x="-5%" y="-5%" width="110%" height="110%"><feColorMatrix in="SourceGraphic" values="${L[0].toFixed(3)} 0 0 0 0  0 ${L[1].toFixed(3)} 0 0 0  0 0 ${L[2].toFixed(3)} 0 0  0 0 0 1 0" result="t"/>${rimFx}${rim ? '<feBlend in="r" in2="t" mode="screen"/>' : ''}</filter>` : '';
    const wallShadow = p.place === 'wall' && !p.glow;
    // las luces dibujadas (neones, paneles, barras, tiras) brillan: copia desenfocada encima con "screen" (bloom)
    // torres 3D: de noche sus ventiladores RGB brillan (halo con lo más luminoso de la propia foto)
    const boxGlow = box3d && l !== 'dia' ? `<g style="mix-blend-mode:screen" opacity="${l === 'noche' ? 0.85 : 0.45}" filter="url(#${pfx}hot)" pointer-events="none"><svg width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}" overflow="visible">${body}</svg></g>` : '';
    const bloom = boxGlow || (p.glow && !p.img && !['monitor', 'laptop', 'desk', 'pc'].includes(p.art)
      ? `<g style="mix-blend-mode:screen" opacity="${{ dia: 0.35, tarde: 0.6, noche: 0.95 }[l]}" filter="url(#${pfx}bloom)" pointer-events="none"><svg width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}" overflow="visible">${body}</svg></g>` : '');
    return `<g class="${interactive ? 'it' : ''}" data-uid="${it.uid}" transform="translate(${it.x},${it.y})">${filt}${refl}${shadow}
      <g${tint || rim ? ` filter="url(#${fid})"` : ''}><g${wallShadow && !p.blend ? ` filter="url(#${pfx}ds)"` : ''}${p.blend ? ` style="mix-blend-mode:${p.blend}" filter="url(#${pfx}crush)"` : ''}><svg width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}" overflow="visible">${body}</svg></g></g>${bloom}
      ${interactive ? `<rect class="hit" x="0" y="0" width="${w}" height="${Math.max(h, 10)}" fill="transparent"/>` : ''}</g>`;
  }
  // cuando llegan las caras de una torre 3D se vuelve a dibujar lo que esté a la vista
  let boxT = 0;
  if (window.Caja3D) Caja3D.onLoad = () => {
    clearTimeout(boxT);
    boxT = setTimeout(() => {
      if (currentRoute === 'crear') renderScene();
      $$('.lazy-scene[data-done]').forEach((el) => { el.innerHTML = sceneSVG(presetToSetup(PRESETS[el.dataset.scene]), false); });
    }, 120);
  };
  let pfxN = 0;
  function sceneSVG(st, interactive, extra = '') {
    const pfx = 's' + (++pfxN) + '_';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SCENE_W} ${SCENE_H}"><defs><radialGradient id="${pfx}shg"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>${bgSVG(st, pfx)}${lightOverlay(st)}${glowsSVG(st, pfx)}<g>${st.items.map((i) => itemSVG(i, interactive, st, pfx)).join('')}</g><rect width="${SCENE_W}" height="${SCENE_H}" fill="url(#${pfx}vig)" pointer-events="none"/>${gradeSVG(st)}${grainSVG(pfx)}${extra}</svg>`;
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
  // cambiar la selección sin redibujar toda la habitación (en el móvil, redibujar en cada toque iba muy lento)
  function updateSelBox() {
    const sb = $('#selbox'); if (sb) sb.remove();
    if (selected) scene.insertAdjacentHTML('beforeend', selBox());
  }
  function renderScene() {
    scene.innerHTML = `<defs><radialGradient id="b_shg"><stop offset="0" stop-color="#000"/><stop offset=".45" stop-color="#000" stop-opacity=".75"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient></defs>` + bgSVG(setup, 'b_') + lightOverlay(setup) + glowsSVG(setup, 'b_') + `<g id="items">${setup.items.map(liveItem).join('')}</g>` +
      `<rect width="${SCENE_W}" height="${SCENE_H}" fill="url(#b_vig)" pointer-events="none"/>` + gradeSVG(setup) + grainSVG('b_') + selBox();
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
      updateSelBox(); renderSelPanel();
    } else {
      selected = null; updateSelBox(); renderSelPanel(); return;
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
    await Promise.all(salaFiles(st).filter((u) => !imgData[u]).map(inlineOne));
    const srcs = [...new Set(st.items.map((i) => byId[i.pid]).filter((p) => p.img).map((p) => (p.photoRoom || p.photo).src).filter((u) => !imgData[u]))];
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
    let svg = sceneSVG(setup, false, mark);
    // texturas que usan los dibujos (tableros, alfombras...): también van dentro de la imagen
    const extra = [...new Set([...svg.matchAll(/href="(img\/[^"]+)"/g)].map((m) => m[1]))];
    await Promise.all(extra.filter((u) => !imgData[u]).map(inlineOne));
    svg = svg.replace(/href="(img\/[^"]+)"/g, (m, u) => (imgData[u] ? `href="${imgData[u]}"` : m));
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
    const safe = (fn) => { try { fn(); } catch (e) { setTimeout(() => { throw e; }); } };
    if (r === 'inicio') safe(renderHome); else safe(clearHome);
    if (r === 'catalogo') { safe(renderChips); safe(renderCatalog); }
    if (r === 'favoritos') safe(renderFavs);
    if (r === 'crear') { safe(renderPicker); safe(renderScene); safe(renderShopList); safe(renderSelPanel); }
    safe(() => fillAds(document));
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
