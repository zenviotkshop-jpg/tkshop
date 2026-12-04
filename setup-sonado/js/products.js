/* Catálogo de productos reales (modelos muy recomendados en guías y reseñas de 2026).
   - q: lo que se busca en Amazon (modelo exacto). El enlace lleva tu tag de afiliado.
   - url (opcional): enlace directo al producto, ej. 'https://www.amazon.es/dp/B0XXXXXXXX'.
     Si lo pones, se usa en vez de la búsqueda.
   - img (opcional): foto del producto para el catálogo. Solo puedes usar fotos de Amazon
     si las sacas de su API oficial (PA-API); mientras tanto se usa el dibujo.
   - tier: 1 barato · 2 calidad-precio · 3 premium.  badge: 'popular' | 'calidad'
   - w/h: tamaño del dibujo en la habitación.  place: dónde aparece al añadirlo.
   No ponemos precios: Amazon solo permite mostrarlos si vienen de su API. */
window.CATEGORIES = [
  { id: 'mesas', name: 'Mesas', icon: '🪵' },
  { id: 'sillas', name: 'Sillas', icon: '💺' },
  { id: 'pcs', name: 'PCs y consolas', icon: '🎮' },
  { id: 'monitores', name: 'Monitores', icon: '🖥️' },
  { id: 'teclados', name: 'Teclados', icon: '⌨️' },
  { id: 'ratones', name: 'Ratones', icon: '🖱️' },
  { id: 'audio', name: 'Audio y streaming', icon: '🎧' },
  { id: 'iluminacion', name: 'Iluminación', icon: '💡' },
  { id: 'decoracion', name: 'Decoración', icon: '🪴' },
  { id: 'accesorios', name: 'Accesorios', icon: '🧩' },
];

