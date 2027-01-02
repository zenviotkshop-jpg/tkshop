"""El final comun de todos los videos (cierre_guion.js): como se dice, como suena y su musica.
En direccion.py: FRASES=dict(...,**FRASES_CIERRE). En mix.py: cierre.prepara(M,FX,PESO) antes de M.efectos, y NIV=cierre.musica() despues de la ultima nota de la historia; NIV se suma a M.niveles."""
import os,json,subprocess
def numero(): # la frase del numero, sacada del guion: «Tenemos ^cuatro suscriptores.»
    f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cierre_guion.js'); w=subprocess.check_output(['node','--input-type=module','-e',f"import {{CIERRE,NUMERO}} from 'file://{f}';console.log(CIERRE.find(l=>l[0]===NUMERO)[1])"],text=True).split()
    k=max(i for i,p in enumerate(w) if '*' in p); return ' '.join(('^' if i==k else '')+p.replace('*!','') for i,p in enumerate(w))
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
FRASES_CIERRE=dict(
 # la meta: vuelve el misterio, ahora con el que mira; y el secreto que se le escapa
 z1=[('¿Y el ^^número de la torre?',dict(v=1.06,t=1.3,g=.7,e=.4,m=1.5,d=.42)),('Sois ^vosotros.',dict(v=.84,t=.5,g=-.4,e=-.2,cueva=.12,alarga=(1,1.3),d=.52))],
 z2=[('El Reloj también os !!ve.',dict(v=.92,t=.3,g=-.8,e=-.3,cueva=.12,alarga=(4,1.25),d=.60))],
 z3=[(numero(),dict(v=.96,t=.9,g=.3,e=.1,d=.40))],
 z4=[('^Una es mi ^^abuela.',dict(v=1.06,t=1.5,g=.6,e=.3,d=.46))],
 z5=[('Y hace falta llegar a ^^mil.',dict(v=1.06,t=1.6,g=1.3,e=.5,m=1.9,crece=(-1.5,2),d=.38))],
 z6=[('Cuando ^lleguemos...',dict(fin=1,v=1.0,t=.9,g=.3,e=.3,crece=(-1.5,1.5),d=.40)),('el pueblo !!entero va a ^^cambiar.',dict(v=1.02,t=1.3,g=1.8,e=.8,m=1.5,d=.50))],
 z7=[('Ya está ^hecho.',dict(v=.92,t=1.0,g=-1.2,e=-.4,d=.34,m=2.2)),('Pero el alcalde no me ^deja ^^enseñarlo.',dict(v=1.12,t=1.4,g=1.1,e=.6,m=1.5,d=.44))],
 z8=[('Solo digo que hay una noria gigante...',dict(v=1.02,t=.7,g=-1.0,e=-.3,d=.34)),('y que ^^vuela.',dict(v=.94,t=1.6,g=.9,e=.5,alarga=(2,1.35),d=.52,m=1.6))],
 z9=[('^^Suscríbete...',dict(fin=-1,v=1.0,t=1.3,g=1.2,e=.6,d=.34)),('y lo ^destapamos.',dict(v=1.02,t=1.4,g=2.4,e=1,coro=CORO,d=1.1))])
FRASES_CORTO={k:FRASES_CIERRE[k] for k in('z3','z4','z5','z6','z9')} # para CIERRE_CORTO
def numero_farol(): # «Ya somos treinta y ^^seis suscriptores:», sacado del guion
    f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cierre_guion.js'); w=subprocess.check_output(['node','--input-type=module','-e',f"import {{CIERRE_FAROL}} from 'file://{f}';console.log(CIERRE_FAROL[0][1].split(':')[0]+':')"],text=True).split()
    k=max(i for i,p in enumerate(w) if '*' in p); return ' '.join(('^^' if i==k else '')+p.replace('*!','') for i,p in enumerate(w))
def siguiente_farol(): # «El treinta y ^^siete está ^apagado.»
    f=os.path.join(os.path.dirname(os.path.abspath(__file__)),'cierre_guion.js'); w=subprocess.check_output(['node','--input-type=module','-e',f"import {{SIGUIENTE}} from 'file://{f}';console.log(SIGUIENTE)"],text=True).split(); w[-1]='^^'+w[-1]; return 'El '+' '.join(w)+' está ^apagado.'
