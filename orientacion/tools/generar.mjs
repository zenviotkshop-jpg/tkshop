// Genera las páginas estáticas de la web a partir de los datos de index.html y de sitio.js:
//   carreras/*.html, fp/*.html, páginas legales, contacto, 404, sitemap.xml, robots.txt y ads.txt.
// Uso (desde la carpeta orientacion):  node tools/generar.mjs
// Vuelve a ejecutarlo cada vez que cambies el dominio en sitio.js o los datos de index.html.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { GUIAS, FUENTES, REVISION, FECHAS } from "./guias.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = f => fs.readFileSync(path.join(ROOT, f), "utf8");
const write = (f, s) => { fs.mkdirSync(path.dirname(path.join(ROOT, f)), { recursive: true }); fs.writeFileSync(path.join(ROOT, f), s); };

/* ---------- configuración (sitio.js) ---------- */
const cfgSrc = read("sitio.js");
const cfg = k => (cfgSrc.match(new RegExp(k + ':\\s*"([^"]*)"')) || [])[1] || "";
const DOM = cfg("dominio").replace(/\/$/, "");
const NOMBRE = cfg("nombre") || "Tu Ruta Académica";
const ADSENSE = cfg("adsense");

/* ---------- datos (index.html) ---------- */
const html = read("index.html");
const js = html.match(/<script>\n\{([\s\S]*)\}\n<\/script>/)[1];
const cut = (a, b) => { const i = js.indexOf(a), j = js.indexOf(b, i); if (i < 0 || j < 0) throw new Error("No encuentro " + a + " … " + b); return js.slice(i, j); };
const code = [
  cut("const A={", "/* bachillerato al que lleva"),
  cut("const BA=", "/* test único"),
  cut("const FAM={", "const FK="), "const FK=Object.keys(FAM);",
  cut("const DIA={", "const profOf"),
  cut("const FAMOF={", "const famOf"),
  "return {A,K,C,U,BA,FAM,FK,DIA,PROF,FAMOF,UNV,UNC,DG};"
].join("\n");
const D = new Function(code)();
const { A, K, C, U, FAM, FK, DIA, PROF, FAMOF, UNV, UNC, DG } = D;
const COL = { sal: "#1a9b73", tec: "#2563c9", soc: "#d39b0c", hum: "#c2503a", art: "#8a4a8c" };
const profOf = c => DIA[PROF[c.id] || ({ sal: "sani", tec: "ing", soc: "empresa", hum: "hum", art: "dis" })[c.a]];
const famKey = c => FAMOF[c.id] || ({ sal: "san", tec: "ifc", soc: "adg", hum: "ssc", art: "arg" })[c.a];
const durOf = c => ({ medicina: "6 años", farmacia: "5 años", veterinaria: "5 años", odontologia: "5 años", arquitectura: "5 años + 1 de máster para ejercer" })[c.id] || "4 años";
const bachOf = c => c.b.split(" (")[0];

