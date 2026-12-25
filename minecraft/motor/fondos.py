"""Musica de fondo continua, como la de las referencias: un solo tema suave de principio a fin, en vez de uno por plano.
  Conocidas y misteriosas: campanas («Carol of the Bells»)  |  montana («En la gruta del rey de la montana»)  |  luna («Claro de luna»)      Melodias propias:
  campanitas: arpegio de campanas redondas, en octavas, sin bateria   |  cuerdas: cuerdas largas y un golpe grave en cada compas   |  piano: nana de piano en 6/8, con un violonchelo debajo
fondo(nombre, dura, nivel, calla) -> estereo. nivel: [(segundo, 0..3)], cuantas capas suenan (1 = el tema solo, 3 = todo); calla: [(desde, hasta)], silencios. El tema sigue corriendo por debajo: al volver, entra donde le toca."""
import numpy as np; from sonido import SR,T,hz,fft_filtro,rev; from scipy.signal import fftconvolve,lfilter
R=np.random.default_rng(11); cents=lambda c:2**(c/1200)
oido=lambda x:lfilter([1,-2,1],[1,-1.98917,.98919922],lfilter([1.53084,-2.65098,1.16907],[1,-1.66364,.71259],x)) # filtro K: el nivel como lo nota el oido
# ---- instrumentos (todos en estereo) ----
def campanita(m,v=1,d=1.5): # redonda, casi un tono puro y con el ataque blando; por los lados, muy flojita, otra un pelo desafinada (en un movil, que suma los dos lados, no puede hacerla temblar)
    t=T(d); e=np.minimum(1,t/.014)*np.exp(-t*2.7)*np.clip((d-t)/.2,0,1)*v; p=2*np.pi*hz(m)*t; q=2*np.pi*hz(m)*cents(5)*t+1; x=(np.sin(p)+.13*np.sin(2*p)*np.exp(-t*5)+.07*np.sin(3*p)*np.exp(-t*9)+.03*np.sin(6.2*p)*np.exp(-t*26))*e; z=.22*np.sin(q)*e
    return np.stack([x+z,x-z],1)
def piano(m,v=.7,d=3.2): # piano con fieltro: poca chispa, dos cuerdas por nota, el golpecito del macillo
    t=T(d); f=hz(m); o=np.zeros((len(t),2)); lento=.55*(f/220)**.45
    for j,c in enumerate((-1.6,1.4)):
        for k in range(1,11):
            fk=f*k*np.sqrt(1+.00038*k*k)*cents(c)
            if fk>9000: break
            a=v**(.55+.16*k)/k**1.55*(1+.35*np.cos(k*2.1)); x=a*np.sin(2*np.pi*fk*t+R.uniform(0,6))*(.72*np.exp(-t*lento*(1.6+.55*k))+.28*np.exp(-t*lento*(.45+.16*k))); o[:,j]+=.72*x; o[:,1-j]+=.42*x
    n=fft_filtro(R.standard_normal(len(t)),90,900)*np.exp(-t*70)*.10*v; return (o+n[:,None])*(np.minimum(1,t/.004)*np.clip((d-t)/.35,0,1))[:,None]
def arco(ms,d,at=.5,re=.7,brillo=2100,voces=5,vib=4.8): # seccion de cuerda: varias sierras por nota, cada una con su afinacion, su vibrato y su sitio
    D=d+re; t=T(D); o=np.zeros((len(t),2))
    for m in ms:
        for j in range(voces):
            c=R.uniform(-8,8); fv=vib+R.uniform(-.5,.5); ph=2*np.pi*np.cumsum(hz(m)*cents(c+7*np.minimum(1,t/.8)*np.sin(2*np.pi*fv*t+R.uniform(0,6))))/SR+R.uniform(0,6); K=min(14,int(7000/hz(m))); x=sum(np.sin(ph*k)/k for k in range(1,K+1)); pan=(j+.5)/voces; o[:,0]+=x*np.cos(pan*np.pi/2); o[:,1]+=x*np.sin(pan*np.pi/2)
    e=np.minimum(1,t/at)**1.3*np.clip((D-t)/re,0,1)**1.3; return fft_filtro(o,110,brillo)*e[:,None]/voces/len(ms)**.5
