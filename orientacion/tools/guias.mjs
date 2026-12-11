// Guías de contenido: becas, calendario, nota de la PAU, qué Bachillerato, FP o universidad,
// cuánto cuesta estudiar, FP por dentro, familias y orientadores, y fuentes.
// Las usa tools/generar.mjs. Revisa las cifras cada curso (están marcadas con la fecha de revisión).
export const REVISION = "diciembre de 2026";

const card = (h, body, id) => `<div class="card"${id ? ` id="${id}"` : ""}><h2>${h}</h2>${body}</div>`;
const tip = t => `<p class="tip">💡 ${t}</p>`;
const ojo = t => `<p class="ojo">⚠️ ${t}</p>`;
const ad = slot => `<div class="ad banner" data-ad-slot="${slot}"><span>Publicidad</span></div>`;
const cta = (r, l) => `<div class="btns">${l.map(([t, h, c]) => `<a class="btn ${c || ""}" href="${r}${h}">${t}</a>`).join("")}</div>`;
const rev = `<p class="mini revi">Revisado en ${REVISION}. Información orientativa: confirma siempre plazos y cifras en la web oficial. <a href="../fuentes.html">Fuentes</a>.</p>`;
const faq = qs => ({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: qs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) });

/* fechas clave del curso 2026-27 para añadir al calendario (.ics). Son aproximadas: se confirman cuando cada comunidad publica su calendario. */
export const FECHAS = [
  ["beca-abre", "Abre la beca del Ministerio", "2027-03-25", "2027-03-26", "El plazo de la beca general del Ministerio suele abrirse a finales de marzo. Pídela aunque no sepas aún qué vas a estudiar."],
  ["beca-cierra", "Se acaba el plazo de la beca", "2027-05-10", "2027-05-11", "El plazo de la beca suele cerrarse a mediados de mayo. Si no la has pedido, hazlo ya."],
  ["inscripcion-pau", "Inscripción en la PAU", "2027-05-17", "2027-05-18", "Al terminar 2º de Bachillerato te inscribes en la PAU a través de tu instituto. Pregunta en secretaría el plazo exacto."],
  ["pau", "PAU (convocatoria ordinaria)", "2027-06-01", "2027-06-05", "Principios de junio en casi todas las comunidades (Cataluña y Castilla-La Mancha suelen ir una semana después)."],
  ["notas-pau", "Notas de la PAU", "2027-06-11", "2027-06-12", "Las notas salen más o menos una semana después del examen. Tienes unos días para pedir revisión."],
  ["preinscripcion", "Preinscripción en la universidad", "2027-06-14", "2027-06-15", "Se abre justo después de las notas y dura unas dos o tres semanas. Pide varias carreras y universidades por orden de preferencia."],
  ["fp", "Solicitud de plaza en FP", "2027-06-15", "2027-06-16", "La solicitud de plaza en Grado Medio y Superior suele ser entre junio y julio. Cada comunidad tiene su plazo."],
  ["listas", "Primeras listas de admitidos", "2027-07-12", "2027-07-13", "Salen las primeras listas. Si no entras, no te rindas: las notas de corte bajan en las siguientes listas."],
];
const fechasCard = () => card("🔔 Que no se te pase ninguna fecha", `<p>Añade las fechas a tu calendario del móvil (Google Calendar, iPhone o Outlook) y te avisará dos días antes. Son fechas aproximadas: cuando tu comunidad publique las oficiales, cámbialas si hace falta.</p>
<p style="margin-top:12px"><a class="btn o" href="../fechas/todas-2027.ics" download>📅 Añadir todas a mi calendario</a></p>
<ul class="clean" style="margin-top:12px">${FECHAS.map(([id, t, d0]) => `<li><b>${new Date(d0 + "T12:00:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" })}</b> · ${t} (aprox.) · <a href="../fechas/${id}.ics" download>Añadir</a></li>`).join("")}</ul>`, "avisos");


