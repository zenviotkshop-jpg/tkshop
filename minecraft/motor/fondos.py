"""Musica de fondo continua, como la de las referencias: un solo tema suave de principio a fin, en vez de uno por plano. Melodias propias.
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
FONDOS=dict(campanitas=campanitas,cuerdas=cuerdas,piano=piano_)
def fondo(nombre,D,nivel=None,calla=()): return FONDOS[nombre](D,nivel,calla)