def coro(ms,d,at=.8,re=1.0): x=arco(ms,d,at,re,5200,6,5.3); return (fft_filtro(x,480,820)*1.3+fft_filtro(x,1000,1350)*.8+fft_filtro(x,2300,2800)*.25+fft_filtro(x,None,420)*.7)
def flauta(m,d): t=T(d+.25); e=np.minimum(1,t/.09)*np.clip((d+.25-t)/.25,0,1); p=2*np.pi*np.cumsum(hz(m)*cents(11*np.minimum(1,t/.5)*np.sin(2*np.pi*4.9*t)))/SR; x=(np.sin(p)+.16*np.sin(2*p)+.05*np.sin(3*p))*e+fft_filtro(R.standard_normal(len(t)),1500,5000)*e*.012; return np.stack([x*.9,x],1)
def grave(m,d=1.1,k=3.0): t=T(d); p=2*np.pi*hz(m)*t; x=(np.sin(p)+.55*np.sin(2*p)+.28*np.sin(3*p)+.10*np.sin(4*p))*np.exp(-t*k)*np.minimum(1,t/.02)*np.clip((d-t)/.1,0,1); return np.stack([x,x],1) # los armonicos son para que se oiga en un movil
def tambor_g(m=33): # tambor de concierto, afinado con el acorde
    t=T(1.9); p=2*np.pi*np.cumsum(hz(m)*(1+.9*np.exp(-t*26)))/SR; x=(np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3.1*p))*np.exp(-t*3.1)+fft_filtro(R.standard_normal(len(t)),60,420)*np.exp(-t*13)*1.5; x*=np.minimum(1,t/.004)*np.clip((1.9-t)/.3,0,1); return np.stack([x,x],1)