export const GUIAS = [
/* ------------------------------------------------------------------ becas */
{ id: "becas", ico: "💶", t: "Becas para estudiar", s: "Qué es la beca del Ministerio, cuánto dan y si te la pueden dar.",
  title: "Beca del Ministerio (beca MEC): requisitos, cuantías y calculadora",
  desc: "La beca del Ministerio explicada fácil: quién la puede pedir, qué nota necesitas, cuánto dinero dan y cuándo se pide. Con calculadora orientativa.",
  lead: "La beca general del Ministerio de Educación, explicada fácil y con una calculadora para saber hasta cuánto podrías recibir.",
  faq: [["¿Qué nota necesito para la beca en primero de carrera?", "Para primer curso de grado se pide una nota de acceso a la universidad de al menos 5 puntos, sin contar la fase voluntaria (o la nota equivalente del Grado Superior de FP)."],
        ["¿Cuándo se pide la beca del Ministerio?", "Suele abrirse en primavera (entre marzo y abril) y cerrarse en mayo. Se pide en la sede electrónica del Ministerio de Educación, antes de saber en qué carrera entras."],
        ["¿Cuánto dinero da la beca?", "Depende de la renta de tu familia y de si vives fuera de casa. En la convocatoria 2025-26 había, entre otras, matrícula gratuita, 1.700 € de cuantía fija ligada a la renta y 2.700 € por residencia."]],
  body: r => `
${card("💡 Lo importante", `<div class="ess">
  <div class="et money"><span>💶 Puedes recibir hasta</span><b>≈ 4.500 € al año</b><small>más la matrícula gratis, si tu familia tiene pocos ingresos y vives fuera de casa</small></div>
  <div class="et"><span>🎯 Nota en 1º de carrera</span><b>5 o más</b><small>nota de acceso, sin la fase voluntaria</small></div>
  <div class="et"><span>📅 Cuándo se pide</span><b>Primavera</b><small>de marzo-abril a mayo</small></div>
  <div class="et"><span>🖥️ Dónde</span><b>Sede del Ministerio</b><small>por internet, con certificado o Cl@ve</small></div>
</div>${tip("Pídela aunque no estés seguro de cumplir: es gratis, y si te pasas de renta solo te la deniegan. Mucha gente que podría tenerla no la pide.")}`)}

${card("🧮 Calculadora: ¿cuánto me podrían dar?", `<p class="mini">Orientativa, con las cuantías de la convocatoria 2025-26. No calcula la renta: eso depende de tu familia y lo comprueba Hacienda.</p>
<form class="calcb" id="becaf" onsubmit="return false">
  <label>¿Qué vas a estudiar?<select id="b-est"><option value="uni">Universidad (grado)</option><option value="gs">FP Grado Superior</option><option value="gm">FP Grado Medio</option><option value="bach">Bachillerato</option></select></label>
  <label>¿Es tu primer curso?<select id="b-pri"><option value="1">Sí, empiezo</option><option value="0">No, ya estoy estudiando</option></select></label>
  <label id="b-notal">Tu nota de acceso (sobre 10)<input id="b-nota" type="number" min="0" max="10" step="0.01" value="7"></label>
  <label>¿Vivirás fuera de casa por estudiar?<select id="b-res"><option value="0">No</option><option value="1">Sí</option></select></label>
  <label>Ingresos de tu familia<select id="b-ren"><option value="1">Muy bajos</option><option value="2">Bajos</option><option value="3">Medios</option><option value="4">Altos</option></select></label>
</form>
<div class="bres" id="becar" aria-live="polite"></div>
<script>
(function(){var $=function(i){return document.getElementById(i)},f=function(n){return String(n).replace(/\\B(?=(\\d{3})+(?!\\d))/g,".")+" €"};
function calc(){var e=$("b-est").value,p=$("b-pri").value==="1",n=parseFloat(($("b-nota").value||"0").replace(",",".")),res=$("b-res").value==="1",ren=+$("b-ren").value,out=[],tot=0,uni=e==="uni";
 $("b-notal").style.display=uni&&p?"":"none";
 if(uni&&p&&n<5){$("becar").innerHTML='<p class="no">Con menos de un 5 de nota de acceso no se cumple el requisito académico para primer curso.</p>';return}
 if(ren===4){$("becar").innerHTML='<p class="no">Con ingresos altos lo más probable es que superes los umbrales de renta. Aun así, si dudas, pídela.</p>';return}
 if(uni)out.push(["Matrícula","gratis (no pagas los créditos de primera matrícula)"]);
 if(ren<=1){out.push(["Cuantía fija por renta",f(1700)]);tot+=1700}
 if(res&&ren<=2){out.push(["Cuantía por residencia",f(2700)]);tot+=2700}
 if(!uni&&ren<=3){out.push(["Beca básica",f(300)]);tot+=300}
 out.push(["Cuantía variable","desde "+f(60)+" (depende de tu nota y tu renta)"]);tot+=60;
 if(uni&&p&&n>=8){var x=n>=9.5?125:n>=9?100:n>=8.5?75:50;out.push(["Excelencia académica",f(x)]);tot+=x}
 $("becar").innerHTML='<p class="big">Hasta ≈ '+f(tot)+(uni?' + matrícula gratis':'')+'</p><ul>'+out.map(function(o){return"<li><b>"+o[0]+":</b> "+o[1]+"</li>"}).join("")+'</ul><p class="mini">"Muy bajos" y "bajos" equivalen a los umbrales 1 y 2 de la convocatoria. Las cuantías cambian cada año: compruébalas en la convocatoria oficial.</p>'}
["b-est","b-pri","b-nota","b-res","b-ren"].forEach(function(i){$(i).addEventListener("input",calc)});calc()})();
</script>`)}
${ad("guia-becas-1")}
${card("¿Quién la puede pedir?", `<ul class="clean">
<li><b>Estudiantes de Bachillerato, FP (Básico, Medio y Superior) y universidad</b> en centros españoles.</li>
<li>Que la <b>renta y el patrimonio de su familia</b> no pasen de unos límites (umbrales). Cuantas más personas viven en casa, más alto es el límite.</li>
<li>Que cumplan unos <b>requisitos académicos</b>: en primero de carrera, un 5 de nota de acceso; en los cursos siguientes, aprobar un porcentaje de créditos que depende de la rama (más alto en Humanidades y Ciencias Sociales que en Ingeniería o Ciencias).</li>
<li>Que se matriculen de un <b>curso completo</b> (60 créditos en la universidad). Con menos créditos se cobra una parte.</li></ul>`)}
${card("¿Qué cuantías hay?", `<table><tr><th>Cuantía</th><th>Para quién</th><th>Cuánto (2025-26)</th></tr>
<tr><td>Matrícula</td><td>Universidad: no pagas la primera matrícula de los créditos</td><td>El precio de tu matrícula</td></tr>
<tr><td>Fija ligada a la renta</td><td>Familias con ingresos muy bajos (umbral 1)</td><td>1.700 €</td></tr>
<tr><td>Fija ligada a la residencia</td><td>Si vives fuera de casa por estudiar (umbral 2)</td><td>2.700 €</td></tr>
<tr><td>Beca básica</td><td>Bachillerato y FP (no universidad)</td><td>300 €</td></tr>
<tr><td>Excelencia</td><td>Notas medias altas (desde 8)</td><td>50–125 €</td></tr>
<tr><td>Variable</td><td>Se reparte según nota y renta</td><td>Desde 60 €</td></tr></table>
<p class="mini">Para el curso 2026-27 el Gobierno ha mantenido la cuantía fija por renta en 1.700 €. Las cifras exactas y los umbrales salen cada año en el BOE.</p>`)}
${card("Paso a paso para pedirla", `<ol class="steps"><li>Entra en la sede electrónica del Ministerio de Educación (busca «becas y ayudas al estudio»).</li>
<li>Identifícate con Cl@ve, certificado digital o usuario y contraseña de la sede.</li>
<li>Rellena el formulario con los datos de todas las personas que viven en casa.</li>
<li>Autoriza a que Hacienda compruebe la renta (lo firman también tus padres o tutores).</li>
<li>Envíala <b>antes de que cierre el plazo</b>, aunque todavía no sepas en qué carrera o ciclo entrarás.</li></ol>
${ojo("Las comunidades autónomas y muchas universidades tienen sus propias becas y ayudas (transporte, comedor, residencia o primera matrícula gratis). Búscalas también en la web de tu comunidad y de tu universidad.")}`)}
${cta(r, [["🧮 Calcula tu nota", "index.html#nota", "o"], ["📅 Calendario del curso", "guias/calendario.html"], ["💸 Cuánto cuesta estudiar", "guias/cuanto-cuesta.html", "g"]])}
${rev}` },

/* ------------------------------------------------------------------ calendario */
{ id: "calendario", ico: "📅", t: "Calendario del curso", s: "Fechas de la PAU, preinscripción, becas y matrícula de FP.",
  title: "Calendario: fechas de la PAU, preinscripción, becas y FP",
  desc: "Las fechas clave para pasar de Bachillerato o la ESO a la universidad o a la FP: PAU, preinscripción, beca del Ministerio y admisión en FP.",
  lead: "Las fechas que no te puedes saltar para entrar en la universidad o en la FP.",
  faq: [["¿Cuándo es la PAU?", "La convocatoria ordinaria es a principios de junio en casi todas las comunidades, y la extraordinaria entre finales de junio y principios de julio (en Cataluña, en septiembre)."],
        ["¿Cuándo se hace la preinscripción en la universidad?", "Justo después de las notas de la PAU, normalmente desde mediados de junio hasta principios de julio. Cada comunidad o distrito universitario tiene su plazo."]],
  body: r => `
${fechasCard()}
${card("⏳ Cuenta atrás", `<div class="ess">
  <div class="et money"><span>📝 PAU 2027 (convocatoria ordinaria)</span><b id="cd-pau">—</b><small>fecha estimada: principios de junio de 2027 · las oficiales se publican en otoño</small></div>
  <div class="et"><span>💶 Beca del Ministerio</span><b id="cd-beca">—</b><small>suele abrirse en marzo-abril</small></div>
</div>
<script>(function(){var d=function(s){return Math.ceil((new Date(s)-new Date())/864e5)},t=function(n){return n>0?"Faltan "+n+" días":"¡Ya ha llegado!"};
document.getElementById("cd-pau").textContent=t(d("2027-06-01T09:00:00"));document.getElementById("cd-beca").textContent=t(d("2027-04-01T09:00:00"))})();</script>`)}
${card("🗓️ El año, mes a mes", `<div class="tl">
<div><b>Septiembre – octubre</b><span>Empieza el curso. En FP, si quedaron plazas, se abren nuevas adjudicaciones.</span></div>
<div><b>Otoño</b><span>Las comunidades publican las fechas y los modelos de examen de la PAU. Ve preparando las asignaturas que ponderan.</span></div>
<div><b>Marzo – mayo</b><span>Plazo de la <a href="becas.html">beca del Ministerio</a>. Pídela aunque no sepas aún qué vas a estudiar.</span></div>
<div><b>Mayo</b><span>Fin de clases de 2º de Bachillerato e inscripción en la PAU en tu instituto.</span></div>
<div><b>Principios de junio</b><span>PAU, convocatoria ordinaria. Notas: más o menos una semana después.</span></div>
<div><b>Junio – julio</b><span><b>Preinscripción en la universidad</b> y <b>solicitud de plaza en FP</b>. Cada comunidad tiene su plazo: no lo dejes para el último día.</span></div>
<div><b>Finales de junio – julio</b><span>PAU extraordinaria (en Cataluña, en septiembre). Listas de admitidos y matrícula.</span></div>
<div><b>Julio – septiembre</b><span>Listas de espera: si no entras en la primera, sigue mirando las siguientes adjudicaciones.</span></div></div>`)}
${ad("guia-calendario-1")}
${card("📝 Fechas de la PAU 2026 (para que te hagas una idea)", `<table><tr><th>Comunidad</th><th>Ordinaria</th><th>Extraordinaria</th></tr>
<tr><td>La mayoría de comunidades</td><td>2, 3 y 4 de junio</td><td>30 de junio, 1 y 2 de julio</td></tr>
<tr><td>Madrid</td><td>1 al 4 de junio</td><td>finales de junio</td></tr>
<tr><td>Canarias</td><td>2 al 5 de junio</td><td>principios de julio</td></tr>
<tr><td>Castilla-La Mancha</td><td>8, 9 y 10 de junio</td><td>29 y 30 de junio, 1 de julio</td></tr>
<tr><td>Cataluña</td><td>9, 10 y 11 de junio</td><td>septiembre</td></tr>
<tr><td>Navarra</td><td>principios de junio</td><td>24, 25 y 26 de junio</td></tr>
<tr><td>Asturias</td><td>principios de junio</td><td>6, 7 y 8 de julio</td></tr></table>
<p class="mini">Fuente: calendarios publicados por las comunidades para 2026. Las de 2027 seguirán un esquema parecido; confírmalas en la web de tu comunidad.</p>`)}
${tip("Apunta en el móvil los plazos de preinscripción de tu comunidad en cuanto salgan. Es el error que más plazas cuesta: hacer bien la PAU y presentar la preinscripción tarde.")}
${cta(r, [["💶 Becas", "guias/becas.html", "g"], ["🧮 Calcula tu nota", "index.html#nota", "o"]])}
${rev}` },

/* ------------------------------------------------------------------ nota PAU */
{ id: "nota-pau", ico: "🧮", t: "Cómo se calcula la nota", s: "La nota de acceso (sobre 10) y la de admisión (sobre 14), con ejemplos.",
  title: "Cómo se calcula la nota de la PAU (sobre 10 y sobre 14)",
  desc: "Explicación sencilla de la nota de acceso y la nota de admisión a la universidad: fórmula, ponderaciones 0,1 y 0,2, requisitos y un ejemplo resuelto.",
  lead: "La fórmula de la nota para entrar en la universidad, explicada con un ejemplo.",
  faq: [["¿Cómo se calcula la nota de acceso?", "60 % de la media de Bachillerato más 40 % de la nota de la fase de acceso de la PAU. Hay que sacar al menos un 4 en la fase de acceso y que el resultado sea un 5 o más."],
        ["¿Cómo se llega a 14?", "Sumando a la nota de acceso hasta dos asignaturas aprobadas que ponderen para tu carrera, multiplicadas por 0,1 o 0,2. Como máximo, 10 + 2 + 2 = 14."]],
  body: r => `
${card("💡 Lo importante", `<div class="ess">
  <div class="et money"><span>📐 La fórmula</span><b>0,6 × Bach + 0,4 × PAU</b><small>nota de acceso, sobre 10 · después se suman hasta 4 puntos por ponderaciones</small></div>
  <div class="et"><span>✅ Para aprobar</span><b>4 en la PAU y 5 de nota final</b><small>en la fase de acceso</small></div>
  <div class="et"><span>⬆️ Hasta 14</span><b>+2 asignaturas</b><small>× 0,1 o × 0,2, con un 5 o más en cada una</small></div>
</div>${cta(r, [["Calcula la tuya en 1 minuto", "index.html#nota", "o"]])}`)}
${card("1. Nota de acceso (sobre 10)", `<p>Es la nota con la que <b>apruebas</b> la PAU y te sirve para siempre.</p>
<p class="formula">Nota de acceso = 0,6 × media de Bachillerato + 0,4 × nota de la fase de acceso</p>
<ul class="clean"><li>La fase de acceso tiene los exámenes comunes y el de la asignatura troncal de tu modalidad.</li>
<li>Necesitas al menos un <b>4</b> en la fase de acceso y que la nota final sea un <b>5</b> o más.</li></ul>`)}
${card("2. Nota de admisión (sobre 14)", `<p>Es la nota con la que <b>compites por la plaza</b>. A la nota de acceso se suman hasta dos asignaturas:</p>
<p class="formula">Nota de admisión = nota de acceso + a × M1 + b × M2</p>
<ul class="clean"><li>M1 y M2 son las dos asignaturas aprobadas (con un 5 o más) que <b>más suben</b> para esa carrera.</li>
<li>a y b son las ponderaciones: <b>0,1 o 0,2</b>, según lo que decida cada universidad para cada carrera.</li>
<li>Pueden contar asignaturas de la fase voluntaria y también la de modalidad que ya hiciste en la fase de acceso.</li>
<li>Las notas de la fase voluntaria valen para los <b>dos cursos siguientes</b>.</li></ul>`)}
${ad("guia-nota-1")}
${card("✏️ Ejemplo resuelto", `<p>Lucía tiene un <b>8,2</b> de media en Bachillerato y un <b>7,5</b> en la fase de acceso. Quiere Enfermería, donde Biología y Química ponderan 0,2. En Biología saca un <b>8</b> y en Química un <b>7</b>.</p>
<ol class="steps"><li>Nota de acceso: 0,6 × 8,2 + 0,4 × 7,5 = 4,92 + 3,00 = <b>7,92</b></li>
<li>Ponderaciones: 0,2 × 8 + 0,2 × 7 = 1,6 + 1,4 = <b>3,00</b></li>
<li>Nota de admisión: 7,92 + 3,00 = <b>10,92 sobre 14</b></li></ol>
${tip("Elige para la PAU asignaturas que ponderen 0,2 en las carreras que te interesan. Es la forma más rápida de subir la nota: dos sietes a 0,2 suman casi 3 puntos.")}`)}
${card("¿Y si vengo de FP?", `<p>Con un <b>Grado Superior</b>, tu nota de acceso es la <b>media del ciclo</b>. No tienes que hacer la fase de acceso: si quieres subir hasta 14, te presentas solo a las asignaturas que ponderan.</p>`)}
${rev}` },

/* ------------------------------------------------------------------ bachillerato */
{ id: "que-bachillerato", ico: "📚", t: "Qué Bachillerato elegir", s: "Las modalidades, a qué carreras llevan y cómo decidir.",
  title: "Qué Bachillerato elegir: modalidades y a qué carreras llevan",
  desc: "Ciencias y Tecnología, Humanidades y Ciencias Sociales, Artes o General: qué asignaturas tiene cada Bachillerato y a qué carreras te lleva.",
  lead: "Las modalidades de Bachillerato, qué se estudia en cada una y a qué carreras llevan.",
  faq: [["¿Qué Bachillerato deja más puertas abiertas?", "El de Ciencias y Tecnología, porque da acceso a las carreras de ciencias, salud e ingeniería, y también se puede entrar desde él en carreras de Ciencias Sociales."],
        ["¿Puedo entrar en cualquier carrera con cualquier Bachillerato?", "Sí: con la PAU aprobada puedes entrar en cualquier grado. Pero las asignaturas que ponderan dependen de la carrera, y si no las has cursado lo tendrás más difícil para llegar a la nota."]],
  body: (r, D) => `
${card("💡 Lo importante", `<p class="big1">Con la PAU aprobada puedes entrar en <b>cualquier carrera</b>, venga de donde vengas. Lo que cambia es <b>qué asignaturas te suben la nota</b> para cada una.</p>
${tip("Si no lo tienes nada claro, haz el test: en 10 minutos te dice qué área y qué Bachillerato encajan contigo.")}
${cta(r, [["🎓 Hacer el test de universidad", "index.html#test"]])}`)}
<div class="grid">
${[["🔬 Ciencias y Tecnología", "Matemáticas, Física, Química, Biología, Dibujo Técnico, Tecnología.", "sal tec", "La que más puertas deja abiertas: salud, ciencias, ingenierías y también Economía o ADE."],
   ["🏛️ Humanidades y Ciencias Sociales", "Latín, Griego, Historia, Matemáticas Aplicadas a las CC. SS., Economía, Geografía.", "soc hum", "Para Derecho, Economía, Educación, Periodismo, Psicología (según la universidad), Historia o Filologías."],
   ["🎨 Artes", "Dibujo Artístico, Diseño, Volumen, Cultura Audiovisual, Artes Escénicas, Música.", "art", "Para Bellas Artes, Diseño, Comunicación Audiovisual, Arquitectura de Interiores y Enseñanzas Artísticas."],
   ["🧭 General", "Matemáticas Generales, Economía, Emprendimiento y asignaturas de varias ramas.", "", "Si te interesan varias áreas a la vez. Comprueba antes qué ponderan las carreras que te gustan."]].map(([h, as, ks, d]) => `<div class="card"><h2>${h}</h2><p><b>Asignaturas típicas:</b> ${as}</p><p>${d}</p>${ks ? `<p class="mini">Algunas carreras: ${ks.split(" ").flatMap(k => D.C.filter(c => c.a === k).slice(0, 5).map(c => `<a href="../carreras/${c.id}.html">${c.n}</a>`)).join(", ")}.</p>` : ""}</div>`).join("")}
</div>
${ad("guia-bach-1")}
${card("Cómo decidir en 3 pasos", `<ol class="steps"><li>Apunta 3 o 4 carreras o ciclos que te llamen la atención (el test te ayuda).</li>
<li>Mira en su ficha qué Bachillerato y qué asignaturas ponderan.</li>
<li>Si salen modalidades distintas, elige la que deja más opciones abiertas, o habla con el orientador de tu instituto sobre las optativas.</li></ol>`)}
${rev}` },

/* ------------------------------------------------------------------ FP o uni */
{ id: "fp-o-universidad", ico: "⚖️", t: "¿FP o universidad?", s: "Diferencias en años, coste, prácticas, sueldo y cómo pasar de una a otra.",
  title: "¿FP o universidad? Diferencias, ventajas y cómo elegir",
  desc: "Comparación clara entre Formación Profesional y universidad: duración, coste, prácticas, empleo, sueldo al empezar y pasarelas entre una y otra.",
  lead: "No hay una opción mejor: hay una que encaja mejor contigo. Aquí tienes las diferencias de verdad.",
  faq: [["¿Se puede ir a la universidad después de la FP?", "Sí. Con un Grado Superior entras en la universidad con la nota media del ciclo, puedes subirla hasta 14 con las asignaturas que ponderan en la PAU, y te pueden convalidar créditos."],
        ["¿Qué es más corto, la FP o la carrera?", "Un ciclo de Grado Medio o Superior dura 2 años; la mayoría de grados universitarios, 4."]],
  body: r => `
${card("💡 Lo importante", `<table class="vs"><tr><th></th><th>🛠️ FP Grado Superior</th><th>🎓 Universidad</th></tr>
<tr><td>Duración</td><td><b>2 años</b></td><td><b>4 años</b> (5-6 en algunas)</td></tr>
<tr><td>Coste en lo público</td><td><b>Gratis</b></td><td>Matrícula de unos cientos a más de 2.000 € al año (con beca, gratis)</td></tr>
<tr><td>Prácticas en empresa</td><td><b>Siempre</b>, y a veces con contrato</td><td>Según la carrera</td></tr>
<tr><td>Cómo se estudia</td><td>Muy práctico, grupos pequeños</td><td>Más teoría, más autonomía</td></tr>
<tr><td>Después</td><td>Trabajar o entrar en la universidad con convalidaciones</td><td>Trabajar, máster u oposiciones</td></tr></table>`)}
${card("🤔 Elige FP si…", `<ul class="clean"><li>Te gusta aprender haciendo y quieres ver resultados pronto.</li><li>Quieres empezar a trabajar antes y ganar experiencia.</li><li>No te ves 4 años estudiando teoría, o quieres probar antes de decidir.</li></ul>`)}
${card("🤔 Elige universidad si…", `<ul class="clean"><li>La profesión que quieres exige un grado (Medicina, Derecho, Arquitectura, Psicología, Magisterio…).</li><li>Te gusta profundizar en la teoría y la investigación.</li><li>Quieres opositar a puestos que piden título universitario.</li></ul>`)}
${ad("guia-fpuni-1")}
${card("🔁 Pasarelas: no es para siempre", `<ul class="clean"><li><b>ESO → Grado Medio → Grado Superior</b> sin hacer Bachillerato.</li>
<li><b>Grado Superior → universidad</b> con la nota del ciclo, y te convalidan créditos de carreras relacionadas.</li>
<li><b>Universidad → FP</b>: también se puede, si descubres que prefieres algo más práctico.</li></ul>
${tip("Mucha gente hace un Grado Superior y luego la carrera: entra con experiencia, a veces con créditos convalidados, y con un título que ya le permite trabajar.")}
${cta(r, [["🛠️ Test de FP", "index.html#test-fp", "f"], ["🎓 Test de universidad", "index.html#test"], ["⚖️ Comparar opciones", "index.html#comparar", "g"]])}`)}
${rev}` },

/* ------------------------------------------------------------------ cuánto cuesta */
{ id: "cuanto-cuesta", ico: "💸", t: "Cuánto cuesta estudiar", s: "Matrícula, vivir fuera de casa y una calculadora del año completo.",
  title: "Cuánto cuesta estudiar una carrera o una FP (con calculadora)",
  desc: "Precio de la matrícula en la universidad pública, comunidades con primera matrícula gratis, coste de vivir fuera de casa y calculadora del gasto de un curso.",
  lead: "Matrícula, alojamiento, comida y transporte: cuánto cuesta un curso y cómo pagar menos.",
  faq: [["¿Cuánto cuesta un año de carrera en una universidad pública?", "Depende de la comunidad y de la carrera: la matrícula de primer curso va de unos 600 € a más de 2.000 €. Varias comunidades bonifican o hacen gratis la primera matrícula, y con la beca del Ministerio no se paga."],
        ["¿Cuánto cuesta vivir fuera de casa para estudiar?", "Una habitación en piso compartido suele costar entre 250 y 600 € al mes según la ciudad, y una residencia, entre 500 y 1.000 € al mes."]],
  body: r => `
${card("💡 Lo importante", `<div class="ess">
  <div class="et money"><span>🎓 Matrícula de 1º en la pública</span><b>≈ 600 – 2.400 € al año</b><small>según comunidad y carrera · gratis con la beca del Ministerio</small></div>
  <div class="et"><span>🛠️ FP pública</span><b>Gratis</b><small>en centros públicos</small></div>
  <div class="et"><span>🏠 Vivir fuera</span><b>≈ 500 – 1.200 € al mes</b><small>alojamiento, comida y transporte</small></div>
</div>`)}
${card("🧮 Calculadora: lo que cuesta un curso", `<form class="calcb" id="costf" onsubmit="return false">
  <label>Matrícula al año (€)<input id="c-mat" type="number" min="0" step="50" value="1000"></label>
  <label>¿Dónde vivirás?<select id="c-viv"><option value="0">En casa de mi familia</option><option value="350">Piso compartido (ciudad media)</option><option value="550">Piso compartido (Madrid, Barcelona…)</option><option value="750">Residencia universitaria</option></select></label>
  <label>Comida y gastos al mes (€)<input id="c-com" type="number" min="0" step="10" value="200"></label>
  <label>Transporte al mes (€)<input id="c-tra" type="number" min="0" step="5" value="30"></label>
  <label>Material y libros al año (€)<input id="c-mtl" type="number" min="0" step="10" value="200"></label>
  <label>Beca o ayudas al año (€)<input id="c-bec" type="number" min="0" step="50" value="0"></label>
</form>
<div class="bres" id="costr" aria-live="polite"></div>
<script>(function(){var $=function(i){return +document.getElementById(i).value||0},f=function(n){return String(Math.round(n)).replace(/\\B(?=(\\d{3})+(?!\\d))/g,".")+" €"};
function calc(){var m=10,viv=$("c-viv"),com=viv?$("c-com"):$("c-com")/2,t=$("c-mat")+$("c-mtl")+m*(viv+com+$("c-tra")),neto=Math.max(0,t-$("c-bec"));
document.getElementById("costr").innerHTML='<p class="big">≈ '+f(neto)+' por curso</p><p>Unos <b>'+f(neto/m)+' al mes</b> durante 10 meses'+($("c-bec")?' (ya restada la beca)':'')+'.</p><p class="mini">Si vives en casa, contamos la mitad de comida y gastos.</p>'}
["c-mat","c-viv","c-com","c-tra","c-mtl","c-bec"].forEach(function(i){document.getElementById(i).addEventListener("input",calc)});calc()})();</script>`)}
${ad("guia-coste-1")}
${card("🎁 Primera matrícula gratis o más barata", `<p>Varias comunidades pagan o bonifican la matrícula. Las condiciones cambian cada año, pero en 2026 había, por ejemplo:</p>
<ul class="clean"><li><b>Asturias</b>: primera matrícula gratis desde primer curso.</li>
<li><b>Castilla-La Mancha</b>: primera matrícula gratis en la UCLM y en el campus de Guadalajara de la Universidad de Alcalá.</li>
<li><b>Comunidad Valenciana</b>: ayuda para que la primera matrícula sea gratis si cumples los requisitos.</li>
<li><b>Castilla y León</b>: gratuidad de la primera matrícula a partir del curso 2026-27.</li>
<li><b>Andalucía, Galicia y otras</b>: bonificaciones por los créditos que apruebas.</li></ul>
<p class="mini">Busca «precios públicos universidad» y el nombre de tu comunidad para ver las condiciones exactas.</p>`)}
${card("💰 Cómo pagar menos", `<ol class="steps"><li>Pide la <a href="becas.html">beca del Ministerio</a> y las ayudas de tu comunidad.</li>
<li>Aprueba a la primera: la segunda matrícula de una asignatura cuesta bastante más.</li>
<li>Compara ciudades: la misma carrera en una ciudad media puede costarte la mitad al año en alojamiento.</li>
<li>Pregunta por residencias públicas, colegios mayores con beca y abonos de transporte joven.</li></ol>`)}
${rev}` },

/* ------------------------------------------------------------------ FP por dentro */
{ id: "fp-por-dentro", ico: "🛠️", t: "La FP por dentro", s: "Niveles, FP en empresa (dual), FP a distancia y cómo se consigue plaza.",
  title: "La FP por dentro: niveles, FP dual, a distancia y cómo conseguir plaza",
  desc: "Todo sobre la Formación Profesional: Grado Básico, Medio y Superior, formación en empresa (FP dual), FP a distancia y cómo se reparten las plazas.",
  lead: "Cómo funciona la Formación Profesional y qué hacer para conseguir plaza en el ciclo que quieres.",
  faq: [["¿Qué es la FP dual?", "Desde la nueva ley de FP, todos los ciclos tienen una parte de formación en empresa. En la modalidad intensiva pasas más tiempo en la empresa y puedes tener un contrato de formación con sueldo."],
        ["¿Cómo se reparten las plazas de FP?", "Se pide plaza en el plazo de admisión de tu comunidad (normalmente en junio y julio) y, si hay más solicitudes que plazas, se ordenan sobre todo por la nota media de los estudios con los que accedes."]],
  body: r => `
${card("💡 Lo importante", `<div class="ess">
  <div class="et money"><span>⏱️ Cada ciclo dura</span><b>2 años</b><small>con formación en empresa · gratis en centros públicos</small></div>
  <div class="et"><span>📅 Pedir plaza</span><b>Junio – julio</b><small>en la web de educación de tu comunidad</small></div>
  <div class="et"><span>🎯 Te ordenan por</span><b>Tu nota media</b><small>de la ESO, el Bachillerato o el ciclo anterior</small></div>
</div>${cta(r, [["🛠️ Hacer el test de FP", "index.html#test-fp", "f"], ["Ver las familias de FP", "fp/index.html", "g"]])}`)}
${card("Los tres niveles", `<table><tr><th>Nivel</th><th>Para quién</th><th>Te da</th></tr>
<tr><td><b>Grado Básico</b></td><td>De 15 a 17 años, si la ESO se te está haciendo cuesta arriba</td><td>Un título profesional y el título de la ESO</td></tr>
<tr><td><b>Grado Medio</b></td><td>Con la ESO o el Grado Básico (o prueba de acceso desde los 17)</td><td>Título de Técnico/a. Pasas directo a un Grado Superior</td></tr>
<tr><td><b>Grado Superior</b></td><td>Con Bachillerato o Grado Medio (o prueba desde los 19)</td><td>Título de Técnico/a Superior. Acceso a la universidad</td></tr></table>`)}
${ad("guia-fp-1")}
${card("🏭 FP en la empresa (dual)", `<p>Con la ley de FP de 2022, <b>todos los ciclos tienen una parte en empresa</b>. Hay dos formas:</p>
<ul class="clean"><li><b>General</b>: una parte del ciclo (al menos un 25 % de las horas) la haces en una empresa, como prácticas.</li>
<li><b>Intensiva</b>: pasas más tiempo en la empresa y puedes tener un <b>contrato de formación con sueldo</b>.</li></ul>
${tip("Pregunta en el centro con qué empresas trabajan: muchas contratan después a los estudiantes que han hecho prácticas con ellas.")}`)}
${card("💻 FP a distancia", `<p>Muchos ciclos se pueden hacer <b>online</b>, por módulos sueltos y a tu ritmo, ideal si trabajas. Los exámenes suelen ser presenciales. Búscala en la web de FP de tu comunidad o en TodoFP, del Ministerio.</p>`)}
${card("🎯 Cómo conseguir plaza", `<ol class="steps"><li>Mira qué centros dan el ciclo cerca de ti (desde el test de FP te los buscamos en el mapa).</li>
<li>Pide plaza en el <b>plazo de admisión</b> de tu comunidad, eligiendo varios centros por orden.</li>
<li>Si hay más solicitudes que plazas, se ordena por <b>nota media</b>. Los ciclos más pedidos (sanidad, informática, deporte) se llenan antes.</li>
<li>Si no entras, apúntate en las listas de espera y en las adjudicaciones de septiembre.</li></ol>`)}
${rev}` },

/* ------------------------------------------------------------------ familias */
{ id: "familias-y-orientadores", ico: "👨‍👩‍👧", t: "Para familias y orientadores", s: "Cómo acompañar la decisión y cómo usar la web en clase.",
  title: "Guía para familias y orientadores: cómo acompañar la decisión",
  desc: "Consejos para madres, padres y orientadores: cómo hablar de estudios sin presionar, cómo usar los tests en clase y cómo imprimir o compartir los resultados.",
  lead: "Cómo ayudar a decidir sin decidir por ellos, y cómo usar la web en casa o en clase.",
  faq: [["¿Cómo puedo ayudar a mi hijo a elegir qué estudiar?", "Escuchando qué le gusta y qué se le da bien, haciendo juntos el test y mirando las opciones con calma, sin descartar la FP y teniendo en cuenta que siempre hay pasarelas para cambiar de camino."]],
  body: r => `
${card("💡 Lo importante", `<ul class="clean big1"><li><b>Escuchar antes que aconsejar.</b> La pregunta no es «¿qué vas a ser?», sino «¿qué te gusta hacer?».</li>
<li><b>Ninguna decisión es para siempre.</b> Hay pasarelas entre FP y universidad, y cambiar de carrera es normal.</li>
<li><b>Mirar datos juntos:</b> sueldo al empezar, nota de corte, años, coste y dónde se estudia.</li></ul>`)}
${card("👨‍👩‍👧 Para madres, padres y tutores", `<ol class="steps"><li>Haced el <a href="../index.html#test">test</a> por separado: primero el estudiante, luego vosotros respondiendo como creéis que lo haría. Comparad y hablad de las diferencias.</li>
<li>Mirad juntos 2 o 3 opciones en el <a href="../index.html#comparar">comparador</a>.</li>
<li>Calculad la nota que haría falta y si hay <a href="becas.html">beca</a> o <a href="cuanto-cuesta.html">costes</a> que tener en cuenta.</li>
<li>Visitad jornadas de puertas abiertas de universidades y centros de FP.</li></ol>
${tip("Evitad frases como «eso no tiene salida». Mirad el sueldo y las salidas reales en la ficha de cada carrera: muchas veces sorprenden.")}`)}
${ad("guia-familias-1")}
${card("🧑‍🏫 Para orientadores y tutores", `<ul class="clean"><li><b>En clase:</b> el test de universidad y el de FP duran unos 10 minutos cada uno, funcionan en el móvil y no piden ningún dato personal.</li>
<li><b>Resultados:</b> al terminar, cada estudiante puede descargar un resumen, imprimirlo o compartir un enlace contigo por correo.</li>
<li><b>Sesión de tutoría:</b> proyecta el mapa «Del instituto a la carrera» del inicio para explicar qué Bachillerato lleva a cada carrera.</li>
<li><b>Familias:</b> comparte esta guía con ellas antes de las reuniones de orientación.</li></ul>
${cta(r, [["🎓 Test de universidad", "index.html#test"], ["🛠️ Test de FP", "index.html#test-fp", "f"]])}`)}
${rev}` }
];

