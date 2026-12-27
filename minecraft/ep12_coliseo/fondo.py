# Los sonidos de «El coliseo»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(12)
def terremoto(d=1.5): t=T(d); return (ruido(d,28,150)*2.2+ruido(d,150,900)*.5*(.5+.5*np.sin(2*np.pi*11*t)))*np.sin(np.pi*(t/d)**.6)**.7
def pisoton(): return junta(1.3,[(0,golpe(),1.2),(0,ruido(1.0,26,120)*np.exp(-T(1.0)*4.5)*2.6,1),(.03,ruido(.8,400,3500)*np.exp(-T(.8)*7),.6)])
def tiesto(): return junta(.9,[(0,golpe(),.7),(.0,crac(),1),(.05,crac(),.8),(.12,tic(.8),.8),(.2,tic(1.1),.6)])
def publico(): t=T(2.2); return ruido(2.2,250,2400)*(.8+.2*np.sin(2*np.pi*2.3*t))*np.sin(np.pi*(t/2.2)**.6)*1.1+.6*vitores()[:len(t)] if len(vitores())>=int(2.2*SR) else ruido(2.2,250,2400)*np.sin(np.pi*(t/2.2)**.6)*1.2
def viento_(): t=T(2.2); return ruido(2.2,260,1100)*np.sin(np.pi*t/2.2)**1.2*(1+.4*np.sin(2*np.pi*.9*t))*1.5
def aliento(): return junta(1.9,[(0,ruido(.8,160,1200)*np.sin(np.pi*T(.8)/.8)**1.4*1.6,1),(.95,ruido(.9,120,800)*np.sin(np.pi*T(.9)/.9)**1.4*1.8,1)])
def cae(d=1.0): t=T(d); return np.sin(2*np.pi*np.cumsum(1700*np.exp(-t*1.15))/SR)*np.minimum(1,t/.08)*np.linspace(.4,1,len(t))*.5
def clonc(): return junta(1.2,[(0,golpe(),1.2),(0,sum(np.sin(2*np.pi*f*T(1.0))*np.exp(-T(1.0)*k)*a for f,k,a in((210,6,1),(337,8,.8),(553,9,.6),(911,13,.45),(1480,18,.3))),.9),(.02,ruido(.4,500,5000)*np.exp(-T(.4)*12),.8)])
def rompe(): return junta(1.0,[(0,crac(),1.2),(.05,crac(),.9),(0,soplo(.6,500,4000),.8),(.1,cae(.8),.5)])
def polea(): return junta(1.4,[(i*.32,chirr()[:int(SR*.3)],.8) for i in range(4)])
def arena_(): t=T(1.6); return ruido(1.6,2200,9000)*np.sin(np.pi*(t/1.6)**.5)*1.0
def patada(): return junta(1.8,[(0,clonc(),1.2),(.05,ruido(.5,300,3000)*np.exp(-T(.5)*7),.8),(.1,cae(1.4)[::-1],.6)])
def nota(f): t=T(.9); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8)+.3*np.sin(2*np.pi*f*2*t))*np.exp(-t*5)*np.minimum(1,t/.004)
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def burbujas(): return junta(1.3,[(s,plop()*g,1) for s,g in((0,.7),(.18,.5),(.3,.8),(.52,.5),(.74,.7),(.98,.4))])
def apaga(): t=T(1.3); return np.sin(2*np.pi*np.cumsum(420*np.exp(-t*2.4)+34)/SR)*np.exp(-t*1.6)*.9+.8*np.r_[golpe(),np.zeros(len(t))][:len(t)]
def pasito_(): return junta(.4,[(0,ruido(.10,300,2200)*np.exp(-T(.10)*34),1),(0,np.sin(2*np.pi*120*T(.12))*np.exp(-T(.12)*30),1)])
def corre(): return junta(1.8,[(i*.34,pisoton(),.6+.1*i) for i in range(4)])
def zum(): t=T(.8); return ruido(.8,500,5000)*np.sin(np.pi*(t/.8)**.7)**2*1.5
def blanco(): t=T(1.6); return sum(np.sin(2*np.pi*f*t) for f in(660,880,1320))*(t/1.6)**2*.22+ruido(1.6,2000,8000)*(t/1.6)**2*.4
def negro(): t=T(1.5); return ruido(1.5,90,600)*np.sin(np.pi*t/1.5)*1.2+sum(np.sin(2*np.pi*f*t*(1-.06*t)) for f in(92,97.5,138))*np.sin(np.pi*t/1.5)*.3
def lava(): t=T(2.0); return (ruido(2.0,70,500)*(.55+.45*np.sin(2*np.pi*7*t))*2.0+np.sin(2*np.pi*np.cumsum(90+60*t)/SR)*.4+ruido(2.0,1500,5000)*.25*(.5+.5*np.sin(2*np.pi*3.5*t)))*np.sin(np.pi*(t/2)**.6)**.5
def encoge(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(260*np.exp(t*1.7))/SR)*np.sin(np.pi*(t/1.0)**.8)*.7+.5*np.r_[brillo(),np.zeros(len(t))][:len(t)]
def coc(k=1.0): return garganta([420*k,620*k,380*k],[O_,O_,O_],.13,.1,.2)*np.sin(np.pi*T(.13)/.13)**.6
def gallina(): return junta(1.3,[(s,coc(k),g) for s,k,g in((0,1,1),(.2,1.1,.8),(.38,.95,.9))]+[(.58,garganta([460,900,820,520],[O_,A_,A_,O_],.5,.12,.2)*np.sin(np.pi*T(.5)/.5)**.7,1.1)])
def panduro(): return junta(1.2,[(0,clonc(),1),(0,tic(.6),1)])
def latido(): return junta(1.3,[(s,np.sin(2*np.pi*np.cumsum(70*np.exp(-T(.25)*5)+38)/SR)*np.exp(-T(.25)*11),g) for s,g in((0,1),(.24,.7),(.85,.9),(1.05,.6))])
def meta_(): return junta(1.8,[(0,campana(523,1.6),1),(.0,campana(784,1.4),.7),(.1,brillo(),.5)])
U_=(320,820,2300)
def llora(): return junta(1.4,[(s,garganta([430*k,380*k,330*k],[U_,U_,U_],.34,.14,.3)*np.sin(np.pi*T(.34)/.34),g) for s,k,g in((0,1,1),(.42,1.05,.8),(.8,.95,.9))])
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
EFECTOS=dict(temblor=(terremoto,-5),pisoton=(pisoton,-3),tiesto=(tiesto,-4),publico=(publico,-10),viento=(viento_,-10),puf=(puf,-7),brillo=(brillo,-10),pasitos=(pasitos,-12),zum=(zum,-6),pasoDos=(pasito_,-5),polea=(polea,-11),cruje=(lambda:crujido(1.0),-7),rompe=(rompe,-4),cae=(cae,-10),clonc=(clonc,-3),blanco=(blanco,-10),susto=(susto,-4),aliento=(aliento,-7),arena=(arena_,-10),toc=(lambda:tic(.6),-7),patada=(patada,-2),burbujas=(burbujas,-9),nota1=(lambda:nota(523.25),-6),nota2=(lambda:nota(659.25),-6),nota3=(lambda:nota(783.99),-6),plop=(plop,-4),apaga=(apaga,-4),corre=(corre,-4),negro=(negro,-6),revela=(golpe,-2),latido=(latido,-4),meta=(meta_,-6),encoge=(encoge,-9),viva=(vitores,-9),panduro=(panduro,-3),lava=(lava,-7),gallina=(gallina,-7),llora=(llora,-12),prende2=(prende,-10),prende=(prende,-9),suelta=(suelta,-7),tiza=(tizas,-9))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; fuera=('prende','suelta','tiza')
    L=[x for x in ev if x[1] not in fuera and x[0]<i('s1')-.2]
    # solo los justos: los que se repiten, unicamente donde cuentan algo
    donde=dict(publico=('a1','d1','l2'),viento=('a4',),pasitos=(),llora=(),revela=(),aliento=('e2','h3'),cruje=('c1',),cae=('c2',),toc=(),polea=(),puf=('a3','k1'),brillo=('i3','j1'),susto=('d3','e2'),arena=('e1',),temblor=('a1','e1','g1'))
    dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in L if x[1] not in donde or any(dentro(x[0],l) for l in donde[x[1]])]
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    return [(0,1.8),(i('a1',3),1.2),(i('a1',6),3),(i('a2'),1.4),(i('a2',6),3),(i('a3'),1.6),(i('a3',5),2.4),(i('a4'),1.0),(i('a4',4),.7),(i('b1'),1.4),(i('b1',8),2.4),(i('b2'),1.6),(i('b2',9),1.0),(i('b3'),2.6),(i('b3',6),1.0),(i('b3',15),.7),(i('b4'),.6),(i('b4',8),.8),(i('c1'),2.0),(i('c1',9),1.4),(i('c2'),2.6),(i('c2',6),1.4),(i('c2',11),3),(i('c3'),1.0),(i('c3',7),.6),
            (i('d1'),1.4),(i('d1',6),2.8),(i('d2'),1.8),(i('d3'),1.0),(i('d3',5),2.0),(i('d4'),1.6),(i('d4',19),1.0),(i('e1'),2.0),(i('e1',3),3),(i('e1',11),1.6),(i('e2'),2.4),(i('e2',12),1.0),(i('e3'),2.4),(i('f1'),1.6),(i('f1',9),3),(i('f2'),2.2),(i('f2',5),2.8),(i('f2',20),1.4),
            (i('g1'),2.6),(i('g1',5),1.6),(i('g2'),1.4),(i('g2',5),.7),(i('g3'),1.2),(i('h1'),2.2),(i('h1',13),.8),(i('h2'),2.0),(i('h2',4),1.4),(i('h2',13),3),(i('h3'),2.4),(i('h3',9),.7),(i('i1'),1.8),(i('i1',9),2.6),(i('i2'),1.6),(i('i2',10),2.8),(i('i3'),1.2),(i('i3',7),.8),(i('i4'),.7),(i('i4',4),.6),
            (i('j1'),1.4),(i('j1',9),2.0),(i('j1',16),2.8),(i('j2'),1.0),(i('j2',10),1.4),(i('j3'),.8),(i('j3',4),2.0),(i('k1'),1.2),(i('k1',8),3),(i('k2'),1.0),(i('k2',14),.6),(i('k3'),2.4),(i('l1'),2.0),(i('l1',13),1.4),(i('l2'),2.6),(i('l2',15),3),(i('l3'),1.0),(f('l3')-.1,.8),(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)], \
           [(f('a1',2)+.03,i('a1',3)-.03),(f('a2',5)+.03,i('a2',6)-.02),(f('b4',3)+.03,i('b4',4)-.03),(f('c1',11)+.03,i('c1',12)-.03),(f('c2',13)+.03,i('c2',14)-.03),(f('e2',16)+.03,i('e2',17)-.03),(f('f2',13)+.03,i('f2',14)-.03),(f('g2',4)+.05,i('g2',5)-.05),(f('h2',12)+.03,i('h2',13)-.05),(f('i3',12)*0+f('i4',7)+.05,i('i4',8)-.05),(f('j1',14)+.03,i('j1',15)-.03),(f('j3',7)+.03,i('j3',8)-.03),(f('k2',13)+.03,i('k2',14)-.03),(f('l3',2)+.03,i('l3',3)-.03),(f('s3')+.04,i('s4')-.03)]