const esc = s => String(s).replace(/[&<>"']/g, m => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
const fmt = (n, d = 1) => n.toFixed(d).replace(".", ",");
const gmap = q => "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
const HOY = new Date().toISOString().slice(0, 10);
const AÑO = new Date().getFullYear();

/* ---------- plantilla común ---------- */
const page = ({ file, title, desc, h1, lead, crumb = [], body, jsonld = [], noindex = false, abs = false }) => {
  const depth = file.split("/").length - 1, r = abs ? "/" : "../".repeat(depth);
  const url = DOM + "/" + file.replace(/(^|\/)index\.html$/, "$1");
  const bc = [["Inicio", "index.html"], ...crumb];
  const ld = [{ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: bc.map((b, i) => ({ "@type": "ListItem", position: i + 1, name: b[0], ...(b[1] ? { item: DOM + "/" + b[1].replace(/(^|\/)index\.html$/, "$1") } : {}) })) }, ...jsonld];
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${esc(url)}">`}
<meta property="og:type" content="website"><meta property="og:site_name" content="${esc(NOMBRE)}">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta property="og:url" content="${esc(url)}"><meta property="og:image" content="${esc(DOM)}/og.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#2a5bd7">
<link rel="icon" href="${r}favicon.svg" type="image/svg+xml"><link rel="manifest" href="${r}manifest.webmanifest"><link rel="apple-touch-icon" href="${r}apple-touch-icon.png">
<link rel="preload" href="${r}fonts/archivo-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${r}paginas.css">
<script src="${r}sitio.js"></script>
<script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld).replace(/</g, "\\u003c")}</script>
</head>
<body data-raiz="${r}">
<nav class="top"><div class="wrap">
  <a class="logo" href="${r}index.html"><i></i>${esc(NOMBRE)}</a>
  <span class="grp"><a class="l" href="${r}index.html#test">🎓 Test universidad</a><a class="l" href="${r}index.html#test-fp">🛠️ Test FP</a></span>
  <span class="grp"><a class="l" href="${r}index.html#nota">🧮 Calcular nota</a><a class="l" href="${r}carreras/index.html">🔎 Carreras</a><a class="l" href="${r}fp/index.html">Ciclos de FP</a><a class="l" href="${r}guias/index.html">📚 Guías</a></span>
</div></nav>
<header class="hero"><div class="wrap">
  <div class="crumb">${bc.map((b, i) => i < bc.length - 1 && b[1] ? `<a href="${r}${b[1]}">${esc(b[0])}</a> › ` : esc(b[0])).join("")}</div>
  <h1>${esc(h1)}</h1>${lead ? `<p>${lead}</p>` : ""}
</div></header>
<main><div class="wrap">
${body}
</div></main>
<footer><div class="wrap">
  <nav><a href="${r}index.html">Inicio</a><a href="${r}carreras/index.html">Todas las carreras</a><a href="${r}fp/index.html">Ciclos de FP</a><a href="${r}guias/index.html">Guías</a><a href="${r}fuentes.html">Fuentes</a><a href="${r}contacto.html">Contacto</a><a href="${r}aviso-legal.html">Aviso legal</a><a href="${r}privacidad.html">Privacidad</a><a href="${r}cookies.html">Cookies</a><button class="linkbtn" type="button" onclick="abrirCookies()">Configurar cookies</button></nav>
  <p>© ${AÑO} ${esc(NOMBRE)}. Información orientativa: comprueba siempre notas de corte, ponderaciones y plazos en la web oficial de cada universidad y comunidad.</p>
</div></footer>
</body>
</html>
`;
};

const tile = (l, v, sm, cls = "") => `<div class="et ${cls}"><span>${l}</span><b>${v}</b>${sm ? `<small>${sm}</small>` : ""}</div>`;
const files = [];
const out = (file, opts) => { write(file, page({ file, ...opts })); if (!opts.noindex) files.push(file); };

/* ---------- carreras ---------- */
const byArea = K.map(k => [k, C.filter(c => c.a === k)]);
for (const c of C) {
  const a = A[c.a], p = profOf(c), fk = famKey(c), f = FAM[fk];
  const unis = c.u ? c.u.split(" ").map(k => U[k]).filter(Boolean) : [];
  const otras = C.filter(x => x.a === c.a && x !== c).sort((x, y) => Math.abs(x.nm - c.nm) - Math.abs(y.nm - c.nm)).slice(0, 6);
  const nm0 = c.n.replace(/ \(.*\)/, "");
  const desc = [`Nota de corte de ${nm0} en 2026: media ${fmt(c.nm, 2)} (de ${fmt(c.nc[0])} a ${fmt(c.nc[1])}). Bachillerato, ponderaciones, salidas y universidades.`,
    `Nota de corte de ${nm0} en 2026: media ${fmt(c.nm, 2)}. Bachillerato, ponderaciones, salidas y universidades.`,
    `Nota de corte de ${nm0} en 2026: media ${fmt(c.nm, 2)}, bachillerato y salidas.`].find(x => x.length <= 158) || `Nota de corte de ${nm0} en 2026: media ${fmt(c.nm, 2)}.`;
  out(`carreras/${c.id}.html`, {
    title: `${c.n}: nota de corte, bachillerato y salidas | ${NOMBRE}`, desc,
    h1: `${c.n}: nota de corte, bachillerato y salidas`,
    lead: `${esc(a.n)} · Grado universitario de ${esc(durOf(c))}`,
    crumb: [["Carreras", "carreras/index.html"], [c.n]],
    body: `<div class="card top"><h2>Lo importante</h2><div class="ess">
  ${tile("💶 Sueldo al empezar", `${p[1][0]}.000–${p[1][1]}.000 €`, `brutos al año · ${esc(p[0])}`, "money")}
  ${tile("🎯 Nota de corte media", fmt(c.nm, 2), `de ${fmt(c.nc[0])} a ${fmt(c.nc[1])} · sobre 14`)}
  ${tile("📚 Bachillerato", esc(c.b))}
  ${tile("⏱️ Duración", esc(durOf(c)), "grado universitario")}
  </div><p><b>De qué trabajarás:</b> ${esc(c.s)}</p>
  <div class="btns"><a class="btn o" href="../index.html#nota">Calcula tu nota y mira si llegas</a><a class="btn" href="../index.html#carrera-${c.id}">Ver la más cercana a tu casa</a></div></div>
<div class="ad banner" data-ad-slot="carrera-arriba"><span>Publicidad</span></div>
<h2 class="sec">Más información</h2>
<div class="card"><h2>La nota de corte, con detalle</h2>
  <p>La nota de corte media es <b>${fmt(c.nm, 2)}</b>. Va de <b>${fmt(c.nc[0])}</b> en la universidad más fácil a <b>${fmt(c.nc[1])}</b> en la más difícil.</p><p class="mini">Media de las notas de corte de las universidades públicas españolas en la admisión de 2026 (curso 2026-27), sobre 14.${c.r ? ` Dato publicado: ${fmt(c.r[1], 3)} en ${esc(c.r[0])}.` : ""} Comprueba la nota exacta en la web de cada universidad.</p>
  ${(UNC[c.id] || []).length ? `<h3 style="margin-top:16px">Nota de corte en cada universidad pública (2026)</h3><table><tr><th>Universidad</th><th>Nota</th></tr>${UNC[c.id].map(([u, cp, v]) => `<tr><td>${esc(UNV[u])}${cp ? ` · ${esc(cp)}` : ""}</td><td><b>${fmt(v, 3)}</b></td></tr>`).join("")}</table><p class="mini">Cupo general. No incluye Castilla y León, Castilla-La Mancha, Baleares ni País Vasco.</p>` : ""}
</div>
${(() => { const l = DG.filter(d => d[0] === c.id || d[1] === c.id).map(d => [C.find(x => x.id === (d[0] === c.id ? d[1] : d[0])), d[2], d[3]]).filter(x => x[0]);
  return l.length ? `<div class="card"><h2>Dobles grados con ${esc(c.n.replace(/ \(.*\)/, ""))}</h2><p>Estudias dos carreras a la vez (5 o 6 años) y sales con los dos títulos. Suelen pedir más nota.</p><ul class="clean">${l.map(([o, m, k]) => `<li><b>${esc(c.n.replace(/ \(.*\)/, ""))} + <a href="${o.id}.html">${esc(o.n.replace(/ \(.*\)/, ""))}</a></b> · nota de corte media ${fmt(m, 2)} (${k} ofertas en universidades públicas)</li>`).join("")}</ul></div>` : ""; })()}
<div class="card"><h2>¿Y en una universidad privada?</h2><p>No tienen nota de corte oficial: normalmente basta con aprobar la PAU (o el Grado Superior) y pasar su prueba de acceso o entrevista. La matrícula cuesta unos <b>${({ medicina: "18.000–22.000", odontologia: "15.000–20.000", veterinaria: "13.000–17.000", arquitectura: "10.000–15.000" })[c.id] || "6.000–12.000"} € al año</b>, frente a ${c.a === "sal" || c.a === "tec" ? "1.000–2.000" : "700–1.500"} € en una pública. Muchas tienen becas propias.</p></div>
<div class="card grid">
  <div><h2>Qué bachillerato coger</h2><p>${esc(c.b)}</p><h3>Asignaturas recomendadas</h3><ul class="clean">${c.as.map(x => `<li>${esc(x)}</li>`).join("")}</ul></div>
  <div><h2>Qué pondera en la PAU</h2><p>${esc(c.p)}</p></div>
</div>
<div class="card"><h2>Un día como ${esc(p[0].toLowerCase())}</h2>
  <ol class="dia">${p[2].map(x => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join("")}</ol></div>
<div class="card"><h2>Dónde estudiar ${esc(c.n)}</h2>
  ${unis.length ? `<p>Algunas universidades públicas que la ofrecen:</p><div class="list">${unis.map(u => `<a href="${gmap(u[0] + ", " + u[1])}" target="_blank" rel="noopener">${esc(u[0])}<small>${esc(u[1])}</small></a>`).join("")}</div>` : `<p>Consulta todas las universidades que la imparten en el buscador QEDU del Ministerio de Universidades.</p>`}
  <div class="btns"><a class="btn" href="../index.html#carrera-${c.id}">Ver la más cercana a tu casa</a></div></div>
<div class="ad banner" data-ad-slot="carrera-medio"><span>Publicidad</span></div>
<div class="card"><h2>Si no te llega la nota: plan B</h2>
  <p>Con un Grado Superior de FP entras en la universidad sin hacer la PAU general (tu nota es la del ciclo y puedes subirla hasta 14 con la fase específica), y te pueden convalidar créditos. Para ${esc(c.n)} encajan los ciclos de <a href="../fp/${fk}.html">${esc(f.n)}</a>, como ${f.s.slice(0, 2).map(x => `<b>${esc(x)}</b>`).join(" o ")}.</p>
  <h3>Carreras parecidas</h3><div class="list">${otras.map(x => `<a href="${x.id}.html">${esc(x.n)}<small>≈ ${profOf(x)[1][0]}–${profOf(x)[1][1]} mil €/año · Nota media ${fmt(x.nm, 2)}</small></a>`).join("")}</div></div>
<div class="ad banner" data-ad-slot="carrera-final"><span>Publicidad</span></div>
<div class="card"><h2>¿No sabes si es para ti?</h2><p>Haz el test de orientación: 50 preguntas sobre tus gustos, tus notas y cómo estudias.</p>
  <div class="btns"><a class="btn" href="../index.html#test">Hacer el test</a><a class="btn f" href="../index.html#test-fp">Test de FP</a></div></div>`
  });
}
out("carreras/index.html", {
  title: `Todas las carreras: notas de corte y bachillerato | ${NOMBRE}`,
  desc: `Las ${C.length} carreras universitarias de España con su nota de corte orientativa, el bachillerato que tienes que coger, las salidas y dónde estudiarlas.`,
  h1: "Todas las carreras", lead: `${C.length} grados universitarios con su nota de corte, el bachillerato que necesitas y sus salidas.`,
  crumb: [["Carreras"]],
  body: byArea.map(([k, l]) => `<div class="card"><h2 style="color:${COL[k]}">${esc(A[k].n)}</h2><p class="mini">Bachillerato: ${esc(A[k].bc)}</p><div class="list">${l.map(c => `<a href="${c.id}.html">${esc(c.n)}<small>≈ ${profOf(c)[1][0]}–${profOf(c)[1][1]} mil €/año · Nota media ${fmt(c.nm, 2)}</small></a>`).join("")}</div></div>`).join("\n")
});

/* ---------- familias de FP ---------- */
const LV = [["b", "Grado Básico", "Para estudiantes de 15 a 17 años que no van a terminar la ESO. Al aprobarlo obtienes también el título de la ESO."], ["m", "Grado Medio", "Con el título de la ESO o el Grado Básico, o con la prueba de acceso (desde los 17 años)."], ["s", "Grado Superior", "Con el Bachillerato o un Grado Medio, o con la prueba de acceso (desde los 19 años). Da acceso a la universidad."]];
for (const fk of FK) {
  const f = FAM[fk], p = DIA["f_" + fk], rel = C.filter(c => famKey(c) === fk).slice(0, 8);
  const n = LV.reduce((s, l) => s + f[l[0]].length, 0);
  out(`fp/${fk}.html`, {
    title: `FP de ${f.n}: ciclos de Grado Básico, Medio y Superior | ${NOMBRE}`,
    desc: `Ciclos de FP de la familia de ${f.n}: Grado Básico, Medio y Superior, requisitos para entrar, dónde se trabaja y sueldo al empezar.`,
    h1: `FP de ${f.n}`, lead: `${n} ciclos de Grado Básico, Medio y Superior. ${esc(f.w)}.`,
    crumb: [["Ciclos de FP", "fp/index.html"], [f.n]],
    body: `<div class="card top"><h2>Lo importante</h2><div class="ess">
  ${tile("💶 Sueldo al empezar", `${p[1][0]}.000–${p[1][1]}.000 €`, `brutos al año · ${esc(p[0])}`, "money")}
  ${tile("⏱️ Duración", "2 años", "por ciclo, con prácticas")}
  ${tile("🏢 Dónde se trabaja", esc(f.w))}
  ${tile("💸 Coste", "Gratis", "en centros públicos")}
  </div><div class="btns"><a class="btn f" href="../index.html#test-fp">Mira si encaja contigo</a></div></div>
<div class="ad banner" data-ad-slot="fp-arriba"><span>Publicidad</span></div>
<h2 class="sec">Los ciclos, por nivel</h2>
` + LV.map(([l, ln, req]) => `<div class="card"><h2>${ln}</h2><p class="mini">${req} Duración: 2 años, con prácticas en empresa.</p>${f[l].length ? `<div class="list">${f[l].map(x => `<a href="${gmap("Ciclo " + ln + " " + x + " España")}" target="_blank" rel="noopener">${esc(x)}<small>Buscar centros en Google Maps</small></a>`).join("")}</div>` : `<p>Esta familia no tiene ${ln.toLowerCase()}.</p>`}</div>`).join("\n") +
      `<div class="card"><h2>Un día como ${esc(p[0].toLowerCase())}</h2><ol class="dia">${p[2].map(x => `<li><b>${esc(x[0])}</b><span>${esc(x[1])}</span></li>`).join("")}</ol></div>` +
      (rel.length ? `<div class="card"><h2>Carreras a las que puedes llegar después</h2><p>Con un Grado Superior entras en la universidad con la nota del ciclo, y te pueden convalidar créditos de estas carreras:</p><div class="list">${rel.map(c => `<a href="../carreras/${c.id}.html">${esc(c.n)}<small>Nota de corte media ${fmt(c.nm, 2)}</small></a>`).join("")}</div></div>` : "") +
      `<div class="ad banner" data-ad-slot="fp-final"><span>Publicidad</span></div><div class="card"><h2>¿Encaja contigo?</h2><p>El test de FP te dice a qué nivel puedes entrar y qué familia encaja contigo, y te enseña los centros cerca de tu casa.</p><div class="btns"><a class="btn f" href="../index.html#test-fp">Hacer el test de FP</a></div></div>`
  });
}
out("fp/index.html", {
  title: `Ciclos de FP: Grado Básico, Medio y Superior por familias | ${NOMBRE}`,
  desc: `Las ${FK.length} familias profesionales de FP con sus ciclos de Grado Básico, Medio y Superior, requisitos, salidas y sueldos.`,
  h1: "Ciclos de Formación Profesional", lead: `${FK.length} familias profesionales con sus ciclos de Grado Básico, Medio y Superior.`,
  crumb: [["Ciclos de FP"]],
  body: `<div class="card"><div class="list">${FK.map(k => `<a href="${k}.html" style="border-left:5px solid ${FAM[k].c}">${esc(FAM[k].n)}<small>≈ ${DIA["f_" + k][1][0]}–${DIA["f_" + k][1][1]} mil €/año · ${esc(FAM[k].w)}</small></a>`).join("")}</div></div>
<div class="card"><h2>Los tres niveles</h2>${LV.map(l => `<h3>${l[1]}</h3><p>${l[2]}</p>`).join("")}</div>`
});

/* ---------- guías ---------- */
for (const gd of GUIAS) {
  out(`guias/${gd.id}.html`, { title: `${gd.title} | ${NOMBRE}`, desc: gd.desc, h1: gd.title.split(" (")[0].split(":")[0], lead: gd.lead,
    crumb: [["Guías", "guias/index.html"], [gd.t]], body: gd.body("../", D), jsonld: gd.faq ? [{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: gd.faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }] : [] });
}
out("guias/index.html", { title: `Guías para elegir estudios: becas, nota, FP y universidad | ${NOMBRE}`,
  desc: "Guías sencillas para después de la ESO: becas, calendario de la PAU, cómo se calcula la nota, qué Bachillerato elegir, FP o universidad y cuánto cuesta estudiar.",
  h1: "Guías", lead: "Todo lo que necesitas saber para decidir, explicado fácil.", crumb: [["Guías"]],
  body: `<div class="gcards">${GUIAS.map(gd => `<a class="gcard" href="${gd.id}.html"><span class="ico">${gd.ico}</span><b>${esc(gd.t)}</b><small>${esc(gd.s)}</small></a>`).join("")}</div>
<div class="ad banner" data-ad-slot="guias-indice"><span>Publicidad</span></div>
<p class="mini revi">Revisado en ${REVISION}. <a href="../fuentes.html">Fuentes y actualización de los datos</a>.</p>` });
out("fuentes.html", { title: `Fuentes y actualización de los datos | ${NOMBRE}`, desc: "De dónde salen las notas de corte, los sueldos, las becas y las fechas de la web, cuándo se revisaron y dónde comprobar los datos oficiales.",
  h1: "Fuentes y actualización de los datos", lead: "De dónde sale la información y dónde puedes comprobarla.", crumb: [["Fuentes"]], body: FUENTES });

/* ---------- páginas legales ---------- */
const T = k => `<span data-site="${k}"></span>`;
const legal = (file, title, h1, body, desc) => out(file, { title: `${title} | ${NOMBRE}`, desc, h1, crumb: [[h1]], body: `<div class="card legal">${body}<p class="mini" style="margin-top:24px">Última actualización: ${HOY}.</p></div>` });

legal("aviso-legal.html", "Aviso legal", "Aviso legal", `
<h2>1. Quién es el titular de esta web</h2>
<p>En cumplimiento del artículo 10 de la Ley 34/2002, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), estos son los datos del titular:</p>
<ul><li><b>Titular:</b> ${T("titular")}</li><li><b>NIF:</b> ${T("nif")}</li><li><b>Dirección:</b> ${T("direccion")}</li><li><b>Correo electrónico:</b> ${T("email")}</li><li><b>Sitio web:</b> ${T("dominio")}</li></ul>
<h2>2. Para qué sirve esta web</h2>
<p>${esc(NOMBRE)} es una web gratuita de orientación académica: tests de orientación, información sobre carreras y ciclos de Formación Profesional, notas de corte orientativas y herramientas para calcular la nota y comparar opciones. Se financia con publicidad.</p>
<h2>3. La información es orientativa</h2>
<p>Las notas de corte, ponderaciones, sueldos, costes, distancias y tiempos de viaje son <b>aproximados</b> y pueden cambiar cada curso. Los resultados de los tests son una orientación, no un diagnóstico. Antes de tomar una decisión, comprueba siempre los datos en las fuentes oficiales: la web de cada universidad, la de tu comunidad autónoma, TodoFP y el buscador QEDU del Ministerio de Universidades. El titular no se hace responsable de las decisiones tomadas solo con la información de esta web.</p>
<h2>4. Uso de la web</h2>
<p>Puedes usar la web de forma gratuita y sin registrarte. Te comprometes a usarla de forma lícita y a no dañarla ni impedir que otras personas la usen.</p>
<h2>5. Propiedad intelectual</h2>
<p>Los textos, el diseño, los tests y el código de esta web pertenecen a su titular, salvo:</p>
<ul><li>Los datos de municipios proceden de <a href="https://www.geonames.org/" target="_blank" rel="noopener">GeoNames</a>, con licencia <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>.</li>
<li>La tipografía Archivo (The Archivo Project Authors) tiene licencia SIL Open Font License 1.1.</li>
<li>Los nombres de universidades, títulos y marcas pertenecen a sus titulares y se citan solo con fines informativos.</li></ul>
<h2>6. Enlaces a otras webs</h2>
<p>La web enlaza a Google Maps y a webs oficiales. No controlamos su contenido ni su política de privacidad.</p>
<h2>7. Ley aplicable</h2>
<p>Este aviso se rige por la ley española. Para cualquier conflicto, y salvo que la ley disponga otra cosa, serán competentes los juzgados y tribunales del domicilio del usuario.</p>`,
  "Datos del titular, condiciones de uso y responsabilidad de la web de orientación académica.");

legal("privacidad.html", "Política de privacidad", "Política de privacidad", `
<p>Esta web está pensada para que puedas usarla <b>sin darnos ningún dato personal</b>. Aquí te explicamos qué datos se tratan y por qué, según el Reglamento General de Protección de Datos (RGPD) y la Ley Orgánica 3/2018 (LOPDGDD).</p>
<h2>1. Responsable</h2>
<p>${T("titular")} · NIF ${T("nif")} · ${T("direccion")} · ${T("email")}</p>
<h2>2. Lo que se guarda solo en tu navegador</h2>
<p>Tus respuestas de los tests, tu nota, el municipio que eliges y las opciones del comparador se guardan <b>en el almacenamiento local de tu navegador</b> para que no pierdas el progreso. No se envían a ningún servidor y nosotros no podemos verlos. Puedes borrarlos cuando quieras borrando los datos del sitio en tu navegador.</p>
<h2>3. Si nos escribes</h2>
<p>Si nos escribes por correo, usaremos tu dirección y tu mensaje solo para responderte (base legal: tu consentimiento al escribirnos). Los guardaremos el tiempo necesario para atender tu consulta y no los cederemos a nadie, salvo obligación legal.</p>
<h2>4. Servicios de terceros</h2>
<ul><li><b>Google AdSense</b> (publicidad), si está activo: Google puede usar cookies o identificadores para mostrar y medir anuncios, solo con tu consentimiento cuando la ley lo exige. Configuramos los anuncios como <b>no personalizados</b>, porque gran parte del público es menor de edad.</li>
<li><b>Google Analytics</b>, si está activo: estadísticas de visitas, solo si lo aceptas en el aviso de cookies.</li>
<li><b>Google Maps</b>: los mapas se abren en Google al pulsar un enlace; la web no carga Google Maps por su cuenta.</li></ul>
<p>Google LLC puede tratar datos en Estados Unidos; está adherida al Marco de Privacidad de Datos UE-EE. UU. Más información en <a href="https://policies.google.com/privacy" target="_blank" rel="noopener">la política de privacidad de Google</a> y en <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener">cómo usa Google los datos de las webs que usan sus servicios</a>.</p>
<h2>5. Menores de edad</h2>
<p>La web está pensada para estudiantes, muchos de ellos menores. No pedimos datos personales. Si tienes menos de 14 años, pide a tu madre, padre o tutor que acepte o rechace las cookies opcionales por ti (artículo 7 de la LOPDGDD).</p>
<h2>6. Tus derechos</h2>
<p>Puedes ejercer tus derechos de acceso, rectificación, supresión, oposición, limitación y portabilidad escribiendo a ${T("email")}. Si crees que no hemos tratado bien tus datos, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).</p>`,
  "Qué datos trata la web, para qué, y cómo ejercer tus derechos.");

legal("cookies.html", "Política de cookies", "Política de cookies", `
<p>Las cookies y el almacenamiento local son pequeños archivos o datos que una web guarda en tu navegador. Esta web usa los siguientes:</p>
<h2>1. Necesarios (no requieren consentimiento)</h2>
<table><tr><th>Nombre</th><th>Para qué sirve</th><th>Duración</th></tr>
<tr><td>ruta-test-unico, ruta-test-fp</td><td>Guardar tus respuestas de los tests para que puedas seguir donde lo dejaste</td><td>Hasta que lo borres</td></tr>
<tr><td>ruta-loc, ruta-loc-asked</td><td>Recordar el municipio que elegiste y si ya te lo preguntamos</td><td>Hasta que lo borres</td></tr>
<tr><td>ruta-nota, ruta-cmp</td><td>Recordar tus notas de la calculadora y lo que comparas</td><td>Hasta que lo borres</td></tr>
<tr><td>ruta-consent</td><td>Recordar lo que elegiste en el aviso de cookies</td><td>Hasta que lo borres</td></tr></table>
<p class="mini">Son de almacenamiento local, propios, y no salen de tu navegador.</p>
<h2>2. Analítica (solo si la aceptas)</h2>
<table><tr><th>Nombre</th><th>Quién</th><th>Para qué sirve</th><th>Duración</th></tr>
<tr><td>_ga, _ga_*</td><td>Google Analytics</td><td>Contar visitas y saber qué páginas se usan más, de forma agregada</td><td>2 años</td></tr></table>
<h2>3. Publicidad</h2>
<table><tr><th>Nombre</th><th>Quién</th><th>Para qué sirve</th><th>Duración</th></tr>
<tr><td>__gads, __gpi, __eoi, IDE, DSID y similares</td><td>Google AdSense</td><td>Mostrar anuncios, limitar cuántas veces ves el mismo y prevenir el fraude</td><td>Hasta 13 meses</td></tr></table>
<p>Los anuncios piden tu consentimiento con el aviso de Google (plataforma de gestión de consentimiento certificada). Configuramos los anuncios como no personalizados.</p>
<h2>4. Cómo cambiar tu elección</h2>
<p><button class="linkbtn" type="button" onclick="abrirCookies()">Abre la configuración de cookies</button> o borra los datos del sitio desde los ajustes de tu navegador: <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener">Chrome</a>, <a href="https://support.mozilla.org/es/kb/Borrar%20cookies" target="_blank" rel="noopener">Firefox</a>, <a href="https://support.apple.com/es-es/105082" target="_blank" rel="noopener">Safari</a>.</p>`,
  "Qué cookies y almacenamiento local usa la web y cómo cambiar tu elección.");