def picado(m,v=1): t=T(.34); o=arco((m,),.10,.012,.24,2600,4)[:len(t)]; return o*v
# ---- el telar: cada capa en su pista, con su volumen segun el nivel ----
class Telar:
    def __init__(s,D): s.D=D; s.N=int(SR*D)+1; s.C={}
    def pon(s,capa,t,x,g=1,pan=0):
        b=s.C.setdefault(capa,np.zeros((s.N,2))); i=int(round(t*SR))
        if i>=s.N or i<0: return
        j=min(s.N,i+len(x)); b[i:j,0]+=x[:j-i,0]*g*min(1,1-pan); b[i:j,1]+=x[:j-i,1]*g*min(1,1+pan)
    def suma(s,entra,peso,nivel,calla,eco=(2.2,.30),hi=9500): # peso: dB de cada capa respecto a la primera, medidos como los nota el oido
        for c,x in s.C.items(): y=oido(x.mean(1))**2; y=y[:len(y)//4410*4410].reshape(-1,4410).mean(1); x*=10**(peso[c]/20)/np.sqrt(y[y>y.max()*.01].mean()) if y.max()>0 else 0
        t=np.arange(s.N)/SR; h=np.hanning(int(SR*.9)); h/=h.sum(); L=np.interp(t[::441],*zip(*nivel)) if nivel else np.full(len(t[::441]),3.); L=np.interp(t,t[::441],L); q=lambda x:np.maximum(0,fftconvolve(np.pad(x,(len(h),len(h)),'edge'),h,'same')[len(h):-len(h)]); L=q(L)
        y=sum(x*np.clip(L-entra.get(c,0),0,1)[:,None]**.8 for c,x in s.C.items()); y=y+rev(y,eco[0],eco[1],s.N); y=fft_filtro(y,38,hi)
        y=y-.22*fft_filtro(y,1300,3300) # un hueco donde se entiende la voz
        w=int(SR*.0012); u=np.clip(np.arange(s.N)+w*np.sin(2*np.pi*.31*t)+.35*w*np.sin(2*np.pi*.83*t+1),0,s.N-1); y=np.stack([np.interp(u,np.arange(s.N),y[:,c]) for c in(0,1)],1) # la cinta respira
        g=np.ones(s.N)
        for a,b in calla: g*=1-np.clip((t-a)/.03,0,1)*np.clip((b+.05-t)/.05,0,1)
        return y*g[:,None]
# ---- 1. Campanitas (paso de 0,34 s) ----
def campanitas(D,nivel,calla,p=.34):
    W=Telar(D); # acorde: cuatro notas; la mas alta va contando la melodia. bajo y nota larga de la flauta
    A=[((52,55,59,66),40,0),((50,55,59,67),38,71),((48,55,59,64),36,0),((48,52,57,64),45,69),((47,55,62,67),43,0),((45,52,60,69),45,72),((47,54,57,64),47,71),((47,54,57,63),47,66)]
    B=[((52,59,64,71),40,76),((50,57,62,69),38,74),((48,55,60,67),36,72),((47,55,62,66),43,71),((45,52,57,64),45,69),((43,50,59,62),43,67),((48,54,57,64),42,66),((47,54,59,63),47,63)]
    F=[(0,2,1,3,2,1,3,1),(0,1,2,3,1,2,3,2)]; t=.02; k=0
    while t<D:
        c,b,fl=(A+A+B+A)[k%32]; f=F[(k//2+k//8)%2]
        for i,j in enumerate(f):
            s=t+i*p+R.uniform(-.006,.006); v=(1 if i==0 else .80 if j==3 else .62)*R.uniform(.93,1.05); m=c[j]+12; pa=(-.35,.3,-.15,.4)[j]
            W.pon('tema',s,campanita(m-0,v),.50,pa); W.pon('tema',s+.004,campanita(m+12 if m<74 else m-12,v*.55),.62,-pa)
        W.pon('cama',t,arco((c[0],c[1],c[2]),8*p,.7,.9,1300),.20); [W.pon('bajo',t+i*p,grave(b,1.3 if i==0 else .9),.40 if i==0 else .26) for i in(0,3,6)]
        if fl: W.pon('voz',t+(2*p if k%2 else 0),flauta(fl+12,(6 if k%2 else 7.6)*p),.13,.15)
        t+=8*p; k+=1
    return W.suma(dict(tema=0,cama=.6,bajo=1.3,voz=2.0),dict(tema=0,cama=-11,bajo=-9,voz=-8),nivel,calla)
# ---- 2. Cuerdas (compas de 2,3 s, un golpe grave en cada uno) ----
def cuerdas(D,nivel,calla,c=2.308):
    W=Telar(D); A=[((55,62,67,70),31,(79,82,81)),((55,63,67,70),27,(79,75,77)),((55,60,63,67),36,(75,74,72)),((54,60,62,69),26,(74,72,69)),((55,62,65,70),31,(74,79,82)),((56,60,63,68),32,(84,82,80)),((55,60,63,70),36,(79,77,75)),((54,60,62,69),38,(74,78,81))]; t=.02; k=0
    while t<D:
        a,b,mel=A[k%8]; oct=12 if (k//8)%2 else 0
        W.pon('golpe',t,tambor_g(b+12 if b<30 else b),.62 if k%2==0 else .44); W.pon('cama',t,arco(a,c,.55,.9,2300),.46); W.pon('cama',t,arco((b+12,),c,.4,.7,900),.20)
        for (s,l),m in zip(((0,.5),(.5,.25),(.75,.25)),mel): W.pon('linea',t+s*c,arco((m,),l*c,.16,.45,3400,5,5.4),.20,.2)
        W.pon('brillo',t,arco((a[1]+24,a[2]+24),c,1.0,.8,5200,4,6.2),.055,-.2)
        for i in range(12): W.pon('pulso',t+i*c/12,picado((a[0],a[1],a[2],a[1],a[3],a[1])[i%6],(1,.55,.6,.8,.55,.6)[i%6]),.30,.35*(-1)**i)
        if k%2==0: W.pon('coro',t,coro((a[0]+oct,a[2]+oct),2*c,.9,1.0),.16)
        t+=c; k+=1
    return W.suma(dict(cama=0,golpe=0,brillo=.2,linea=.8,pulso=1.4,coro=2.0),dict(cama=0,golpe=-3,brillo=-14,linea=-1,pulso=-6,coro=-7),nivel,calla,(2.8,.34))
# ---- 3. Piano (nana en 6/8, corchea de 0,36 s) ----
def piano_(D,nivel,calla,q=.36):
    W=Telar(D); I=[(38,45,53),(46,53,62),(41,48,57),(40,48,55),(38,45,53),(43,50,58),(45,52,61),(45,52,57)]
    A=[[(69,3),(72,2),(74,1)],[(77,4),(74,2)],[(72,3),(69,2),(65,1)],[(67,5),(0,1)],[(69,3),(72,2),(74,1)],[(79,3),(77,2),(74,1)],[(76,3),(73,3)],[(69,5),(0,1)]]
    B=[[(77,2),(76,1),(74,3)],[(74,2),(72,1),(70,3)],[(72,2),(70,1),(69,3)],[(67,3),(72,3)],[(77,2),(79,1),(81,3)],[(82,3),(79,2),(77,1)],[(76,2),(77,1),(73,3)],[(74,5),(0,1)]]; C=[(57,),(58,),(57,),(55,),(53,),(58,),(57,),(57,)]; t=.02; k=0
    while t<D:
        h=I[0] if k%16==15 else I[k%8]; mel=(A+B)[k%16]
        for i,m in enumerate((h[0],h[1],h[2],h[1],h[2],h[1])): W.pon('mano',t+i*q+R.uniform(-.008,.008),piano(m+(0 if i==0 else 0),(.62,.40,.44,.38,.42,.36)[i]*R.uniform(.92,1.06),2.6),.42 if i else .56,-.15)
        s=t
        for m,l in mel:
            if m: W.pon('tema',s+R.uniform(0,.014),piano(m,.74*R.uniform(.92,1.05),max(2.2,l*q+1.2)),.62,.12); W.pon('caja',s,campanita(m+12,.8,1.8),.15,-.3)
            s+=l*q
        W.pon('chelo',t,arco(C[k%8],6*q,.5,.8,1500,4,5.0),.30); W.pon('chelo',t,arco((h[0],),6*q,.4,.7,700,3),.26); W.pon('cuerda',t,arco((h[1]+12,h[2]+12,C[k%8][0]+12),6*q,.8,.9,2600),.15,.1); W.pon('bajo',t,grave(h[0] if h[0]>=38 else h[0]+12,1.6,2.0),.28)
        t+=6*q; k+=1
    return W.suma(dict(mano=0,tema=0,caja=.7,chelo=.8,cuerda=1.7,bajo=1.4),dict(tema=0,mano=-5,caja=-12,chelo=-10,cuerda=-11,bajo=-12),nivel,calla,(2.4,.30),8000)
# ==== Las misteriosas y conocidas: melodias clasicas ya sin derechos (Leontovych m. 1921, Grieg m. 1907, Beethoven m. 1827), con arreglo y sonido nuestros ====
def memo(f): # en un tema que da vueltas, casi todas las notas se repiten: cada una se calcula una vez
    c={}
    def g(*a,**k):
        q=(a,tuple(sorted(k.items())))
        if q not in c: c[q]=f(*a,**k)
        return c[q]
    return g
campanita,piano,arco,coro,flauta,grave,tambor_g,picado=map(memo,(campanita,piano,arco,coro,flauta,grave,tambor_g,picado))
@memo
def cajita(m,v=1,d=1.7): # caja de musica vieja: cada lengueta un poco desafinada, siempre igual
    t=T(d); f=hz(m)*cents(((m*37)%13-6)*1.3); w=1+.0011*np.sin(2*np.pi*5.1*t); p=2*np.pi*np.cumsum(f*w)/SR; x=np.sin(p)*np.exp(-t*2.6)+.20*np.sin(2*p+.4)*np.exp(-t*4.5)+.13*np.sin(6.27*p)*np.exp(-t*20)*(f*6.27<9000)+.05*np.sin(3.01*p)*np.exp(-t*8); x+=fft_filtro(R.standard_normal(len(t)),1800,5200)*np.exp(-t*170)*.12; x*=np.minimum(1,t/.0025)*np.clip((d-t)/.25,0,1)*v; return np.stack([x,.88*x],1)
@memo
def cristal(m,d,v=1): # copa de cristal: nota muy fina que late despacio
    t=T(d); p=2*np.pi*hz(m)*t; o=[(np.sin(p*cents(c))+.10*np.sin(2.76*p*cents(c)))*(1+.35*np.sin(2*np.pi*f*t+c)) for c,f in((-2,.63),(2,.83))]; e=np.clip(t/(d*.45),0,1)**1.5*np.clip((d-t)/(d*.4),0,1)**1.3*v; return np.stack(o,1)*e[:,None]
@memo
def bordon(m,d): # nota grave que no se mueve
    t=T(d); o=np.zeros((len(t),2))
    for n,g in((m,1),(m+12,.6)):
        for j,c in enumerate((-4,3)): o[:,j]+=g*sum(np.sin(2*np.pi*hz(n)*cents(c)*k*t+j+k)/k**1.4*(1+.3*np.sin(2*np.pi*(.11+.03*k)*t+k)) for k in range(1,7))
    return fft_filtro(o,60,900)*np.clip(np.minimum(t/1.2,(d-t)/1.2),0,1)[:,None]
def viento(D,cada): # aire que sube y baja, para que los huecos no queden limpios
    n=int(SR*D)+1; t=np.arange(n)/SR; o=np.stack([fft_filtro(R.standard_normal(n),330,1150) for _ in(0,1)],1); return o*(.35+.65*np.sin(np.pi*t/cada)**4)[:,None]
def traga(ms,d=2.2): # campana al reves: el acorde se aspira hacia el compas que viene
    x=sum(np.pad(campanita(m,.7,1.5),((0,int(SR*(d-1.5))+1),(0,0)))[:int(SR*d)] for m in ms); x=x+rev(x,2.6,.9,len(x)); t=np.arange(len(x))/SR; return (x*np.clip((d-t)/.5,0,1)[:,None])[::-1]*np.clip((d-t)/.02,0,1)[:,None]
# ---- 1. Campanas: «Shchedryk» (Leontovych, 1916), la melodia de «Carol of the Bells», en caja de musica (negra de 0,46 s) ----
def campanas(D,nivel,calla,q=.46):
    W=Telar(D); M=((82,0,1),(81,1,.72),(82,1.5,.78),(79,2,.86)); t=.02; k=0 # si b, la, si b, sol: siempre lo mismo, y debajo el suelo va bajando
    S=dict(a=[((55,62,67),43,67),((55,62,65),41,65),((55,58,63),39,63),((55,58,62),38,62)], b=[((60,63,67),36,75),((57,60,63),45,72),((58,62,67),38,70),((57,62,67),38,67)], c=[((55,58,62),43,74),((55,58,62),42,74),((55,58,62),41,74),((55,58,61),40,73)]) # c: el bajo cae de semitono en semitono
    F='aabaca'
    while t<D:
        P=S[F[(k//4)%6]]; c,b,l=P[k%4]; alto=(k//4)%6 in(3,5)
        for m,s,v in M:
            z=t+s*q+R.uniform(-.006,.006); W.pon('tema',z,cajita(m,round(v,2)),.62,.12); W.pon('tema',z+.005,campanita(m-12,round(v*.9,2)),.52,-.15)
            if alto: W.pon('eco',z+.012,cajita({82:86,81:84,79:82}[m],round(v*.7,2)),.5,-.4)
        W.pon('linea',t,arco((l,),3*q,.28,.6,1700,5,5.2),.4,.1); W.pon('cama',t,arco(c,3*q,.6,1.0,1100),.4); W.pon('bajo',t,grave(b,1.5,1.7),.5); W.pon('bajo',t+2*q,grave(b,.8),.22)
        if k%4==0: W.pon('fondo',t-.6 if t>1 else t,bordon(43,12*q+1.8),.4); W.pon('cristal',t,cristal(87 if F[(k//4)%6]=='b' else 86,12*q),.3,(-.5,.5)[(k//4)%2]); W.pon('coro',t,coro((55,67),12*q,1.6,1.4),.3)
        if k%8==0 and t>3: W.pon('soplo',t-2.2,traga((67,70,74)),.4)
        t+=3*q; k+=1
    W.pon('aire',0,viento(D,24*q),.1); return W.suma(dict(tema=0,fondo=0,aire=0,linea=.5,soplo=.6,bajo=1.1,cristal=1.0,cama=1.6,eco=1.8,coro=2.2),dict(tema=0,fondo=-13,aire=-23,linea=-7,soplo=-9,bajo=-9,cristal=-17,cama=-11,eco=-9,coro=-12),nivel,calla,(3.2,.42),7600)
# ---- 2. Montana: «En la gruta del rey de la montana» (Grieg, 1875), de puntillas y con un golpe grave en cada compas de 2 s ----
def montana(D,nivel,calla,c=2.0):
    W=Telar(D); e=c/8; o=None
    A=[(59,61,62,64,66,62,66,o),(65,61,65,o,64,60,64,o),(59,61,62,64,66,62,66,71),(69,66,62,66,69,o,o,o)]; B=[(66,68,70,71,73,70,73,o),(74,70,74,o,73,70,73,o),(66,68,70,71,73,70,73,o),(74,70,74,o,73,o,o,o)]
    HA=[(59,62,66),((61,65,68),(60,64,67)),(59,62,66),(57,62,66)]; HB=[(58,61,66),((58,62,66),(58,61,66)),(58,61,66),((58,62,66),(58,61,66))]; t=.02; k=0
    while t<D:
        f='AABA'[(k//4)%4]; mel,h=(A,HA) if f=='A' else (B,HB); mel,h=mel[k%4],h[k%4]; vuelta=(k//4)%4; pie=47 if f=='A' else 42
        for i,m in enumerate(mel):
            if m is None: continue
            u=i+1<8 and mel[i+1] is None or i==7; z=t+i*e+R.uniform(-.005,.005); v=round((1,.7,.8,.7,.95,.72,.9,.8)[i],2); W.pon('tema',z,picado(m,v),.55,-.12); W.pon('tema',z,arco((m-12,),.24 if u else .13,.014,.13,950,3),.42*v,.12); W.pon('tema',z,piano(m,round(.42*v,2),1.4 if u else .7),.42)
            W.pon('eco',z+.01,cajita(m+24 if m<67 else m+12,round(.8*v,2),1.2),.4,.35)
        W.pon('golpe',t,tambor_g(35 if f=='A' else 30),.55 if k%2==0 else .4)
        for i in range(4): W.pon('bajo',t+2*i*e,grave(pie if i%2==0 else pie+7-(12 if pie>43 else 0),.55,5),.5 if i%2==0 else .34)
        hs=h if isinstance(h[0],tuple) else (h,); [W.pon('cama',t+j*c/len(hs),arco(x,c/len(hs),.35,.7,1500),.4) for j,x in enumerate(hs)]; [W.pon('brillo',t+j*c/2,arco(x,c/2,.5,.6,4200,4,7.5),.1,-.2) for j,x in enumerate(((77,80),(76,79)) if f=='A' and k%4==1 else ((78,83),)*2 if f=='A' else ((78,82),)*2)]
        if k%4==0: W.pon('fondo',t-.6 if t>1 else t,bordon(35+12 if f=='A' else 42,4*c+1.8),.4); W.pon('coro',t,coro((59,66) if f=='A' else (61,66),4*c,2.2,1.6),.3)
        if k%4==0 and t>3: W.pon('soplo',t-2.2,traga((66,71,74) if f=='A' else (66,70,73)),.4)
        t+=c; k+=1
    W.pon('aire',0,viento(D,4*c),.1); return W.suma(dict(tema=0,golpe=0,fondo=0,aire=0,soplo=.6,bajo=.7,brillo=.9,cama=1.1,eco=1.6,coro=2.1),dict(tema=0,golpe=-6,fondo=-12,aire=-22,soplo=-10,bajo=-8,brillo=-15,cama=-8,eco=-9,coro=-10),nivel,calla,(2.6,.30),8200)
# ---- 3. Luna: «Claro de luna» (Beethoven, 1801), primer movimiento, compases 1 a 9 (tresillo de 0,34 s) ----
def luna(D,nivel,calla,p=.34):
    W=Telar(D); d=lambda *x:x; C=(56,61,64) # cada compas: cuatro tresillos, bajo [(tiempo, nota)] y melodia [(tiempo, nota, cuanto dura)]
    X=[d((C,)*4,((0,37),),()),d((C,)*4,((0,35),),()),d(((57,61,64),)*2+((57,62,66),)*2,((0,33),(2,30)),()),d(((56,60,66),C,(56,61,63),(54,60,63)),((0,32),(2,32)),()),
       d(((52,56,61),C,C,C),((0,37),),((3,68,.75),(3.75,68,.25))),d(((56,63,66),)*4,((0,36),),((0,68,3),(3,68,.75),(3.75,68,.25))),d((C,C,(57,61,66),(57,61,66)),((0,37),(2,30)),((0,68,2),(2,69,2))),d(((56,59,64),)*2+((57,59,63),)*2,((0,35),(2,35)),((0,68,2),(2,66,1),(3,71,1))),d(((56,59,64),)*4,((0,40),(2,28)),((0,64,3),))]
    F=[0,1,2,3,4,5,6,7,8,4,5,6,7,8]; b=3*p; t=.02; k=0
    while t<D:
        tr,ba,me=X[F[k%14]]; otra=k%14>=9
        for i,g in enumerate(tr):
            for j,m in enumerate(g): W.pon('tema',t+(i*3+j)*p+R.uniform(-.008,.008),piano(m,(.50,.40,.45)[j],2.4),.5,(-.25,0,.25)[j])
            if i%2==0: W.pon('cama',t+i*b,arco(g,2*b,.8,1.1,1300),.4)
        for i,m in ba: L=(4-i if len(ba)==1 else 2)*b; W.pon('tema',t+i*b,piano(m+12,.55,min(4.5,L+1)),.55); W.pon('tema',t+i*b,piano(m if m>31 else m+12,.5,min(4.5,L+1)),.4); W.pon('chelo',t+i*b,arco((m+12,),L,.6,.9,900,4,4.6),.4); W.pon('bajo',t+i*b,grave(m+12 if m<36 else m,min(3,L),1.2),.4)
        for i,m,l in me: W.pon('canto',t+i*b+R.uniform(0,.012),piano(m,.74 if l>.3 else .6,max(1.4,l*b+1.6)),.7,.1); W.pon('caja',t+i*b+.008,cajita(m+12,.8,min(3.,max(1.2,l*b+.6))),.4,-.3); W.pon('violin',t+i*b,arco((m+(12 if otra else 0),),l*b,.12 if l<1 else .5,.6,2300,5,5.4),.4,.2)
        W.pon('cristal',t,cristal((80,81,85,84)[k%4],4*b),.3,(-.5,.5)[k%2])
        W.pon('coro',t,coro(((56,61),(56,61),(57,61),(56,60),(56,61),(56,63),(56,61),(56,59),(56,59))[F[k%14]],4*b,1.6,1.4),.3)
        if F[k%14] in(0,4) and t>3: W.pon('soplo',t-2.2,traga((61,64,68)),.4)
        t+=4*b; k+=1
    W.pon('aire',0,viento(D,4*b),.1); return W.suma(dict(tema=0,canto=0,aire=0,caja=.4,soplo=.7,chelo=.8,cristal=.9,bajo=1.2,cama=1.5,violin=1.9,coro=2.2),dict(canto=0,tema=-1.5,aire=-23,caja=-10,soplo=-12,chelo=-12,cristal=-18,bajo=-14,cama=-12,violin=-9,coro=-13),nivel,calla,(3.2,.40),7600)
# ---- la fiesta: bateria de breakdance y bajo, para poner debajo de «montana» un rato (mismo compas, misma tonalidad) ----
def ritmo(D,tramos,c=2.0,t0=.02):
    N=int(SR*D)+1; o=np.zeros((N,2)); p=c/16
    def pon(t,x,g,pan=0):
        i=int(round(t*SR)); j=min(N,i+len(x)); 
        if 0<=i<N: o[i:j,0]+=x[:j-i]*g*min(1,1-pan); o[i:j,1]+=x[:j-i]*g*min(1,1+pan)
    def bombo(): t=T(.26); return np.sin(2*np.pi*np.cumsum(52+130*np.exp(-t*42))/SR)*np.exp(-t*12)*np.minimum(1,t/.002)*np.clip((.26-t)/.05,0,1)+fft_filtro(R.standard_normal(len(t)),1500,5000)*np.exp(-t*300)*.25
    def caja(v): t=T(.20); return v*(.55*np.sin(2*np.pi*np.cumsum(185+70*np.exp(-t*50))/SR)*np.exp(-t*26)+.75*fft_filtro(R.standard_normal(len(t)),900,8500)*np.exp(-t*(20 if v>.5 else 55)))*np.clip((.20-t)/.04,0,1)
    def plato(d): t=T(d); return fft_filtro(R.standard_normal(len(t)),6500,None)*np.exp(-t*(70 if d<.1 else 16))*np.clip((d-t)/.02,0,1)
    def bajo(m,d): t=T(d); f=hz(m); x=sum(np.sin(2*np.pi*f*k*t)/k*np.exp(-t*(2+k*2.2)) for k in range(1,12)); return x*np.minimum(1,t/.004)*np.clip((d-t)/.03,0,1)
    def taco(f): t=T(.12); return sum(g*np.sin(2*np.pi*f*r*t)*np.exp(-t*q) for r,g,q in((1,1,48),(1.72,.8,60),(2.75,.5,85)))*np.minimum(1,t/.0008) # la mandibula de la marioneta: el «clac» que daba miedo ahora lleva el compas
    K=((0,3,10),(0,6,10,11)); B=(((0,35,2),(3,35,1),(4,38,2),(7,40,1),(10,35,2),(13,33,1),(14,34,2)),((0,35,2),(3,35,1),(6,42,2),(8,40,1),(10,38,2),(12,35,1),(14,33,2)))
    for a,b in tramos:
        n=int(np.ceil((a-t0)/p-1e-6)); pon(a,plato(.9),.55); k0=n
        while t0+n*p<b-.02:
            t=t0+n*p; i=n%16; q=(n//16)%2; tr=7 if (n//64)%4==2 else 0
            if i in K[q] or n==k0: pon(t,bombo(),.95)
            if i in(4,12): pon(t,caja(1),.80)
            elif i in(7,9,15): pon(t,caja(.22),.7)
            if i%2==0: pon(t,plato(.05),.20 if i%4 else .28,.25)
            elif R.random()<.5: pon(t,plato(.04),.10,.25)
            if i in(6,14): pon(t,plato(.16),.17,.25)
            for s,m,l in B[q]:
                if s==i: pon(t,bajo(m+tr,l*p*.92),.42)
            if i in(2,5,8,14): pon(t,taco(620 if i%4 else 780),.20,-.35)
            n+=1
        i=int(b*SR); m=int(.03*SR); o[i:]*=0 if i<N and (a,b)==tramos[-1] else 1; j=max(0,i-m); o[j:i]*=np.linspace(1,0,i-j)[:,None]
        if (a,b)!=tramos[-1]: o[i:i+int(.6*SR)]=0
    y=np.tanh(o*1.15)/1.15; w=oido(y.mean(1))**2; w=w[:len(w)//4410*4410].reshape(-1,4410).mean(1); return y/np.sqrt(w[w>w.max()*.01].mean())
FONDOS=dict(campanas=campanas,montana=montana,luna=luna,campanitas=campanitas,cuerdas=cuerdas,piano=piano_)
def fondo(nombre,D,nivel=None,calla=()): return FONDOS[nombre](D,nivel,calla)
