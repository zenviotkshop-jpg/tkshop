/* Catálogo de productos.
   - q: búsqueda en Amazon (el enlace lleva tu tag de afiliado).
   - url (opcional): enlace directo a un producto concreto de Amazon.
     Si lo pones, se usa en vez de la búsqueda. Ej: 'https://www.amazon.es/dp/B0XXXXXXX'
   - w/h: tamaño del dibujo en la escena.  place: dónde aparece al añadirlo.
   - tier: 1 económico · 2 gama media · 3 premium (no ponemos precios: Amazon
     solo permite mostrar precios sacados de su API y actualizados). */
window.CATEGORIES = [
  { id: 'mesas', name: 'Mesas', icon: '🖥️' },
  { id: 'sillas', name: 'Sillas', icon: '💺' },
  { id: 'pcs', name: 'PCs y consolas', icon: '🎮' },
  { id: 'monitores', name: 'Monitores', icon: '🖥' },
  { id: 'teclados', name: 'Teclados', icon: '⌨️' },
  { id: 'ratones', name: 'Ratones', icon: '🖱️' },
  { id: 'audio', name: 'Audio y streaming', icon: '🎧' },
  { id: 'iluminacion', name: 'Iluminación', icon: '💡' },
  { id: 'decoracion', name: 'Decoración', icon: '🪴' },
  { id: 'accesorios', name: 'Accesorios', icon: '🧩' },
];

const LAYER = { rug: 0, wall: 1, floor: 2, desk: 3, ondesk: 4, front: 5 };

