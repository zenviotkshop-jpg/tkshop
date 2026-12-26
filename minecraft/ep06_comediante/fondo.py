# «El Comediante» con la musica del canal (scripts/mezcla_fondo.py). Pocos efectos, pero que se oigan: el «clac» de la mandibula manda y la risa del final es esa misma mandibula, suelta por fin.
# Lo demas, solo lo que Tuga nombra o lo que hace gracia: el primer paso de madera, la gota (dos veces, para que en la playa se sepa que lo tiene encima), el graznido de la gaviota al nombrarla, la patada con su vuelo, la marioneta que se cae y el brazo que se suelta
import math
from sonido import *
def madera(F,k=1.0,golpe=.5): # dos tablas que se dan: un chasquido, tres notas cortas y algo de cuerpo
    t=T(.32); x=sum(g*np.sin(2*np.pi*f*t+j)*np.exp(-t*q*k) for j,(f,g,q) in enumerate(F)); c=ruido(.32,900,5200)*np.exp(-t*260)*1.3
    return (x+c+golpe*np.sin(2*np.pi*np.cumsum(150*np.exp(-t*18)+95)/SR)*np.exp(-t*22))*np.minimum(1,t/.0008)
def clac_(k=1.0,p=1.0): return madera([(520*p,.9,34),(890*p,1,42),(1430*p,.6,58),(2260*p,.25,80)],k)
def toc_(): return madera([(340,1,20),(560,.8,26),(930,.45,38),(1500,.2,60)],1,.9)
def risa_(): # la mandibula castañetea, cada vez mas deprisa, y debajo una voz grande
    n=11; x=np.zeros(int(SR*2.3)); t0=.02
    for i in range(n):
        d=.215-.010*i; y=clac_(1.5,1.0+.05*(i%2)); g=.85*(1-.045*i); a=int(t0*SR); x[a:a+len(y)]+=y[:len(x)-a]*g
        f=178*(1.10-.028*i); v=garganta([f*1.12,f,f*.90],[A_,A_,O_],d*.80,.22); v=v/np.abs(v).max()*np.sin(np.pi*np.linspace(0,1,len(v))**.55); a=int((t0+.018)*SR); q=min(len(v),len(x)-a); x[a:a+q]+=v[:q]*.62*(1-.05*i); t0+=d
    return x
def pisa_(): return junta(1.2,[(0,madera([(118,1,9),(205,.8,14),(355,.7,20),(610,.45,28),(980,.25,40)],.8,1.2),1),(.03,ruido(.5,260,3000)*np.exp(-T(.5)*7),.55),(.34,ruido(.4,500,4200)*np.exp(-T(.4)*9)*np.minimum(1,T(.4)*30),.22)]) # una pierna de palo de diez metros sale del agua y pisa
def plic_(): # una gota que cae en un charco: la burbuja sube de tono
    t=T(.20); g=lambda f:np.sin(2*np.pi*np.cumsum(f*(1+1.5*(t/.20)**1.6))/SR)*np.sin(np.pi*np.minimum(1,t/.20))**.6*np.exp(-t*10)
    return junta(.75,[(0,ruido(.03,2500,9000)*np.exp(-T(.03)*150),.5),(.012,g(820),1),(.20,g(1150),.34),(.36,g(980),.14)])
def plof_(): return junta(.5,[(0,ruido(.3,240,2600)*np.exp(-T(.3)*17),1),(0,pop(150),.9),(.09,guija(1.2),.4),(.15,guija(1.6),.25)]) # un señor de un palmo contra la arena
def cae_(): return junta(.6,[(0,plof_(),.8),(0,toc_(),.75)]) # el caparazon contra la arena
def derrumbe_(): return junta(1.5,[(s,clac_(.8,p),g) for s,p,g in((0,.48,1),(.10,.72,.7),(.17,.95,.5),(.27,.56,.8),(.36,1.05,.45),(.43,.80,.55),(.58,.64,.5),(.74,.98,.28),(.92,.86,.16))]+[(.02,golpe()[:int(SR*.5)],.5)]) # toda la madera, de golpe, al suelo
def suelta_(): return junta(.6,[(0,pop(300),1),(.01,clac_(1.4,1.5),.5),(.24,clac_(1.2,.9),.45),(.33,clac_(1.6,1.1),.22)]) # un brazo que se sale como un corcho y rebota
def graznido_(): # la gaviota opina: uno solo, ronco y con pocas ganas
    t=T(.31); f=np.interp(t/.31,[0,.18,.55,1],[760,1020,900,610]); ph=2*np.pi*np.cumsum(f)/SR; x=(np.sin(ph)+.75*np.sin(2*ph)+.45*np.sin(3*ph)+.25*np.sin(4*ph))*(.62+.38*np.sin(2*np.pi*46*t)); return fft_filtro(np.tanh(1.6*x),500,6500)*np.sin(np.pi*t/.31)**.5