window.PRODUCTS = [
  // ---------- MESAS ----------
  { id: 'flexispot-e7-pro', cat: 'mesas', name: 'FlexiSpot E7 Pro', desc: 'Escritorio elevable eléctrico muy estable (aguanta 180 kg). De los más recomendados.', tier: 3, badge: 'popular', art: 'desk', o: { style: 'column', top: '#b98552', leg: '#1f2128', wood: true }, w: 560, h: 235, place: 'floor', q: 'FlexiSpot E7 Pro' },
  { id: 'flexispot-eg1', cat: 'mesas', name: 'FlexiSpot EG1 elevable blanco', desc: 'La forma más barata de tener un escritorio elevable eléctrico.', tier: 2, badge: 'calidad', art: 'desk', o: { style: 'column', top: '#f2f2f0', leg: '#e1e3e8' }, w: 520, h: 235, place: 'floor', q: 'FlexiSpot EG1 escritorio elevable' },
  { id: 'mars-mgd140', cat: 'mesas', name: 'Mars Gaming MGD140 RGB', desc: 'Mesa gaming de 140 cm con superficie de carbono e iluminación RGB.', tier: 1, art: 'desk', o: { style: 'gaming', top: '#1b1d24', accent: '#ff2d55' }, w: 520, h: 230, place: 'floor', q: 'Mars Gaming MGD140 mesa gaming' },
  { id: 'mesa-l-led', cat: 'mesas', name: 'Escritorio gaming en L con LED', desc: 'Muy amplio: cabe doble monitor, torre y más. Ideal para esquinas.', tier: 2, art: 'desk', o: { style: 'gaming', top: '#202330', accent: '#22d3ee', lshape: true }, w: 620, h: 230, place: 'floor', q: 'escritorio gaming en L con led' },
  { id: 'vasagle-industrial', cat: 'mesas', name: 'VASAGLE escritorio industrial', desc: 'Madera rústica y metal negro. Barato y con mucho estilo.', tier: 1, badge: 'calidad', art: 'desk', o: { style: 'hairpin', top: '#8a5a35', leg: '#15161a', wood: true }, w: 480, h: 225, place: 'floor', q: 'VASAGLE escritorio industrial' },
  { id: 'escritorio-cajonera', cat: 'mesas', name: 'Escritorio blanco con cajonera', desc: 'Tres cajones para tenerlo todo recogido. Clásico de habitación.', tier: 1, art: 'desk', o: { style: 'drawers', top: '#f4f4f2', leg: '#9ca3af' }, w: 500, h: 230, place: 'floor', q: 'escritorio blanco con cajones' },

  // ---------- SILLAS ----------
  { id: 'corsair-tc100', cat: 'sillas', name: 'Corsair TC100 Relaxed (tela)', desc: 'Asiento ancho y transpirable. Señalada como la mejor calidad-precio.', tier: 2, badge: 'calidad', art: 'chair', o: { color: '#3b3f48', accent: '#50555f' }, w: 190, h: 330, place: 'front', q: 'Corsair TC100 Relaxed tela' },
  { id: 'newskill-kitsune-v2', cat: 'sillas', name: 'Newskill Kitsune V2', desc: 'Silla gaming española muy popular, reclinable y con cojines.', tier: 2, badge: 'popular', art: 'chair', o: { color: '#1d1f26', accent: '#e11d48' }, w: 190, h: 330, place: 'front', q: 'Newskill Kitsune V2' },
  { id: 'razer-iskur', cat: 'sillas', name: 'Razer Iskur V2 X', desc: 'Gama alta con muy buen soporte lumbar.', tier: 3, art: 'chair', o: { color: '#17191e', accent: '#44d62c' }, w: 190, h: 335, place: 'front', q: 'Razer Iskur V2 X' },
  { id: 'secretlab-titan', cat: 'sillas', name: 'Secretlab Titan Evo', desc: 'De las sillas gaming mejor valoradas del mundo.', tier: 3, art: 'chair', o: { color: '#22242b', accent: '#5b5f6b' }, w: 195, h: 340, place: 'front', q: 'Secretlab Titan Evo' },
  { id: 'silla-rosa', cat: 'sillas', name: 'Silla gaming blanca y rosa', desc: 'Para el setup rosa que se lleva en TikTok.', tier: 1, art: 'chair', o: { color: '#f3f4f6', accent: '#f472b6' }, w: 190, h: 330, place: 'front', q: 'silla gaming blanca rosa' },
  { id: 'sihoo-m18', cat: 'sillas', name: 'SIHOO M18 ergonómica', desc: 'Silla de malla barata y muy vendida para estudiar y trabajar.', tier: 1, badge: 'popular', art: 'chair', o: { color: '#2f333c', style: 'mesh' }, w: 180, h: 320, place: 'front', q: 'SIHOO M18 silla ergonomica' },

  // ---------- PCS Y CONSOLAS ----------
  { id: 'pc-rtx5060', cat: 'pcs', name: 'PC gaming completo RTX 5060', desc: 'Torre montada lista para jugar a todo en 1080p y 1440p.', tier: 3, badge: 'popular', art: 'pc', o: { case: '#16181f', rgb: 'rgb' }, w: 125, h: 235, place: 'floor', q: 'PC gaming RTX 5060' },
  { id: 'fractal-pop2-vision', cat: 'pcs', name: 'Fractal Design Pop 2 Vision', desc: 'Caja panorámica con 4 ventiladores ARGB. Top calidad-precio.', tier: 2, badge: 'calidad', art: 'pc', o: { case: '#15161b', rgb: 'rgb', pano: true }, w: 140, h: 235, place: 'floor', q: 'Fractal Design Pop 2 Vision' },
  { id: 'lian-li-o11-blanca', cat: 'pcs', name: 'Lian Li O11 Vision blanca', desc: 'La caja "pecera" de los setups blancos más bonitos.', tier: 3, art: 'pc', o: { case: '#eceef2', glass: '#1a2233', rgb: '#38bdf8', pano: true }, w: 150, h: 230, place: 'floor', q: 'Lian Li O11 Vision blanca' },
  { id: 'msi-forge-100m', cat: 'pcs', name: 'MSI MAG Forge 100M', desc: 'Caja barata con cristal y ventiladores ARGB para montarte el PC.', tier: 1, art: 'pc', o: { case: '#1c1a24', rgb: '#a855f7' }, w: 120, h: 225, place: 'floor', q: 'MSI MAG Forge 100M' },
  { id: 'ps5-slim', cat: 'pcs', name: 'PlayStation 5 Slim', desc: 'La consola más vendida. Ponla en vertical junto al monitor.', tier: 3, badge: 'popular', art: 'ps5', o: {}, w: 62, h: 150, place: 'desk', q: 'PlayStation 5 Slim' },
  { id: 'switch-2', cat: 'pcs', name: 'Nintendo Switch 2', desc: 'En su base, lista para jugar en la tele o el monitor.', tier: 3, badge: 'popular', art: 'switch2', o: {}, w: 120, h: 72, place: 'desk', q: 'Nintendo Switch 2' },
  { id: 'xbox-series-x', cat: 'pcs', name: 'Xbox Series X', desc: 'Torre compacta y potente con Game Pass.', tier: 3, art: 'xbox', o: {}, w: 70, h: 145, place: 'desk', q: 'Xbox Series X' },
  { id: 'lenovo-loq', cat: 'pcs', name: 'Lenovo LOQ 15 (portátil gaming)', desc: 'Portátil gaming con muy buena relación calidad-precio.', tier: 3, art: 'laptop', o: { color: '#2a2d36' }, w: 165, h: 102, place: 'desk', q: 'Lenovo LOQ 15 portatil gaming' },
  { id: 'mando-xbox', cat: 'pcs', name: 'Mando inalámbrico Xbox', desc: 'El mando más compatible con PC.', tier: 2, art: 'controller', o: { color: '#1f2126' }, w: 60, h: 26, place: 'desk', q: 'mando inalambrico Xbox' },
  { id: '8bitdo-ultimate', cat: 'pcs', name: '8BitDo Ultimate 2C', desc: 'Mando barato con joysticks Hall Effect (sin drift).', tier: 1, badge: 'calidad', art: 'controller', o: { color: '#eceef2' }, w: 58, h: 25, place: 'desk', q: '8BitDo Ultimate 2C' },

  // ---------- MONITORES ----------
  { id: 'aoc-q27g4xf', cat: 'monitores', name: 'AOC Q27G4XF 27" QHD 180 Hz', desc: 'El monitor 27" calidad-precio más recomendado de 2026.', tier: 2, badge: 'calidad', art: 'monitor', o: { screen: ['#f43f5e', '#f59e0b'], rgb: '#e11d48' }, w: 235, h: 175, place: 'desk', q: 'AOC Q27G4XF' },
  { id: 'lg-27gs75q', cat: 'monitores', name: 'LG UltraGear 27GS75Q 200 Hz', desc: 'IPS 1440p a 200 Hz con HDR400. Muy completo.', tier: 2, badge: 'popular', art: 'monitor', o: { screen: ['#7c3aed', '#06b6d4'] }, w: 235, h: 175, place: 'desk', q: 'LG UltraGear 27GS75Q' },
  { id: 'aoc-24g4x', cat: 'monitores', name: 'AOC 24G4X 24" 180 Hz', desc: 'Monitor gaming barato y rápido para empezar.', tier: 1, art: 'monitor', o: { screen: ['#0ea5e9', '#6366f1'], rgb: '#e11d48' }, w: 205, h: 160, place: 'desk', q: 'AOC 24G4X' },
  { id: 'samsung-g5-34', cat: 'monitores', name: 'Samsung Odyssey G5 34" curvo', desc: 'Ultrapanorámico 21:9 curvo para máxima inmersión.', tier: 2, art: 'monitor', o: { screen: ['#0ea5e9', '#22c55e'], curved: true }, w: 320, h: 170, place: 'desk', q: 'Samsung Odyssey G5 34 curvo' },
  { id: 'asus-xg27aqdmg', cat: 'monitores', name: 'ASUS ROG Strix OLED XG27AQDMG', desc: 'Pantalla OLED: negros perfectos y colores brutales.', tier: 3, art: 'monitor', o: { screen: ['#020617', '#7c3aed'], thin: true, rgb: '#ff2d55' }, w: 235, h: 172, place: 'desk', q: 'ASUS ROG Strix XG27AQDMG' },
  { id: 'monitor-blanco', cat: 'monitores', name: 'Monitor gaming 27" blanco', desc: 'Marco fino y peana redonda, perfecto para setups claros.', tier: 2, art: 'monitor', o: { screen: ['#fbcfe8', '#a5b4fc'], frame: '#f1f2f4', stand: '#e5e7eb', base: 'round' }, w: 235, h: 175, place: 'desk', q: 'monitor gaming 27 blanco' },

  // ---------- TECLADOS ----------
  { id: 'redragon-k617', cat: 'teclados', name: 'Redragon K617 Fizz', desc: 'Mecánico 60% súper popular y barato. Rosa, blanco o negro.', tier: 1, badge: 'popular', art: 'keyboard', o: { base: '#f9fafb', keys: '#fbcfe8', tkl: true, rgb: '#f472b6' }, w: 115, h: 20, place: 'desk', q: 'Redragon K617 Fizz' },
  { id: 'aula-f75', cat: 'teclados', name: 'AULA F75', desc: 'El teclado viral: sonido "thock", inalámbrico y muy barato para lo que es.', tier: 1, badge: 'calidad', art: 'keyboard', o: { base: '#d8d2c7', keys: '#efeae0', accentKeys: '#f97316', tkl: true }, w: 130, h: 22, place: 'desk', q: 'AULA F75 teclado' },
  { id: 'logitech-g213', cat: 'teclados', name: 'Logitech G213 Prodigy', desc: 'Membrana con RGB, resistente a líquidos. De los más vendidos.', tier: 1, art: 'keyboard', o: { base: '#16181d', keys: '#24272e', rgb: 'rgb' }, w: 185, h: 22, place: 'desk', q: 'Logitech G213 Prodigy' },
  { id: 'hyperx-alloy-origins', cat: 'teclados', name: 'HyperX Alloy Origins Core', desc: 'TKL mecánico de aluminio, robusto y con buenos switches.', tier: 2, art: 'keyboard', o: { base: '#1b1d22', keys: '#2a2e38', tkl: true, rgb: 'rgb' }, w: 145, h: 23, place: 'desk', q: 'HyperX Alloy Origins Core' },
  { id: 'keychron-k2', cat: 'teclados', name: 'Keychron K2', desc: 'Inalámbrico, 75%, para jugar y trabajar. Gran clásico.', tier: 2, art: 'keyboard', o: { base: '#3a3d45', keys: '#5a5e68', accentKeys: '#f97316', tkl: true }, w: 135, h: 23, place: 'desk', q: 'Keychron K2' },
  { id: 'razer-blackwidow-v4', cat: 'teclados', name: 'Razer BlackWidow V4', desc: 'Gama alta con rueda multimedia y RGB espectacular.', tier: 3, art: 'keyboard', o: { base: '#101114', keys: '#202228', rgb: 'rgb' }, w: 190, h: 25, place: 'desk', q: 'Razer BlackWidow V4' },

  // ---------- RATONES ----------
  { id: 'logitech-g305', cat: 'ratones', name: 'Logitech G305 Lightspeed', desc: 'Inalámbrico, ligero y con batería eterna. El ratón calidad-precio de 2026.', tier: 1, badge: 'calidad', art: 'mouse', o: { color: '#1a1c22' }, w: 30, h: 15, place: 'desk', q: 'Logitech G305 Lightspeed' },
  { id: 'logitech-g502-hero', cat: 'ratones', name: 'Logitech G502 HERO', desc: 'El ratón gaming más famoso: 11 botones y pesos ajustables.', tier: 1, badge: 'popular', art: 'mouse', o: { color: '#17191e', rgb: '#38bdf8', big: true }, w: 34, h: 17, place: 'desk', q: 'Logitech G502 HERO' },
  { id: 'logitech-g203', cat: 'ratones', name: 'Logitech G203 Lightsync', desc: 'Barato, fiable y con RGB. Perfecto para empezar.', tier: 1, art: 'mouse', o: { color: '#f1f2f4', rgb: 'rgb' }, w: 29, h: 15, place: 'desk', q: 'Logitech G203 Lightsync' },
  { id: 'attack-shark-r1', cat: 'ratones', name: 'Attack Shark R1', desc: 'Ultraligero e inalámbrico por muy poco dinero. Viral en 2025-2026.', tier: 1, art: 'mouse', o: { color: '#e8e9ec' }, w: 29, h: 14, place: 'desk', q: 'Attack Shark R1 raton' },
  { id: 'gpro-superlight-2', cat: 'ratones', name: 'Logitech G Pro X Superlight 2', desc: 'El favorito de los profesionales de eSports.', tier: 3, art: 'mouse', o: { color: '#ff3d8b' }, w: 30, h: 14, place: 'desk', q: 'Logitech G Pro X Superlight 2' },
  { id: 'mx-master-3s', cat: 'ratones', name: 'Logitech MX Master 3S', desc: 'El mejor ratón para estudiar y trabajar.', tier: 3, art: 'mouse', o: { color: '#3a3f4b', big: true }, w: 34, h: 18, place: 'desk', q: 'Logitech MX Master 3S' },

  // ---------- AUDIO ----------
  { id: 'hyperx-cloud-iii', cat: 'audio', name: 'HyperX Cloud III', desc: 'Cómodos durante horas y con muy buen sonido.', tier: 2, badge: 'popular', art: 'headset', o: { color: '#1b1d24', accent: '#e11d48' }, w: 80, h: 110, place: 'desk', q: 'HyperX Cloud III' },
  { id: 'logitech-g435', cat: 'audio', name: 'Logitech G435 inalámbricos', desc: 'Ligeros, inalámbricos y en colores. Muy baratos.', tier: 1, badge: 'calidad', art: 'headset', o: { color: '#eceef2', accent: '#a78bfa' }, w: 80, h: 110, place: 'desk', q: 'Logitech G435' },
  { id: 'blackshark-v2-x', cat: 'audio', name: 'Razer BlackShark V2 X', desc: 'Los baratos que más se recomiendan para shooters.', tier: 1, art: 'headset', o: { color: '#15171c', accent: '#44d62c' }, w: 80, h: 110, place: 'desk', q: 'Razer BlackShark V2 X' },
  { id: 'gpro-x2', cat: 'audio', name: 'Logitech G Pro X 2 Lightspeed', desc: 'De los mejores inalámbricos del mercado.', tier: 3, art: 'headset', o: { color: '#22242a', rgb: 'rgb' }, w: 80, h: 110, place: 'desk', q: 'Logitech G Pro X 2 Lightspeed' },
  { id: 'hyperx-quadcast-s', cat: 'audio', name: 'HyperX QuadCast S', desc: 'El micro de streamer por excelencia, con luz RGB.', tier: 2, badge: 'popular', art: 'tubemic', o: { glow: 'rgb' }, w: 60, h: 130, place: 'desk', q: 'HyperX QuadCast S' },
  { id: 'fifine-am8', cat: 'audio', name: 'FIFINE AmpliGame AM8', desc: 'Micro USB/XLR barato que suena muy por encima de su precio.', tier: 1, badge: 'calidad', art: 'mic', o: { color: '#1a1c22', rgb: '#ff2d55' }, w: 120, h: 160, place: 'desk', q: 'FIFINE AmpliGame AM8' },
  { id: 'rode-podmic-usb', cat: 'audio', name: 'RØDE PodMic USB', desc: 'Calidad de estudio para podcast y stream.', tier: 3, art: 'mic', o: { color: '#2a2c33' }, w: 120, h: 160, place: 'desk', q: 'RODE PodMic USB' },
  { id: 'creative-pebble', cat: 'audio', name: 'Creative Pebble V3', desc: 'Los altavoces baratos más vendidos para el escritorio.', tier: 1, badge: 'popular', art: 'pebble', o: { color: '#1b1d22' }, w: 46, h: 46, place: 'desk', q: 'Creative Pebble V3' },
  { id: 'edifier-r1280db', cat: 'audio', name: 'Edifier R1280DB', desc: 'Altavoces de madera con Bluetooth y sonido muy cálido.', tier: 2, badge: 'calidad', art: 'speaker', o: { color: '#8b5a2b' }, w: 54, h: 92, place: 'desk', q: 'Edifier R1280DB' },

  // ---------- ILUMINACIÓN ----------
  { id: 'govee-tira-rgbic', cat: 'iluminacion', name: 'Govee tira LED RGBIC', desc: 'Varios colores a la vez, app y modo música. La más vendida.', tier: 1, badge: 'popular', art: 'ledstrip', o: { color: 'rgb' }, w: 620, h: 12, place: 'wall', q: 'Govee tira LED RGBIC' },
  { id: 'govee-neon-rope', cat: 'iluminacion', name: 'Govee Neon Rope Light', desc: 'Tubo de neón flexible para dibujar formas en la pared o la mesa.', tier: 2, art: 'ledstrip', o: { color: '#a855f7', thick: true }, w: 560, h: 16, place: 'wall', q: 'Govee Neon Rope Light' },
  { id: 'govee-floor-lamp', cat: 'iluminacion', name: 'Govee lámpara de pie RGBIC', desc: 'La lámpara de esquina que sale en todos los setups.', tier: 2, badge: 'popular', art: 'floorlamp', o: { color: 'rgb' }, w: 60, h: 330, place: 'floor', q: 'Govee lampara de pie RGBIC' },
  { id: 'lampara-pie-rosa', cat: 'iluminacion', name: 'Lámpara de pie LED rosa', desc: 'Versión barata para dar luz ambiente.', tier: 1, art: 'floorlamp', o: { color: '#f472b6' }, w: 60, h: 320, place: 'floor', q: 'lampara de pie led esquina' },
  { id: 'govee-hexa', cat: 'iluminacion', name: 'Govee Glide Hexa paneles', desc: 'Hexágonos de luz modulares para la pared.', tier: 2, badge: 'calidad', art: 'hexpanels', o: { colors: ['#8b5cf6', '#22d3ee', '#ec4899', '#3b82f6', '#a855f7'] }, w: 230, h: 150, place: 'wall', q: 'Govee Glide Hexa' },
  { id: 'nanoleaf-shapes', cat: 'iluminacion', name: 'Nanoleaf Shapes Hexagons', desc: 'Los paneles de luz premium, táctiles y con ritmo musical.', tier: 3, art: 'hexpanels', o: { colors: ['#f97316', '#f43f5e', '#eab308', '#fb7185', '#f59e0b'] }, w: 230, h: 150, place: 'wall', q: 'Nanoleaf Shapes Hexagons' },
  { id: 'benq-screenbar-halo', cat: 'iluminacion', name: 'BenQ ScreenBar Halo', desc: 'La mejor lámpara de monitor: ilumina sin reflejos.', tier: 3, art: 'lightbar', o: { light: '#fff4d6' }, w: 150, h: 60, place: 'desk', q: 'BenQ ScreenBar Halo' },
  { id: 'quntis-barra', cat: 'iluminacion', name: 'Quntis lámpara de monitor', desc: 'Alternativa barata a la BenQ.', tier: 1, badge: 'calidad', art: 'lightbar', o: { light: '#fff8e7' }, w: 145, h: 60, place: 'desk', q: 'Quntis lampara monitor' },
  { id: 'neon-gg', cat: 'iluminacion', name: 'Letrero neón LED "GG"', desc: 'Neón para la pared, con USB.', tier: 1, art: 'neon', o: { text: 'GG', color: '#ff2fd1' }, w: 200, h: 90, place: 'wall', q: 'letrero neon led gaming' },
  { id: 'neon-gameon', cat: 'iluminacion', name: 'Letrero neón LED "Game on"', desc: 'Luz neón azul para la pared.', tier: 1, art: 'neon', o: { text: 'Game on', color: '#22d3ee' }, w: 260, h: 90, place: 'wall', q: 'letrero neon game on' },
  { id: 'lampara-luna', cat: 'iluminacion', name: 'Lámpara Luna 3D', desc: 'Luz cálida relajante, muy de regalo.', tier: 1, art: 'moonlamp', o: {}, w: 60, h: 72, place: 'desk', q: 'lampara luna 3D' },
  { id: 'lampara-lava', cat: 'iluminacion', name: 'Lámpara de lava', desc: 'Toque retro que nunca falla.', tier: 1, art: 'lavalamp', o: { color: '#f97316' }, w: 40, h: 110, place: 'desk', q: 'lampara de lava' },

  // ---------- DECORACIÓN ----------
  { id: 'divoom-pixoo-64', cat: 'decoracion', name: 'Divoom Pixoo 64', desc: 'Marco de pixel art con reloj y animaciones. Viral en setups.', tier: 2, badge: 'popular', art: 'pixel', o: {}, w: 90, h: 104, place: 'desk', q: 'Divoom Pixoo 64' },
  { id: 'lego-bonsai', cat: 'decoracion', name: 'LEGO Botanicals Bonsái', desc: 'Planta que no se muere y que montas tú. Queda genial en la mesa.', tier: 2, art: 'bonsai', o: {}, w: 90, h: 90, place: 'desk', q: 'LEGO Bonsai 10281' },
  { id: 'planta-grande', cat: 'decoracion', name: 'Planta artificial grande', desc: 'Tipo monstera, sin cuidados.', tier: 1, art: 'plant', o: { kind: 'big' }, w: 130, h: 240, place: 'floor', q: 'planta artificial grande monstera' },
  { id: 'planta-pequena', cat: 'decoracion', name: 'Planta pequeña de escritorio', desc: 'Da vida a la mesa.', tier: 1, art: 'plant', o: { kind: 'small', pot: '#f4f1ea' }, w: 60, h: 80, place: 'desk', q: 'planta artificial pequeña maceta' },
  { id: 'cactus', cat: 'decoracion', name: 'Cactus en maceta', desc: 'Mini cactus decorativo.', tier: 1, art: 'plant', o: { kind: 'cactus', pot: '#e07a5f' }, w: 36, h: 60, place: 'desk', q: 'cactus artificial maceta mini' },
  { id: 'cuadro-retro', cat: 'decoracion', name: 'Cuadro retro synthwave', desc: 'Lámina enmarcada estilo años 80.', tier: 1, art: 'poster', o: { art: 'sunset' }, w: 150, h: 200, place: 'wall', q: 'cuadro synthwave retro' },
  { id: 'cuadro-espacio', cat: 'decoracion', name: 'Cuadro planeta y estrellas', desc: 'Lámina espacial con marco negro.', tier: 1, art: 'poster', o: { art: 'space' }, w: 150, h: 200, place: 'wall', q: 'cuadro espacio planetas lamina' },
  { id: 'cuadro-montanas', cat: 'decoracion', name: 'Cuadro de montañas', desc: 'Minimalista, para un setup tranquilo.', tier: 1, art: 'poster', o: { art: 'mountains', frame: '#d6b38a' }, w: 150, h: 200, place: 'wall', q: 'cuadro montañas minimalista marco madera' },
  { id: 'estante', cat: 'decoracion', name: 'Estantería flotante', desc: 'Para libros, figuras y plantas.', tier: 1, art: 'shelf', o: {}, w: 230, h: 80, place: 'wall', q: 'estanteria flotante pared madera' },
  { id: 'paneles-acusticos', cat: 'decoracion', name: 'Paneles acústicos', desc: 'Mejoran el sonido al grabar y decoran.', tier: 1, art: 'acoustic', o: { colors: ['#2a2d36', '#7c3aed'] }, w: 160, h: 160, place: 'wall', q: 'paneles acusticos pared' },
  { id: 'alfombra-gaming', cat: 'decoracion', name: 'Alfombra redonda gaming', desc: 'Protege el suelo de las ruedas de la silla.', tier: 1, art: 'rug', o: { color: '#1f2230', ring: '#7c3aed' }, w: 520, h: 90, place: 'rug', q: 'alfombra redonda gaming' },
  { id: 'alfombra-beige', cat: 'decoracion', name: 'Alfombra beige pelo corto', desc: 'Estilo nórdico.', tier: 1, art: 'rug', o: { color: '#d8c7ab', ring: '#efe5d3' }, w: 520, h: 90, place: 'rug', q: 'alfombra redonda beige pelo corto' },
  { id: 'figura-robot', cat: 'decoracion', name: 'Figura robot coleccionable', desc: 'Pequeña figura para la mesa.', tier: 1, art: 'robot', o: { color: '#e5e7eb' }, w: 50, h: 70, place: 'desk', q: 'figura robot decoracion escritorio' },
  { id: 'ventana', cat: 'decoracion', name: 'Ventana', desc: 'No es un producto: añádela para que se parezca a tu habitación.', tier: 0, noBuy: true, art: 'window', o: {}, w: 220, h: 230, place: 'wall' },

  // ---------- ACCESORIOS ----------
  { id: 'alfombrilla-rgb', cat: 'accesorios', name: 'Alfombrilla XXL RGB', desc: '80x30 cm con borde iluminado. La mejor calidad-precio.', tier: 1, badge: 'calidad', art: 'mousepad', o: { color: '#15171d', rgb: 'rgb' }, w: 330, h: 7, place: 'desk', q: 'alfombrilla RGB XXL' },
  { id: 'alfombrilla-rosa', cat: 'accesorios', name: 'Alfombrilla XL rosa', desc: 'Base de goma antideslizante.', tier: 1, art: 'mousepad', o: { color: '#f9a8d4' }, w: 330, h: 7, place: 'desk', q: 'alfombrilla xl rosa' },
  { id: 'alfombrilla-cuero', cat: 'accesorios', name: 'Protector de escritorio de cuero', desc: 'Elegante, en marrón.', tier: 1, art: 'mousepad', o: { color: '#6b4226' }, w: 360, h: 6, place: 'desk', q: 'protector escritorio cuero' },
  { id: 'logitech-c920', cat: 'accesorios', name: 'Logitech C920 HD Pro', desc: 'La webcam más usada del mundo.', tier: 2, badge: 'popular', art: 'webcam', o: { color: '#1b1d24' }, w: 52, h: 22, place: 'desk', q: 'Logitech C920' },
  { id: 'stream-deck', cat: 'accesorios', name: 'Elgato Stream Deck MK.2', desc: '15 botones para controlar tu stream con un toque.', tier: 3, art: 'streamdeck', o: {}, w: 62, h: 40, place: 'desk', q: 'Elgato Stream Deck MK.2' },
  { id: 'elgato-key-light', cat: 'accesorios', name: 'Elgato Key Light Air', desc: 'Luz de estudio para salir bien en cámara.', tier: 3, art: 'keylight', o: {}, w: 110, h: 260, place: 'desk', q: 'Elgato Key Light Air' },
];