window.PRODUCTS = [
  // ---------- MESAS ----------
  { id: 'mesa-gaming-rgb', cat: 'mesas', name: 'Mesa gaming 140 cm con LED RGB', desc: 'Superficie de fibra de carbono, gancho para auriculares y tira LED.', tier: 2, art: 'desk', o: { style: 'gaming', top: '#1b1d24', accent: '#ff2d55' }, w: 520, h: 230, place: 'floor', q: 'mesa gaming 140 cm led rgb' },
  { id: 'mesa-gaming-xl', cat: 'mesas', name: 'Mesa gaming XL 160 cm', desc: 'Muy amplia, cabe doble monitor y torre encima.', tier: 2, art: 'desk', o: { style: 'gaming', top: '#202330', accent: '#22d3ee' }, w: 600, h: 230, place: 'floor', q: 'mesa gaming 160 cm grande' },
  { id: 'mesa-elevable-blanca', cat: 'mesas', name: 'Escritorio elevable eléctrico blanco', desc: 'Trabaja de pie o sentado, con memoria de alturas.', tier: 3, art: 'desk', o: { style: 'column', top: '#f2f2f0', leg: '#d9dbe0' }, w: 540, h: 235, place: 'floor', q: 'escritorio elevable electrico blanco' },
  { id: 'mesa-elevable-madera', cat: 'mesas', name: 'Escritorio elevable roble y negro', desc: 'Tablero efecto madera natural, motor doble silencioso.', tier: 3, art: 'desk', o: { style: 'column', top: '#b98552', leg: '#1f2128', wood: true }, w: 540, h: 235, place: 'floor', q: 'escritorio elevable electrico madera' },
  { id: 'mesa-nordica', cat: 'mesas', name: 'Escritorio nórdico patas metálicas', desc: 'Estilo minimalista, madera clara y patas horquilla.', tier: 1, art: 'desk', o: { style: 'hairpin', top: '#c89b6d', leg: '#15161a', wood: true }, w: 480, h: 225, place: 'floor', q: 'escritorio nordico madera patas metal' },
  { id: 'mesa-cajonera', cat: 'mesas', name: 'Escritorio con cajonera blanco', desc: 'Tres cajones para tenerlo todo recogido.', tier: 1, art: 'desk', o: { style: 'drawers', top: '#f4f4f2', leg: '#9ca3af' }, w: 500, h: 230, place: 'floor', q: 'escritorio con cajones blanco' },

  // ---------- SILLAS ----------
  { id: 'silla-gaming-roja', cat: 'sillas', name: 'Silla gaming negra y roja', desc: 'Respaldo reclinable, cojín lumbar y cervical.', tier: 2, art: 'chair', o: { color: '#1d1f26', accent: '#e11d48' }, w: 190, h: 330, place: 'front', q: 'silla gaming negra roja reclinable' },
  { id: 'silla-gaming-blanca', cat: 'sillas', name: 'Silla gaming blanca y rosa', desc: 'Para setups claros o kawaii.', tier: 2, art: 'chair', o: { color: '#f3f4f6', accent: '#f472b6' }, w: 190, h: 330, place: 'front', q: 'silla gaming blanca rosa' },
  { id: 'silla-gaming-azul', cat: 'sillas', name: 'Silla gaming negra y azul', desc: 'Polipiel, reposabrazos 4D.', tier: 3, art: 'chair', o: { color: '#1b1e27', accent: '#3b82f6' }, w: 190, h: 330, place: 'front', q: 'silla gaming negra azul reposabrazos 4d' },
  { id: 'silla-ergonomica', cat: 'sillas', name: 'Silla ergonómica de malla', desc: 'Transpirable, ideal para muchas horas sentado.', tier: 2, art: 'chair', o: { color: '#3a3f4b', style: 'mesh' }, w: 180, h: 320, place: 'front', q: 'silla ergonomica malla oficina' },
  { id: 'silla-ergonomica-blanca', cat: 'sillas', name: 'Silla ergonómica blanca', desc: 'Malla gris clara y estructura blanca.', tier: 3, art: 'chair', o: { color: '#d4d7de', style: 'mesh' }, w: 180, h: 320, place: 'front', q: 'silla ergonomica blanca malla' },

  // ---------- PCS ----------
  { id: 'pc-rgb-negro', cat: 'pcs', name: 'PC gaming torre RGB negra', desc: 'Lateral de cristal templado y 3 ventiladores ARGB.', tier: 3, art: 'pc', o: { case: '#16181f', rgb: 'rgb' }, w: 120, h: 230, place: 'floor', q: 'pc gaming rgb torre' },
  { id: 'pc-blanco', cat: 'pcs', name: 'PC gaming torre blanca', desc: 'Caja blanca con iluminación azul hielo.', tier: 3, art: 'pc', o: { case: '#eceef2', glass: '#1a2233', rgb: '#38bdf8' }, w: 120, h: 230, place: 'floor', q: 'pc gaming blanco' },
  { id: 'caja-pc-morada', cat: 'pcs', name: 'Caja de PC con ventiladores morados', desc: 'Para montarte tu propio PC.', tier: 1, art: 'pc', o: { case: '#1c1a24', rgb: '#a855f7' }, w: 115, h: 220, place: 'floor', q: 'caja pc atx ventiladores argb' },
  { id: 'portatil-gaming', cat: 'pcs', name: 'Portátil gaming 15,6"', desc: 'Para jugar en cualquier parte.', tier: 3, art: 'laptop', o: { color: '#2a2d36' }, w: 160, h: 100, place: 'desk', q: 'portatil gaming 15.6' },
  { id: 'consola-blanca', cat: 'pcs', name: 'Consola de sobremesa', desc: 'Búscala en Amazon y elige tu favorita.', tier: 3, art: 'console', o: { color: '#eef0f4' }, w: 110, h: 34, place: 'desk', q: 'consola videojuegos' },
  { id: 'mando', cat: 'pcs', name: 'Mando inalámbrico para PC', desc: 'Compatible con PC y móvil.', tier: 1, art: 'controller', o: { color: '#22252e' }, w: 60, h: 26, place: 'desk', q: 'mando inalambrico pc' },

  // ---------- MONITORES ----------
  { id: 'monitor-24', cat: 'monitores', name: 'Monitor gaming 24" 165 Hz', desc: 'Full HD y respuesta de 1 ms.', tier: 1, art: 'monitor', o: { screen: ['#7c3aed', '#06b6d4'] }, w: 200, h: 160, place: 'desk', q: 'monitor gaming 24 165hz' },
  { id: 'monitor-27', cat: 'monitores', name: 'Monitor 27" QHD 144 Hz', desc: 'Resolución 2K, el punto ideal para jugar.', tier: 2, art: 'monitor', o: { screen: ['#f43f5e', '#f59e0b'] }, w: 235, h: 175, place: 'desk', q: 'monitor 27 qhd 144hz' },
  { id: 'monitor-curvo-34', cat: 'monitores', name: 'Monitor curvo ultrapanorámico 34"', desc: 'Formato 21:9 para inmersión total.', tier: 3, art: 'monitor', o: { screen: ['#0ea5e9', '#22c55e'], curved: true }, w: 320, h: 170, place: 'desk', q: 'monitor curvo 34 ultrawide' },
  { id: 'monitor-blanco', cat: 'monitores', name: 'Monitor 27" blanco', desc: 'Marco fino y peana redonda, perfecto para setups claros.', tier: 2, art: 'monitor', o: { screen: ['#fbcfe8', '#a5b4fc'], frame: '#f1f2f4', stand: '#e5e7eb', base: 'round' }, w: 235, h: 175, place: 'desk', q: 'monitor 27 blanco' },
  { id: 'monitor-portatil', cat: 'monitores', name: 'Monitor vertical 24"', desc: 'Segunda pantalla para chat o stream.', tier: 1, art: 'monitor', o: { screen: ['#111827', '#6366f1'] }, w: 120, h: 210, place: 'desk', q: 'monitor 24 pivotante vertical' },

  // ---------- TECLADOS ----------
  { id: 'teclado-rgb', cat: 'teclados', name: 'Teclado mecánico RGB', desc: 'Switches rojos, iluminación por tecla.', tier: 2, art: 'keyboard', o: { base: '#14161c', keys: '#2a2e38', rgb: 'rgb' }, w: 180, h: 24, place: 'desk', q: 'teclado mecanico rgb español' },
  { id: 'teclado-blanco', cat: 'teclados', name: 'Teclado mecánico blanco TKL', desc: 'Compacto, sin teclado numérico.', tier: 2, art: 'keyboard', o: { base: '#e8eaee', keys: '#fafafa', tkl: true }, w: 140, h: 22, place: 'desk', q: 'teclado mecanico blanco tkl' },
  { id: 'teclado-rosa', cat: 'teclados', name: 'Teclado 65% rosa', desc: 'Retroiluminación pastel y teclas PBT.', tier: 1, art: 'keyboard', o: { base: '#f9a8d4', keys: '#fdf2f8', tkl: true, rgb: '#f472b6' }, w: 125, h: 20, place: 'desk', q: 'teclado mecanico rosa 65' },
  { id: 'teclado-inalambrico', cat: 'teclados', name: 'Teclado inalámbrico gris', desc: 'Silencioso y para varios dispositivos.', tier: 1, art: 'keyboard', o: { base: '#4b5160', keys: '#9ca3af' }, w: 175, h: 18, place: 'desk', q: 'teclado inalambrico silencioso' },

  // ---------- RATONES ----------
  { id: 'raton-rgb', cat: 'ratones', name: 'Ratón gaming RGB', desc: 'Sensor de 16.000 DPI y botones programables.', tier: 1, art: 'mouse', o: { color: '#15171d', rgb: 'rgb' }, w: 30, h: 15, place: 'desk', q: 'raton gaming rgb' },
  { id: 'raton-blanco', cat: 'ratones', name: 'Ratón inalámbrico ultraligero blanco', desc: 'Menos de 60 g, para shooters.', tier: 2, art: 'mouse', o: { color: '#f1f2f4' }, w: 30, h: 15, place: 'desk', q: 'raton inalambrico ligero blanco' },
  { id: 'raton-ergonomico', cat: 'ratones', name: 'Ratón vertical ergonómico', desc: 'Evita molestias en la muñeca.', tier: 1, art: 'mouse', o: { color: '#3a3f4b' }, w: 28, h: 20, place: 'desk', q: 'raton vertical ergonomico' },

  // ---------- AUDIO ----------
  { id: 'auriculares-rgb', cat: 'audio', name: 'Auriculares gaming con soporte', desc: 'Sonido 7.1 y micrófono con cancelación de ruido.', tier: 2, art: 'headset', o: { color: '#1b1d24', rgb: 'rgb' }, w: 80, h: 110, place: 'desk', q: 'auriculares gaming 7.1 soporte' },
  { id: 'auriculares-blancos', cat: 'audio', name: 'Auriculares inalámbricos blancos', desc: 'Batería de larga duración.', tier: 2, art: 'headset', o: { color: '#eef0f4' }, w: 80, h: 110, place: 'desk', q: 'auriculares gaming inalambricos blancos' },
  { id: 'micro-brazo', cat: 'audio', name: 'Micrófono USB con brazo', desc: 'Para streaming, podcast y Discord.', tier: 2, art: 'mic', o: { color: '#1a1c22', rgb: '#ff2d55' }, w: 120, h: 160, place: 'desk', q: 'microfono usb brazo streaming' },
  { id: 'micro-blanco', cat: 'audio', name: 'Micrófono de condensador blanco', desc: 'Con brazo articulado y antipop.', tier: 1, art: 'mic', o: { color: '#eceef2' }, w: 120, h: 160, place: 'desk', q: 'microfono condensador blanco brazo' },
  { id: 'altavoces', cat: 'audio', name: 'Altavoces de escritorio', desc: 'Pon dos y colócalos a cada lado del monitor.', tier: 2, art: 'speaker', o: { color: '#1f2128', rgb: '#22d3ee' }, w: 50, h: 85, place: 'desk', q: 'altavoces pc escritorio rgb' },
  { id: 'altavoces-madera', cat: 'audio', name: 'Altavoces de madera', desc: 'Sonido cálido y diseño clásico.', tier: 3, art: 'speaker', o: { color: '#8b5a2b' }, w: 54, h: 90, place: 'desk', q: 'altavoces estanteria madera bluetooth' },

  // ---------- ILUMINACIÓN ----------
  { id: 'tira-led-rgb', cat: 'iluminacion', name: 'Tira LED RGB 5 m', desc: 'Con app y sincronización con la música.', tier: 1, art: 'ledstrip', o: { color: 'rgb' }, w: 620, h: 12, place: 'wall', q: 'tira led rgb 5m app musica' },
  { id: 'tira-led-morada', cat: 'iluminacion', name: 'Tira LED morada neón', desc: 'Luz ambiente detrás de la mesa.', tier: 1, art: 'ledstrip', o: { color: '#a855f7' }, w: 620, h: 12, place: 'wall', q: 'tira led neon morada' },
  { id: 'lampara-pie-rgb', cat: 'iluminacion', name: 'Lámpara de pie RGB de esquina', desc: 'La que sale en todos los setups de TikTok.', tier: 1, art: 'floorlamp', o: { color: 'rgb' }, w: 60, h: 320, place: 'floor', q: 'lampara pie rgb esquina' },
  { id: 'lampara-pie-rosa', cat: 'iluminacion', name: 'Lámpara de pie LED rosa', desc: 'Luz ambiente suave.', tier: 1, art: 'floorlamp', o: { color: '#f472b6' }, w: 60, h: 320, place: 'floor', q: 'lampara pie led rosa' },
  { id: 'barra-monitor', cat: 'iluminacion', name: 'Lámpara de barra para monitor', desc: 'Ilumina la mesa sin reflejos en la pantalla.', tier: 2, art: 'lightbar', o: { light: '#fff4d6' }, w: 150, h: 60, place: 'desk', q: 'lampara barra monitor' },
  { id: 'paneles-hexagonales', cat: 'iluminacion', name: 'Paneles de luz hexagonales', desc: 'Modulares, con millones de colores.', tier: 2, art: 'hexpanels', o: { colors: ['#8b5cf6', '#22d3ee', '#ec4899', '#3b82f6', '#a855f7'] }, w: 230, h: 150, place: 'wall', q: 'paneles luz hexagonales led' },
  { id: 'neon-gg', cat: 'iluminacion', name: 'Letrero neón "GG"', desc: 'Neón LED para pared.', tier: 1, art: 'neon', o: { text: 'GG', color: '#ff2fd1' }, w: 200, h: 90, place: 'wall', q: 'letrero neon led gaming' },
  { id: 'neon-gameon', cat: 'iluminacion', name: 'Letrero neón "Game on"', desc: 'Luz azul neón USB.', tier: 1, art: 'neon', o: { text: 'Game on', color: '#22d3ee' }, w: 260, h: 90, place: 'wall', q: 'letrero neon game on' },
  { id: 'lampara-lava', cat: 'iluminacion', name: 'Lámpara de lava', desc: 'Toque retro relajante.', tier: 1, art: 'lavalamp', o: { color: '#f97316' }, w: 40, h: 110, place: 'desk', q: 'lampara de lava' },

  // ---------- DECORACIÓN ----------
  { id: 'planta-grande', cat: 'decoracion', name: 'Planta artificial grande', desc: 'Tipo monstera, sin cuidados.', tier: 1, art: 'plant', o: { kind: 'big' }, w: 130, h: 240, place: 'floor', q: 'planta artificial grande monstera' },
  { id: 'planta-pequena', cat: 'decoracion', name: 'Planta pequeña de escritorio', desc: 'Da vida a la mesa.', tier: 1, art: 'plant', o: { kind: 'small', pot: '#f4f1ea' }, w: 60, h: 80, place: 'desk', q: 'planta artificial pequeña maceta' },
  { id: 'cactus', cat: 'decoracion', name: 'Cactus en maceta', desc: 'Mini cactus decorativo.', tier: 1, art: 'plant', o: { kind: 'cactus', pot: '#e07a5f' }, w: 36, h: 60, place: 'desk', q: 'cactus artificial maceta mini' },
  { id: 'cuadro-retro', cat: 'decoracion', name: 'Cuadro retro synthwave', desc: 'Lámina enmarcada estilo años 80.', tier: 1, art: 'poster', o: { art: 'sunset' }, w: 150, h: 200, place: 'wall', q: 'cuadro synthwave retro' },
  { id: 'cuadro-espacio', cat: 'decoracion', name: 'Cuadro planeta y estrellas', desc: 'Lámina espacial con marco negro.', tier: 1, art: 'poster', o: { art: 'space' }, w: 150, h: 200, place: 'wall', q: 'cuadro espacio planetas lamina' },
  { id: 'cuadro-montanas', cat: 'decoracion', name: 'Cuadro de montañas minimalista', desc: 'Para un setup tranquilo.', tier: 1, art: 'poster', o: { art: 'mountains', frame: '#d6b38a' }, w: 150, h: 200, place: 'wall', q: 'cuadro montañas minimalista marco madera' },
  { id: 'estante', cat: 'decoracion', name: 'Estantería flotante con decoración', desc: 'Para libros, figuras y plantas.', tier: 1, art: 'shelf', o: {}, w: 230, h: 80, place: 'wall', q: 'estanteria flotante pared madera' },
  { id: 'alfombra-negra', cat: 'decoracion', name: 'Alfombra redonda gaming', desc: 'Protege el suelo de las ruedas de la silla.', tier: 1, art: 'rug', o: { color: '#1f2230', ring: '#7c3aed' }, w: 520, h: 90, place: 'rug', q: 'alfombra redonda gaming' },
  { id: 'alfombra-beige', cat: 'decoracion', name: 'Alfombra beige pelo corto', desc: 'Estilo nórdico.', tier: 1, art: 'rug', o: { color: '#d8c7ab', ring: '#efe5d3' }, w: 520, h: 90, place: 'rug', q: 'alfombra redonda beige pelo corto' },
  { id: 'paneles-acusticos', cat: 'decoracion', name: 'Paneles acústicos de pared', desc: 'Mejoran el sonido al grabar y decoran.', tier: 1, art: 'acoustic', o: { colors: ['#2a2d36', '#7c3aed'] }, w: 160, h: 160, place: 'wall', q: 'paneles acusticos pared' },
  { id: 'figura-robot', cat: 'decoracion', name: 'Figura robot coleccionable', desc: 'Pequeña figura para la mesa.', tier: 1, art: 'robot', o: { color: '#e5e7eb' }, w: 50, h: 70, place: 'desk', q: 'figura robot decoracion escritorio' },

  // ---------- ACCESORIOS ----------
  { id: 'alfombrilla-xl-rgb', cat: 'accesorios', name: 'Alfombrilla XXL RGB', desc: '90x40 cm con borde iluminado.', tier: 1, art: 'mousepad', o: { color: '#15171d', rgb: 'rgb' }, w: 330, h: 7, place: 'desk', q: 'alfombrilla xxl rgb 90x40' },
  { id: 'alfombrilla-rosa', cat: 'accesorios', name: 'Alfombrilla XL rosa', desc: 'Base de goma antideslizante.', tier: 1, art: 'mousepad', o: { color: '#f9a8d4' }, w: 330, h: 7, place: 'desk', q: 'alfombrilla xl rosa' },
  { id: 'alfombrilla-cuero', cat: 'accesorios', name: 'Protector de escritorio de cuero', desc: 'Elegante, en marrón.', tier: 1, art: 'mousepad', o: { color: '#6b4226' }, w: 360, h: 6, place: 'desk', q: 'protector escritorio cuero' },
  { id: 'webcam', cat: 'accesorios', name: 'Webcam Full HD', desc: 'Con micrófono y clip para el monitor.', tier: 1, art: 'webcam', o: { color: '#1b1d24' }, w: 50, h: 22, place: 'desk', q: 'webcam 1080p' },
];

