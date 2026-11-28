s=open('dia01/build/index.html').read()
a=s.index('const $=id=>document.getElementById(id);'); b=s.index('// ---------- RENDER ----------')
h=s[a:b]
css=s[s.index('<style>'):s.index('</style>')+8]
def R(x,y,c=1):
    global h; assert h.count(x)==c,(h.count(x),x[:60]); h=h.replace(x,y)
R("const m=o.mouth||0, ex=o.expr||'tired', arms=o.arms||'down';","const m=o.mouth||0, ex=o.expr||'tired', arms=o.arms||'down', TC=o.teeth||'#e0b53a';")
R('fill="#e8c84a"/>`;\n  }else{','fill="${TC}"/>`;\n  }else if(ex===\'grin\'){\n    s+=grinMouth(o,TC,my);\n  }else{')
R('fill="#e8c84a" stroke="${OL}" stroke-width="3"/>','fill="${TC}" stroke="${OL}" stroke-width="3"/>')
R("const lid=ex==='determined'?.42:.55;","const lid=ex==='determined'?.42:ex==='grin'?.2:.55;")
R("if(arms==='spray'||arms==='hold')s+=hand(...ra[2]);","if(arms==='spray'||arms==='hold')s+=hand(...ra[2]);\n  if(o.glint)s+=`<circle cx=\"0\" cy=\"-560\" r=\"${120+60*o.glint}\" fill=\"#ffe45c\" opacity=\"${.45*o.glint}\"/>`+[0,1,2,3,4,5].map(i=>`<path transform=\"translate(0,-560) rotate(${i*60+o.glint*40})\" d=\"M-10 0L0 -${150+120*o.glint}L10 0Z\" fill=\"#ffe45c\" opacity=\"${.8*o.glint}\"/>`).join('');\n  s+='</g>';")
R("bot=(o.rays?rays(150,-540,o.t):'')+bottle(150,-520,0,1.45)}","bot=(o.rays?rays(150,-540,o.t):'')+(o.item?itemDraw(o.item):bottle(150,-520,0,1.45))}")

# --- más movimiento y boca más expresiva ---
R('s+=`<ellipse cx="0" cy="0" rx="210" ry="30" fill="#000" opacity=".25"/>`;','s+=`<ellipse cx="0" cy="0" rx="210" ry="30" fill="#000" opacity=".25"/>`;\n  const _t=o.t||0,_k=o.mouth||0;\n  s+=`<g transform="rotate(${Math.sin(_t*1.6)*1.8} 0 -60) translate(0,${-Math.abs(Math.sin(_t*5.5))*_k*14})">`;')
R("s+=`<g transform=\"translate(0,${hy}) rotate(${o.tilt||0})\">`;","s+=`<g transform=\"translate(0,${hy}) rotate(${(o.tilt||0)+Math.sin(_t*2.3)*2.5+Math.sin(_t*9)*_k*4})\">`;")
R("const h=6+op*58, w=ex==='shock'?40:52;","const h=6+op*78, w=ex==='shock'?40:56;")
R("s+=`<path d=\"M-70 ${my-14}Q0 ${my+70+m*20} 70 ${my-14}Z\"","s+=`<path d=\"M-70 ${my-14}Q0 ${my+62+m*55} 70 ${my-14}Z\"")

# --- Día 3: granos regulables y mascarilla ---
R('[-95,85,5]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#e2574c"/><circle cx="${x-1.5}" cy="${y-2}" r="${r*.35}" fill="#ffd9c9"/>`).join(\'\');',
  '[-95,85,5]].filter((_,i)=>i<Math.ceil(8*(o.pimp??1))).map(([x,y,r])=>{r*=0.45+0.55*(o.pimp??1);return `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2574c"/><circle cx="${x-1.5}" cy="${y-2}" r="${r*.35}" fill="#ffd9c9"/>`}).join(\'\')+((o.pimp??1)>.6?`<ellipse cx="-105" cy="45" rx="40" ry="26" fill="#ff7a6a" opacity=".25"/><ellipse cx="105" cy="45" rx="40" ry="26" fill="#ff7a6a" opacity=".25"/>`:\'\')+(o.mask?maskLayer(o.mask,o.maskDry||0):\'\')+(o.wet?`<g opacity="${o.wet}">${[[-120,-40],[90,-70],[130,60],[-60,110]].map(([x,y])=>`<path transform="translate(${x},${y})" d="M0 -14C6 -4 10 2 10 6a10 10 0 0 1-20 0c0-4 4-10 10-20z" fill="#8fe3ff" stroke="#2a1a12" stroke-width="3"/>`).join(\'\')}</g>`:\'\');')
h+=open('dia03/build/_extra.js').read()
R("const KEY=['espera...',","const KEY=['selfie','HD?','No.','granos.','volcanes.','mascarilla','arcilla','azul.','poros','limpios.','capa','fina...','quince','minutos.','cocina','¡Mamá,','yo!','templada','suave!','rojeces.','interesante.','café.','escribe','barba?','cuatro!','blancos...','dientes.','dientes','queso','curado.','tiras','blanqueadoras','moradas.','morado','amarillo...','ciencia.','arriba...','abajo...','treinta','minutos','dientes!?','pantalla','carrito','naranja,','vayáis,','súper.','cajera.','número.','mensaje','pelo,','granos...','ropa?','encuesta.','tres!','bolsa.','contenedor...','espera...',")
R("const RED=['ex...',","const RED=['HD?','No.','volcanes.','¡Mamá,','ex.','sonreído.','ex?','Espera...','queso','curado.','ex...',")
open('dia03/build/_helpers.js','w').write(h); open('dia03/build/_style.css','w').write(css); print('helpers',len(h))
