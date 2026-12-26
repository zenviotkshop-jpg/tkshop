# «Krampus» con la musica del canal (scripts/mezcla_fondo.py). Pocos efectos, pero que se oigan: solo lo que Tuga nombra (se va la luz, las cadenas, el «toc, toc», el tejado, el lameton, la cama, el trago y el caramelo, que suena igual las dos veces)
from sonido import *
def toc_(): # el golpe de dentro de la barriga es casi todo grave y en un movil no se oiria: se le suma el de los nudillos, apagado
    x=tripa_toc(); x=x/np.abs(x).max(); t=np.arange(len(x))/SR; n=sum(g*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,g,k in((330,1,24),(505,.8,30),(790,.5,40),(1180,.22,55)))*np.minimum(1,t/.002)
    return x+.85*n+fft_filtro(np.tanh(4*x),300,900)*.5
def aliento(): # lo primero que se oye: el pueblo esta dentro de una boca que respira
    d=1.0; t=T(d); return garganta([46,58,50,44],[O_,A_,A_,O_],d,.45,.12)*np.minimum(1,t/.03)*np.exp(-np.maximum(0,t-.55)*5)*1.2+ruido(d,250,2600)*np.minimum(1,t/.02)*np.exp(-t*3.2)*.35
def dientes(): # los dientes que se cierran de golpe
    t=T(.35); return sum(g*np.sin(2*np.pi*f*t)*np.exp(-t*k) for f,g,k in((210,1,22),(640,.8,45),(1450,.6,70),(2600,.35,95)))*np.minimum(1,t/.0008)+ruido(.35,900,6500)*np.exp(-t*60)*.7
# cuantos dB por debajo de la voz se nota cada uno en un movil
EFECTOS=dict(aliento=(aliento,-7),dientes=(dientes,-3),ruge=(ruge,-5),apagon=(apagon,-5),cadenas=(cadena_viene,-3),toctoc=(toc_,-1),tejado=(arranca,0),lengua=(lengua,-6),caramelo=(carameliza,-8),cama=(arranca,-1),cadena=(cadena_corta,1),traga=(traga,-3),revienta=(revienta,-4))
def momentos(M): # la primera vez que suena cada cosa a partir de una palabra
    q=lambda ef,t:next((x for x in M.cuando(ef,t-.6)),t); i,f=M.ini,M.fin
    return dict(ruge=q('ruge',i('a1',9)),toc=[t for t in M.cuando('toctoc',i('a2',11)-.3)][:2],tejado=q('estallido',i('b2',2)-.3),turbo=[t for t in M.cuando('toctoc1',i('h2',4))][:3],revienta=q('estallido',f('i3')-.2))
def suenan(M):
    m=momentos(M); i,f=M.ini,M.fin; q=lambda ef,t:next((x for x in M.cuando(ef,t-.6)),t)
    return sorted([(0,'aliento',1),(M.cuando('dientes')[0],'dientes',1),(m['ruge'],'ruge',1),(q('lametazo',i('a1',10)),'lengua',1),(q('cristaliza',i('a1',12)),'caramelo',1),(q('apaga',i('a2',4)-.1),'apagon',1),(i('a2',5)-.02,'cadenas',1),(m['tejado']-.30,'tejado',1),(q('lametazo',i('b2',8)),'lengua',1),(q('cristaliza',i('b2',10)),'caramelo',1),
                   (q('estallido',i('d1',21))-.30,'cama',1),(q('cadenas',i('e2',11)),'cadena',1),(q('gulp',i('i3')-.1),'traga',1),(q('cristaliza',i('i3',21)),'caramelo',1.6),(m['revienta'],'revienta',1)]+[(t,'toctoc',1) for t in m['toc']+m['turbo']])
def guion_musical(M): # (segundo, capas) y silencios. El miedo se hace callando
    i,f,m=M.ini,M.fin,momentos(M); toc,tur=m['toc'],m['turbo']; cae=f('i2')+.06
    return [(0,2),(i('a1',3),1.8),(m['ruge'],3),(i('a2'),1.4),(i('a2',5),.6),(toc[0],.4),(i('a2',14),.8),(i('b1'),1.2),(i('b2'),2.2),(m['tejado'],3),(i('b2',9),1.4),(i('b2',16),.7),(i('d1'),1.5),(i('d1',13),1.8),(f('d1')-1,2.8),(i('e1'),3),(f('e1'),3),(i('e2'),1.6),(i('f1'),.8),(i('f2'),2.6),(i('f2',9),1),(i('g1'),1.2),(i('h1'),1.8),(i('h1',8),1),(tur[0],.4),(i('h2',8),1.6),(i('i1'),1),(i('i2'),1.8),(cae,2.2),(i('i3'),.6),(i('i3',3),1.2),(i('i3',5),2.2),(f('i3')-1.5,3),(m['revienta'],3),(i('j1',2),2),(i('j1',6),1.2),(i('z3'),1.6),(i('z5'),2.2),(i('z6'),3),(M.D,3)], \
           [(M.cuando('dientes')[0]-.03,i('a1',3)-.02),(f('a1',7)+.02,m['ruge']),(toc[0]-.45,toc[-1]+.75),(f('b2',8)+.03,i('b2',9)-.03),(f('f1')+.02,i('f2')-.04),(i('f2',11)-.30,i('f2',12)+.05),(f('h1',11)+.03,tur[-1]+.65),(cae,i('i3')+.55),(f('i3')+.02,m['revienta']),(f('j1',21)+.03,i('j1',22)-.02)]