/* ------------------------------------------------------------------ fuentes */
export const FUENTES = `
<div class="card"><h2>Cuándo se revisaron los datos</h2><p>Última revisión general: <b>${REVISION}</b>.</p>
<ul class="clean"><li><b>Notas de corte:</b> nota media y rango (de la más baja a la más alta) de las notas de corte de la admisión 2026 (curso 2026-27) en universidades públicas, sobre 14, recopiladas de las listas oficiales publicadas por cada comunidad autónoma. Pueden cambiar de un año a otro y de una universidad a otra.</li>
<li><b>Sueldos:</b> estimaciones orientativas del sueldo bruto anual al empezar a trabajar en España. Cambian mucho según la comunidad, la empresa y el convenio.</li>
<li><b>Becas, fechas y precios:</b> convocatorias y calendarios publicados en 2025 y 2026.</li></ul></div>
<div class="card"><h2>Dónde comprobar los datos oficiales</h2><ul class="clean">
<li><a href="https://www.universidades.gob.es/" target="_blank" rel="noopener">Ministerio de Ciencia, Innovación y Universidades</a>: buscador QEDU de grados, universidades y notas de corte.</li>
<li><a href="https://www.todofp.es/" target="_blank" rel="noopener">TodoFP</a> (Ministerio de Educación, FP y Deportes): ciclos, familias y centros de FP.</li>
<li><a href="https://www.educacionfpydeportes.gob.es/" target="_blank" rel="noopener">Ministerio de Educación, FP y Deportes</a>: becas y ayudas al estudio.</li>
<li><a href="https://www.boe.es/" target="_blank" rel="noopener">BOE</a>: convocatorias de becas y umbrales de renta (Real Decreto 163/2025 para 2025-26).</li>
<li><a href="https://www.lamoncloa.gob.es/" target="_blank" rel="noopener">La Moncloa</a>: notas de prensa de la convocatoria de becas 2026-27.</li>
<li><a href="https://www.ine.es/" target="_blank" rel="noopener">INE</a>: Encuesta de inserción laboral de titulados universitarios y estadísticas de salarios.</li>
<li><a href="https://www.elorienta.com/" target="_blank" rel="noopener">Elorienta</a>: recopilación de las listas oficiales de notas de corte 2026-27 de cada comunidad (de ahí salen los rangos de esta web; no incluye todavía Castilla y León, Castilla-La Mancha, Baleares ni País Vasco).</li>
<li>Webs de cada universidad y de la consejería de educación de tu comunidad: notas de corte, ponderaciones, precios y plazos.</li></ul></div>
<div class="card"><h2>¿Has visto un error?</h2><p>Escríbenos desde la página de <a href="contacto.html">contacto</a> con el enlace a la web oficial y lo corregimos.</p></div>`;