window.PRODUCTS.forEach((p) => {
  p.layer = { rug: LAYER.rug, wall: LAYER.wall, floor: LAYER.floor, front: LAYER.front, desk: LAYER.ondesk }[p.place];
  if (p.cat === 'mesas') p.layer = LAYER.desk;
});

/* Setups de ejemplo. cx = centro horizontal, b = línea inferior (y). */
window.PRESETS = {
  gaming: {
    name: 'Gaming RGB', wall: '#1d2033', floor: 'dark',
    items: [
      ['alfombra-negra', 600, 690], ['tira-led-rgb', 600, 210], ['paneles-hexagonales', 330, 230], ['neon-gg', 880, 180],
      ['lampara-pie-rgb', 170, 615], ['mesa-gaming-rgb', 600, 615], ['pc-rgb-negro', 800, 389],
      ['monitor-curvo-34', 575, 389], ['alfombrilla-xl-rgb', 590, 390], ['teclado-rgb', 560, 389], ['raton-rgb', 690, 389],
      ['auriculares-rgb', 400, 389], ['micro-brazo', 395, 389], ['silla-gaming-roja', 600, 700],
    ],
  },
  minimal: {
    name: 'Minimal blanco', wall: '#eceae6', floor: 'light',
    items: [
      ['alfombra-beige', 600, 690], ['cuadro-montanas', 440, 260], ['estante', 800, 240],
      ['planta-grande', 170, 615], ['mesa-elevable-blanca', 600, 615], ['monitor-blanco', 600, 389],
      ['barra-monitor', 600, 266], ['teclado-blanco', 590, 389], ['raton-blanco', 690, 389],
      ['planta-pequena', 410, 389], ['altavoces-madera', 760, 389], ['silla-ergonomica-blanca', 610, 700],
    ],
  },
};