legal("contacto.html", "Contacto", "Contacto", `
<h2>Escríbenos</h2>
<p>¿Has visto un dato que no es correcto, echas de menos una carrera o un ciclo, o quieres usar la web en tu instituto? Escríbenos a ${T("email")}.</p>
<p>Si nos avisas de una nota de corte, añade el enlace a la web oficial de la universidad para que podamos comprobarla.</p>
<p class="mini">Responsable: ${T("titular")}. Usaremos tu correo solo para responderte. Más información en la <a href="privacidad.html">política de privacidad</a>.</p>`,
  "Contacta con el equipo de la web de orientación académica.");

write("404.html", page({ file: "404.html", abs: true, noindex: true, title: `Página no encontrada | ${NOMBRE}`, desc: "Esta página no existe.", h1: "Esta página no existe", crumb: [["Página no encontrada"]],
  body: `<div class="card"><p>Puede que el enlace esté mal escrito o que la página se haya movido.</p><div class="btns"><a class="btn" href="/">Ir al inicio</a><a class="btn g" href="/carreras/">Ver todas las carreras</a></div></div>` }));

/* ---------- fechas para el calendario (.ics) ---------- */
const icsEsc = t => t.replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\n/g, "\\n");
const fold = l => { const o = []; let x = l; while (Buffer.byteLength(x) > 74) { let n = 74; while (Buffer.byteLength(x.slice(0, n)) > 74) n--; o.push(x.slice(0, n)); x = " " + x.slice(n); } o.push(x); return o.join("\r\n"); };
const vevent = ([id, t, d0, d1, desc]) => ["BEGIN:VEVENT", `UID:${id}-2027@tu-ruta-academica`, "DTSTAMP:20261201T000000Z", `DTSTART;VALUE=DATE:${d0.replace(/-/g, "")}`, `DTEND;VALUE=DATE:${d1.replace(/-/g, "")}`,
  `SUMMARY:${icsEsc(t + " (fecha aproximada)")}`, `DESCRIPTION:${icsEsc(desc + " Confirma la fecha oficial en la web de tu comunidad. Más información: " + DOM + "/guias/calendario.html")}`, "TRANSP:TRANSPARENT",
  "BEGIN:VALARM", "ACTION:DISPLAY", `DESCRIPTION:${icsEsc(t)}`, "TRIGGER:-P2D", "END:VALARM", "END:VEVENT"];
