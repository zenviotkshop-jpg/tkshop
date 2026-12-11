/* =====================================================================
   CONFIGURACIÓN DE LA WEB: rellena esto antes de subirla.
   Es lo único que tienes que tocar. Después ejecuta  node tools/generar.mjs
   para que el dominio se copie al sitemap y a las páginas de cada carrera.
   ===================================================================== */
window.SITE = {
  nombre: "Tu Ruta Académica",
  dominio: "https://www.tu-dominio.es",   // tu dominio, sin barra al final

  /* Datos del titular (obligatorios por ley en el aviso legal: LSSI art. 10) */
  titular: "",        // tu nombre y apellidos, o el nombre de tu empresa
  nif: "",            // tu DNI/NIF o el CIF de la empresa
  direccion: "",      // dirección postal (puede ser la de tu domicilio fiscal)
  email: "",          // correo de contacto, p. ej. hola@tu-dominio.es

  /* Google AdSense: déjalo vacío hasta que Google apruebe tu web */
  adsense: "",        // tu ID de editor, p. ej. "ca-pub-1234567890123456"
  bloques: {          // IDs de los bloques de anuncios que crees en AdSense (opcional)
    banner: "",       // anuncio horizontal
    box: "",          // anuncio cuadrado
    inlist: ""        // anuncio dentro de la lista de carreras
  },
  anunciosNoPersonalizados: true, // recomendado: gran parte del público es menor de edad
  cmpDeGoogle: true,  // true = usas "Privacidad y mensajes" de AdSense para el aviso de cookies de los anuncios

  /* Google Analytics 4 (opcional): p. ej. "G-ABC123XYZ" */
  analytics: "",

  /* Mientras no haya anuncios, ¿enseñar los huecos grises de "Publicidad"? Ponlo en false al publicar */
  verHuecos: true
};

