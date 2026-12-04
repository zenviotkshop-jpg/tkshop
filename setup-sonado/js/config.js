/* ====== CONFIGURACIÓN DE LA WEB: solo tienes que tocar este archivo ====== */
window.SITE_CONFIG = {
  siteName: 'Mi Setup Soñado',

  // --- Amazon Afiliados (https://afiliados.amazon.es) ---
  // Tu ID de seguimiento, termina en -21 en Amazon España.
  amazonTag: 'TU-TAG-21',
  amazonDomain: 'www.amazon.es',

  // --- Google AdSense (https://adsense.google.com) ---
  // Deja '' hasta que AdSense apruebe tu web: mientras tanto se ven huecos de muestra.
  adsenseClient: '', // ej: 'ca-pub-1234567890123456'
  adSlots: {
    top: '',      // banner horizontal arriba
    feed: '',     // anuncio entre productos del catálogo
    sidebar: '',  // lateral del creador de setups
    footer: '',   // abajo de la página
  },
};

/* Habitaciones reales para usar de fondo (fotos en img/habitaciones/). Ejemplo:
   { src: 'img/habitaciones/blanca.jpg', name: 'Pared blanca y parquet' } */
window.ROOM_PHOTOS = [];