def patada_(vuela=1.2): # el pie de madera, el silbido de lo lejos que se va y, alla al fondo, el chapuzon
    t=T(vuela); f=1050+900*np.sin(np.pi*np.minimum(1,t/vuela*.72+.12))-560*(t/vuela)**2; fiu=np.sin(2*np.pi*np.cumsum(f*(1+.012*np.sin(2*np.pi*13*t)))/SR)*np.sin(np.pi*(t/vuela)**.55)**.8*(1-.55*t/vuela)
    return junta(vuela+.9,[(0,toc_(),1),(.06,fiu,.20),(vuela,chapuzon(),.34)])
VUELA=[1.2]
EFECTOS=dict(pisa=(pisa_,0),clac=(clac_,1),gota=(plic_,2),plof=(plof_,-5),cae=(cae_,-3),patada=(lambda:patada_(VUELA[0]),0),derrumbe=(derrumbe_,-4),risa=(risa_,-1),suelta=(suelta_,-1),gaviota=(graznido_,-5),toc=(toc_,-2)) # cuantos dB por debajo (o por encima) de la voz se nota cada uno en un movil
CL=[('a3',7),('c1',11),('c2',10),('c3',12),('d2',11),('e2',11)]
def suenan(M):
    i=M.ini; f=M.fin; q=lambda ef,t:next((x for x in M.cuando(ef,t-.6)),t); pie=i('g3',11); VUELA[0]=max(.5,i('h1')-.54-pie)
    return sorted([(i(*c)+.01,'clac',.8 if c[0]=='e2' else 1) for c in CL]+[(q('pisa',.6),'pisa',1),(i('b3',7)+.02,'gota',1),(i('d1',7)+.04,'gota',1.1),(q('pof',i('d4',1)),'cae',1),(f('e3',18)+.05,'gaviota',1),(q('pof',i('g1',4)),'plof',1),(pie,'patada',1),(q('derrumbe',i('h1',4)),'derrumbe',1),(i('h1',11),'risa',1),(q('suelta',i('i3',2)),'suelta',1),(i('i4',2)+.35,'toc',1)])
def guion_musical(M): # (segundo, capas) y silencios: la musica se calla un poco antes de cada «clac»
    i,f=M.ini,M.fin; golpe=lambda t:.02+.5*math.ceil((t-.02)/.5-1e-6); pie=i('g3',11)
    return [(0,1.6),(i('a1',3),1.0),(i('a1',6),2.0),(i('a2'),1.6),(i('a3'),.8),(i('a3',8),1.8),(i('a4'),.7),(i('b1'),1.3),(i('b1',9),.8),(i('b2'),1.4),(i('b2',6),.8),(i('b2',11),1.8),(i('b3'),1.0),(i('b3',5),.5),
            (i('c1'),1.6),(i('c2'),2.0),(i('c3'),2.5),(i('d1'),1.0),(i('d1',8),.6),(i('d2'),.8),(i('d2',9),.5),(i('d3'),.8),(i('d3',6),1.3),(i('d4'),1.0),(i('e1'),.7),(i('e1',9),1.4),(i('e2'),1.6),(i('e2',4),.9),(i('e3'),1.4),(i('e3',6),2.0),(i('e3',9),2.6),(i('e3',12),.8),
            (i('f1'),.6),(i('f1',12),1.6),(i('g1'),1.2),(i('g1',5),2.2),(i('g2'),2.4),(i('g2',1),.5),(i('g3'),.7),(i('g3',7),1.4),(pie+.7,1.0),(i('h1'),1.0),(i('h1',6),.6),(i('h2'),3),(f('h2'),2.4),
            (i('i1'),1.4),(i('i1',6),1.0),(i('i2'),.7),(i('i2',7),3),(i('i4'),3),(i('i4',5),3),(i('z3'),1.6),(i('z5'),2.2),(i('z6'),3),(M.D,3)], \
           [(f(l,n-1)+.03,i(l,n)+.42) for l,n in CL]+[(f('a4',3)+.02,i('a4',4)-.02),(f('e1',8)+.02,i('e1',9)-.03),(f('e3',11)+.03,i('e3',12)-.03),(f('g2',0)+.02,i('g2',1)+.03),(f('g3',10)+.02,i('h1')-.48),(f('h1',10)+.02,i('h1',11)+1.0),(f('i2',6)+.02,golpe(i('i2',7)-.05)),(i('i4',2)+.05,golpe(i('i4',7)-.05))]
def fiesta(M): # la bateria y el bajo, con la misma melodia por encima (motor/fondos.py, ritmo): desde «bailo» hasta el final de la fiesta
    g=lambda t:.02+.5*math.ceil((t-.02)/.5-1e-6); return [(g(M.ini('i2',7)-.05),M.ini('i4',2)+.05),(g(M.ini('i4',7)-.05),M.ini('z3')-.05)]
