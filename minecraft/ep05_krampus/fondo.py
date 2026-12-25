# «Krampus» con la musica del canal (scripts/mezcla_fondo.py). Cinco efectos y ya esta: el rugido, los dos «toc, toc» (sin ellos no se entiende el final), el tejado y el caramelo que revienta
from sonido import *
def toc_(): # el golpe de dentro de la barriga es casi todo grave y en un movil no se oiria: se le suma el de los nudillos, apagado
    x=tripa_toc(); x=x/np.abs(x).max(); t=np.arange(len(x))/SR; n=sum(g*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,g,k in((330,1,24),(505,.8,30),(790,.5,40),(1180,.22,55)))*np.minimum(1,t/.002)
    return x+.85*n+fft_filtro(np.tanh(4*x),300,900)*.5
EFECTOS=dict(ruge=(ruge,-6),toctoc=(toc_,1),estallido=(estallido,-6))
def momentos(M): # la primera vez que suena cada cosa a partir de una palabra
    q=lambda ef,t:next((x for x in M.cuando(ef,t-.6)),t); i,f=M.ini,M.fin
    return dict(ruge=q('ruge',i('a1',15)),toc=[t for t in M.cuando('toctoc',i('a2',9)-.3)][:2],tejado=q('estallido',i('b2',2)-.3),turbo=[t for t in M.cuando('toctoc1',i('h2',4))][:3],revienta=q('estallido',f('i3')-.2))
def suenan(M): m=momentos(M); return sorted([(m['ruge'],'ruge',1),(m['tejado'],'estallido',1),(m['revienta'],'estallido',.9)]+[(t,'toctoc',1) for t in m['toc']+m['turbo']])
def guion_musical(M): # (segundo, capas) y silencios. El miedo se hace callando
    i,f,m=M.ini,M.fin,momentos(M); toc,tur=m['toc'],m['turbo']; cae=f('i2')+.06
    return [(0,1.4),(i('a1',10),1.8),(m['ruge'],3),(i('a2'),1.4),(i('a2',4),.6),(toc[0],.4),(i('a2',12),.8),(i('b1'),1.2),(i('b2'),2.2),(m['tejado'],3),(i('b2',9),1.4),(i('b2',16),.7),(i('d1'),1.5),(i('d1',13),1.8),(f('d1')-1,2.8),(i('e1'),3),(f('e1'),3),(i('e2'),1.6),(i('f1'),.8),(i('f2'),2.6),(i('f2',9),1),(i('g1'),1.2),(i('h1'),1.8),(i('h1',8),1),(tur[0],.4),(i('h2',8),1.6),(i('i1'),1),(i('i2'),1.8),(cae,2.2),(i('i3'),.6),(i('i3',3),1.2),(i('i3',5),2.2),(f('i3')-1.5,3),(m['revienta'],3),(i('j1',2),2),(i('j1',6),1.2),(i('z3'),1.6),(i('z5'),2.2),(i('z6'),3),(M.D,3)], \
           [(f('a1',14)+.02,m['ruge']),(toc[0]-.45,toc[-1]+.75),(f('b2',8)+.03,i('b2',9)-.03),(f('f1')+.02,i('f2')-.04),(i('f2',11)-.30,i('f2',12)+.05),(f('h1',11)+.03,tur[-1]+.65),(cae,i('i3')+.55),(f('i3')+.02,m['revienta']),(f('j1',20)+.03,i('j1',21)-.02)]