const ics = evs => ["BEGIN:VCALENDAR", "VERSION:2.0", `PRODID:-//${NOMBRE}//Fechas//ES`, "CALSCALE:GREGORIAN", "METHOD:PUBLISH", `X-WR-CALNAME:${icsEsc(NOMBRE + ": fechas clave")}`, ...evs.flatMap(vevent), "END:VCALENDAR"].map(fold).join("\r\n") + "\r\n";
for (const e of FECHAS) write(`fechas/${e[0]}.ics`, ics([e]));
write("fechas/todas-2027.ics", ics(FECHAS));

/* ---------- sitemap, robots, ads.txt ---------- */
const urls = ["index.html", ...files];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(f => `  <url><loc>${esc(DOM + "/" + f.replace(/(^|\/)index\.html$/, "$1"))}</loc><lastmod>${HOY}</lastmod></url>`).join("\n")}
</urlset>
`);
write("robots.txt", `User-agent: *\nAllow: /\nDisallow: /tools/\n\nSitemap: ${DOM}/sitemap.xml\n`);
if (ADSENSE) write("ads.txt", `google.com, ${ADSENSE.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0\n`);
else if (fs.existsSync(path.join(ROOT, "ads.txt"))) fs.unlinkSync(path.join(ROOT, "ads.txt"));

/* ---------- etiquetas del inicio (index.html) ---------- */
const seo = `<!--seo-->
<link rel="canonical" href="${DOM}/">
<meta property="og:url" content="${DOM}/"><meta property="og:image" content="${DOM}/og.png">
<!--/seo-->`;
write("index.html", html.replace(/<!--seo-->[\s\S]*?<!--\/seo-->/, seo));

console.log(`Hecho: ${C.length} carreras, ${FK.length} familias de FP, ${urls.length} URLs en el sitemap. Dominio: ${DOM}${DOM.includes("tu-dominio") ? "  ← ¡cámbialo en sitio.js!" : ""}`);
