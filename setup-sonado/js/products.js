/* Catálogo: 13 apartados × 30 productos reales (modelos muy comentados en guías, reseñas y redes en 2025-2026).
   Formato de cada fila: [nombre, descripción, gama, sello, dibujo, opciones del dibujo, ancho, alto, dónde va]
   - gama: 1 barato · 2 calidad-precio · 3 premium (0 = no se vende).   sello: 'p' muy popular · 'c' mejor calidad-precio
   - Se busca en Amazon por el nombre (campo q). Si conoces el enlace exacto añade url: 'https://www.amazon.es/dp/…'.
   - Fotos: si existe img/fotos/<id>.png (foto recortada sin fondo) se usa en lugar del dibujo; ver js/fotos.js.
   No ponemos precios: Amazon solo permite mostrarlos si vienen de su API oficial. */
window.CATEGORIES = [
  { id: 'mesas', name: 'Mesas', icon: '🪵' },
  { id: 'sillas', name: 'Sillas', icon: '💺' },
  { id: 'pcs', name: 'PCs y torres', icon: '🖥️' },
  { id: 'portatiles', name: 'Portátiles', icon: '💻' },
  { id: 'consolas', name: 'Consolas y mandos', icon: '🎮' },
  { id: 'monitores', name: 'Monitores', icon: '📺' },
  { id: 'teclados', name: 'Teclados', icon: '⌨️' },
  { id: 'ratones', name: 'Ratones', icon: '🖱️' },
  { id: 'audio', name: 'Auriculares y altavoces', icon: '🎧' },
  { id: 'streaming', name: 'Streaming', icon: '🎙️' },
  { id: 'iluminacion', name: 'Iluminación', icon: '💡' },
  { id: 'decoracion', name: 'Decoración', icon: '🪴' },
  { id: 'accesorios', name: 'Accesorios', icon: '🧩' },
];

