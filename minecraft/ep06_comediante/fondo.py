# «El Comediante» con la musica del canal (scripts/mezcla_fondo.py). Tres sonidos y ya esta: el «clac» de la mandibula, el pie de madera y la risa,
# que es la misma mandibula suelta por fin: el ruido que daba miedo todo el video resulta ser su manera de reirse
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
EFECTOS=dict(clac=(clac_,3),toc=(toc_,6),risa=(risa_,0))
CL=[('a3',7),('c1',15),('c2',10),('c3',12),('d2',13),('e2',11)]
def suenan(M): return sorted([(M.ini(*c)+.01,'clac',.75 if c[0]=='e2' else 1) for c in CL]+[(M.ini('g3',11),'toc',1),(M.ini('h1',11),'risa',1),(M.ini('i4',2)+.35,'toc',.8)])
def guion_musical(M): # (segundo, capas) y silencios: la musica se calla un poco antes de cada «clac»
    i,f=M.ini,M.fin; golpe=lambda t:.02+.5*math.ceil((t-.02)/.5-1e-6); pie=i('g3',11)
    return [(0,1.6),(i('a1',3),1.0),(i('a1',8),2.0),(i('a2'),1.6),(i('a3'),.8),(i('a3',8),1.8),(i('a4'),.7),(i('b1'),1.3),(i('b1',9),.8),(i('b2'),1.4),(i('b2',6),.8),(i('b2',11),1.8),(i('b3'),1.0),(i('b3',5),.5),
            (i('c1'),1.6),(i('c2'),2.0),(i('c3'),2.5),(i('d1'),1.0),(i('d1',8),.6),(i('d2'),.8),(i('d2',9),.5),(i('d3'),1.8),(i('d3',6),.7),(i('d4'),1.0),(i('e1'),.7),(i('e1',11),1.4),(i('e2'),1.6),(i('e2',4),.9),(i('e3'),1.4),(i('e3',6),2.0),(i('e3',9),2.6),(i('e3',15),.8),
            (i('f1'),.6),(i('f1',6),1.6),(i('g1'),1.2),(i('g1',5),2.2),(i('g2'),2.4),(i('g2',1),.5),(i('g3'),.7),(i('g3',7),1.4),(pie+.7,1.0),(i('h1'),1.0),(i('h1',6),.6),(i('h2'),3),(f('h2'),2.4),
            (i('i1'),1.4),(i('i1',6),1.0),(i('i2'),.7),(i('i2',7),3),(i('i4'),3),(i('i4',5),3),(i('z3'),1.6),(i('z5'),2.2),(i('z6'),3),(M.D,3)], \
           [(f(l,n-1)+.03,i(l,n)+.42) for l,n in CL]+[(f('a4',3)+.02,i('a4',4)-.02),(f('e1',10)+.02,i('e1',11)-.03),(f('e3',14)+.03,i('e3',15)-.03),(f('g2',0)+.02,i('g2',1)+.03),(f('g3',10)+.02,pie+.60),(f('h1',10)+.02,i('h1',11)+1.0),(f('i2',6)+.02,golpe(i('i2',7)-.05)),(i('i4',2)+.05,golpe(i('i4',6)-.05))]
def fiesta(M): # la bateria y el bajo, con la misma melodia por encima (motor/fondos.py, ritmo): desde «bailo» hasta el final de la fiesta
    g=lambda t:.02+.5*math.ceil((t-.02)/.5-1e-6); return [(g(M.ini('i2',7)-.05),M.ini('i4',2)+.05),(g(M.ini('i4',6)-.05),M.ini('z3')-.05)]