/* ===================== No hace falta tocar nada de aquí abajo ===================== */
(function () {
  var S = window.SITE, d = document, KEY = "ruta-consent";
  var lsGet = function (k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } };
  var lsSet = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  /* Google Consent Mode v2: todo denegado hasta que la persona acepte */
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () { dataLayer.push(arguments); };
  gtag("consent", "default", { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied", analytics_storage: "denied", wait_for_update: 500 });

  var loadScript = function (src, attrs) {
    var s = d.createElement("script"); s.async = true; s.src = src;
    for (var k in attrs || {}) s.setAttribute(k, attrs[k]);
    d.head.appendChild(s);
  };

  var applyConsent = function (c) {
    var u = { analytics_storage: c && c.analytics ? "granted" : "denied" };
    if (!(S.adsense && S.cmpDeGoogle)) { /* con el aviso de Google, es Google quien decide lo de los anuncios */
      u.ad_storage = u.ad_user_data = c && c.ads ? "granted" : "denied";
      u.ad_personalization = c && c.ads && !S.anunciosNoPersonalizados ? "granted" : "denied";
    }
    gtag("consent", "update", u);
  };

  /* aviso de cookies propio: solo hace falta si hay Analytics, o anuncios sin el aviso de Google */
  var needBanner = function () { return !!(S.analytics || (S.adsense && !S.cmpDeGoogle)); };
  var css = ".ck{position:fixed;left:12px;right:12px;bottom:12px;z-index:50;max-width:620px;margin:0 auto;background:#fff;color:#0f2a3d;border-radius:18px;box-shadow:0 20px 60px -15px rgba(15,42,61,.45);padding:20px 22px;font:15px/1.5 Archivo,system-ui,sans-serif;border:1px solid #d6e5ee}" +
    ".ck h2{font-size:18px;margin:0 0 6px}.ck p{margin:0 0 12px;color:#4c6577}.ck a{color:#2a5bd7}" +
    ".ck .ckb{display:flex;flex-wrap:wrap;gap:8px}.ck button{font:600 15px Archivo,system-ui,sans-serif;min-height:44px;padding:8px 18px;border-radius:999px;cursor:pointer;border:2px solid #2a5bd7}" +
    ".ck .ck-a,.ck .ck-r{background:#2a5bd7;color:#fff}.ck .ck-c{background:#fff;color:#2a5bd7}" +
    ".ck label{display:flex;gap:10px;align-items:flex-start;margin:8px 0;font-size:14.5px}.ck label input{width:20px;height:20px;margin-top:2px}.ck .ckopts{display:none;margin:0 0 12px}.ck.cfg .ckopts{display:block}";

  window.abrirCookies = function () {
    if (!needBanner()) { alert("Esta web no usa cookies de seguimiento propias. Los anuncios gestionan su consentimiento con el aviso de Google."); return; }
    var old = d.getElementById("ck"); if (old) old.remove();
    if (!d.getElementById("ck-css")) { var st = d.createElement("style"); st.id = "ck-css"; st.textContent = css; d.head.appendChild(st); }
    var c = lsGet(KEY) || {};
    var box = d.createElement("div"); box.className = "ck"; box.id = "ck"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Aviso de cookies");
    box.innerHTML = '<h2>Tu privacidad</h2><p>Usamos cookies propias necesarias para que la web funcione y, si nos dejas, cookies de terceros para medir las visitas' + (S.adsense ? ' y mostrar anuncios' : '') + '. Puedes cambiarlo cuando quieras. <a href="' + (d.body.dataset.raiz || "") + 'cookies.html">Más información</a>.</p>' +
      '<div class="ckopts"><label><input type="checkbox" checked disabled> <span><b>Necesarias</b>: guardan tu progreso en los tests y tu municipio en este navegador.</span></label>' +
      (S.analytics ? '<label><input type="checkbox" id="ck-an" ' + (c.analytics ? "checked" : "") + '> <span><b>Analítica</b> (Google Analytics): cuántas personas visitan cada página.</span></label>' : "") +
      (S.adsense && !S.cmpDeGoogle ? '<label><input type="checkbox" id="ck-ad" ' + (c.ads ? "checked" : "") + '> <span><b>Publicidad</b> (Google AdSense): anuncios que financian la web.</span></label>' : "") + '</div>' +
      '<div class="ckb"><button class="ck-a" type="button">Aceptar todas</button><button class="ck-r" type="button">Rechazar todas</button><button class="ck-c" type="button">Configurar</button></div>';
    d.body.appendChild(box);
    var save = function (an, ad) { var v = { analytics: an, ads: ad, fecha: new Date().toISOString() }; lsSet(KEY, v); applyConsent(v); box.remove(); };
    box.querySelector(".ck-a").onclick = function () { save(!!S.analytics, !!S.adsense); };
    box.querySelector(".ck-r").onclick = function () { save(false, false); };
    box.querySelector(".ck-c").onclick = function () {
      if (!box.classList.contains("cfg")) { box.classList.add("cfg"); this.textContent = "Guardar mi elección"; return; }
      var an = d.getElementById("ck-an"), ad = d.getElementById("ck-ad");
      save(!!(an && an.checked), !!(ad && ad.checked) || (!!S.adsense && S.cmpDeGoogle));
    };
  };

  var start = function () {
    var c = lsGet(KEY);
    if (c) applyConsent(c);
    if (S.analytics) { loadScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(S.analytics)); gtag("js", new Date()); gtag("config", S.analytics); }
    if (S.adsense) {
      window.adsbygoogle = window.adsbygoogle || [];
      if (S.anunciosNoPersonalizados) window.adsbygoogle.requestNonPersonalizedAds = 1;
      loadScript("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(S.adsense), { crossorigin: "anonymous" });
    }
    if (needBanner() && !c) window.abrirCookies();

    /* rellena los datos del titular en las páginas legales */
    var miss = function (t) { return '<mark class="rellenar">[Rellenar en sitio.js: ' + t + ']</mark>'; };
    var esc = function (s) { return String(s).replace(/[&<>"']/g, function (m) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]; }); };
    [["titular", "titular"], ["nif", "NIF"], ["direccion", "dirección"], ["dominio", "dominio"], ["nombre", "nombre"]].forEach(function (f) {
      d.querySelectorAll('[data-site="' + f[0] + '"]').forEach(function (el) { el.innerHTML = S[f[0]] ? esc(S[f[0]]) : miss(f[1]); });
    });
    d.querySelectorAll('[data-site="email"]').forEach(function (el) {
      el.innerHTML = S.email ? '<a href="mailto:' + esc(S.email) + '">' + esc(S.email) + "</a>" : miss("email");
    });

    /* huecos de anuncios */
    var fill = function () {
      d.querySelectorAll(".ad:not([data-ok])").forEach(function (el) {
        el.setAttribute("data-ok", "1");
        var kind = el.classList.contains("box") ? "box" : el.classList.contains("inlist") ? "inlist" : "banner";
        var slot = S.bloques && S.bloques[kind];
        if (S.adsense && slot) {
          el.innerHTML = '<ins class="adsbygoogle" style="display:block" data-ad-client="' + esc(S.adsense) + '" data-ad-slot="' + esc(slot) + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
          el.classList.add("live");
          try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch (e) {}
        } else if (S.adsense || !S.verHuecos) {
          el.style.display = "none";
        }
      });
    };
    /* app instalable (solo en tu dominio, con https) */
    if ("serviceWorker" in navigator && location.protocol === "https:" && !/claude|anthropic|usercontent/.test(location.hostname)) {
      navigator.serviceWorker.register((d.body.dataset.raiz || "") + "sw.js").catch(function () {});
    }
    var ib = d.getElementById("instalar"), dp = null;
    window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); dp = e; if (ib) ib.hidden = false; });
    if (ib) ib.addEventListener("click", function () { if (dp) { dp.prompt(); dp = null; ib.hidden = true; } });

    fill();
    if (window.MutationObserver) new MutationObserver(fill).observe(d.body, { childList: true, subtree: true });
  };
  if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", start); else start();
})();
