# Los sonidos de «Los ojos del monstruo»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(21)
I_=(320,2100,2900); U_=(320,820,2300)
def cence2(): return junta(1.1,[(0,cencerro(),1),(.24,cencerro(),.7),(.5,cencerro(),.5)])
def campanon(): return junta(3.0,[(0,campana(330,2.6),1),(.84,campana(330,2.1),.8)])
def garras_(): # cuatro uñas en el cristal
    t=T(.75); return sum(np.sin(2*np.pi*np.cumsum(f*(1+.10*np.sin(2*np.pi*(7+i)*t))+300*t)/SR) for i,f in enumerate((1900,2430,2870)))*np.sin(np.pi*(t/.75)**.6)*.22+ruido(.75,2200,7000)*np.sin(np.pi*(t/.75)**.6)*.45
def aliento(): return junta(1.9,[(0,ruido(.75,180,1300)*np.sin(np.pi*T(.75)/.75)**1.4*1.6,1),(.95,ruido(.85,140,900)*np.sin(np.pi*T(.85)/.85)**1.4*1.7,1),(0,grunido(1.5),.22)])
def grita(k=1.0,d=.9): t=T(d); return garganta([420*k,760*k,620*k,480*k],[U_,A_,A_,A_],d,.16,.22)*np.sin(np.pi*(t/d)**.6)**.7
def senora(): return grita(1.35,1.0)
def achis(): return junta(1.4,[(0,garganta([400,560],[A_,A_],.30,.35)*np.linspace(.2,1,int(SR*.30)),.7),(.34,ruido(.34,1500,8000)*np.exp(-T(.34)*7)*1.6,1),(.36,garganta([680,440],[I_,I_],.30,.3)*np.exp(-T(.30)*6),1),(.38,golpe(),.5)])
def coc(k=1.0): return garganta([420*k,620*k,380*k],[O_,O_,O_],.13,.1,.2)*np.sin(np.pi*T(.13)/.13)**.6
def gallinas(): return junta(1.9,[(s,coc(k),g) for s,k,g in((0,1,1),(.2,1.1,.8),(.38,.95,.9),(1.15,1.1,.8),(1.34,1,.7))]+[(.58,garganta([460,900,820,520],[O_,A_,A_,O_],.5,.12,.2)*np.sin(np.pi*T(.5)/.5)**.7,1.1)])
def bala(): return junta(1.0,[(0,bee(330,.75),1)])
def rebano(): return junta(1.6,[(0,bee(330,.7),1),(.4,bee(430,.6),.7),(.75,bee(270,.7),.8)])
def fallo(): return junta(1.0,[(0,trompeta(58,.28),1),(.30,trompeta(54,.55),1)])
def rota(): return junta(1.5,[(0,crujido(.7),.7),(.12,crac(),1.2),(.2,tic(.7),1),(.26,crac(),1),(.3,soplo(.8,300,3000),.5)])
def clink(): return junta(1.2,[(0,tic(1.6),1),(.02,eslabon(1),1),(.06,cencerro(),.8),(.3,cencerro(),.35)])
def lana(): return junta(1.4,[(0,poff(),1),(.18,poff(),.8),(.36,poff(),.7),(.0,soplo(1.1,500,5000),.6)])
def aullido(): t=T(1.7); return garganta([230,430,520,520,470,330],[U_,U_,O_,O_,U_,U_],1.7,.07,.02)*np.sin(np.pi*(t/1.7)**.55)**.7
def gritan(): return junta(1.8,[(.0,grita(1,1.1),1),(.10,grita(1.35,1.0),.8),(.22,grita(.8,1.1),.8),(.4,grita(1.15,.9),.6)])
def cae(): t=T(2.6); return ruido(2.6,250,3800)*np.linspace(.15,1,len(t))**1.6*1.7+np.sin(2*np.pi*np.cumsum(900-300*t)/SR)*np.minimum(1,t/.2)*.18
def paja(): return junta(1.0,[(0,golpe(),1),(0,ruido(.6,900,7000)*np.exp(-T(.6)*8),1.1)])
def huyen_(): return junta(1.8,[(0,gritan(),.8),(.1,galope(1.3,.09),.5)])
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
EFECTOS=dict(cencerro=(cence2,-8),campanon=(campanon,-7),garras=(garras_,-9),aliento=(aliento,-8),susto=(susto,-3),ruge=(ruge,-5),puf=(puf,-6),bee=(bala,-7),cling=(brillo,-10),achis=(achis,-4),grita=(senora,-5),gallinas=(gallinas,-8),fallo=(fallo,-12),ronca=(lambda:ronca(1.9),-8),huyen=(huyen_,-8),tictac=(tictac,-11),revela=(golpe,-1),rompe=(rota,-3),clink=(clink,-5),lana=(lana,-6),aullido=(aullido,-6),gritan=(gritan,-6),cae=(cae,-8),paja=(paja,-3),viva=(vitores,-11),pasitos=(pasitos,-12),aspas=(chirr,-14),prende=(prende,-9),suelta=(suelta,-7),tiza=(tizas,-9))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; fuera=('prende','suelta','tiza')
    L=[x for x in ev if x[1] not in fuera and x[0]<i('s1')-.2]
    # solo los justos: los que se repiten, unicamente donde cuentan algo
    donde=dict(susto=('a2','e2','g3','h1'),aliento=('a2','e2','g3','j1'),cling=('c1','g2','j2'),garras=('a3','b1'),pasitos=('g1','h2'),aspas=(),ruge=('a1',),ronca=('d3','j4'),tictac=('h2',))
    dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in L if x[1] not in donde or any(dentro(x[0],l) for l in donde[x[1]])]
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    return [(0,1.8),(i('a1',9),3),(i('a2'),1.0),(i('a2',4),2.0),(i('a2',11),.7),(i('a3'),1.8),(i('a3',9),1.0),(i('a3',14),3),(i('b1'),1.4),(i('b1',6),2.4),(i('b2'),1.4),(i('b2',8),2.0),(i('b2',16),1.0),(i('c1'),1.6),(i('c1',7),1.0),(i('c2'),2.0),(i('c2',12),1.4),(i('c3'),1.0),(i('c3',12),2.2),(i('c4'),2.2),(i('c4',9),1.0),(i('c5'),.5),(i('c5',2),1.2),
            (i('d1'),1.0),(i('d1',7),1.6),(i('d2'),2.0),(i('d2',12),1.2),(i('d2',18),.6),(i('d2',20),2.6),(i('d3'),.8),(i('d3',7),2.6),(i('d4'),1.6),(i('d4',10),2.0),(i('e1'),2.4),(i('e1',9),1.0),(i('e1',17),2.8),(i('e2'),1.6),(i('e2',4),.7),(i('e2',8),2.0),(i('e2',14),1.2),(i('e3'),2.0),(i('e3',4),.8),(i('e3',9),2.4),(i('e4'),3),(i('e4',3),1.4),
            (i('f1'),2.4),(i('f1',5),1.2),(i('f2'),.8),(i('f2',10),1.0),(i('f2',15),.6),(i('f3'),1.8),(i('f3',8),2.4),(i('f3',12),2.8),(i('g1'),2.8),(i('g1',7),1.6),(i('g2'),1.2),(i('g2',5),2.4),(i('g2',17),1.8),(i('g3'),1.6),(i('g3',11),1.0),(i('g4'),.8),(i('g4',8),.5),(i('g4',12),3),(i('h1'),1.2),(i('h1',6),1.8),(i('h2'),2.8),(i('h2',9),1.4),(i('h3'),1.0),(i('h4'),.8),(i('h5'),2.8),(i('h5',5),2.0),(i('h6'),2.4),(i('h6',6),3),(i('h7'),1.4),(i('h7',8),3),
            (i('i1'),.7),(i('i1',6),1.4),(i('i1',13),2.6),(i('i2'),2.8),(i('i2',3),.7),(i('j1'),.8),(i('j1',5),1.6),(i('j2'),1.8),(i('j2',4),1.0),(i('j2',17),2.4),(i('j3'),1.2),(i('j3',6),2.0),(i('j4'),2.6),(i('j4',5),1.8),(i('j4',17),2.6),(f('j4')-.1,.8),(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)], \
           [(f('a1',2)+.03,i('a1',3)-.03),(f('a2',10)+.02,i('a2',11)-.02),(f('a3',13)+.02,i('a3',14)-.02),(f('c5')*0+i('c5')-.05,i('c5',2)-.1),(i('d2',18)-.1,i('d2',20)-.1),(f('e1',16)+.03,i('e1',17)-.03),(f('f2',14)+.05,i('f2',15)-.05),(f('g4',9)+.03,i('g4',10)+.4),(f('h5',9)+.03,i('h5',12)-.03),(f('h7',17)+.03,f('h7')+.5),(f('i2',2)+.03,i('i2',3)-.03),(f('j4',17)+.03,i('j4',18)-.03),(f('s3')+.04,i('s4')-.03)]