FRASES_FAROL=dict( # para CIERRE_FAROL
 s1=[(numero_farol(),dict(fin=1,r=(1,-28),v=1.04,t=1.3,g=.6,e=.4,m=1.6,d=.26)),('un ^^farolillo por cada ^uno.',dict(v=.98,t=1.1,g=.4,e=.2,m=1.6,d=.40))],
 s2=[('Y con ^^mil...',dict(fin=1,v=.98,t=1.0,g=.2,e=.1,m=1.55,d=.34)),('el pueblo entero va a !!cambiar.',dict(v=1.0,t=1.4,g=1.2,e=.5,m=1.6,d=.46))],
 s3=[(siguiente_farol(),dict(v=.98,t=.8,g=-.2,e=-.1,m=1.55,d=.40)),('Es el !!tuyo.',dict(v=.94,t=1.1,g=.6,e=.3,m=1.6,d=.50))],
 s4=[('^^Suscríbete...',dict(fin=-1,v=1.0,t=1.3,g=1.0,e=.5,m=1.5,d=.30)),('y lo echamos a ^^volar.',dict(v=.98,t=1.5,g=1.2,e=.6,m=1.6,d=.72))],
 s5=[('Y ^^Pilar fue la !!primera en comentar:',dict(fin=1,r=(0,-28),v=1.04,t=1.2,g=.5,e=.3,m=1.6,d=.22)),('¡para ella la !!corona!',dict(v=1.02,t=1.6,g=1.0,e=.6,m=1.7,d=.50)),('Y ^^Javier dice que tengo !!flow.',dict(v=1.04,t=1.2,g=.5,e=.3,m=1.6,d=.46)),('Ya lo !!sé.',dict(v=.98,t=1.0,g=.3,e=.2,m=1.6,d=.60)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('regalo')=='corona' else [('Y ^^Javier pregunta en la ^^pizarra si puedo !!bailar.',dict(fin=1,r=(0,-28),v=1.04,t=1.2,g=.5,e=.3,m=1.6,d=.40)),('¿Que si !!puedo?',dict(v=1.02,t=1.5,g=.9,e=.4,m=1.7,d=.28)),('¡Dale, !!Turbo!',dict(v=1.02,t=1.8,g=1.3,e=.7,m=1.75,d=2.6)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('regalo')=='baila' else [('Y ^^Adrea pregunta en la ^^pizarra por qué no ve !!nada cuando cierra los !!ojos.',dict(fin=1,r=(0,-28),v=1.04,t=1.2,g=.5,e=.3,m=1.6,d=.36)),('Porque quien más te ^^quiere... está !!durmiendo.',dict(v=.98,t=1.1,g=.3,e=.4,m=1.6,d=.30)),('Y soñando !!contigo.',dict(v=.96,t=1.3,g=.6,e=.7,m=1.65,d=.56)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('regalo')=='ojos' else [('Y la ^^pizarra de ^Turbo está !!vacía:',dict(fin=1,r=(0,-28),v=1.02,t=1.1,g=.4,e=.3,m=1.6,d=.20)),('esta vez no ha comentado !!nadie.',dict(v=1.0,t=1.1,g=.3,e=.2,m=1.6,d=.55)),('El primero que ^^comente...',dict(v=1.02,t=1.2,g=.5,e=.3,m=1.6,d=.20)),('la tiene !!entera.',dict(v=1.02,t=1.5,g=.9,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('vacia') else [('Esta vez no comentó !!nadie.',dict(fin=1,r=(0,-28),v=1.02,t=1.1,g=.3,e=.2,m=1.6,d=.34)),('Así que la ^^pizarra es para los ^^tres que !!más comentan:',dict(v=1.04,t=1.3,g=.6,e=.4,m=1.6,d=.26)),('^^Javier, ^^Jessica y ^^Mateo.',dict(v=.98,t=1.4,g=.8,e=.5,m=1.65,d=.50)),('¿Quién les quita el !!sitio?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('ranking') else [('Y la ^^pizarra !!entera es para ^^Yeiris,',dict(fin=1,r=(0,-28),v=1.02,t=1.2,g=.5,e=.4,m=1.6,d=.16)),('que nos dijo !!hola.',dict(v=1.02,t=1.3,g=.6,e=.5,m=1.65,d=.30)),('^^¡Hola, !!Yeiris!',dict(v=1.02,t=1.9,g=1.6,e=.9,m=1.75,d=.50)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('regalo')=='hola' else [('Y la ^^pizarra !!entera es para ^^Richel,',dict(fin=1,r=(0,-28),v=1.02,t=1.2,g=.5,e=.4,m=1.6,d=.16)),('que quiere un ^^pastel de !!helado.',dict(v=1.02,t=1.5,g=.9,e=.6,m=1.65,d=.50)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('regalo')=='helado' else [('Nos pidieron ^^fijar este comentario.',dict(fin=1,r=(0,-28),v=1.02,t=1.1,g=.4,e=.3,m=1.6,d=.24)),('Y lo hemos !!fijado... con cuatro !!clavos.',dict(v=1.02,t=1.4,g=.8,e=.5,m=1.65,d=.50)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('fijar') else [('Y la ^^pizarra entera es para quien comentó !!primero.',dict(fin=1,r=(0,-28),v=1.02,t=1.2,g=.5,e=.4,m=1.6,d=.50)),('¿Quién será el !!siguiente?',dict(v=1.02,t=1.5,g=.8,e=.5,m=1.65,d=1.0))] if json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'pizarra.json'))).get('entera') else [('Y si ^^comentas...',dict(fin=1,r=(0,-28),v=1.02,t=1.1,g=.4,e=.2,m=1.6,d=.26)),('saldrás en la !!pizarra del cuarto de ^Turbo.',dict(v=1.04,t=1.4,g=.8,e=.4,m=1.65,d=1.0))])
CENTRO=('pitido','motores','final')
def prepara(M_,FX,PESO): # efectos del cierre; el pitido tapa «ria gigante» (en el corto no hay)
    global M,pon,toca,ini,fin,cuando,tPi,dPi,cen,corto; import mezcla,temas
    for m in(mezcla,temas): globals().update({k:v for k,v in vars(m).items() if k[0]!='_'})
    M=M_; pon,toca,ini,fin,cuando=M.pon,M.toca,M.ini,M.fin,M.cuando; cen=lambda t,ms,n=.13,g=.26,ins=celesta: [pon(t+k*n,ins(m,1.3),g,-.2+.1*(k%5)) for k,m in enumerate(ms)]
    corto=not cuando('pitido'); tPi,dPi=(0,.3) if corto else (cuando('pitido')[0],fin('z8',6)-cuando('pitido')[0])
    FX.update(gira=(gira,-12),giran=(giran,-8),clac=(clac,-9),motores=(motores,-9),tela=(tela,-10),pitido=(lambda:pitido(dPi),-7),final=(subida,-7))
    PESO.update(giran=6,clac=3,motores=8,tela=4,pitido=12,final=9)
    if M.VOZ is not None and not corto: x=np.abs(M.VOZ); q=pitido(dPi); i=int(tPi*SR); M.VOZ[i:i+len(q)]+=q*rms(M.VOZ[x>x.max()*.08])*.62; PESO['pitido']=0 # con voz, el pitido va en la pista de la voz: la musica se aparta igual
def musica(): # vuelve el tema del Reloj; y cuando se ve el bulto, el cancan de los hermanos con sintetizadores, sonando debajo de la lona. Devuelve los niveles de cada tramo
    if corto: return musica_corta()
    tI1=ini('z1')-.10; tVs=ini('z1',6)-.10; tI2=ini('z2')-.10; tI3=ini('z3')-.08; tAu=ini('z4',0)-.06; tI4=ini('z5')-.08; tI5=ini('z6')-.08; tBu=ini('z6',2)-.08; tI6=ini('z7')-.10; tMy=ini('z7',3)-.06; tI7=ini('z8')-.08; tVl=ini('z8',7)-.08; tI8=ini('z9')-.10; tDs=ini('z9',1)-.06; fPi=tPi+dPi
    gruta(tI1,tVs-.03,.30,.27,g=.50,caj=.14); M.silencio(tVs-.02,tVs+.34); cama(tVs+.34,tI2+.05,(33,45,51,57),.040); pon(tVs+.36,caja(88,1.4),.26,.2)
    gruta(tI2,tI3-.05,.40,.38,tr=0,ins=TU,g=.66,baj=0,g2=.34,caj=.12)
    n=(tAu-.06-tI3)/4; [(pon(tI3+k*n,tuba(b,.4),.50),pon(tI3+k*n,clarinete(b+24,n*.8),.26,-.2)) for k,b in enumerate((48,47,46,45))]                  # cuatro notas, que bajan: somos cuatro
    chiringuito(tAu,tI4-.05)                                                                                       # la abuela trae su musica, la de Benidorm
    q=tI4; pon(tI5,redoble(max(.4,tBu-.03-tI5)),.30); cama(q,tBu,(43,50,55,59,65),.036); [pon(q+k*(tBu-q)/7,pizz(m,.4),.40,-.2+.07*k) for k,m in enumerate((55,59,62,65,67,71,74))]
    FU=np.zeros((M.N,2)); futuro(tBu,M.D,.236,FU); pon(tBu,platillo(),.24,.2); pon(tBu,tuba(36,1.0),.55)
    M.tapada(FU,[(0,.16),(tI6,.16),(tI6+.40,.72),(tMy-.02,.80),(tMy+.20,.10),(tI7,.16),(tPi-.05,.66),(tPi,.02),(fPi,.02),(fPi+.15,.30),(tVl+.4,.40),(tI8,.34),(tDs,.45),(M.D-.45,1),(M.D,1)])
    solemne(tMy+.12,tI7-.06,.24,g=.34); M.silencio(tPi-.01,fPi-.02); cen(tI8+.28,(76,79,84,88),.06,.34,CE)
    return [(tI1,-.5),(tVs,-5),(tI2,-2.5),(tI3,-2.5),(tAu,.5),(tI4,-1),(tI5,.5),(tBu,2),(tI6,1.5),(tMy,.5),(tI7,.5),(tVl,1.5),(tI8,1),(tDs,3)]
def musica_corta(): # la abuela, la meta, y el pueblo nuevo que asoma: la musica de debajo de la lona se oye mas cuanto mas se ve, y la cinta la vuelve a tapar
    tI3=ini('z3')-.08; tAu=ini('z4',0)-.06; tI4=ini('z5')-.08; tI5=ini('z6')-.08; tBu=ini('z6',2)-.08; tCi=ini('z6',7)-.02; tI8=ini('z9')-.10; tDs=ini('z9',1)-.06; n=(tAu-.06-tI3)/4
    [(pon(tI3+k*n,tuba(b,.4),.50),pon(tI3+k*n,clarinete(b+24,n*.8),.26,-.2)) for k,b in enumerate((48,47,46,45))]; chiringuito(tAu,tI4-.05)
    pon(tI5,redoble(max(.4,tBu-.03-tI5)),.30); cama(tI4,tBu,(43,50,55,59,65),.036); [pon(tI4+k*(tBu-tI4)/7,pizz(m,.4),.40,-.2+.07*k) for k,m in enumerate((55,59,62,65,67,71,74))]
    FU=np.zeros((M.N,2)); futuro(tBu,M.D,.236,FU); pon(tBu,platillo(),.24,.2); pon(tBu,tuba(36,1.0),.55); pon(tCi,tuba(31,.7),.5)
    M.tapada(FU,[(0,.10),(tBu,.20),(tCi-.05,.85),(tCi+.02,.06),(tI8,.20),(tDs,.45),(M.D-.45,1),(M.D,1)]); cen(tI8+.28,(76,79,84,88),.06,.34,CE)
    return [(tI3,-1.5),(tAu,.5),(tI4,-1),(tI5,.5),(tBu,2),(tCi,0),(tI8,1),(tDs,3)]
