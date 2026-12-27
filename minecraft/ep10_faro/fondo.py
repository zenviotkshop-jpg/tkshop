# Los sonidos de «El faro»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(12)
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
def levanta(): return junta(2.6,[(0,baja2(),.8),(.1,puertona(),1),(1.5,golpe(),1)])
def pasog(): t=T(.9); return junta(1.0,[(0,golpe(),1),(0,np.sin(2*np.pi*np.cumsum(70*np.exp(-t*3)+30)/SR)*np.exp(-t*4),1.2)])
def cuerda(): # un sedal que se tensa
    t=T(.9); return np.sin(2*np.pi*np.cumsum(180+520*(t/.9)**2+14*np.sin(2*np.pi*23*t))/SR)*np.sin(np.pi*(t/.9)**1.5)**.7*.6+ruido(.9,1500,5200)*np.sin(np.pi*(t/.9)**1.5)*.35
def nam(): return junta(1.0,[(0,golpe(),1),(0,mordisco(),1),(.12,crac(),.8)])
def corte(): return junta(.6,[(0,tic(1.5),1),(.05,tic(1.1),1),(.07,np.sin(2*np.pi*np.cumsum(620*np.exp(-T(.4)*3))/SR)*np.exp(-T(.4)*9),.7)])
def escupe(): return junta(1.3,[(0,soplo(.18,300,4500),1),(.04,gulp(),1),(.16,boing(),.7),(.62,golpe(),.6)])
def tripasg(): return junta(2.0,[(0,tripas(1.1),1),(.65,tripas(1.3),1)])
EFECTOS=dict(levanta=(levanta,-9),paso_g=(pasog,-3),golpe=(golpe,-1),maravilla=(maravilla,-11),puertona=(puertona,-4),timbre=(brillo,-10),cling=(brillo,-9),juguete=(brillo,-10),cuerda=(cuerda,-9),susto=(susto,-2),latigo=(latigo,-5),chilla=(chilla,-7),nam=(nam,-5),aplauso=(aplauso,-13),chirrido=(chirr,-13),tripas_g=(tripasg,-4),corte=(corte,-8),escupe=(escupe,-5),viva=(vitores,-11),desliza=(desliza,-9),tictac=(tictac,-10),viento=(ventisca,-12),olas=(olas,-10),ruge=(ruge,-6),fallo=(fallo,-11),prende=(prende,-9),suelta=(suelta,-7),tiza=(tizas,-9))
def suenan(M):
    i=M.ini; L=[]; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]
    for n in EFECTOS:
        if n not in('prende','suelta','tiza','tictac','olas','viva','puertona','aplauso','chirrido','viento','juguete','paso_g','cuerda','corte','susto'): L+=[x for x in ev if x[1]==n and x[0]<i('s1')-.2]
    L+=[x for x in ev if x[1] in('viva','puertona') and x[0]<i('s1')-.2]
    for n,a,m in(('paso_g','a1',1),('cuerda','d2',1),('corte','h3',3),('susto','d2',1),('susto','e3',1)): L+=[x for x in ev if x[1]==n and x[0]>=i(a)-.3][:m]
    L+=[(i('s4')-.0,'suelta',1)] if not any(x[1]=='suelta' for x in ev) else [x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    return [(0,1.8),(i('a1',7),3),(i('a2'),1.6),(i('a2',5),2.0),(i('a2',12),.8),(i('a3'),1.8),(i('a3',11),1.0),(i('b1'),1.6),(i('b1',6),2.0),(i('c1'),1.0),(i('c1',8),1.4),(i('c2'),1.6),(i('c2',7),2.4),(i('c2',11),.7),
            (i('d1'),.7),(i('d1',6),1.4),(i('d2'),.8),(i('d2',7),2.8),(i('d2',8),1.4),(i('d2',11),2.2),(i('e1'),2.6),(i('e1',5),3),(i('e2'),1.4),(i('e2',5),2.6),(i('e3'),.6),(i('e3',3),2.4),(i('f1'),1.0),(i('f1',5),2.4),(i('f1',9),1.2),
            (i('g1'),.8),(i('g1',4),1.6),(i('g1',9),1.0),(i('g2'),.7),(i('g2',5),2.4),(i('g3'),.6),(i('g3',11),1.2),(i('h1'),1.6),(i('h1',6),2.4),(i('h1',13),2.8),(i('h2'),1.0),(i('h2',7),1.6),(i('h3'),2.4),(i('h3',9),3),
            (i('i1'),2.6),(i('i2'),.8),(f('i2')-.1,.6),(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)], \
           [(f('a1',6)+.03,i('a1',7)-.03),(f('a3',10)+.03,i('a3',11)-.03),(f('c2',13)+.03,i('c2',14)-.03),(f('d2',4)+.03,i('d2',5)+.0),(f('e1',4)+.03,i('e1',5)-.03),(f('e2')+.05,f('e2')+.35),(f('e3',2)+.03,i('e3',3)-.03),(f('g3',10)+.03,i('g3',11)-.03),(f('i2',3)+.03,i('i2',6)),(f('s3')+.04,i('s4')-.03)]