const LAYER = { rug: 0, wall: 1, floor: 2, desk: 3, ondesk: 4, front: 5 };
const GLOW_ART = { ledstrip: 1, floorlamp: 1, neon: 1, hexpanels: 1, lightbar: 1, lavalamp: 1, moonlamp: 1, pixel: 1, keylight: 1, tubemic: 1 };
window.PRODUCTS.forEach((p) => {
  p.layer = p.cat === 'mesas' ? LAYER.desk : { rug: LAYER.rug, wall: LAYER.wall, floor: LAYER.floor, front: LAYER.front, desk: LAYER.ondesk }[p.place];
  // color con el que "ilumina" la pared (para el modo noche)
  const o = p.o || {};
  if (GLOW_ART[p.art]) p.glow = o.color || o.light || o.glow || (o.colors && o.colors[0]) || '#fff3c4';
  else if (p.art === 'pc' && o.rgb) p.glow = o.rgb;
  else if (p.art === 'monitor') p.glow = (o.screen || ['#6d28d9'])[0];
  else if (p.art === 'desk' && o.accent) p.glow = o.accent;
  if (p.glow === 'rgb') p.glow = '#8b5cf6';
  if (p.art === 'monitor' || p.art === 'desk') p.softGlow = true;
});

/* Setups de ejemplo. [id, centro x, línea inferior y, escala] */
window.PRESETS = {
  gaming: {
    name: 'Gaming RGB', wall: '#1d2033', floor: 'dark', wallStyle: 'liso', light: 'noche',
    items: [
      ['alfombra-gaming', 600, 690], ['govee-tira-rgbic', 600, 210], ['govee-hexa', 330, 230], ['neon-gg', 880, 180],
      ['govee-floor-lamp', 170, 615], ['mars-mgd140', 600, 615], ['fractal-pop2-vision', 790, 389],
      ['samsung-g5-34', 565, 389], ['alfombrilla-rgb', 580, 390], ['logitech-g213', 550, 389], ['logitech-g502-hero', 680, 389],
      ['hyperx-cloud-iii', 395, 389], ['hyperx-quadcast-s', 455, 389], ['newskill-kitsune-v2', 600, 700],
    ],
  },
  minimal: {
    name: 'Minimal blanco', wall: '#eceae6', floor: 'light', wallStyle: 'liso', light: 'dia',
    items: [
      ['ventana', 220, 330], ['alfombra-beige', 600, 690], ['cuadro-montanas', 470, 250], ['estante', 830, 240],
      ['planta-grande', 1060, 615], ['flexispot-eg1', 600, 615], ['monitor-blanco', 600, 384],
      ['benq-screenbar-halo', 600, 266], ['aula-f75', 590, 384], ['attack-shark-r1', 690, 384],
      ['lego-bonsai', 400, 384], ['edifier-r1280db', 770, 384], ['sihoo-m18', 610, 700],
    ],
  },
  rosa: {
    name: 'Setup rosa', wall: '#f3d4e0', floor: 'white', wallStyle: 'paneles', light: 'dia',
    items: [
      ['alfombra-beige', 600, 690], ['neon-gameon', 600, 170], ['cuadro-retro', 300, 270], ['estante', 900, 250],
      ['lampara-pie-rosa', 1050, 615], ['escritorio-cajonera', 600, 615], ['monitor-blanco', 560, 389],
      ['alfombrilla-rosa', 570, 390], ['redragon-k617', 560, 389], ['logitech-g203', 640, 389],
      ['logitech-g435', 400, 389], ['lampara-luna', 715, 389], ['silla-rosa', 590, 700],
    ],
  },
  streamer: {
    name: 'Streamer', wall: '#16232b', floor: 'gray', wallStyle: 'ladrillo', light: 'noche',
    items: [
      ['alfombra-gaming', 600, 690], ['paneles-acusticos', 300, 260], ['nanoleaf-shapes', 880, 220], ['govee-neon-rope', 600, 200],
      ['mesa-l-led', 600, 615], ['lian-li-o11-blanca', 1000, 615], ['lg-27gs75q', 540, 389], ['aoc-24g4x', 760, 389],
      ['logitech-c920', 540, 222], ['elgato-key-light', 330, 389], ['hyperx-alloy-origins', 540, 389], ['gpro-superlight-2', 640, 389],
      ['stream-deck', 450, 389], ['fifine-am8', 650, 389], ['secretlab-titan', 590, 700],
    ],
  },
};
