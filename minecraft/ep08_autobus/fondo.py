# Los sonidos de «El autobús de las 3:33»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(33)
def bocina(): # bocina de barco viejo: dos notas que no casan
    t=T(.85); e=np.minimum(1,t/.03)*np.minimum(1,(.85-t)/.12); return sum(np.tanh(2.2*np.sin(2*np.pi*f*t+.3*np.sin(2*np.pi*5*t))) for f in(233,277,349))*e*.4
def frena(): t=T(.8); return junta(1.1,[(0,ruido(.8,1800,6500)*(1-t/.8)**1.2*.7+np.sin(2*np.pi*np.cumsum(1500-500*t)/SR)*.18*(1-t/.8),1),(.72,soplo(.35,900,7000),1)])
def baja(): t=T(1.9); return ruido(1.9,40,520)*np.sin(np.pi*(t/1.9)**.6)*2+np.sin(2*np.pi*np.cumsum(230*np.exp(-t*1.1)+38)/SR)*np.minimum(1,t/.05)*np.exp(-t*.9)
def miau(k=1.0,d=.55): return garganta([430*k,690*k,640*k,400*k],[M_,E_,A_,O_],d,.10)*np.sin(np.pi*(T(d)/d)**.7)**.7
def maullan(): return junta(2.0,[(s,miau(k),g) for s,k,g in((0,1,1),(.16,1.25,.8),(.34,.82,.9),(.52,1.4,.7),(.74,1.05,.9),(.98,.9,.8),(1.2,1.3,.6))]+[(0,galope(1.3,.09),.35)])
def garra(): return junta(1.1,[(i*.16,rasca()[:int(SR*.15)],1) for i in range(6)])
def chilla(d=.8): t=T(d); return garganta([520,900,760,980,560],[E_,E_,A_,E_,E_],d,.2,.25)*np.sin(np.pi*(t/d)**.7)**.6
def llora(): return junta(1.3,[(s,garganta([360,470,330],[O_,A_,O_],.34,.25)*np.sin(np.pi*T(.34)/.34),g) for s,g in((0,1),(.36,.8),(.70,.6))])
def caen(): return junta(1.3,[(.0,miau(1.2,.8),1),(.25,miau(.9,.7),.8),(.5,miau(1.4,.6),.7),(0,soplo(1.1,400,3500),.7)])
def fallo(): return junta(1.0,[(0,trompeta(58,.28),1),(.30,trompeta(54,.55),1)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def pajar(): return junta(1.2,[(0,pajarito(),1),(.5,pajarito(),.7)])
def baja2(): t=T(2.2); return ruido(2.2,60,700)*np.sin(np.pi*(t/2.2)**.5)*1.6+np.sin(2*np.pi*np.cumsum(150-45*t)/SR)*.5*np.minimum(1,t/.1)*np.exp(-t*.7)
def puertona(): t=T(1.4); return junta(2.0,[(0,ruido(1.4,50,480)*np.interp(t,np.arange(0,1.45,.05),rng.uniform(.4,1,29))*2.2,1),(.62,golpe(),1),(.0,chirr(),.4)])
def lloron(): return junta(1.8,[(s,garganta([150,215,190,120],[A_,A_,O_,M_],.62,.25,.18)*np.sin(np.pi*(T(.62)/.62)**.7),g) for s,g in((0,1),(.58,.9),(1.12,.8))])
EFECTOS=dict(baja2=(baja2,-7),puertona=(puertona,-4),ruge=(ruge,-6),gru=(lambda:grune(.9),-6),lloron=(lloron,-7),bocina=(bocina,-7),motor=(motores,-10),campana=(lambda:campana(220,2.2),-9),frena=(frena,-6),puerta=(puerta_si,-12),papel=(pagina,-10),garra=(garra,-7),miau=(miau,-8),fallo=(fallo,-11),pajarito=(pajar,-13),carton=(tela,-3),golpe=(golpe,-3),susto=(susto,-2),baja=(baja,-5),wow=(maravilla,-11),pico=(picada,-8),cadena=(cadena_corta,-8),chilla=(chilla,-7),llora=(llora,-8),rompe=(rompe,-7),brillo=(brillo,-11),huele=(olfatea_g,-8),caen=(caen,-8),maullan=(maullan,-5),viva=(vitores,-10),olas=(olas,-8),prende=(prende,-9),suelta=(suelta,-7),tiza=(tizas,-9))
def suenan(M):
    i,f=M.ini,M.fin; L=[]; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]
    pone=lambda n,a=0,b=1e9,mx=1: L.extend([x for x in ev if x[1]==n and a<=x[0]<b][:mx])
    a2=i('a2')
    for n in('bocina','motor','campana','frena'): pone(n,0,a2)
    pone('papel',i('b2')-.2); pone('garra',i('b3')-.2); pone('miau',i('b3')-.2,i('c1')); pone('fallo',i('c1')); pone('bocina',i('c2'),i('d1')); pone('carton'); pone('golpe',i('d2'),i('d3')); pone('susto'); pone('baja')
    for n in('baja2','puertona','ruge','gru'): pone(n)
    pone('brillo',i('d6',5)); pone('golpe',i('d7',4),i('e1')); pone('cadena',i('d7')); pone('pico',i('d7',8),i('e1')); pone('lloron')
    pone('wow'); pone('pico',i('e1'),i('e2'),2); pone('golpe',i('e2')-.2,f('e2')); pone('chilla',i('e2')-.2,f('e2')); pone('llora'); pone('pico',i('f1')-.2,i('f1',7),2); pone('pico',i('f1',11)-.2,i('f2'))
    for n in('rompe','huele','caen','maullan'): pone(n)
    pone('miau',i('g1')); pone('viva'); pone('bocina',i('h1'),i('h2')); pone('olas'); pone('fallo',i('h2')); pone('brillo',i('h3')-.2)
    pone('prende',i('s4')-.2); pone('suelta',i('s4')); pone('tiza',i('s5')); return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    return [(0,1.6),(i('a1',5),1.1),(i('a1',13),2.8),(i('a2'),1.4),(i('a2',8),.8),(i('b1'),1.2),(i('b1',12),.7),(i('b2'),1.0),(i('b2',9),1.4),(i('b3'),1.6),(i('c1'),.9),(i('c1',9),1.8),(i('c2'),1.0),(i('c2',7),1.9),
            (i('d1'),.8),(i('d2'),.5),(i('d3'),1.6),(i('d3',4),2.8),(i('d4'),2.0),(i('d4',3),.8),(i('d4',8),2.6),(i('d5'),1.2),(i('d5',5),1.8),(i('d6'),1.0),(i('d6',6),.7),(i('d7'),1.3),(f('d7')+.16,3),(i('e1',6),1.6),(i('e1',12),2.4),(i('e2'),3),(i('e3'),.7),(i('f1'),2.2),(i('f1',7),.8),(i('f1',11),1.5),(i('f2'),.8),(i('f2',3),2.6),(i('f3'),1.4),(i('f3',7),2.0),(i('f3',11),3),
            (i('f4'),1.6),(i('f4',6),1.0),(i('g1'),1.2),(i('g1',5),.7),(i('h1'),2.6),(i('h1',2),2.0),(i('h4'),2.2),(i('h2'),1.6),(i('h2',9),1.0),(i('h3'),.8),(i('h3',2),1.6),(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)], \
           [(f('a1',12)+.02,i('a1',13)-.04),(f('b1',11)+.03,i('b1',12)-.03),(f('c2',6)+.04,i('c2',7)-.03),(f('d2',1)+.03,i('d2',2)+.6),(f('d3',3)+.02,i('d3',4)-.02),(f('d4',2)+.05,i('d4',3)-.02),(f('d6',7)+.02,i('d6',9)-.03),(f('d7')+.02,f('d7')+.15),(f('f2',2)+.03,i('f2',3)-.03),(f('f3',10)+.03,i('f3',11)-.05),(f('g1',4)+.03,i('g1',5)-.03),(f('g1',10)+.05,f('g1',10)+.55),(f('h3',1)+.05,i('h3',2)-.03),(f('s3')+.04,i('s4')-.03)]
