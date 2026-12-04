(function () {
  const CFG = window.SITE_CONFIG;
  const P = window.PRODUCTS;
  const byId = Object.fromEntries(P.map((p) => [p.id, p]));
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const TIER = { 1: 'Económica', 2: 'Gama media', 3: 'Premium' };
  const SCENE_W = 1200, SCENE_H = 700, FLOOR_Y = 540;

  const WALLS = ['#1d2033', '#2b1f3a', '#16232b', '#33343a', '#eceae6', '#dfe7e2', '#f3e3e1', '#c9d6ea'];
  const FLOORS = {
    dark: { base: '#2a2420', line: '#221d1a', name: 'Madera oscura' },
    light: { base: '#d9bf9b', line: '#c8ab84', name: 'Madera clara' },
    gray: { base: '#5d6068', line: '#53565e', name: 'Gris' },
    white: { base: '#e4e2de', line: '#d6d3ce', name: 'Blanco' },
  };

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
  let favs = new Set(store.get('ms_favs', []));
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

  // ---------- Tarjetas de producto ----------
  function card(p) {
    return `<article class="card" data-id="${p.id}">
      <button class="fav-btn ${favs.has(p.id) ? 'on' : ''}" data-id="${p.id}" aria-label="Favorito">♥</button>
      <div class="card-art">${SetupArt.render(p, { pad: true })}</div>
      <div class="card-body">
        <span class="tag">${TIER[p.tier]}</span>
        <h3>${esc(p.name)}</h3>
        <p>${esc(p.desc)}</p>
      </div>
      <div class="card-actions">
        <button class="btn btn-small add-btn" data-id="${p.id}">+ Al setup</button>
        <a class="btn btn-small btn-amazon" href="${amazonUrl(p)}" target="_blank" rel="sponsored noopener">Ver en Amazon</a>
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
  let catFilter = 'todos';
  function renderCatalog() {
    const q = $('#search').value.trim().toLowerCase();
    const tier = +$('#tierFilter').value;
    const list = P.filter((p) => (catFilter === 'todos' || p.cat === catFilter) && (!tier || p.tier === tier) &&
      (!q || (p.name + ' ' + p.desc + ' ' + p.q).toLowerCase().includes(q)));
    let html = '';
    list.forEach((p, i) => {
      html += card(p);
      if ((i + 1) % 8 === 0 && i < list.length - 1) html += `<div class="ad ad-feed" data-ad="feed"></div>`;
    });
    $('#catalogGrid').innerHTML = html || '<p class="muted">No hay productos con ese filtro.</p>';
    $('#resultCount').textContent = `${list.length} productos`;
    fillAds($('#catalogGrid'));
  }
  function renderChips() {
    const chips = [{ id: 'todos', name: 'Todo', icon: '✨' }, ...CATEGORIES];
    $('#catChips').innerHTML = chips.map((c) => `<button class="chip ${c.id === catFilter ? 'on' : ''}" data-cat="${c.id}">${c.icon} ${c.name}</button>`).join('');
  }
  $('#catChips').addEventListener('click', (e) => {
    const c = e.target.closest('.chip');
    if (!c) return;
    catFilter = c.dataset.cat;
    renderChips(); renderCatalog();
  });
  $('#search').addEventListener('input', renderCatalog);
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
      return `<a class="cat-card" href="#/catalogo" data-cat="${c.id}"><div class="cat-art">${SetupArt.render(p, { pad: true })}</div><span>${c.name}</span></a>`;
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
  let setup = store.get('ms_setup', { wall: WALLS[0], floor: 'dark', items: [] });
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
      wall: pr.wall, floor: pr.floor,
      items: pr.items.map(([pid, cx, b, s = 1]) => { const p = byId[pid]; return { uid: newUid(), pid, x: cx - (p.w * s) / 2, y: b - p.h * s, s, flip: false }; }),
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
    return { y: d.y + 9 * d.s, x1: d.x + 20 * d.s, x2: d.x + (p.w - 20) * d.s };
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
  function bgSVG(st) {
    const f = FLOORS[st.floor] || FLOORS.dark;
    const dark = SetupArt.shade(st.wall, -0.25);
    let s = `<defs><linearGradient id="wallg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${dark}"/><stop offset="1" stop-color="${st.wall}"/></linearGradient>
      <linearGradient id="floorg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${SetupArt.shade(f.base, -0.25)}"/><stop offset="1" stop-color="${f.base}"/></linearGradient></defs>`;
    s += `<rect x="0" y="0" width="${SCENE_W}" height="${FLOOR_Y}" fill="url(#wallg)"/>`;
    s += `<rect x="0" y="${FLOOR_Y}" width="${SCENE_W}" height="${SCENE_H - FLOOR_Y}" fill="url(#floorg)"/>`;
    for (let i = 1; i < 6; i++) { const y = FLOOR_Y + i * i * 5.5; s += `<line x1="0" y1="${y}" x2="${SCENE_W}" y2="${y}" stroke="${f.line}" stroke-width="1.5"/>`; }
    for (let i = -6; i <= 6; i++) s += `<line x1="${600 + i * 70}" y1="${FLOOR_Y}" x2="${600 + i * 190}" y2="${SCENE_H}" stroke="${f.line}" stroke-width="1"/>`;
    s += `<rect x="0" y="${FLOOR_Y - 12}" width="${SCENE_W}" height="12" fill="${SetupArt.shade(st.wall, 0.12)}"/><rect x="0" y="${FLOOR_Y - 1}" width="${SCENE_W}" height="2" fill="#000" opacity=".2"/>`;
    return s;
  }
  function itemSVG(it, interactive) {
    const p = byId[it.pid];
    const w = p.w * it.s, h = p.h * it.s;
    const inner = SetupArt.inner(p);
    const body = it.flip ? `<g transform="translate(${p.w},0) scale(-1,1)">${inner}</g>` : inner;
    return `<g class="${interactive ? 'it' : ''}" data-uid="${it.uid}" transform="translate(${it.x},${it.y})">
      <svg width="${w}" height="${h}" viewBox="0 0 ${p.w} ${p.h}" overflow="visible">${body}</svg>
      ${interactive ? `<rect class="hit" x="0" y="0" width="${w}" height="${h}" fill="transparent"/>` : ''}</g>`;
  }
  function sceneSVG(st, interactive, extra = '') {
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${SCENE_W} ${SCENE_H}">${bgSVG(st)}<g>${st.items.map((i) => itemSVG(i, interactive)).join('')}</g>${extra}</svg>`;
  }

  const scene = $('#scene');
  function selBox() {
    const it = setup.items.find((i) => i.uid === selected);
    if (!it) return '';
    const p = byId[it.pid], w = p.w * it.s, h = Math.max(p.h * it.s, 8);
    return `<g id="selbox" transform="translate(${it.x},${it.y})" pointer-events="none">
      <rect x="-4" y="-4" width="${w + 8}" height="${h + 8}" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="6 4" rx="4"/>
      <circle class="handle" cx="${w + 4}" cy="${h + 4}" r="11" fill="#7c5cff" stroke="#fff" stroke-width="3" pointer-events="all"/></g>`;
  }
  function renderScene() {
    scene.innerHTML = bgSVG(setup) + `<g id="items">${setup.items.map((i) => itemSVG(i, true)).join('')}</g>` + selBox();
    $('#stageEmpty').style.display = setup.items.length ? 'none' : '';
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
      g.outerHTML = itemSVG(it, true);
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
    box.innerHTML = `<div class="sel-head"><div class="sel-art">${SetupArt.render(p, { pad: true })}</div><div><b>${esc(p.name)}</b><span class="tag">${TIER[p.tier]}</span></div></div>
      <label class="small">Tamaño <input type="range" id="sizeRange" min="30" max="300" value="${Math.round(it.s * 100)}"> <span id="sizeVal">${Math.round(it.s * 100)}%</span></label>
      <div class="sel-btns">
        <button class="btn btn-small" data-act="flip" title="Dar la vuelta">⇋ Girar</button>
        <button class="btn btn-small" data-act="front" title="Poner delante">⬆ Delante</button>
        <button class="btn btn-small" data-act="back" title="Poner detrás">⬇ Detrás</button>
        <button class="btn btn-small" data-act="dup">⧉ Duplicar</button>
        <button class="btn btn-small btn-danger" data-act="delete">🗑 Borrar</button>
      </div>
      <a class="btn btn-amazon btn-block" href="${amazonUrl(p)}" target="_blank" rel="sponsored noopener">Ver en Amazon</a>`;
    const r = $('#sizeRange');
    r.addEventListener('pointerdown', () => undoStack.push(JSON.stringify(setup)));
    r.addEventListener('input', () => {
      it.s = r.value / 100; $('#sizeVal').textContent = r.value + '%';
      const g = scene.querySelector(`.it[data-uid="${it.uid}"]`); if (g) g.outerHTML = itemSVG(it, true);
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
    setup.items.forEach((i) => (counts[i.pid] = (counts[i.pid] || 0) + 1));
    const ids = Object.keys(counts);
    $('#shopList').innerHTML = ids.length
      ? ids.map((id) => { const p = byId[id]; return `<div class="shop-row"><div class="shop-art">${SetupArt.render(p, { pad: true })}</div><div class="shop-name">${esc(p.name)}${counts[id] > 1 ? ` <span class="muted">×${counts[id]}</span>` : ''}</div><a class="btn btn-small btn-amazon" href="${amazonUrl(p)}" target="_blank" rel="sponsored noopener">Amazon</a></div>`; }).join('')
      : '<p class="muted small">Aquí aparecerá cada producto de tu setup con su enlace para comprarlo.</p>';
  }

  // ---------- Panel de productos (izquierda) ----------
  let pickerSrc = 'favs', pickerCat = 'todos';
  function renderPicker() {
    $('#pickerCat').innerHTML = `<option value="todos">Todas las categorías</option>` + CATEGORIES.map((c) => `<option value="${c.id}" ${c.id === pickerCat ? 'selected' : ''}>${c.icon} ${c.name}</option>`).join('');
    let list = P.filter((p) => pickerCat === 'todos' || p.cat === pickerCat);
    if (pickerSrc === 'favs') list = list.filter((p) => favs.has(p.id));
    $('#pickerList').innerHTML = list.length
      ? list.map((p) => `<div class="pick" draggable="true" data-id="${p.id}" title="${esc(p.name)}"><div class="pick-art">${SetupArt.render(p, { pad: true })}</div><span>${esc(p.name)}</span><button class="fav-btn mini ${favs.has(p.id) ? 'on' : ''}" data-id="${p.id}">♥</button></div>`).join('')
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
  $('#wallSwatches').innerHTML = WALLS.map((c) => `<button class="sw" style="background:${c}" data-wall="${c}" aria-label="Color de pared"></button>`).join('');
  $('#floorSwatches').innerHTML = Object.entries(FLOORS).map(([k, f]) => `<button class="sw" style="background:${f.base}" data-floor="${k}" title="${f.name}" aria-label="${f.name}"></button>`).join('');
  $('.toolbar').addEventListener('click', (e) => {
    const w = e.target.closest('[data-wall]'), f = e.target.closest('[data-floor]');
    if (w) { undoStack.push(lastSaved); setup.wall = w.dataset.wall; commit(true); }
    if (f) { undoStack.push(lastSaved); setup.floor = f.dataset.floor; commit(true); }
  });
  $('#presetSelect').innerHTML += Object.entries(PRESETS).map(([k, p]) => `<option value="${k}">${p.name}</option>`).join('');
  $('#presetSelect').addEventListener('change', (e) => { if (e.target.value) loadPreset(e.target.value); e.target.value = ''; });
  $('#undoBtn').addEventListener('click', undo);
  $('#clearBtn').addEventListener('click', () => {
    if (!setup.items.length || !confirm('¿Vaciar la habitación?')) return;
    undoStack.push(lastSaved); setup.items = []; selected = null; commit(true);
  });

  // ---------- Descargar imagen ----------
  $('#downloadBtn').addEventListener('click', () => {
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
        toast('Imagen descargada 📸 ¡Compártela!');
      });
    };
    img.src = url;
  });

  // ---------- Compartir por enlace ----------
  function encodeSetup(st) {
    const data = { w: st.wall, f: st.floor, i: st.items.map((i) => [i.pid, Math.round(i.x), Math.round(i.y), i.s, i.flip ? 1 : 0]) };
    return btoa(unescape(encodeURIComponent(JSON.stringify(data)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function decodeSetup(str) {
    try {
      const d = JSON.parse(decodeURIComponent(escape(atob(str.replace(/-/g, '+').replace(/_/g, '/')))));
      return { wall: d.w, floor: d.f, items: d.i.filter((a) => byId[a[0]]).map(([pid, x, y, s, f]) => ({ uid: newUid(), pid, x, y, s, flip: !!f })) };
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