(function () {
  // tamaño y sitio por defecto de cada dibujo: [ancho, alto, dónde]
  const DEF = {
    desk: [540, 235, 'floor'], chair: [190, 330, 'front'], puff: [160, 125, 'front'],
    pc: [130, 235, 'floor'], laptop: [165, 102, 'desk'], ps5: [62, 150, 'desk'], switch2: [120, 72, 'desk'], xbox: [70, 145, 'desk'],
    handheld: [112, 50, 'desk'], vr: [80, 52, 'desk'], controller: [60, 26, 'desk'], monitor: [235, 175, 'desk'],
    keyboard: [185, 22, 'desk'], mouse: [30, 15, 'desk'], headset: [80, 110, 'desk'], speaker: [54, 92, 'desk'], pebble: [46, 46, 'desk'],
    soundbar: [250, 26, 'desk'], mic: [120, 160, 'desk'], tubemic: [60, 130, 'desk'], webcam: [52, 22, 'desk'], streamdeck: [62, 40, 'desk'],
    keylight: [110, 260, 'desk'], ringlight: [90, 230, 'desk'], capture: [64, 16, 'desk'], lightbar: [150, 60, 'desk'], ledstrip: [620, 12, 'wall'],
    floorlamp: [60, 330, 'floor'], lightbars: [170, 125, 'desk'], neon: [200, 90, 'wall'], neonshape: [100, 110, 'wall'], hexpanels: [230, 150, 'wall'],
    triangles: [160, 110, 'wall'], lines: [310, 150, 'wall'], lavalamp: [40, 110, 'desk'], moonlamp: [60, 72, 'desk'], desklamp: [90, 110, 'desk'],
    bulb: [44, 60, 'desk'], plant: [60, 80, 'desk'], poster: [150, 200, 'wall'], shelf: [230, 80, 'wall'], rug: [520, 90, 'rug'], acoustic: [160, 160, 'wall'],
    robot: [50, 70, 'desk'], astronaut: [50, 80, 'desk'], dino: [64, 60, 'desk'], pixel: [90, 104, 'desk'], clock: [80, 36, 'desk'], bonsai: [90, 90, 'desk'],
    flowers: [64, 95, 'desk'], window: [220, 230, 'wall'], arm: [280, 150, 'desk'], hstand: [60, 112, 'desk'], mug: [34, 30, 'desk'], organizer: [80, 60, 'desk'],
    box: [70, 18, 'desk'], footrest: [110, 50, 'front'], mousepad: [330, 7, 'desk'],
  };
  const BADGE = { p: 'popular', c: 'calidad' };
  const slug = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/ø/g, 'o').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const out = [];
  const C = (cat, rows) => rows.forEach(([name, desc, tier, badge, art, o = {}, w, h, place]) => {
    const d = DEF[art] || [100, 100, 'desk'];
    const p = { id: slug(name), cat, name, desc, tier, art, o, w: w || d[0], h: h || d[1], place: place || d[2], q: name.replace(/["“”]/g, '') };
    if (BADGE[badge]) p.badge = BADGE[badge];
    if (tier === 0) { p.noBuy = true; delete p.q; }
    out.push(p);
  });
  const RGB = 'rgb';

  /* ---------------------------------- MESAS ---------------------------------- */
  C('mesas', [
    ['FlexiSpot E7 Pro', 'Escritorio elevable eléctrico muy estable (aguanta 180 kg). De los más recomendados.', 3, 'p', 'desk', { style: 'column', top: '#b98552', leg: '#1f2128', wood: true }, 560],
    ['FlexiSpot EG1 elevable blanco', 'La forma más barata de tener un escritorio elevable eléctrico.', 2, 'c', 'desk', { style: 'column', top: '#f2f2f0', leg: '#e1e3e8' }, 520],
    ['FlexiSpot E5', 'Elevable de doble columna con memoria de alturas. Muy equilibrado.', 2, 0, 'desk', { style: 'column', top: '#2a2b30', leg: '#1f2128' }, 540],
    ['FlexiSpot E7 tablero de bambú', 'Tablero de bambú natural: cálido, resistente y precioso.', 3, 0, 'desk', { style: 'column', top: '#d7b07a', leg: '#e5e7eb', wood: true }, 560],
    ['Secretlab Magnus Pro', 'Escritorio metálico elevable con gestión magnética de cables.', 3, 0, 'desk', { style: 'column', top: '#1b1c21', leg: '#15161a', mat: '#24262d' }, 580],
    ['Corsair Platform:6', 'Escritorio modular premium con accesorios atornillables.', 3, 0, 'desk', { style: 'column', top: '#4a3423', leg: '#1a1b1f', wood: true }, 580],
    ['Arozzi Arena', 'Mesa gaming enorme con tapete que cubre toda la superficie.', 3, 0, 'desk', { style: 'gaming', top: '#17181c', leg: '#17181c', mat: '#22242b' }, 600],
    ['Mars Gaming MGD140 RGB', 'Mesa gaming de 140 cm con superficie de carbono e iluminación RGB.', 1, 'p', 'desk', { style: 'gaming', top: '#1b1d24', accent: '#ff2d55', carbon: true }, 520, 230],
    ['Woxter Stinger Desk RX', 'Mesa gaming barata con acabado carbono y detalles rojos.', 1, 0, 'desk', { style: 'gaming', top: '#1a1b20', leg: '#1d1e22', accent: '#ef4444', carbon: true }, 500, 230],
    ['Escritorio gaming en L con LED', 'Muy amplio: cabe doble monitor, torre y más. Ideal para esquinas.', 2, 0, 'desk', { style: 'gaming', top: '#202330', accent: '#22d3ee', lshape: true }, 620, 230],
    ['Escritorio en L blanco esquinero', 'Escritorio en esquina blanco, sencillo y con mucho espacio.', 1, 0, 'desk', { style: 'plain', top: '#f4f4f2', leg: '#d1d5db', lshape: true }, 600, 230],
    ['VASAGLE escritorio industrial', 'Madera rústica y metal negro. Barato y con mucho estilo.', 1, 'c', 'desk', { style: 'hairpin', top: '#8a5a35', leg: '#15161a', wood: true }, 480, 225],
    ['VASAGLE escritorio con estante inferior', 'Estilo industrial con balda abajo para la torre o la consola.', 1, 0, 'desk', { style: 'industrial', top: '#7a4f2e', leg: '#18191d', wood: true }, 500, 230],
    ['Escritorio blanco con cajonera', 'Tres cajones para tenerlo todo recogido. Clásico de habitación.', 1, 0, 'desk', { style: 'drawers', top: '#f4f4f2', leg: '#9ca3af' }, 500, 230],
    ['Escritorio nórdico con patas de horquilla', 'Madera clara y patas finas: el típico setup aesthetic.', 1, 0, 'desk', { style: 'hairpin', top: '#e4caa0', leg: '#1f2023', wood: true }, 480, 225],
    ['Escritorio de cristal templado negro', 'Tablero de cristal: moderno y fácil de limpiar.', 2, 0, 'desk', { style: 'glass', top: '#0f1115', leg: '#9ca3af' }, 500, 230],
    ['Escritorio de cristal blanco', 'Cristal lacado en blanco con patas metálicas.', 2, 0, 'desk', { style: 'glass', top: '#e5e7eb', leg: '#d1d5db' }, 500, 230],
    ['Mesa gaming de fibra de carbono 120 cm', 'Compacta, con textura de carbono y portavasos.', 1, 0, 'desk', { style: 'gaming', top: '#16171b', carbon: true }, 460, 230],
    ['Mesa gaming 160 cm con portavasos', 'Grande, con gancho para auriculares y LED azul.', 2, 0, 'desk', { style: 'gaming', top: '#1d1f26', accent: '#3b82f6', carbon: true }, 600, 230],
    ['Escritorio elevable manual con manivela', 'Elevable sin enchufe, girando la manivela.', 1, 0, 'desk', { style: 'column', top: '#9ca3af', leg: '#4b5563' }, 500],
    ['Escritorio elevable eléctrico negro 140x70', 'Elevable barato de una columna, muy vendido.', 2, 'p', 'desk', { style: 'column', top: '#18191d', leg: '#18191d' }, 520],
    ['Escritorio de madera maciza de nogal', 'Madera auténtica de nogal para un setup elegante.', 3, 0, 'desk', { style: 'hairpin', top: '#5b3a22', leg: '#111214', wood: true }, 540, 225],
    ['Escritorio industrial grande 180 cm', 'Para doble monitor y todo lo que quieras encima.', 2, 0, 'desk', { style: 'industrial', top: '#6b4428', leg: '#1a1b1f', wood: true }, 640, 230],
    ['Escritorio rosa con cajones', 'El escritorio perfecto para un setup rosa.', 1, 0, 'desk', { style: 'drawers', top: '#f6cfe0', leg: '#f9a8d4' }, 500, 230],
    ['Escritorio compacto 100 cm', 'Para habitaciones pequeñas. Sencillo y resistente.', 1, 0, 'desk', { style: 'plain', top: '#f4f4f2', leg: '#e5e7eb' }, 420, 230],
    ['Escritorio gaming blanco con RGB', 'Gaming pero en blanco, con LED rosa en el borde.', 1, 0, 'desk', { style: 'gaming', top: '#f1f2f4', leg: '#e5e7eb', accent: '#f472b6' }, 520, 230],
    ['Escritorio de roble con patas en T', 'Tablero de roble claro y patas metálicas negras.', 2, 0, 'desk', { style: 'column', top: '#c69c6d', leg: '#1d1e22', wood: true }, 540],
    ['Mesa de ordenador con balda para monitor', 'Básica y barata, para empezar.', 1, 0, 'desk', { style: 'plain', top: '#2b2c31', leg: '#2b2c31' }, 460, 225],
    ['Escritorio gamer en L de carbono RGB', 'Gran superficie en L con carbono y luz morada.', 2, 'p', 'desk', { style: 'gaming', top: '#17181d', accent: '#a855f7', lshape: true, carbon: true }, 620, 230],
    ['Escritorio elevable doble motor 180x80', 'Enorme y muy estable, para setups de doble monitor.', 3, 0, 'desk', { style: 'column', top: '#3a2a1e', leg: '#1d1e22', wood: true }, 640],
  ]);

  /* ---------------------------------- SILLAS ---------------------------------- */
  C('sillas', [
    ['Corsair TC100 Relaxed (tela)', 'Asiento ancho y transpirable. Señalada como la mejor calidad-precio.', 2, 'c', 'chair', { color: '#3b3f48', accent: '#50555f', fabric: true }],
    ['Newskill Kitsune V2', 'Silla gaming española muy popular, reclinable y con cojines.', 2, 'p', 'chair', { color: '#1d1f26', accent: '#e11d48' }],
    ['Razer Iskur V2 X', 'Muy buen soporte lumbar y acabado de calidad.', 3, 0, 'chair', { color: '#17191e', accent: '#44d62c' }, 190, 335],
    ['Secretlab Titan Evo', 'De las sillas gaming mejor valoradas del mundo.', 3, 'p', 'chair', { color: '#22242b', accent: '#5b5f6b' }, 195, 340],
    ['Silla gaming blanca y rosa', 'Para el setup rosa que se lleva en TikTok.', 1, 0, 'chair', { color: '#f3f4f6', accent: '#f472b6' }],
    ['SIHOO M18 ergonómica', 'Silla de malla barata y muy vendida para estudiar y trabajar.', 1, 'p', 'chair', { color: '#2f333c', style: 'mesh' }, 180, 320],
    ['Mars Gaming MGCX One', 'Silla gaming de entrada, barata y reclinable.', 1, 0, 'chair', { color: '#16171b', accent: '#dc2626' }],
    ['Newskill Takamikura V2', 'Más grande y robusta que la Kitsune. Muy cómoda.', 2, 0, 'chair', { color: '#1b1c21', accent: '#9ca3af' }, 195, 340],
    ['Drift DR111', 'Silla gaming económica con buena espuma.', 1, 0, 'chair', { color: '#15161a', accent: '#3b82f6' }],
    ['Drift DR350', 'Respaldo alto y reposabrazos 4D por buen precio.', 2, 0, 'chair', { color: '#1a1b1f', accent: '#ef4444' }],
    ['Corsair TC200', 'Polipiel suave y asiento plano y ancho.', 2, 0, 'chair', { color: '#1c1d21', accent: '#3a3d45' }],
    ['noblechairs Hero', 'Silla premium alemana, muy firme y duradera.', 3, 0, 'chair', { color: '#121316', accent: '#b8862f' }, 195, 340],
    ['DXRacer Formula', 'La marca clásica de las sillas gaming.', 2, 0, 'chair', { color: '#16171a', accent: '#f97316' }],
    ['AndaSeat Kaiser 3', 'Grande, muy cómoda y con cojín lumbar magnético.', 3, 0, 'chair', { color: '#1f2026', accent: '#6b7280' }, 200, 345],
    ['AndaSeat Phantom 3', 'Calidad-precio de AndaSeat, muy bien valorada.', 2, 'c', 'chair', { color: '#202127', accent: '#f472b6' }],
    ['Cougar Armor One', 'Silla gaming barata con mucho estilo.', 1, 0, 'chair', { color: '#16171a', accent: '#f97316' }],
    ['Cougar Armor Titan Pro', 'Robusta y con reposapiés escondido.', 2, 0, 'chair', { color: '#1a1b1e', accent: '#ea580c' }, 195, 340],
    ['Trust GXT 708 Resto', 'De las sillas gaming más vendidas por precio.', 1, 0, 'chair', { color: '#15161a', accent: '#b91c1c' }],
    ['Diablo X-One 2.0', 'Silla gaming polaca con buena relación calidad-precio.', 1, 0, 'chair', { color: '#17181c', accent: '#e5e7eb' }],
    ['Diablo X-Horn 2.0', 'Respaldo alto con cojines y colores llamativos.', 2, 0, 'chair', { color: '#16171b', accent: '#22c55e' }],
    ['Razer Iskur V2', 'La silla gaming premium de Razer con lumbar ajustable.', 3, 0, 'chair', { color: '#141518', accent: '#2a2c31' }, 195, 340],
    ['Secretlab Titan Evo blanca', 'Versión blanca para setups claros.', 3, 0, 'chair', { color: '#eceef1', accent: '#cbd5e1' }, 195, 340],
    ['Herman Miller x Logitech G Vantum', 'Ergonomía de oficina premium pensada para gamers.', 3, 0, 'chair', { color: '#22242a', accent: '#374151', fabric: true }, 190, 335],
    ['SIHOO Doro C300', 'Ergonómica de malla con lumbar dinámico. Muy recomendada.', 2, 'c', 'chair', { color: '#26292f', style: 'mesh' }, 180, 320],
    ['SIHOO M57', 'Silla de malla sencilla y barata.', 1, 0, 'chair', { color: '#3a3d44', style: 'mesh' }, 178, 315],
    ['Hbada E3 ergonómica', 'Respaldo partido que se adapta a la espalda.', 2, 0, 'chair', { color: '#e5e7eb', style: 'mesh' }, 180, 320],
    ['Silla gaming con reposapiés', 'Reclinable 155° con reposapiés extraíble.', 1, 0, 'chair', { color: '#1b1c21', accent: '#2563eb' }],
    ['Silla gaming de tela gris', 'Tela transpirable: no da calor en verano.', 1, 0, 'chair', { color: '#6b7280', accent: '#4b5563', fabric: true }],
    ['Puff gaming tipo pera', 'Para jugar a la consola tirado en el suelo.', 1, 0, 'puff', { color: '#1f2937', accent: '#a855f7' }],
    ['Silla gaming azul y negra', 'Clásica combinación azul, cómoda y barata.', 1, 0, 'chair', { color: '#15161a', accent: '#2563eb' }],
  ]);

  /* ---------------------------------- PCS ---------------------------------- */
  C('pcs', [
    ['PC gaming completo RTX 5060', 'Torre montada lista para jugar a todo en 1080p y 1440p.', 3, 'p', 'pc', { case: '#16181f', rgb: RGB }],
    ['PC gaming RTX 5070', 'Para jugar en 1440p a tope con trazado de rayos.', 3, 0, 'pc', { case: '#14161c', rgb: '#22d3ee', pano: true }, 140],
    ['PC gaming RTX 5070 Ti blanco', 'Torre blanca con mucha potencia para 4K.', 3, 0, 'pc', { case: '#eceef2', glass: '#141a28', rgb: '#a78bfa', pano: true }, 145],
    ['PC gaming RTX 5080', 'Gama entusiasta: 4K a altos FPS.', 3, 0, 'pc', { case: '#111216', rgb: '#ef4444' }, 135, 245],
    ['PC gaming Ryzen 5 RTX 3050', 'PC gaming barato para Fortnite, Valorant o Minecraft.', 2, 0, 'pc', { case: '#1a1b20', rgb: '#3b82f6' }, 120, 225],
    ['PC gaming RX 9060 XT', 'Muy buena relación calidad-precio para 1440p.', 2, 'c', 'pc', { case: '#17181d', rgb: '#f43f5e' }],
    ['MSI Codex R2', 'Sobremesa gaming montado por MSI, con cristal y ARGB.', 3, 0, 'pc', { case: '#121317', rgb: RGB }],
    ['Lenovo Legion Tower 5', 'Torre gaming de Lenovo, silenciosa y bien refrigerada.', 3, 0, 'pc', { case: '#1d1f24', rgb: '#60a5fa' }, 125, 230],
    ['HP OMEN 35L', 'Sobremesa gaming con mucho espacio para ampliar.', 3, 0, 'pc', { case: '#0f1013', rgb: '#e11d48' }, 130, 240],
    ['Acer Nitro N50', 'Sobremesa compacto y barato para empezar.', 2, 0, 'pc', { case: '#16171b', rgb: '#ef4444' }, 105, 200],
    ['Mini PC gaming Ryzen 7', 'Tan pequeño que cabe encima de la mesa.', 2, 0, 'pc', { case: '#2a2c32', rgb: '#22d3ee' }, 70, 95, 'desk'],
    ['Fractal Design Pop 2 Vision', 'Caja panorámica con 4 ventiladores ARGB. Top calidad-precio.', 2, 'c', 'pc', { case: '#15161b', rgb: RGB, pano: true }, 140],
    ['Lian Li O11 Vision blanca', 'La caja pecera de los setups blancos más bonitos.', 3, 'p', 'pc', { case: '#eceef2', glass: '#1a2233', rgb: '#38bdf8', pano: true }, 150, 230],
    ['MSI MAG Forge 100M', 'Caja barata con cristal y ventiladores ARGB para montarte el PC.', 1, 0, 'pc', { case: '#1c1a24', rgb: '#a855f7' }, 120, 225],
    ['Lian Li O11 Dynamic EVO', 'La caja más famosa para montajes con refrigeración líquida.', 3, 0, 'pc', { case: '#111216', rgb: RGB, pano: true }, 150, 230],
    ['NZXT H5 Flow', 'Caja compacta, limpia y con muy buen flujo de aire.', 2, 'p', 'pc', { case: '#f1f2f4', glass: '#121722', rgb: '#c084fc' }, 120, 225],
    ['NZXT H9 Flow', 'Panorámica de doble cámara para montajes espectaculares.', 3, 0, 'pc', { case: '#121317', rgb: '#22d3ee', pano: true }, 155, 235],
    ['Corsair 4000D Airflow', 'La caja recomendada en casi todas las guías.', 2, 'c', 'pc', { case: '#17181c', rgb: '#f8fafc' }],
    ['Corsair 3500X', 'Panorámica con cristal sin columnas y RGB.', 2, 0, 'pc', { case: '#eceef2', glass: '#141824', rgb: '#f472b6', pano: true }, 140],
    ['Phanteks NV7', 'Caja showcase enorme para presumir de PC.', 3, 0, 'pc', { case: '#121316', rgb: '#8b5cf6', pano: true }, 160, 250],
    ['Montech AIR 903 MAX', 'Mucha ventilación por poco dinero.', 2, 0, 'pc', { case: '#16171b', rgb: '#4ade80' }, 135, 240],
    ['Montech XR', 'Caja panorámica con frontal de madera.', 2, 0, 'pc', { case: '#9a6a3f', glass: '#151821', rgb: '#fbbf24', pano: true }, 140],
    ['Caja PC gaming con 6 ventiladores ARGB', 'Caja económica con todo el RGB incluido.', 1, 0, 'pc', { case: '#141519', rgb: RGB }],
    ['Cooler Master MasterBox TD500 Mesh', 'Frontal de malla con diseño de diamante y ARGB.', 2, 0, 'pc', { case: '#1a1b1f', rgb: '#38bdf8' }],
    ['Thermaltake Ceres 500', 'Caja con mucho estilo y gran espacio interior.', 2, 0, 'pc', { case: '#ebedf0', glass: '#141824', rgb: '#60a5fa' }, 135],
    ['be quiet! Pure Base 500DX', 'Silenciosa y con buena refrigeración.', 2, 0, 'pc', { case: '#121315', rgb: '#f8fafc' }],
    ['HYTE Y60', 'Caja de tres cristales con la gráfica en vertical.', 3, 0, 'pc', { case: '#e2223b', glass: '#131620', rgb: '#f8fafc', pano: true }, 150, 235],
    ['HYTE Y70 Touch', 'Con pantalla táctil integrada en el lateral.', 3, 0, 'pc', { case: '#f1f2f4', glass: '#121621', rgb: '#c084fc', pano: true }, 160, 245],
    ['Caja PC rosa con cristal', 'Para el setup rosa completo.', 1, 0, 'pc', { case: '#f9a8d4', glass: '#2a1a24', rgb: '#f472b6' }, 125, 225],
    ['Fractal Design North', 'Frontal de madera auténtica: elegante y silenciosa.', 3, 0, 'pc', { case: '#2b2c2f', rgb: '#fbbf24' }, 130, 230],
  ]);

  /* ---------------------------------- PORTÁTILES ---------------------------------- */
  const lap = (color, s1, s2, rgb) => ({ color, screen: [s1, s2], rgb });
  C('portatiles', [
    ['Lenovo LOQ 15', 'Portátil gaming con muy buena relación calidad-precio.', 2, 'c', 'laptop', lap('#2a2d36', '#7c3aed', '#06b6d4')],
    ['Lenovo Legion 5', 'Gran pantalla y muy buena refrigeración. Un acierto seguro.', 3, 'p', 'laptop', lap('#3a3d46', '#0ea5e9', '#22c55e', '#60a5fa')],
    ['Lenovo Legion Pro 7i', 'Portátil gaming de gama alta para jugar a todo.', 3, 0, 'laptop', lap('#1d1f25', '#f43f5e', '#f59e0b', RGB), 175, 108],
    ['ASUS TUF Gaming A15', 'Resistente y barato. Muy vendido.', 2, 'p', 'laptop', lap('#3b3e44', '#10b981', '#0ea5e9')],
    ['ASUS TUF Gaming F16', 'Pantalla de 16" con alta tasa de refresco.', 2, 0, 'laptop', lap('#2a2c31', '#f97316', '#ef4444'), 172, 106],
    ['ASUS ROG Strix G16', 'Barra de luz RGB y gran potencia.', 3, 0, 'laptop', lap('#1b1c21', '#8b5cf6', '#ec4899', RGB), 172, 106],
    ['ASUS ROG Zephyrus G14', 'Gaming ligero y elegante para llevar a todas partes.', 3, 0, 'laptop', lap('#c9ccd3', '#06b6d4', '#a855f7'), 150, 95],
    ['ASUS ROG Zephyrus G16', 'Fino, con OLED, para jugar y crear.', 3, 0, 'laptop', lap('#2b2d33', '#0f172a', '#7c3aed'), 170, 104],
    ['MSI Katana 15', 'Gaming barato con teclado rojo.', 2, 0, 'laptop', lap('#1c1d22', '#ef4444', '#f59e0b', '#ef4444')],
    ['MSI Cyborg 15', 'Diseño translúcido futurista.', 2, 0, 'laptop', lap('#24262c', '#22d3ee', '#3b82f6')],
    ['MSI Thin GF63', 'De los portátiles gaming más baratos.', 1, 0, 'laptop', lap('#202227', '#60a5fa', '#a78bfa', '#ef4444')],
    ['MSI Raider 18', 'Bestia de 18" con barra de luz frontal.', 3, 0, 'laptop', lap('#141518', '#a855f7', '#22d3ee', RGB), 190, 116],
    ['HP Victus 15', 'Portátil gaming económico y fiable.', 2, 'c', 'laptop', lap('#2c2f36', '#0ea5e9', '#14b8a6')],
    ['HP Victus 16', 'Más pantalla por poco más dinero.', 2, 0, 'laptop', lap('#d8dade', '#3b82f6', '#06b6d4'), 172, 106],
    ['HP OMEN Transcend 14', 'Gaming ultrafino con pantalla OLED.', 3, 0, 'laptop', lap('#f1f2f4', '#0f172a', '#ec4899'), 150, 94],
    ['Acer Nitro V 15', 'Uno de los portátiles gaming más vendidos por precio.', 1, 'p', 'laptop', lap('#1d1e22', '#ef4444', '#7c3aed', '#ef4444')],
    ['Acer Predator Helios Neo 16', 'Gama media-alta con mucha potencia.', 3, 0, 'laptop', lap('#1a1c21', '#22d3ee', '#0ea5e9', '#22d3ee'), 172, 106],
    ['Acer Predator Helios 18', 'Pantalla enorme para jugar como en sobremesa.', 3, 0, 'laptop', lap('#141518', '#06b6d4', '#8b5cf6', RGB), 190, 116],
    ['Gigabyte G5', 'Barato con gráfica RTX para empezar.', 1, 0, 'laptop', lap('#1c1d21', '#f59e0b', '#ef4444')],
    ['Gigabyte AORUS 16X', 'Gaming con estilo serio y mucha potencia.', 3, 0, 'laptop', lap('#3a3d44', '#f97316', '#22d3ee'), 172, 106],
    ['Razer Blade 16', 'El portátil gaming más premium, de aluminio.', 3, 0, 'laptop', lap('#111214', '#22c55e', '#0ea5e9', '#44d62c'), 170, 104],
    ['Razer Blade 14', 'Compacto, potente y muy bien construido.', 3, 0, 'laptop', lap('#121315', '#44d62c', '#0f172a', '#44d62c'), 150, 94],
    ['Alienware 16 Aurora', 'Diseño Alienware con gran refrigeración.', 3, 0, 'laptop', lap('#2b2e35', '#06b6d4', '#7c3aed', '#22d3ee'), 172, 106],
    ['Alienware 18 Area-51', 'El tope de gama de Alienware.', 3, 0, 'laptop', lap('#1a1f2b', '#22d3ee', '#a855f7', RGB), 190, 116],
    ['Dell G15', 'Robusto y con buena refrigeración por buen precio.', 2, 0, 'laptop', lap('#2b2d33', '#0ea5e9', '#f59e0b')],
    ['MacBook Air M4', 'Ligero, silencioso y con batería para todo el día.', 3, 'p', 'laptop', lap('#d9dce1', '#60a5fa', '#c084fc'), 155, 96],
    ['MacBook Pro 14" M5', 'Para crear contenido, editar vídeo y programar.', 3, 0, 'laptop', lap('#2f3136', '#0f172a', '#f97316'), 155, 98],
    ['Lenovo IdeaPad Slim 3', 'Para estudiar y navegar. Barato y ligero.', 1, 0, 'laptop', lap('#a6acb6', '#38bdf8', '#e0f2fe')],
    ['ASUS Vivobook 15', 'Portátil básico muy vendido para clase.', 1, 0, 'laptop', lap('#c8ccd3', '#7dd3fc', '#a5b4fc')],
    ['MEDION ERAZER Crawler', 'Portátil gaming asequible con buena gráfica.', 2, 0, 'laptop', lap('#1b1c20', '#f97316', '#ef4444', '#f97316')],
  ]);

  /* ---------------------------------- CONSOLAS ---------------------------------- */
  C('consolas', [
    ['PlayStation 5 Slim', 'La consola más vendida. Ponla en vertical junto al monitor.', 3, 'p', 'ps5', {}],
    ['PlayStation 5 Pro', 'La PS5 más potente, con mejores gráficos y FPS.', 3, 0, 'ps5', { pro: true }, 66, 158],
    ['PlayStation 5 Slim Digital', 'Sin lector de discos y algo más barata.', 3, 0, 'ps5', {}, 60, 146],
    ['Nintendo Switch 2', 'En su base, lista para jugar en la tele o el monitor.', 3, 'p', 'switch2', {}],
    ['Nintendo Switch OLED', 'Pantalla OLED preciosa y muchísimos juegos.', 3, 0, 'switch2', { left: '#ef4444', right: '#3b82f6', lite: true }, 112, 68],
    ['Nintendo Switch Lite', 'La Switch portátil más barata.', 2, 0, 'handheld', { color: '#2dd4bf', screen: ['#f43f5e', '#fbbf24'] }, 96, 44],
    ['Xbox Series X', 'Torre compacta y potente con Game Pass.', 3, 0, 'xbox', {}],
    ['Xbox Series S', 'La consola más barata de esta generación.', 2, 'c', 'xbox', { white: true }, 58, 120],
    ['Steam Deck OLED', 'Tu biblioteca de Steam en una portátil.', 3, 'p', 'handheld', { color: '#1d1f24', screen: ['#1e3a8a', '#06b6d4'] }],
    ['ASUS ROG Xbox Ally X', 'Portátil Windows con experiencia Xbox.', 3, 0, 'handheld', { color: '#1a1b1f', screen: ['#16a34a', '#0f172a'], rgb: '#22c55e' }],
    ['ASUS ROG Xbox Ally', 'Versión más asequible de la portátil Xbox.', 3, 0, 'handheld', { color: '#eceef2', screen: ['#22c55e', '#0ea5e9'], rgb: '#a3e635' }],
    ['ASUS ROG Ally X', 'Portátil PC potente con mucha batería.', 3, 0, 'handheld', { color: '#1b1c21', screen: ['#7c3aed', '#ec4899'], rgb: RGB }],
    ['Lenovo Legion Go 2', 'Pantalla grande y mandos desmontables.', 3, 0, 'handheld', { color: '#2a2c33', screen: ['#0ea5e9', '#a855f7'] }, 125, 52],
    ['Meta Quest 3', 'Realidad virtual y mixta de alta calidad.', 3, 0, 'vr', { color: '#eceef2' }],
    ['Meta Quest 3S', 'La forma más barata de entrar en la realidad virtual.', 2, 'p', 'vr', { color: '#f1f2f4' }, 76, 50],
    ['PlayStation VR2', 'Realidad virtual para PS5 y PC.', 3, 0, 'vr', { color: '#f3f4f6' }, 84, 54],
    ['PlayStation Portal', 'Juega a tu PS5 desde cualquier parte de casa.', 3, 0, 'handheld', { color: '#f3f4f6', screen: ['#1d4ed8', '#0ea5e9'] }, 120, 50],
    ['Mando DualSense', 'El mando de PS5 con gatillos adaptativos.', 2, 'p', 'controller', { color: '#f1f2f4', light: '#3b82f6', mono: true }],
    ['DualSense Edge', 'El mando pro de PS5 con palancas cambiables.', 3, 0, 'controller', { color: '#eceef1', light: '#3b82f6', mono: true }],
    ['Mando inalámbrico Xbox', 'El mando más compatible con PC.', 2, 'c', 'controller', { color: '#1f2126' }],
    ['Mando Xbox Elite Series 2', 'Mando premium con levas traseras.', 3, 0, 'controller', { color: '#141518' }],
    ['Mando Pro de Nintendo Switch 2', 'El mando cómodo para sesiones largas en Switch.', 2, 0, 'controller', { color: '#24262c', mono: true }],
    ['8BitDo Ultimate 2C', 'Mando barato con joysticks Hall Effect (sin drift).', 1, 'c', 'controller', { color: '#eceef2' }, 58, 25],
    ['8BitDo Ultimate 2 Bluetooth', 'Con base de carga y luz RGB en los sticks.', 2, 0, 'controller', { color: '#1d1e23', light: '#a855f7' }],
    ['GameSir G7 SE', 'Mando con cable para Xbox y PC, sin drift.', 1, 0, 'controller', { color: '#16171a' }],
    ['GameSir Nova Lite', 'Mando inalámbrico multiplataforma muy barato.', 1, 'p', 'controller', { color: '#a5f3fc', light: '#22d3ee' }],
    ['Nacon Revolution 5 Pro', 'Mando pro para PS5 y PC con sticks Hall Effect.', 3, 0, 'controller', { color: '#1b1c20', light: '#ef4444' }],
    ['Razer Wolverine V3 Pro', 'Mando de eSports con botones extra.', 3, 0, 'controller', { color: '#121315', light: '#44d62c' }],
    ['Anbernic RG35XX', 'Consola retro portátil para clásicos.', 1, 0, 'handheld', { color: '#7c3aed', screen: ['#f59e0b', '#ef4444'] }, 70, 50],
    ['Base de carga para dos DualSense', 'Carga tus dos mandos a la vez.', 1, 0, 'box', { color: '#f1f2f4', light: '#3b82f6' }, 80, 22],
  ]);

  /* ---------------------------------- MONITORES ---------------------------------- */
  const mon = (s1, s2, extra = {}) => Object.assign({ screen: [s1, s2] }, extra);
  C('monitores', [
    ['AOC Q27G4XF 27" QHD 180 Hz', 'El monitor 27" calidad-precio más recomendado de 2026.', 2, 'c', 'monitor', mon('#f43f5e', '#f59e0b', { rgb: '#e11d48', scene: 'game' })],
    ['LG UltraGear 27GS75Q 200 Hz', 'IPS 1440p a 200 Hz con HDR400. Muy completo.', 2, 'p', 'monitor', mon('#7c3aed', '#06b6d4', { scene: 'landscape' })],
    ['AOC 24G4X 24" 180 Hz', 'Monitor gaming barato y rápido para empezar.', 1, 'p', 'monitor', mon('#0ea5e9', '#6366f1', { rgb: '#e11d48', scene: 'game' }), 205, 160],
    ['Samsung Odyssey G5 34" curvo', 'Ultrapanorámico 21:9 curvo para máxima inmersión.', 2, 0, 'monitor', mon('#0ea5e9', '#22c55e', { curved: true, scene: 'landscape' }), 320, 170],
    ['ASUS ROG Strix OLED XG27AQDMG', 'Pantalla OLED: negros perfectos y colores brutales.', 3, 0, 'monitor', mon('#020617', '#7c3aed', { thin: true, rgb: '#ff2d55', scene: 'game' }), 235, 172],
    ['Monitor gaming 27" blanco', 'Marco fino y peana redonda, perfecto para setups claros.', 2, 0, 'monitor', mon('#fbcfe8', '#a5b4fc', { frame: '#f1f2f4', stand: '#e5e7eb', base: 'round', scene: 'desktop' })],
    ['MSI G274QPF E2', 'QHD 180 Hz con muy buenos colores por poco dinero.', 2, 'c', 'monitor', mon('#ef4444', '#7c3aed', { scene: 'game' })],
    ['MSI MAG 274QRF QD E2', 'Quantum Dot: colores muy vivos en 1440p.', 2, 0, 'monitor', mon('#22d3ee', '#a855f7', { scene: 'landscape' })],
    ['Samsung Odyssey G5 27"', 'El G5 plano de 27" con 180 Hz.', 2, 0, 'monitor', mon('#0ea5e9', '#1e3a8a', { scene: 'game' })],
    ['Samsung Odyssey OLED G6', 'OLED a 500 Hz para competitivo.', 3, 0, 'monitor', mon('#020617', '#06b6d4', { thin: true, frame: '#2a2c31', stand: '#c0c4cc', scene: 'game' })],
    ['Samsung Odyssey OLED G9 49"', 'Súper ultrapanorámico: como dos monitores en uno.', 3, 0, 'monitor', mon('#0f172a', '#7c3aed', { curved: true, thin: true, frame: '#e5e7eb', stand: '#d1d5db', scene: 'landscape' }), 430, 165],
    ['LG UltraGear 27GR95QE OLED', 'OLED de 240 Hz con respuesta instantánea.', 3, 0, 'monitor', mon('#0b1020', '#f43f5e', { thin: true, scene: 'game' })],
    ['LG UltraGear 32GS95UE OLED', '32" 4K OLED con modo dual 480 Hz.', 3, 0, 'monitor', mon('#020617', '#22c55e', { thin: true, scene: 'landscape' }), 275, 195],
    ['Gigabyte GS27Q', 'Monitor QHD barato con buena fluidez.', 1, 0, 'monitor', mon('#f97316', '#7c3aed', { scene: 'game' })],
    ['Gigabyte M27Q X', 'QHD a 240 Hz con KVM integrado.', 2, 0, 'monitor', mon('#14b8a6', '#6366f1', { scene: 'code' })],
    ['BenQ MOBIUZ EX2710Q', 'Gran sonido integrado y colores muy cuidados.', 2, 0, 'monitor', mon('#f59e0b', '#ef4444', { frame: '#1d1e22', stand: '#d97706', scene: 'landscape' })],
    ['BenQ ZOWIE XL2546X', 'El monitor de los torneos de eSports.', 3, 0, 'monitor', mon('#ef4444', '#111827', { frame: '#191a1e', scene: 'game' }), 215, 170],
    ['ASUS TUF Gaming VG27AQ3A', 'IPS 1440p 180 Hz fiable y asequible.', 2, 0, 'monitor', mon('#06b6d4', '#7c3aed', { scene: 'game' })],
    ['ASUS ROG Swift PG27AQDP', 'OLED 1440p a 480 Hz: lo más rápido del mercado.', 3, 0, 'monitor', mon('#0b1020', '#ec4899', { thin: true, rgb: '#ff2d55', scene: 'game' })],
    ['Alienware AW2725DF', 'OLED QD de 360 Hz con diseño Alienware.', 3, 0, 'monitor', mon('#020617', '#22d3ee', { thin: true, frame: '#e7e9ed', stand: '#e5e7eb', scene: 'game' })],
    ['Alienware AW3425DW', 'Ultrapanorámico curvo QD-OLED de 34".', 3, 0, 'monitor', mon('#0b1020', '#0ea5e9', { curved: true, thin: true, scene: 'landscape' }), 320, 170],
    ['Dell 27 Plus S2725DS', 'Monitor QHD elegante para estudiar y jugar.', 2, 0, 'monitor', mon('#93c5fd', '#c4b5fd', { frame: '#e7e9ed', stand: '#e5e7eb', base: 'round', scene: 'desktop' })],
    ['Xiaomi Gaming Monitor G27i', 'IPS 165 Hz muy barato. De los más vendidos.', 1, 'p', 'monitor', mon('#f97316', '#0ea5e9', { scene: 'game' }), 225, 170],
    ['Xiaomi Curved Gaming Monitor G34WQi', 'Ultrapanorámico curvo a precio de 27".', 2, 'c', 'monitor', mon('#22c55e', '#06b6d4', { curved: true, scene: 'landscape' }), 315, 168],
    ['Philips Evnia 34" curvo', 'Curvo envolvente con Ambiglow trasero.', 2, 0, 'monitor', mon('#7c3aed', '#f43f5e', { curved: true, rgb: '#a855f7', scene: 'game' }), 315, 168],
    ['KOORUI 24E3 24" 165 Hz', 'El monitor gaming más barato que merece la pena.', 1, 'c', 'monitor', mon('#3b82f6', '#22d3ee', { scene: 'desktop' }), 205, 160],
    ['KOORUI 27" QHD 170 Hz', 'QHD barato para dar el salto desde 1080p.', 1, 0, 'monitor', mon('#a855f7', '#ec4899', { scene: 'game' })],
    ['Acer Nitro VG240Y', 'Monitor 24" básico y muy vendido.', 1, 0, 'monitor', mon('#0ea5e9', '#14b8a6', { scene: 'code' }), 205, 160],
    ['Acer Nitro XV272U', 'Calidad-precio en 1440p y 180 Hz.', 2, 0, 'monitor', mon('#ef4444', '#f59e0b', { rgb: '#ef4444', scene: 'game' })],
    ['MSI MAG 345CQR', 'Curvo 34" 1000R para inmersión total.', 2, 0, 'monitor', mon('#22d3ee', '#8b5cf6', { curved: true, scene: 'game' }), 320, 170],
  ]);

  /* ---------------------------------- TECLADOS ---------------------------------- */
  const kb = (base, keys, extra = {}) => Object.assign({ base, keys }, extra);
  C('teclados', [
    ['Redragon K617 Fizz', 'Mecánico 60% súper popular y barato. Rosa, blanco o negro.', 1, 'p', 'keyboard', kb('#f9fafb', '#fbcfe8', { tkl: true, rgb: '#f472b6' }), 115, 20],
    ['AULA F75', 'El teclado viral: sonido thock, inalámbrico y muy barato para lo que es.', 1, 'c', 'keyboard', kb('#d8d2c7', '#efeae0', { accentKeys: '#f97316', tkl: true, knob: true }), 130],
    ['Logitech G213 Prodigy', 'Membrana con RGB, resistente a líquidos. De los más vendidos.', 1, 0, 'keyboard', kb('#16181d', '#24272e', { rgb: RGB })],
    ['HyperX Alloy Origins Core', 'TKL mecánico de aluminio, robusto y con buenos switches.', 2, 0, 'keyboard', kb('#1b1d22', '#2a2e38', { tkl: true, rgb: RGB }), 145, 23],
    ['Keychron K2', 'Inalámbrico, 75%, para jugar y trabajar. Gran clásico.', 2, 0, 'keyboard', kb('#3a3d45', '#5a5e68', { accentKeys: '#f97316', tkl: true }), 135, 23],
    ['Razer BlackWidow V4', 'Gama alta con rueda multimedia y RGB espectacular.', 3, 0, 'keyboard', kb('#101114', '#202228', { rgb: RGB, knob: true }), 190, 25],
    ['Keychron V1 Max', 'Mecánico 75% con rueda, inalámbrico y personalizable.', 2, 'c', 'keyboard', kb('#2b2d33', '#d6d3cd', { accentKeys: '#ef4444', tkl: true, knob: true }), 132, 23],
    ['Keychron Q1 Max', 'Chasis de aluminio pesado y sonido premium.', 3, 0, 'keyboard', kb('#3b3f4a', '#e5e7eb', { accentKeys: '#3b82f6', tkl: true, knob: true }), 135, 25],
    ['Keychron K8 Pro', 'TKL inalámbrico con switches intercambiables.', 2, 0, 'keyboard', kb('#2c2e34', '#4b4f59', { tkl: true, rgb: '#fef3c7' }), 145, 23],
    ['Wooting 80HE', 'Teclado magnético: el favorito de los pros.', 3, 'p', 'keyboard', kb('#17181c', '#2a2c32', { tkl: true, rgb: RGB }), 140, 23],
    ['Wooting 60HE+', 'Compacto con switches Hall Effect regulables.', 3, 0, 'keyboard', kb('#121316', '#25272d', { tkl: true, rgb: RGB }), 112, 21],
    ['Razer Huntsman V3 Pro TKL', 'Switches ópticos analógicos para competitivo.', 3, 0, 'keyboard', kb('#111214', '#1e2025', { tkl: true, rgb: RGB }), 145, 23],
    ['Razer Huntsman Mini', 'Formato 60% con switches ópticos.', 2, 0, 'keyboard', kb('#f3f4f6', '#f9fafb', { tkl: true, rgb: '#a5f3fc' }), 112, 21],
    ['Razer BlackWidow V4 75%', 'Formato 75% con hot-swap y RGB.', 3, 0, 'keyboard', kb('#eceef1', '#f9fafb', { tkl: true, rgb: RGB, knob: true }), 132, 23],
    ['Logitech G915 X TKL', 'Ultrafino, inalámbrico y premium.', 3, 0, 'keyboard', kb('#1c1d21', '#26282d', { tkl: true, rgb: RGB }), 150, 18],
    ['Logitech G Pro X TKL', 'TKL para eSports, inalámbrico.', 3, 0, 'keyboard', kb('#f1f2f4', '#f9fafb', { tkl: true, rgb: '#c4b5fd' }), 145, 23],
    ['Logitech G413 SE', 'Mecánico sencillo y barato con luz blanca.', 1, 0, 'keyboard', kb('#1c1d21', '#2b2d33', { rgb: '#f8fafc' })],
    ['Logitech POP Keys', 'Teclado colorido con teclas de emoji.', 2, 0, 'keyboard', kb('#fde68a', '#f9fafb', { accentKeys: '#f472b6', tkl: true }), 140, 23],
    ['Corsair K70 RGB Pro', 'Aluminio, reposamuñecas y RGB por tecla.', 3, 0, 'keyboard', kb('#141518', '#24262c', { rgb: RGB, knob: true }), 190, 25],
    ['Corsair K65 Plus Wireless', '75% inalámbrico con rueda.', 2, 0, 'keyboard', kb('#eceef1', '#f3f4f6', { tkl: true, knob: true, rgb: '#e0e7ff' }), 132, 23],
    ['SteelSeries Apex Pro TKL', 'Switches ajustables OmniPoint.', 3, 0, 'keyboard', kb('#141518', '#23252a', { tkl: true, rgb: RGB }), 145, 23],
    ['SteelSeries Apex 3', 'Membrana silenciosa y resistente al agua.', 1, 0, 'keyboard', kb('#16171b', '#26282d', { rgb: RGB })],
    ['Ducky One 3 Mini', 'Mecánico 60% de gran calidad y colores llamativos.', 2, 0, 'keyboard', kb('#facc15', '#f9fafb', { accentKeys: '#22c55e', tkl: true }), 112, 21],
    ['Redragon K552 Kumara', 'TKL mecánico barato de toda la vida.', 1, 'p', 'keyboard', kb('#16171b', '#26272c', { tkl: true, rgb: '#ef4444' }), 140, 22],
    ['Redragon K530 Draconic', '60% inalámbrico y muy barato.', 1, 0, 'keyboard', kb('#f9fafb', '#f3f4f6', { tkl: true, rgb: RGB }), 112, 20],
    ['Mars Gaming MK220', 'Teclado gaming económico con RGB.', 1, 0, 'keyboard', kb('#141518', '#22242a', { rgb: RGB })],
    ['Akko 3068B', 'Compacto con keycaps bonitos y sonido suave.', 2, 0, 'keyboard', kb('#e8e1d4', '#f7f3ea', { accentKeys: '#60a5fa', tkl: true }), 118, 21],
    ['EPOMAKER TH80 Pro', 'Inalámbrico 75% con pantalla y gran sonido.', 2, 0, 'keyboard', kb('#c7d2fe', '#eef2ff', { accentKeys: '#818cf8', tkl: true, knob: true }), 132, 23],
    ['Royal Kludge RK61', '60% inalámbrico baratísimo.', 1, 0, 'keyboard', kb('#f3f4f6', '#ffffff', { tkl: true, rgb: '#93c5fd' }), 112, 20],
    ['Teclado mecánico rosa 65%', 'Rosa pastel con luz para setups kawaii.', 1, 0, 'keyboard', kb('#f9a8d4', '#fce7f3', { accentKeys: '#a78bfa', tkl: true, rgb: '#f472b6' }), 120, 21],
  ]);

  /* ---------------------------------- RATONES ---------------------------------- */
  C('ratones', [
    ['Logitech G305 Lightspeed', 'Inalámbrico, ligero y con batería eterna. El calidad-precio de 2026.', 1, 'c', 'mouse', { color: '#1a1c22' }],
    ['Logitech G502 HERO', 'El ratón gaming más famoso: 11 botones y pesos ajustables.', 1, 'p', 'mouse', { color: '#17191e', rgb: '#38bdf8' }, 34, 17],
    ['Logitech G203 Lightsync', 'Barato, fiable y con RGB. Perfecto para empezar.', 1, 'p', 'mouse', { color: '#f1f2f4', rgb: RGB }, 29, 15],
    ['Attack Shark R1', 'Ultraligero e inalámbrico por muy poco dinero. Viral.', 1, 0, 'mouse', { color: '#e8e9ec', holes: true }, 29, 14],
    ['Logitech G Pro X Superlight 2', 'El favorito de los profesionales de eSports.', 3, 'p', 'mouse', { color: '#ff3d8b' }, 30, 14],
    ['Logitech MX Master 3S', 'El mejor ratón para estudiar y trabajar.', 3, 0, 'mouse', { color: '#3a3f4b' }, 34, 18],
    ['Razer DeathAdder V3 HyperSpeed', 'Forma ergonómica clásica, inalámbrico y ligero.', 2, 'c', 'mouse', { color: '#141518' }, 31, 15],
    ['Razer DeathAdder V3 Pro', 'Ergonómico de gama alta para eSports.', 3, 0, 'mouse', { color: '#f3f4f6' }, 31, 15],
    ['Razer Basilisk V3', 'Rueda inteligente y RGB en todo el cuerpo.', 2, 0, 'mouse', { color: '#141518', rgb: RGB }, 32, 16],
    ['Razer Viper V3 Pro', 'Simétrico y ultraligero para shooters.', 3, 0, 'mouse', { color: '#121315' }, 30, 14],
    ['Razer Cobra', 'Pequeño, barato y con RGB.', 1, 0, 'mouse', { color: '#16171a', rgb: RGB }, 28, 14],
    ['Logitech G502 X Plus', 'El G502 renovado, inalámbrico y con RGB.', 3, 0, 'mouse', { color: '#f1f2f4', rgb: RGB }, 34, 17],
    ['Logitech G703 Lightspeed', 'Inalámbrico cómodo con carga inalámbrica.', 2, 0, 'mouse', { color: '#1a1b1f', rgb: '#38bdf8' }, 31, 16],
    ['SteelSeries Rival 3', 'Sensor muy preciso por poco dinero.', 1, 0, 'mouse', { color: '#16171b', rgb: RGB }, 29, 15],
    ['SteelSeries Aerox 3 Wireless', 'Carcasa perforada ultraligera.', 2, 0, 'mouse', { color: '#eceef1', holes: true, rgb: RGB }, 29, 14],
    ['Corsair Harpoon RGB Wireless', 'Inalámbrico barato de Corsair.', 1, 0, 'mouse', { color: '#141518', rgb: '#f59e0b' }, 29, 15],
    ['Glorious Model O 2', 'El ratón de panal más famoso.', 2, 0, 'mouse', { color: '#f3f4f6', holes: true, rgb: RGB }, 30, 15],
    ['Glorious Model D 2', 'Versión ergonómica del Model O.', 2, 0, 'mouse', { color: '#141518', holes: true, rgb: RGB }, 31, 16],
    ['ZOWIE EC2-CW', 'Ergonómico sin software, para competitivo.', 3, 0, 'mouse', { color: '#16171a' }, 31, 16],
    ['Pulsar X2 V2', 'Simétrico ligero muy querido por los pros.', 3, 0, 'mouse', { color: '#f472b6' }, 29, 14],
    ['Lamzu Maya', 'Ultraligero con colores muy bonitos.', 3, 0, 'mouse', { color: '#a5b4fc' }, 29, 14],
    ['Endgame Gear OP1 8k', 'Pequeño y rapidísimo para claw grip.', 2, 0, 'mouse', { color: '#16171a' }, 28, 14],
    ['VXE R1', 'Inalámbrico de 50 gramos por muy poco.', 1, 'c', 'mouse', { color: '#22d3ee' }, 29, 14],
    ['HyperX Pulsefire Haste 2', 'Ligero con carcasa de panal.', 2, 0, 'mouse', { color: '#eceef1', holes: true, rgb: '#ef4444' }, 29, 14],
    ['Turtle Beach Burst II Air', 'Solo 47 gramos e inalámbrico.', 2, 0, 'mouse', { color: '#f3f4f6', holes: true }, 29, 14],
    ['Logitech Lift', 'Ratón vertical: adiós al dolor de muñeca.', 2, 0, 'mouse', { color: '#f9a8d4' }, 26, 20],
    ['Logitech MX Anywhere 3S', 'Pequeño para llevar en la mochila.', 2, 0, 'mouse', { color: '#9ca3af' }, 27, 13],
    ['Logitech G Pro Wireless', 'Clásico inalámbrico de eSports.', 2, 0, 'mouse', { color: '#141518', rgb: '#22d3ee' }, 30, 15],
    ['Mars Gaming MMW3', 'Inalámbrico gaming baratísimo.', 1, 0, 'mouse', { color: '#141518', rgb: RGB }, 30, 15],
    ['Ratón gaming rosa inalámbrico', 'Para el setup rosa completo.', 1, 0, 'mouse', { color: '#f9a8d4', rgb: '#f472b6' }, 29, 15],
  ]);

  /* ---------------------------------- AUDIO ---------------------------------- */
  C('audio', [
    ['HyperX Cloud III', 'Cómodos durante horas y con muy buen sonido.', 2, 'p', 'headset', { color: '#1b1d24', accent: '#e11d48', mic: true }],
    ['Logitech G435 inalámbricos', 'Ligeros, inalámbricos y en colores. Muy baratos.', 1, 'c', 'headset', { color: '#eceef2', accent: '#a78bfa' }],
    ['Razer BlackShark V2 X', 'Los baratos que más se recomiendan para shooters.', 1, 'p', 'headset', { color: '#15171c', accent: '#44d62c', mic: true }],
    ['Logitech G Pro X 2 Lightspeed', 'De los mejores inalámbricos del mercado.', 3, 0, 'headset', { color: '#22242a', rgb: RGB }],
    ['HyperX Cloud III Wireless', 'La versión inalámbrica con 120 h de batería.', 2, 0, 'headset', { color: '#1b1d24', accent: '#ef4444', mic: true }],
    ['HyperX Cloud Stinger 2', 'Auriculares gaming muy baratos y ligeros.', 1, 0, 'headset', { color: '#18191d', accent: '#9ca3af', mic: true }],
    ['HyperX Cloud Alpha', 'Sonido potente y almohadillas de espuma viscoelástica.', 2, 0, 'headset', { color: '#141518', accent: '#dc2626', mic: true }],
    ['Razer BlackShark V2 Pro', 'Inalámbricos de eSports con gran micro.', 3, 0, 'headset', { color: '#f1f2f4', accent: '#44d62c', mic: true }],
    ['Razer Kraken V4', 'RGB en las orejeras y sonido envolvente.', 3, 0, 'headset', { color: '#121316', rgb: RGB }],
    ['Razer Barracuda X', 'Para jugar y para la calle, inalámbricos.', 2, 0, 'headset', { color: '#f9a8d4', accent: '#f472b6' }],
    ['SteelSeries Arctis Nova 7', 'Inalámbricos con conexión dual, muy completos.', 3, 'p', 'headset', { color: '#1a1b1f', accent: '#f97316' }],
    ['SteelSeries Arctis Nova Pro Wireless', 'Cancelación de ruido y dos baterías intercambiables.', 3, 0, 'headset', { color: '#141518', accent: '#e5e7eb' }],
    ['SteelSeries Arctis Nova 1', 'Ligeros, cómodos y baratos.', 1, 0, 'headset', { color: '#f1f2f4', accent: '#9ca3af', mic: true }],
    ['Corsair HS80 RGB Wireless', 'Sonido Dolby Atmos y luces RGB.', 3, 0, 'headset', { color: '#18191d', rgb: RGB, mic: true }],
    ['Corsair Virtuoso RGB Wireless', 'Aluminio y espuma premium.', 3, 0, 'headset', { color: '#d1d5db', accent: '#f59e0b', mic: true }],
    ['Logitech G733 Lightspeed', 'Inalámbricos ligeros en colores pastel.', 2, 0, 'headset', { color: '#bfdbfe', rgb: RGB }],
    ['Sony INZONE H9', 'Cancelación de ruido y sonido espacial para PS5.', 3, 0, 'headset', { color: '#f3f4f6', accent: '#1f2937' }],
    ['Sony INZONE H5', 'Ligeros y con micro de IA.', 2, 0, 'headset', { color: '#f1f2f4', accent: '#111827', mic: true }],
    ['Turtle Beach Stealth 600 Gen 3', 'Inalámbricos baratos para consola.', 2, 0, 'headset', { color: '#141518', accent: '#22c55e', mic: true }],
    ['Audeze Maxwell', 'Audio planar magnético de audiófilo.', 3, 0, 'headset', { color: '#121316', accent: '#9ca3af' }],
    ['Creative Pebble V3', 'Los altavoces baratos más vendidos para el escritorio.', 1, 'p', 'pebble', { color: '#1b1d22' }],
    ['Creative Pebble X', 'Pebble más grandes con luz RGB.', 2, 0, 'pebble', { color: '#f1f2f4', rgb: RGB }, 52, 52],
    ['Edifier R1280DB', 'Altavoces de madera con Bluetooth y sonido muy cálido.', 2, 'c', 'speaker', { color: '#8b5a2b' }],
    ['Edifier MR4', 'Monitores de estudio por muy poco dinero.', 2, 0, 'speaker', { color: '#1a1b1f', front: '#141518' }, 50, 86],
    ['Edifier QR30', 'Altavoces con anillo RGB: espectaculares de noche.', 2, 0, 'speaker', { color: '#141518', rgb: '#a855f7' }, 50, 86],
    ['Edifier R1100', 'Clásicos de madera para escritorio.', 1, 0, 'speaker', { color: '#6b4226' }, 52, 88],
    ['Logitech G560', 'Altavoces gaming que se sincronizan con la pantalla.', 3, 0, 'speaker', { color: '#141518', rgb: RGB }, 56, 70],
    ['Razer Nommo V2', 'Altavoces con subwoofer y luz trasera Chroma.', 3, 0, 'speaker', { color: '#141518', rgb: '#44d62c' }, 48, 100],
    ['Creative Sound Blaster Katana V2', 'Barra de sonido gaming con subwoofer.', 3, 0, 'soundbar', { color: '#141518', rgb: RGB }],
    ['Razer Leviathan V2 X', 'Barra de sonido compacta con RGB.', 2, 0, 'soundbar', { color: '#16171a', rgb: RGB }, 220, 24],
  ]);

  /* ---------------------------------- STREAMING ---------------------------------- */
  C('streaming', [
    ['HyperX QuadCast S', 'El micro de streamer por excelencia, con luz RGB.', 2, 'p', 'tubemic', { glow: RGB }],
    ['FIFINE AmpliGame AM8', 'Micro USB/XLR barato que suena muy por encima de su precio.', 1, 'c', 'mic', { color: '#1a1c22', rgb: '#ff2d55' }],
    ['RØDE PodMic USB', 'Calidad de estudio para podcast y stream.', 3, 0, 'mic', { color: '#2a2c33' }],
    ['HyperX QuadCast 2 S', 'El nuevo QuadCast con más luces y mejor sonido.', 3, 0, 'tubemic', { glow: '#ff2d55' }],
    ['HyperX SoloCast', 'Micro USB pequeño y barato.', 1, 'p', 'tubemic', { glow: '#1f2937' }, 50, 110],
    ['Elgato Wave:3', 'Micro con protección anti-saturación.', 3, 0, 'tubemic', { glow: '#334155' }],
    ['Shure MV7+', 'Micro dinámico profesional con luz LED.', 3, 0, 'mic', { color: '#141518', rgb: '#38bdf8' }],
    ['Logitech G Yeti GX', 'Dinámico con RGB pensado para gaming.', 3, 0, 'mic', { color: '#141518', rgb: RGB }],
    ['Logitech G Yeti Orb', 'Micro condensador compacto con RGB.', 2, 0, 'tubemic', { glow: RGB }, 56, 115],
    ['Blue Yeti', 'El micro USB más vendido de la historia.', 2, 0, 'tubemic', { glow: '#9ca3af' }, 64, 135],
    ['Razer Seiren V3 Mini', 'Micro pequeño con toque para silenciar.', 1, 0, 'tubemic', { glow: '#44d62c' }, 50, 110],
    ['FIFINE K669B', 'El micro barato que todo el mundo recomienda.', 1, 0, 'tubemic', { glow: '#1f2937' }, 54, 115],
    ['FIFINE AmpliGame A8', 'Micro RGB baratísimo con botón de silencio.', 1, 0, 'tubemic', { glow: RGB }, 56, 120],
    ['MAONO PD200X', 'Dinámico USB/XLR con muy buena relación calidad-precio.', 2, 0, 'mic', { color: '#141518', rgb: '#f97316' }],
    ['Logitech C920 HD Pro', 'La webcam más usada del mundo.', 2, 'p', 'webcam', { color: '#1b1d24' }],
    ['Logitech C922 Pro Stream', 'Webcam pensada para streamers a 60 fps.', 2, 0, 'webcam', { color: '#16171b', light: true }],
    ['Logitech Brio 4K', 'Webcam 4K con HDR.', 3, 0, 'webcam', { color: '#141518', light: true }, 60, 22],
    ['Razer Kiyo Pro', 'Sensor grande que ve bien con poca luz.', 3, 0, 'webcam', { color: '#121315' }, 48, 26],
    ['Elgato Facecam MK.2', 'Webcam de streamer con controles pro.', 3, 0, 'webcam', { color: '#141518', light: true }, 56, 24],
    ['Insta360 Link 2', 'Webcam 4K con IA que te sigue.', 3, 0, 'webcam', { color: '#1f2126' }, 40, 30],
    ['Elgato Stream Deck MK.2', '15 botones para controlar tu stream con un toque.', 3, 'p', 'streamdeck', {}],
    ['Elgato Stream Deck Mini', 'Seis botones para lo básico.', 2, 0, 'streamdeck', { keys: 6 }, 48, 36],
    ['Elgato Stream Deck XL', '32 botones para streamers avanzados.', 3, 0, 'streamdeck', { keys: 32 }, 100, 44],
    ['Elgato Key Light Air', 'Luz de estudio para salir bien en cámara.', 3, 0, 'keylight', {}],
    ['Elgato Key Light', 'Panel LED grande para iluminar la cara.', 3, 0, 'keylight', {}, 130, 280],
    ['Aro de luz LED con trípode', 'La luz de los vídeos de TikTok. Barata y útil.', 1, 'c', 'ringlight', {}],
    ['NEEWER aro de luz 18"', 'Aro grande de luz profesional.', 2, 0, 'ringlight', {}, 110, 250],
    ['Elgato HD60 X', 'Capturadora para grabar la consola en 4K.', 3, 0, 'capture', { label: 'HD60 X', light: '#e5e7eb' }],
    ['Elgato 4K X', 'Captura 4K a 144 Hz para PS5 y Xbox.', 3, 0, 'capture', { label: '4K X', light: '#60a5fa' }],
    ['AVerMedia Live Gamer Mini', 'Capturadora barata para empezar en Twitch.', 1, 0, 'capture', { label: 'AVerMedia', light: '#ef4444' }, 56, 16],
  ]);

  /* ---------------------------------- ILUMINACIÓN ---------------------------------- */
  C('iluminacion', [
    ['Govee tira LED RGBIC', 'Varios colores a la vez, app y modo música. La más vendida.', 1, 'p', 'ledstrip', { color: RGB }],
    ['Govee Neon Rope Light', 'Tubo de neón flexible para dibujar formas en la pared o la mesa.', 2, 0, 'ledstrip', { color: '#a855f7', thick: true }, 560, 16],
    ['Govee lámpara de pie RGBIC', 'La lámpara de esquina que sale en todos los setups.', 2, 'p', 'floorlamp', { color: RGB }],
    ['Lámpara de pie LED rosa', 'Versión barata para dar luz ambiente.', 1, 0, 'floorlamp', { color: '#f472b6' }, 60, 320],
    ['Govee Glide Hexa paneles', 'Hexágonos de luz modulares para la pared.', 2, 'c', 'hexpanels', { colors: ['#8b5cf6', '#22d3ee', '#ec4899', '#3b82f6', '#a855f7'] }],
    ['Nanoleaf Shapes Hexagons', 'Los paneles de luz premium, táctiles y con ritmo musical.', 3, 0, 'hexpanels', { colors: ['#f97316', '#f43f5e', '#eab308', '#fb7185', '#f59e0b'] }],
    ['BenQ ScreenBar Halo', 'La mejor lámpara de monitor: ilumina sin reflejos.', 3, 0, 'lightbar', { light: '#fff4d6', back: '#fde68a' }],
    ['Quntis lámpara de monitor', 'Alternativa barata a la BenQ.', 1, 'c', 'lightbar', { light: '#fff8e7' }, 145],
    ['Xiaomi Mi Computer Monitor Light Bar', 'Barra de luz minimalista para el monitor.', 2, 0, 'lightbar', { light: '#fffaf0' }],
    ['Letrero neón LED "GG"', 'Neón para la pared, con USB.', 1, 0, 'neon', { text: 'GG', color: '#ff2fd1' }],
    ['Letrero neón LED "Game on"', 'Luz neón azul para la pared.', 1, 0, 'neon', { text: 'Game on', color: '#22d3ee' }, 260],
    ['Letrero neón LED "Player 1"', 'Neón verde estilo arcade.', 1, 0, 'neon', { text: 'Player 1', color: '#4ade80' }, 270],
    ['Neón LED rayo', 'Rayo de neón amarillo, muy gamer.', 1, 0, 'neonshape', { shape: 'rayo', color: '#facc15' }],
    ['Neón LED mando de consola', 'Silueta de mando en neón.', 1, 'p', 'neonshape', { shape: 'mando', color: '#a855f7' }, 150, 100],
    ['Neón LED luna', 'Luna de neón cálida para dormir.', 1, 0, 'neonshape', { shape: 'luna', color: '#fde68a' }],
    ['Neón LED corazón', 'Corazón rosa para el setup kawaii.', 1, 0, 'neonshape', { shape: 'corazon', color: '#f472b6' }, 110, 100],
    ['Nanoleaf Lines', 'Barras de luz en la pared que forman dibujos.', 3, 0, 'lines', { colors: ['#22d3ee', '#a855f7', '#ec4899', '#3b82f6', '#22d3ee'] }],
    ['Govee Glide Triangle', 'Triángulos de luz con efectos de color.', 2, 0, 'triangles', { colors: ['#f43f5e', '#f97316', '#a855f7', '#3b82f6'] }],
    ['Nanoleaf Shapes Triangles', 'Triángulos premium con control por voz.', 3, 0, 'triangles', { colors: ['#22d3ee', '#4ade80', '#a3e635', '#14b8a6'] }],
    ['Govee Glide Wall Light', 'Barras de luz para formar figuras en la pared.', 2, 0, 'lines', { colors: ['#f97316', '#ef4444', '#f59e0b'] }, 290, 140],
    ['Govee Flow Plus barras de luz', 'Dos barras de luz detrás del monitor.', 2, 'p', 'lightbars', { color: RGB }],
    ['Philips Hue Play', 'Barras de luz que se sincronizan con la tele y el PC.', 3, 0, 'lightbars', { color: '#a855f7' }],
    ['Razer Aether barras de luz', 'Barras de luz Chroma para el escritorio.', 3, 0, 'lightbars', { color: '#44d62c' }],
    ['Philips Hue Gradient Lightstrip', 'Tira premium con degradados de color.', 3, 0, 'ledstrip', { color: '#ec4899', thick: true }],
    ['Tira LED azul 10 m', 'Tira barata de un color para empezar.', 1, 0, 'ledstrip', { color: '#3b82f6' }],
    ['Lámpara Luna 3D', 'Luz cálida relajante, muy de regalo.', 1, 0, 'moonlamp', {}],
    ['Lámpara de lava', 'Toque retro que nunca falla.', 1, 0, 'lavalamp', { color: '#f97316' }],
    ['Lámpara de lava azul', 'Versión azul para setups fríos.', 1, 0, 'lavalamp', { color: '#3b82f6' }],
    ['Lámpara de escritorio LED articulada', 'Luz directa para estudiar.', 1, 0, 'desklamp', { color: '#1f2126' }],
    ['Xiaomi Mi LED Desk Lamp 1S', 'Lámpara inteligente blanca y minimalista.', 2, 0, 'desklamp', { color: '#e5e7eb' }],
  ]);

  /* ---------------------------------- DECORACIÓN ---------------------------------- */
  C('decoracion', [
    ['Divoom Pixoo 64', 'Marco de pixel art con reloj y animaciones. Viral en setups.', 2, 'p', 'pixel', {}],
    ['LEGO Botanicals Bonsái', 'Planta que no se muere y que montas tú. Queda genial en la mesa.', 2, 'c', 'bonsai', {}],
    ['LEGO Botanicals ramo de flores', 'Flores de LEGO para dar color al escritorio.', 2, 0, 'flowers', {}],
    ['Planta artificial grande', 'Tipo monstera, sin cuidados.', 1, 0, 'plant', { kind: 'big' }, 130, 240, 'floor'],
    ['Planta pequeña de escritorio', 'Da vida a la mesa.', 1, 0, 'plant', { kind: 'small', pot: '#f4f1ea' }],
    ['Cactus en maceta', 'Mini cactus decorativo.', 1, 0, 'plant', { kind: 'cactus', pot: '#e07a5f' }, 36, 60],
    ['Planta serpiente (Sansevieria)', 'La planta real más fácil de cuidar.', 1, 0, 'plant', { kind: 'snake', pot: '#2b2c31' }, 70, 150, 'floor'],
    ['Planta colgante artificial', 'Hojas que caen: queda genial en estanterías.', 1, 0, 'plant', { kind: 'hanging', pot: '#e8e2d6' }, 90, 170, 'wall'],
    ['Cuadro retro synthwave', 'Lámina enmarcada estilo años 80.', 1, 'p', 'poster', { art: 'sunset' }],
    ['Cuadro planeta y estrellas', 'Lámina espacial con marco negro.', 1, 0, 'poster', { art: 'space' }],
    ['Cuadro de montañas', 'Minimalista, para un setup tranquilo.', 1, 0, 'poster', { art: 'mountains', frame: '#d6b38a' }],
    ['Cuadro ciudad de noche', 'Rascacielos con luces de neón.', 1, 0, 'poster', { art: 'city' }],
    ['Cuadro japonés monte Fuji', 'Estilo japonés con sol rojo.', 1, 0, 'poster', { art: 'japan', frame: '#2b2c31' }],
    ['Cuadro pixel art retro', 'Videojuego clásico en lámina.', 1, 0, 'poster', { art: 'pixel' }],
    ['Cuadro abstracto moderno', 'Formas y colores cálidos.', 1, 0, 'poster', { art: 'abstract', frame: '#e5e7eb' }],
    ['Estantería flotante', 'Para libros, figuras y plantas.', 1, 'c', 'shelf', { items: 'mix' }],
    ['Estantería flotante con figuras', 'Balda para tu colección de figuras.', 1, 0, 'shelf', { items: 'figures', wood: '#2b2c31' }],
    ['Estantería flotante de libros', 'Balda de madera clara con libros.', 1, 0, 'shelf', { items: 'books', wood: '#d4a373' }],
    ['Paneles acústicos', 'Mejoran el sonido al grabar y decoran.', 1, 0, 'acoustic', { colors: ['#2a2d36', '#7c3aed'] }],
    ['Paneles acústicos grises', 'Versión neutra para setups minimalistas.', 1, 0, 'acoustic', { colors: ['#9ca3af', '#d1d5db'] }],
    ['Alfombra redonda gaming', 'Protege el suelo de las ruedas de la silla.', 1, 'p', 'rug', { color: '#1f2230', ring: '#7c3aed' }],
    ['Alfombra beige pelo corto', 'Estilo nórdico.', 1, 0, 'rug', { color: '#d8c7ab', ring: '#efe5d3' }],
    ['Alfombra redonda rosa', 'Suave y esponjosa para un setup rosa.', 1, 0, 'rug', { color: '#f9a8d4', ring: '#fce7f3' }],
    ['Alfombra rectangular gris', 'Lisa, para setups grandes.', 1, 0, 'rug', { color: '#4b5563', rect: true, ring: '#6b7280' }, 620, 90],
    ['Figura robot coleccionable', 'Pequeña figura para la mesa.', 1, 0, 'robot', { color: '#e5e7eb' }],
    ['Figura astronauta', 'Astronauta decorativo para el escritorio.', 1, 0, 'astronaut', {}],
    ['Dinosaurio de escritorio', 'El dinosaurio del juego sin internet.', 1, 0, 'dino', { color: '#4b5563' }],
    ['Reloj despertador LED digital', 'Reloj con números grandes de color.', 1, 0, 'clock', { digits: '#ff3d71' }],
    ['Divoom Times Gate', 'Reloj con cinco pantallas de pixel art.', 2, 0, 'clock', { color: '#1b1c20', digits: '#22d3ee' }, 120, 36],
    ['Ventana', 'No es un producto: añádela para que se parezca a tu habitación.', 0, 0, 'window', {}],
  ]);

  /* ---------------------------------- ACCESORIOS ---------------------------------- */
  C('accesorios', [
    ['Alfombrilla XXL RGB', '80x30 cm con borde iluminado. La mejor calidad-precio.', 1, 'c', 'mousepad', { color: '#15171d', rgb: RGB }],
    ['Alfombrilla XL rosa', 'Base de goma antideslizante.', 1, 0, 'mousepad', { color: '#f9a8d4' }],
    ['Protector de escritorio de cuero', 'Elegante, en marrón.', 1, 0, 'mousepad', { color: '#6b4226' }, 360, 6],
    ['SteelSeries QcK Heavy XXL', 'Alfombrilla gruesa y enorme.', 2, 'p', 'mousepad', { color: '#121316' }, 360, 8],
    ['Razer Gigantus V2 XXL', 'Superficie de tela para control y velocidad.', 1, 0, 'mousepad', { color: '#141518', print: '#44d62c' }, 360, 7],
    ['Logitech G840', 'Alfombrilla XL de Logitech.', 2, 0, 'mousepad', { color: '#17181c', print: '#38bdf8' }],
    ['Alfombrilla olas japonesas', 'Diseño de la gran ola de Kanagawa.', 1, 0, 'mousepad', { color: '#e8dcc2', print: '#1e3a8a' }],
    ['Corsair MM700 RGB', 'Alfombrilla con hub USB y RGB.', 2, 0, 'mousepad', { color: '#141518', rgb: RGB }, 360, 8],
    ['Brazo de monitor doble', 'Libera espacio y pone dos monitores a la altura perfecta.', 2, 'p', 'arm', {}],
    ['Brazo de monitor simple con muelle de gas', 'Mueve tu monitor con un dedo.', 1, 0, 'arm', { color: '#e5e7eb' }, 200, 140],
    ['Soporte auriculares RGB con USB', 'Ilumina y deja ordenados tus cascos.', 1, 'c', 'hstand', { rgb: RGB, usb: true }],
    ['Razer Base Station V2 Chroma', 'Soporte con luz Chroma y hub USB.', 2, 0, 'hstand', { color: '#141518', rgb: RGB, usb: true }],
    ['Soporte auriculares de aluminio', 'Minimalista y muy estable.', 1, 0, 'hstand', { color: '#c0c4cc' }],
    ['Soporte auriculares de madera', 'Madera de nogal para setups cálidos.', 1, 0, 'hstand', { color: '#7a4f2e' }],
    ['Taza gaming GG', 'Para el café o el Cola Cao de las partidas.', 1, 0, 'mug', { color: '#141518', logo: '#a855f7' }],
    ['Taza blanca minimalista', 'Taza de cerámica sencilla.', 1, 0, 'mug', { color: '#f4f4f5' }],
    ['Organizador de escritorio de madera', 'Bolis, móvil y cables en su sitio.', 1, 0, 'organizer', { color: '#c4a27a' }],
    ['Organizador de escritorio negro', 'Organizador metálico con varios huecos.', 1, 0, 'organizer', { color: '#2b2c31' }],
    ['Anker hub USB-C 7 en 1', 'Más puertos para el portátil.', 1, 0, 'box', { color: '#3a3d44', ports: 4 }],
    ['Regleta con USB', 'Enchufes y USB a mano.', 1, 0, 'box', { color: '#f1f2f4', ports: 5 }, 110, 18],
    ['Samsung T7 SSD externo', 'Disco rápido para juegos y vídeos.', 2, 0, 'box', { color: '#3b82f6' }, 40, 14],
    ['Cargador inalámbrico 3 en 1', 'Carga móvil, reloj y auriculares a la vez.', 1, 0, 'box', { color: '#f1f2f4', light: '#22d3ee' }, 60, 14],
    ['Elevador de monitor de madera', 'Sube el monitor y guarda cosas debajo.', 1, 'c', 'box', { color: '#c69c6d' }, 240, 22],
    ['Elevador de monitor con cajón y USB', 'Con cajón y puertos USB.', 1, 0, 'box', { color: '#1b1c20', ports: 3 }, 240, 24],
    ['Reposapiés ergonómico', 'Mejor postura en largas sesiones.', 1, 0, 'footrest', {}],
    ['Reposamuñecas para teclado', 'Espuma viscoelástica para las muñecas.', 1, 0, 'box', { color: '#1b1c20' }, 150, 8],
    ['Soporte de portátil de aluminio', 'Sube el portátil a la altura de los ojos.', 1, 0, 'box', { color: '#c0c4cc' }, 120, 12],
    ['Caja organizadora de cables', 'Esconde la regleta y el lío de cables.', 1, 0, 'box', { color: '#f4f4f2' }, 110, 30],
    ['Bungee para cable de ratón', 'Evita que el cable se enganche.', 1, 0, 'hstand', { color: '#141518' }, 30, 40],
    ['Soporte vertical PS5 con ventilador', 'Carga mandos y refrigera la consola.', 1, 0, 'box', { color: '#f1f2f4', light: '#3b82f6' }, 90, 16],
  ]);

  /* --- Ampliación: 100 productos más --- */
  C('mesas', [
    ['Mars Gaming MGD-ErgoPro', 'Mesa gaming elevable eléctrica.', 2, 0, 'desk', {}],
    ['Mars Gaming MGD-X140RGB', 'Mesa gaming de 140 cm con iluminación ARGB.', 1, 0, 'desk', {}],
    ['Escritorio en L blanco con estante para monitor', 'Esquinero con balda elevada y mucho espacio.', 1, 0, 'desk', {}],
    ['Escritorio gaming con enchufes y USB', 'Con regleta integrada para tenerlo todo cargado.', 1, 0, 'desk', {}],
  ]);
  C('sillas', [
    ['Razer Enki X', 'Base ancha y cómoda para sesiones muy largas.', 2, 0, 'chair', {}],
    ['Mars Gaming MGC-PRO', 'Económica, reclinable y con cojines incluidos.', 1, 'p', 'chair', {}],
    ['Drift DR90 Pro', 'Tela transpirable y ajustes completos.', 2, 0, 'chair', {}],
  ]);
  C('pcs', [
    ['Lian Li Lancool 217', 'Torre con ventiladores grandes y frontal de madera.', 2, 0, 'pc', {}],
    ['NZXT H6 Flow', 'Doble cámara y cristal panorámico.', 2, 'p', 'pc', {}],
    ['Corsair Air 5400', 'Caja panorámica de triple cámara.', 3, 0, 'pc', {}],
    ['Mars Gaming MC-3T', 'Caja con cristal y ventiladores ARGB muy barata.', 1, 'p', 'pc', {}],
    ['Phanteks XT Pro Ultra', 'Vista panorámica a buen precio.', 2, 0, 'pc', {}],
    ['PC gaming RTX 5060 Ti blanco', 'Torre blanca lista para jugar en 1440p.', 3, 0, 'pc', {}],
    ['PC gaming Ryzen 7 RTX 5070 Ti', 'Potencia de sobra para jugar en 4K.', 3, 0, 'pc', {}],
  ]);
  C('portatiles', [
    ['MSI Vector 16 HX', 'Rendimiento de sobremesa en un portátil de 16".', 3, 0, 'laptop', {}],
    ['ASUS TUF Gaming A16', 'Resistente y con gran autonomía.', 2, 'p', 'laptop', {}],
    ['Acer Nitro 16', 'Pantalla de 16" rápida a precio contenido.', 2, 0, 'laptop', {}],
    ['MSI Crosshair 16', 'Portátil gaming con estética llamativa.', 2, 0, 'laptop', {}],
    ['Gigabyte Aero X16', 'Portátil gaming fino con Ryzen AI y 165 Hz.', 3, 0, 'laptop', {}],
    ['ASUS ROG Flow Z13', 'Tablet gaming 2 en 1 con teclado desmontable.', 3, 0, 'laptop', {}],
  ]);
  C('consolas', [
    ['Lenovo Legion Go', 'Consola portátil con pantalla de 8,8 pulgadas y 144 Hz.', 3, 0, 'handheld', {}],
    ['Turtle Beach Victrix Pro BFG', 'Mando pro modular para PS5 y PC.', 3, 0, 'controller', {}],
    ['Razer Kishi V3 Pro', 'Mando para móvil y tablet con vibración avanzada.', 2, 0, 'controller', {}],
    ['GameSir G7 Pro', 'Mando con sticks TMR sin drift para Xbox y PC.', 2, 'p', 'controller', {}],
  ]);
  C('monitores', [
    ['MSI MAG 271QPX QD-OLED', 'QD-OLED de 27" y 360 Hz para competir.', 3, 0, 'monitor', {}],
    ['Gigabyte MO27Q28G', 'OLED QHD de 280 Hz a buen precio.', 3, 0, 'monitor', {}],
    ['Samsung Odyssey OLED G8', 'OLED 4K de 27" y 240 Hz.', 3, 'p', 'monitor', {}],
    ['ASUS TUF Gaming VG34VQ3B', 'Curvo ultrapanorámico de 180 Hz.', 2, 0, 'monitor', {}],
    ['Xiaomi Mini LED Gaming Monitor G Pro 27i', 'Mini LED con brillo altísimo.', 2, 'p', 'monitor', {}],
    ['AOC Q27G42ZE', 'QHD de 260 Hz muy barato.', 2, 0, 'monitor', {}],
    ['BenQ Mobiuz EX271QZ', 'QD-OLED con altavoces de calidad.', 3, 0, 'monitor', {}],
  ]);
  C('teclados', [
    ['Razer BlackWidow V4 Pro', 'Teclado completo con dial y reposamuñecas RGB.', 3, 0, 'keyboard', {}],
    ['Logitech G Pro X 60', 'Compacto 60 % inalámbrico para esports.', 3, 0, 'keyboard', {}],
    ['Corsair K100 RGB', 'Teclado tope de gama con rueda de control.', 3, 0, 'keyboard', {}],
    ['SteelSeries Apex Pro Mini', 'Interruptores magnéticos ajustables en 60 %.', 3, 0, 'keyboard', {}],
    ['ASUS ROG Azoth', '75 % con pantalla OLED y montaje gasket.', 3, 0, 'keyboard', {}],
    ['Newskill Serike TKL', 'Mecánico TKL con RGB a precio ajustado.', 1, 'p', 'keyboard', {}],
  ]);
  C('ratones', [
    ['Logitech G502 X Lightspeed', 'El G502 de siempre, renovado e inalámbrico.', 2, 'p', 'mouse', {}],
    ['Razer Basilisk V3 Pro', 'Inalámbrico, ergonómico y lleno de botones.', 3, 0, 'mouse', {}],
    ['Razer Viper V3 HyperSpeed', 'Inalámbrico ligero para shooters.', 2, 0, 'mouse', {}],
    ['SteelSeries Aerox 5 Wireless', 'Ultraligero con 9 botones para MMO y FPS.', 2, 0, 'mouse', {}],
    ['Corsair M75 Wireless', 'Ambidiestro, ligero y muy preciso.', 2, 0, 'mouse', {}],
    ['Glorious Model O Wireless', 'El clásico ratón de panal sin cables.', 2, 0, 'mouse', {}],
    ['ASUS ROG Harpe II Ace', 'Ultraligero y rapidísimo para esports.', 3, 0, 'mouse', {}],
  ]);
  C('audio', [
    ['Razer BlackShark V2 HyperSpeed', 'Inalámbricos ligeros pensados para esports.', 2, 0, 'headset', {}],
    ['HyperX Cloud Alpha Wireless', '300 horas de batería, increíble.', 3, 'p', 'headset', {}],
    ['SteelSeries Arctis Nova 5', 'Inalámbricos multiplataforma con app de EQ.', 2, 0, 'headset', {}],
    ['Corsair Void Wireless v2', 'Cómodos y con sonido envolvente.', 2, 0, 'headset', {}],
    ['Turtle Beach Stealth Pro', 'Cancelación de ruido y doble batería.', 3, 0, 'headset', {}],
    ['Edifier G2000', 'Altavoces gaming con RGB y bluetooth.', 2, 0, 'speaker', {}],
    ['Creative Pebble Pro', 'Altavoces compactos con RGB y USB-C.', 1, 'p', 'pebble', {}],
  ]);
  C('streaming', [
    ['Elgato Wave Neo', 'Micro USB con luz y sonido limpio.', 2, 0, 'mic', {}],
    ['Rode NT-USB+', 'Calidad de estudio por USB.', 3, 0, 'mic', {}],
    ['Shure MV6', 'Micro compacto con cancelación de ruido.', 2, 0, 'mic', {}],
    ['Logitech MX Brio', 'Webcam 4K con mucha nitidez.', 3, 0, 'webcam', {}],
    ['Elgato Facecam Neo', 'Webcam Full HD con buena imagen.', 2, 0, 'webcam', {}],
  ]);
  C('iluminacion', [
    ['BenQ ScreenBar Pro', 'Barra de monitor con sensor de presencia.', 3, 0, 'lightbar', {}],
    ['Govee Glide Hexa Pro', 'Paneles hexagonales 3D con relieve.', 3, 0, 'hexpanels', {}],
    ['Govee lámpara de mesa RGBIC', 'Lámpara pequeña de colores para el escritorio.', 1, 0, 'desklamp', {}],
    ['Philips Hue Go', 'Lámpara portátil con millones de colores.', 3, 0, 'moonlamp', {}],
    ['Paladone lámpara de iconos de PlayStation', 'Los iconos de PlayStation que se iluminan.', 1, 'p', 'lightbars', {}],
    ['Bombilla inteligente RGB', 'Cambia el color de la habitación desde el móvil.', 1, 0, 'bulb', {}],
  ]);
  C('decoracion', [
    ['LEGO Icons Jardín Meditativo', 'Jardín zen de piezas para relajarse mirando.', 2, 'p', 'flowers', {}],
    ['LEGO Star Wars casco de Darth Vader', 'Casco de colección para la estantería.', 2, 0, 'robot', {}],
    ['Planta monstera artificial', 'Monstera grande que da vida al rincón.', 1, 0, 'plant', {}, 90, 160, 'floor'],
    ['Paladone lámpara Pac-Man', 'Lámpara retro de Pac-Man.', 1, 0, 'moonlamp', {}],
    ['LEGO Super Mario Mario Kart', 'Kart de Mario para coleccionistas.', 3, 0, 'robot', {}],
    ['Reloj digital de madera LED', 'Reloj de madera minimalista.', 1, 0, 'clock', {}],
  ]);
  C('accesorios', [
    ['Corsair MM350 Pro XL', 'Alfombrilla XL resistente a salpicaduras.', 2, 0, 'mousepad', {}],
    ['Logitech G Powerplay 2', 'Alfombrilla que carga el ratón mientras juegas.', 3, 0, 'mousepad', {}],
    ['Corsair ST100 RGB', 'Soporte de auriculares con RGB y USB.', 2, 'p', 'hstand', {}],
    ['Ergotron LX brazo de monitor', 'El brazo de monitor más fiable.', 3, 0, 'arm', {}],
    ['Ugreen hub USB-C 9 en 1', 'Más puertos para el portátil.', 1, 0, 'box', {}],
    ['Bandeja pasacables bajo escritorio', 'Esconde todos los cables bajo la mesa.', 1, 'p', 'box', {}],
    ['Emsa Travel Mug taza térmica', 'Mantiene el café caliente durante horas.', 3, 0, 'mug', {}],
  ]);
  C('mesas', [
  ]);
  C('sillas', [
  ]);
  C('pcs', [
    ['Corsair iCUE 4000X RGB', 'Caja con tres ventiladores RGB y cristal.', 2, 'p', 'pc', {}],
    ['Lian Li O11 Dynamic Mini', 'La O11 en tamaño compacto.', 2, 0, 'pc', {}],
    ['Fractal Design Meshify 2 Compact', 'Gran flujo de aire y diseño sobrio.', 2, 0, 'pc', {}],
    ['NZXT H7 Flow', 'Amplia, limpia y muy fácil de montar.', 2, 0, 'pc', {}],
  ]);
  C('portatiles', [
    ['MSI Katana 17', 'Pantalla grande de 17" para jugar.', 2, 0, 'laptop', {}],
    ['ASUS ROG Strix Scar 18', 'El portátil gaming más bestia de ASUS.', 3, 0, 'laptop', {}],
    ['Lenovo IdeaPad Gaming 3', 'Para empezar a jugar en portátil.', 1, 0, 'laptop', {}],
  ]);
  C('consolas', [
    ['DualSense Midnight Black', 'El mando de PS5 en negro.', 2, 'p', 'controller', {}],
  ]);
  C('monitores', [
    ['ASUS ROG Strix XG27ACSR', 'QHD de 180 Hz con buen color.', 2, 0, 'monitor', {}],
  ]);
  C('teclados', [
    ['Razer Huntsman V3 Pro', 'Interruptores analógicos para esports.', 3, 0, 'keyboard', {}],
    ['HyperX Alloy Rise', 'Teclado personalizable con placas magnéticas.', 3, 0, 'keyboard', {}],
  ]);
  C('ratones', [
    ['Logitech G705', 'Ratón pequeño blanco con RGB.', 2, 0, 'mouse', {}],
    ['Razer DeathAdder V3', 'Ergonómico, ligero y con cable.', 2, 0, 'mouse', {}],
    ['HyperX Pulsefire Haste 2 Mini', 'Mini inalámbrico ultraligero.', 2, 0, 'mouse', {}],
  ]);
  C('audio', [
    ['Logitech G Astro A50 X', 'Auriculares con base para PS5, Xbox y PC.', 3, 0, 'headset', {}],
    ['Razer Kraken Kitty V2 Gengar', 'Auriculares con orejas de gato RGB.', 2, 'p', 'headset', {}],
    ['Sony INZONE H3', 'Auriculares con cable para PS5 y PC.', 1, 0, 'headset', {}],
    ['Creative Pebble Plus', 'Altavoces con subwoofer muy baratos.', 1, 0, 'pebble', {}],
  ]);
  C('streaming', [
    ['Razer Seiren V3 Chroma', 'Micro USB con RGB y tap-to-mute.', 2, 0, 'mic', {}],
    ['Logitech Litra Glow', 'Luz para streaming que se pone en el monitor.', 2, 'p', 'webcam', {}],
  ]);
  C('iluminacion', [
    ['Philips Hue Play Gradient Lightstrip', 'Tira degradada para detrás del monitor.', 3, 0, 'ledstrip', {}],
  ]);
  C('decoracion', [
    ['LEGO Icons ramo de rosas', 'Rosas de piezas que duran para siempre.', 2, 0, 'flowers', {}],
    ['LEGO Technic Ferrari Daytona SP3', 'Superdeportivo de colección.', 3, 0, 'robot', {}],
  ]);
  C('accesorios', [
    ['SteelSeries QcK Prism XL', 'Alfombrilla XL con RGB en el borde.', 2, 0, 'mousepad', {}],
    ['Elgato Wave Mic Arm', 'Brazo de micrófono de perfil bajo.', 2, 0, 'arm', {}],
  ]);

  window.PRODUCTS = out;
})();

const LAYER = { rug: 0, wall: 1, floor: 2, desk: 3, ondesk: 4, front: 5 };
const GLOW_ART = { ledstrip: 1, floorlamp: 1, neon: 1, neonshape: 1, hexpanels: 1, triangles: 1, lines: 1, lightbar: 1, lightbars: 1, lavalamp: 1, moonlamp: 1, pixel: 1, keylight: 1, ringlight: 1, tubemic: 1, desklamp: 1, clock: 1 };
const SCENES = ['game', 'landscape', 'desktop', 'game', 'code'];
// Fotos reales: FOTOS[id] = [alto/ancho del recorte, 1 si el recorte sin fondo vale para la habitación]
const FOTOS = window.FOTOS || {};
// En la habitación se siguen dibujando estas cosas (las fotos de tienda no sirven: rollos de tira LED, alfombras vistas desde arriba, etc.)
const DRAW_IN_ROOM = { desk: 1, ledstrip: 1, rug: 1, mousepad: 1, window: 1, lightbar: 1, lightbars: 1, hexpanels: 1, triangles: 1, lines: 1, neon: 1, neonshape: 1, acoustic: 1, shelf: 1, poster: 1, arm: 1, box: 1 };
// fotos de tienda que no son el producto (se dibuja en su lugar)
['letrero-neon-led-gg', 'taza-blanca-minimalista', 'planta-serpiente-sansevieria', 'paneles-acusticos'].forEach((id) => delete FOTOS[id]);
// cosas que normalmente se dibujan pero cuya foto sí sirve en la habitación: 'w' mantiene el ancho, 'h' el alto, 'n' = neón (se funde con la pared)
const ROOM_PHOTO = {
  'cuadro-retro-synthwave': 'w', 'cuadro-planeta-y-estrellas': 'w', 'cuadro-de-montanas': 'w', 'cuadro-abstracto-moderno': 'w', 'cuadro-ciudad-de-noche': 'w',
  'letrero-neon-led-game-on': 'w', 'letrero-neon-led-player-1': 'w', 'neon-led-corazon': 'w', 'neon-led-luna': 'n', 'neon-led-mando-de-consola': 'n',
  'estanteria-flotante-con-figuras': 'h', 'paneles-acusticos-grises': 'w',
  'lego-botanicals-bonsai': 'h', 'lego-botanicals-ramo-de-flores': 'h', 'planta-colgante-artificial': 'h', 'planta-monstera-artificial': 'h', 'planta-artificial-grande': 'h',
  'planta-pequena-de-escritorio': 'h', 'cactus-en-maceta': 'h', 'paladone-lampara-pac-man': 'h', 'reloj-despertador-led-digital': 'h', 'reloj-digital-de-madera-led': 'h', 'taza-gaming-gg': 'h',
};
// fotos que valen para el catálogo pero no en la habitación (caja vacía, panel quitado, con teclado...)
const ROOM_NO = { 'nzxt-h9-flow': 1, 'nzxt-h6-flow': 1, 'cooler-master-masterbox-td500-mesh': 1, 'acer-nitro-n50': 1, 'corsair-air-5400': 1 };
// ancho y fondo de cada caja respecto a su alto (fichas técnicas); por defecto una semitorre ATX (≈ 48 × 23 × 45 cm)
const CAJA_DIM = {
  'hyte-y60': [0.62, 1.0], 'hyte-y70-touch': [0.68, 1.0], 'lian-li-o11-dynamic-evo': [0.62, 1.0], 'lian-li-o11-dynamic-mini': [0.7, 1.1],
  'lian-li-o11-vision-blanca': [0.66, 0.96], 'mars-gaming-mc-3t': [0.64, 1.0], 'caja-pc-rosa-con-cristal': [0.64, 0.98], 'pc-gaming-rtx-5080': [0.6, 0.98],
  'phanteks-nv7': [0.49, 0.89], 'msi-codex-r2': [0.5, 0.95], 'nzxt-h5-flow': [0.5, 0.93], 'nzxt-h6-flow': [0.6, 0.95], 'nzxt-h9-flow': [0.62, 0.94], 'nzxt-h7-flow': [0.48, 0.96], 'fractal-design-north': [0.48, 0.95],
};
// color real de los ventiladores RGB de cada torre (sacado de sus fotos): con él ilumina la pared
const PC_RGB = {'caja-pc-rosa-con-cristal': '#aa77ff',  'corsair-icue-4000x-rgb': '#ffc84b',  'fractal-design-pop-2-vision': '#43cbff',  'lenovo-legion-tower-5': '#ba4bff',  'lian-li-o11-dynamic-mini': '#7975ff',  'mars-gaming-mc-3t': '#80e2ff',  'msi-codex-r2': '#7c8aff',  'pc-gaming-completo-rtx-5060': '#c56fff',  'pc-gaming-rtx-5060-ti-blanco': '#45b2ff',  'pc-gaming-rtx-5070': '#df4fff',  'pc-gaming-rx-9060-xt': '#5bc8ff',  'pc-gaming-ryzen-5-rtx-3050': '#73ffda',  'pc-gaming-ryzen-7-rtx-5070-ti': '#ffda65',  'phanteks-nv7': '#d96fff',  'phanteks-xt-pro-ultra': '#d96fff'};
const AMZ = window.AMAZON || {};
// productos nuevos sin opciones de dibujo: heredan las del primero del mismo tipo
const ART_O = {};
window.PRODUCTS.forEach((p) => { if (p.o && Object.keys(p.o).length && !ART_O[p.art]) ART_O[p.art] = p.o; });
window.PRODUCTS.forEach((p) => { if ((!p.o || !Object.keys(p.o).length) && ART_O[p.art]) p.o = ART_O[p.art]; });
window.PRODUCTS.forEach((p, i) => {
  const a = AMZ[p.id];
  if (a) { p.url = 'https://www.amazon.es/dp/' + a.asin; if (a.name) { p.name = a.name; p.q = a.name; } }
  const f = FOTOS[p.id];
  if (f) {
    const sh = window.FOTO_HOJAS[f[3]];
    p.photo = { src: sh[0], sw: sh[1], sh: sh[2], x: f[4], y: f[5], w: f[6], h: f[7] };
    const rp = ROOM_PHOTO[p.id];
    if (rp && rp !== 'h') {
      p.img = true;
      p.h = Math.round(p.w * f[0]);
      if (rp === 'n') p.blend = 'screen';
    } else if ((f[1] && !DRAW_IN_ROOM[p.art] && !ROOM_NO[p.id]) || rp === 'h') {
      p.img = true;
      // tamaño en la habitación: se mantiene el ancho (pantallas, teclados…) o el alto (altavoces, micros, sillas…) del dibujo
      const KEEP_H = { chair: 1, puff: 1, pc: 1, floorlamp: 1, keylight: 1, ringlight: 1, speaker: 1, pebble: 1, headset: 1, mic: 1, tubemic: 1, lavalamp: 1, moonlamp: 1, plant: 1, bonsai: 1, flowers: 1, robot: 1, astronaut: 1, dino: 1, ps5: 1, xbox: 1, hstand: 1, mug: 1, desklamp: 1, pixel: 1, webcam: 1, streamdeck: 1 };
      // sillas: en la habitación se ven por detrás (foto real de la espalda o generada a partir de la frontal)
      // torres: vista lateral recta (foto de la galería o la cara con cristal enderezada a partir de la foto en 3/4)
      const fb = FOTOS[p.id + '__back'];
      if (fb) {
        const sb = window.FOTO_HOJAS[fb[3]];
        p.photoRoom = { src: sb[0], sw: sb[1], sh: sb[2], x: fb[4], y: fb[5], w: fb[6], h: fb[7] };
        p.w = Math.round(p.h / fb[0]);
      } else if (KEEP_H[p.art]) {
        if (p.art === 'speaker' && f[0] < 0.75) p.h = Math.round(p.h * 0.8); // pareja de altavoces
        p.w = Math.round(p.h / f[0]);
      } else p.h = Math.round(p.w * f[0] * ({ keyboard: 0.55, mouse: 0.7, controller: 0.75 }[p.art] || 1));

    }
  }
  // torres con caras reales: se dibujan en 3D con la perspectiva de la habitación (js/caja3d.js)
  if (p.art === 'pc' && FOTOS[p.id + '__lado'] && FOTOS[p.id + '__frente']) {
    const d = CAJA_DIM[p.id] || [0.48, 0.95];
    const cut = (k) => { const g = FOTOS[p.id + k], h = window.FOTO_HOJAS[g[3]]; return { src: h[0], x: g[4], y: g[5], w: g[6], h: g[7] }; };
    p.box = { side: cut('__lado'), front: cut('__frente'), fa: d[0], sa: d[1] };
    p.img = true;
    p.h = p.h || 260;
  }
  // proporciones reales (≈3,7 px/cm con una mesa de 140 cm = 520 px): torres de ~50 cm y sillas gaming de ~125 cm
  const REAL = { pc: 0.8, chair: 1.2 }[p.art];
  if (REAL && p.place !== 'desk') { p.w = Math.round(p.w * REAL); p.h = Math.round(p.h * REAL); }
  if (p.box) p.w = Math.round(p.h * 0.85); // caja de selección aproximada (la torre 3D se dibuja con su perspectiva)
  p.layer = p.cat === 'mesas' ? LAYER.desk : { rug: LAYER.rug, wall: LAYER.wall, floor: LAYER.floor, front: LAYER.front, desk: LAYER.ondesk }[p.place];
  const o = p.o || {};
  if ((p.art === 'monitor' || p.art === 'laptop') && !o.scene) o.scene = SCENES[i % SCENES.length];
  // color con el que "ilumina" la pared (para el modo noche)
  if (GLOW_ART[p.art]) p.glow = o.color && p.art !== 'desklamp' && p.art !== 'clock' ? o.color : o.light || o.glow || o.digits || (o.colors && o.colors[0]) || '#fff3c4';
  else if (p.art === 'pc' && (PC_RGB[p.id] || o.rgb)) p.glow = PC_RGB[p.id] || o.rgb;
  else if (p.art === 'monitor' || p.art === 'laptop') p.glow = (o.screen || ['#6d28d9'])[0];
  else if (p.art === 'desk' && o.accent) p.glow = o.accent;
  if (p.glow === 'rgb') p.glow = '#8b5cf6';
  if (p.art === 'monitor' || p.art === 'desk' || p.art === 'laptop') p.softGlow = true;
});

/* Lo que más llama la atención va primero: portada de cada categoría y orden del catálogo. */
window.DESTACADOS = {
  mesas: ['escritorio-gamer-en-l-de-carbono-rgb', 'escritorio-gaming-en-l-con-led', 'escritorio-gaming-blanco-con-rgb', 'escritorio-de-madera-maciza-de-nogal', 'mesa-gaming-160-cm-con-portavasos', 'arozzi-arena', 'escritorio-elevable-doble-motor-180x80'],
  sillas: ['razer-iskur-v2-x', 'newskill-kitsune-v2', 'noblechairs-hero', 'herman-miller-x-logitech-g-vantum', 'cougar-armor-titan-pro', 'secretlab-titan-evo-blanca', 'corsair-tc200'],
  pcs: ['pc-gaming-rtx-5070', 'phanteks-nv7', 'hyte-y60', 'lian-li-o11-dynamic-mini', 'mars-gaming-mc-3t', 'lian-li-o11-vision-blanca', 'pc-gaming-rtx-5070-ti-blanco', 'lian-li-o11-dynamic-evo', 'fractal-design-pop-2-vision', 'msi-codex-r2'],
  portatiles: ['asus-rog-strix-g16', 'asus-rog-strix-scar-18', 'razer-blade-16', 'asus-rog-zephyrus-g16', 'lenovo-legion-pro-7i', 'msi-raider-18', 'macbook-pro-14-m5', 'lenovo-legion-5', 'alienware-18-area-51'],
  consolas: ['playstation-5-pro', 'playstation-5-slim', 'xbox-series-x', 'nintendo-switch-2', 'steam-deck-oled', 'asus-rog-xbox-ally-x', 'meta-quest-3', 'dualsense-edge', 'playstation-portal'],
  monitores: ['samsung-odyssey-oled-g6', 'samsung-odyssey-oled-g8', 'asus-rog-swift-pg27aqdp', 'alienware-aw3425dw', 'lg-ultragear-32gs95ue-oled', 'asus-rog-strix-oled-xg27aqdmg', 'alienware-aw2725df', 'samsung-odyssey-g5-34-curvo', 'lg-ultragear-27gs75q-200-hz'],
  teclados: ['razer-blackwidow-v4', 'logitech-g915-x-tkl', 'corsair-k70-rgb-pro', 'steelseries-apex-pro-tkl', 'wooting-60he', 'keychron-q1-max', 'razer-huntsman-v3-pro-tkl', 'aula-f75'],
  ratones: ['logitech-g-pro-x-superlight-2', 'razer-viper-v3-pro', 'logitech-g502-x-plus', 'glorious-model-o-wireless', 'razer-deathadder-v3-pro', 'razer-basilisk-v3', 'logitech-mx-master-3s'],
  audio: ['steelseries-arctis-nova-pro-wireless', 'logitech-g-pro-x-2-lightspeed', 'logitech-g-astro-a50-x', 'razer-blackshark-v2-pro', 'corsair-virtuoso-rgb-wireless', 'sony-inzone-h9', 'hyperx-cloud-iii-wireless'],
  streaming: ['elgato-wave-3', 'shure-mv7', 'hyperx-quadcast-s', 'elgato-stream-deck-mk-2', 'logitech-g-yeti-gx', 'rode-podmic-usb', 'elgato-stream-deck-xl', 'razer-kiyo-pro'],
  iluminacion: ['govee-glide-hexa-paneles', 'razer-aether-barras-de-luz', 'govee-neon-rope-light', 'govee-lampara-de-pie-rgbic', 'nanoleaf-shapes-hexagons', 'nanoleaf-lines'],
  decoracion: ['divoom-pixoo-64', 'lego-botanicals-bonsai', 'lego-technic-ferrari-daytona-sp3', 'paladone-lampara-pac-man', 'divoom-times-gate', 'cuadro-retro-synthwave', 'estanteria-flotante-con-figuras', 'lego-botanicals-ramo-de-flores'],
  accesorios: ['razer-base-station-v2-chroma', 'corsair-mm700-rgb', 'soporte-auriculares-rgb-con-usb', 'brazo-de-monitor-doble', 'steelseries-qck-heavy-xxl', 'alfombrilla-xxl-rgb'],
};
(function () {
  const D = window.DESTACADOS, catIdx = Object.fromEntries(['consolas', 'pcs', 'monitores', 'teclados', 'ratones', 'audio', 'portatiles', 'mesas', 'sillas', 'iluminacion', 'streaming', 'decoracion', 'accesorios'].map((c, i) => [c, i]));
  const score = (p) => { const d = (D[p.cat] || []).indexOf(p.id); return d >= 0 ? d - 1000 : -p.tier * 10 - (p.badge === 'popular' ? 3 : p.badge ? 2 : 0) + (p.photo ? 0 : 100); };
  const byCat = {};
  window.PRODUCTS.forEach((p) => (byCat[p.cat] = byCat[p.cat] || []).push(p));
  Object.values(byCat).forEach((l) => { l.sort((a, b) => score(a) - score(b)); l.forEach((p, i) => (p.rank = i)); });
  // "Todos": se intercalan las categorías para que arriba salga lo mejor de cada una
  window.PRODUCTS.sort((a, b) => a.rank - b.rank || catIdx[a.cat] - catIdx[b.cat]);
})();

/* Setups de ejemplo. [id, centro x, línea inferior y (o 'D' = encima de la mesa), escala] */
window.PRESETS = {
  gaming: {
    name: 'Gaming RGB', wall: '#1d2033', floor: 'dark', wallStyle: 'liso', light: 'noche',
    items: [
      ['alfombra-redonda-gaming', 600, 690], ['govee-tira-led-rgbic', 600, 200], ['govee-glide-hexa-paneles', 320, 235], ['letrero-neon-led-gg', 890, 175],
      ['govee-lampara-de-pie-rgbic', 150, 615], ['mars-gaming-mgd140-rgb', 600, 615], ['pc-gaming-rtx-5070', 812, 'D'],
      ['govee-flow-plus-barras-de-luz', 545, 'D'], ['alienware-aw3425dw', 545, 'D'], ['alfombrilla-xxl-rgb', 560, 'D'], ['razer-blackwidow-v4', 530, 'D'], ['logitech-g502-x-plus', 668, 'D'],
      ['steelseries-arctis-nova-pro-wireless', 360, 'D'], ['hyperx-quadcast-s', 425, 'D'], ['cougar-armor-titan-pro', 490, 700],
    ],
  },
  rosa: {
    name: 'Setup rosa', wall: '#f3d4e0', floor: 'white', wallStyle: 'paneles', light: 'dia',
    items: [
      ['alfombra-redonda-rosa', 600, 690], ['letrero-neon-led-game-on', 600, 165], ['cuadro-retro-synthwave', 290, 280], ['estanteria-flotante-de-libros', 910, 250],
      ['planta-artificial-grande', 1060, 615], ['escritorio-rosa-con-cajones', 600, 615], ['samsung-odyssey-oled-g6', 565, 'D'],
      ['alfombrilla-xl-rosa', 570, 'D'], ['redragon-k617-fizz', 555, 'D'], ['raton-gaming-rosa-inalambrico', 640, 'D'],
      ['logitech-g435-inalambricos', 405, 'D'], ['lampara-luna-3d', 720, 'D'], ['silla-gaming-blanca-y-rosa', 495, 700],
    ],
  },
  streamer: {
    name: 'Streamer', wall: '#16232b', floor: 'gray', wallStyle: 'ladrillo', light: 'noche',
    items: [
      ['alfombra-rectangular-gris', 600, 690], ['paneles-acusticos', 270, 265], ['nanoleaf-lines', 880, 215], ['govee-neon-rope-light', 600, 190],
      ['escritorio-gaming-en-l-con-led', 600, 615], ['phanteks-nv7', 1040, 615], ['asus-rog-swift-pg27aqdp', 520, 'D'], ['benq-mobiuz-ex2710q', 760, 'D'],
      ['logitech-c920-hd-pro', 520, 'W'], ['elgato-key-light-air', 345, 'D'], ['hyperx-alloy-origins-core', 540, 'D'], ['logitech-g-pro-x-superlight-2', 645, 'D'],
      ['elgato-stream-deck-mk-2', 450, 'D'], ['hyperx-quadcast-s', 885, 'D'], ['razer-iskur-v2-x', 495, 700],
    ],
  },
  consola: {
    name: 'Consola y chill', wall: '#2b3a55', floor: 'oak', wallStyle: 'paneles', light: 'tarde',
    items: [
      ['alfombra-beige-pelo-corto', 600, 690], ['cuadro-japones-monte-fuji', 300, 270], ['neon-led-mando-de-consola', 870, 200], ['planta-colgante-artificial', 1060, 300],
      ['planta-artificial-grande', 150, 615], ['escritorio-nordico-con-patas-de-horquilla', 600, 615], ['asus-rog-strix-oled-xg27aqdmg', 560, 'D'],
      ['playstation-5-pro', 750, 'D'], ['mando-dualsense', 560, 'D'], ['creative-pebble-v3', 410, 'D'], ['govee-lampara-de-mesa-rgbic', 840, 'D'], ['puff-gaming-tipo-pera', 930, 690, 1.15],
    ],
  },
  minimal: {
    name: 'Minimal blanco', wall: '#eceae6', floor: 'light', wallStyle: 'liso', light: 'dia',
    items: [
      ['ventana', 210, 330], ['alfombra-beige-pelo-corto', 600, 690], ['cuadro-de-montanas', 480, 250], ['estanteria-flotante-de-libros', 830, 240],
      ['planta-artificial-grande', 1070, 615], ['flexispot-eg1-elevable-blanco', 600, 615], ['xiaomi-gaming-monitor-g27i', 600, 'D'],
      ['benq-screenbar-halo', 600, 'M'], ['aula-f75', 590, 'D'], ['attack-shark-r1', 690, 'D'],
      ['lego-botanicals-bonsai', 410, 'D'], ['edifier-r1280db', 780, 'D'], ['taza-blanca-minimalista', 735, 'D'], ['secretlab-titan-evo-blanca', 515, 700],
    ],
  },
};
