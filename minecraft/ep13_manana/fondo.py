# Los sonidos de «Pregúntamelo mañana»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(13)
def pisoton(): return junta(1.3,[(0,golpe(),1.2),(0,ruido(1.0,26,120)*np.exp(-T(1.0)*4.5)*2.6,1),(.03,ruido(.8,400,3500)*np.exp(-T(.8)*7),.6)])
def viento_(): t=T(2.2); return ruido(2.2,260,1100)*np.sin(np.pi*t/2.2)**1.2*(1+.4*np.sin(2*np.pi*.9*t))*1.5
def cae(d=1.0): t=T(d); return np.sin(2*np.pi*np.cumsum(1700*np.exp(-t*1.15))/SR)*np.minimum(1,t/.08)*np.linspace(.4,1,len(t))*.5
def clonc(): return junta(1.2,[(0,golpe(),1.2),(0,sum(np.sin(2*np.pi*f*T(1.0))*np.exp(-T(1.0)*k)*a for f,k,a in((210,6,1),(337,8,.8),(553,9,.6),(911,13,.45),(1480,18,.3))),.9),(.02,ruido(.4,500,5000)*np.exp(-T(.4)*12),.8)])
def rompe(): return junta(1.0,[(0,crac(),1.2),(.05,crac(),.9),(0,soplo(.6,500,4000),.8),(.1,cae(.8),.5)])
def nota(f): t=T(.9); return (np.sin(2*np.pi*f*t)+.35*np.sin(2*np.pi*f*2.76*t)*np.exp(-t*8)+.3*np.sin(2*np.pi*f*2*t))*np.exp(-t*5)*np.minimum(1,t/.004)
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def burbujas(): return junta(1.3,[(s,plop()*g,1) for s,g in((0,.7),(.18,.5),(.3,.8),(.52,.5),(.74,.7),(.98,.4))])
def apaga(): t=T(1.3); return np.sin(2*np.pi*np.cumsum(420*np.exp(-t*2.4)+34)/SR)*np.exp(-t*1.6)*.9+.8*np.r_[golpe(),np.zeros(len(t))][:len(t)]
def pasito_(): return junta(.4,[(0,ruido(.10,300,2200)*np.exp(-T(.10)*34),1),(0,np.sin(2*np.pi*120*T(.12))*np.exp(-T(.12)*30),1)])
def zum(): t=T(.8); return ruido(.8,500,5000)*np.sin(np.pi*(t/.8)**.7)**2*1.5
def meta_(): return junta(1.8,[(0,campana(523,1.6),1),(.0,campana(784,1.4),.7),(.1,brillo(),.5)])
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def campanada(): return junta(2.6,[(0,campana(196,2.4),1),(0,campana(392,2.0),.6),(0,golpe(),.4)])
def tapa(): return junta(1.0,[(0,clonc(),1),(.05,soplo(.6,400,3500),.9)]) # el apagavelas cae y la llama se ahoga
def chispa(): return junta(1.2,[(s,ruido(.07,1500,9000)*np.exp(-T(.07)*50),g) for s,g in((0,1),(.12,.6),(.30,1),(.40,.7),(.62,1),(.70,.5),(.95,.8))]+[(0,np.sin(2*np.pi*110*T(1.0))*np.exp(-T(1.0)*3)*(np.sin(2*np.pi*13*T(1.0))>0),.35)])
def enciende(): return junta(1.8,[(0,soplo(.7,300,3000),1),(.12,timbre(1046),.7),(.20,timbre(1568),.6),(.30,campana(784,1.4),.6)])
def quemador(): t=T(1.6); return ruido(1.6,180,2600)*np.minimum(1,t/.08)*np.exp(-np.maximum(0,t-.9)*6)*(1+.2*np.sin(2*np.pi*17*t))*1.4
def pop(): return junta(1.0,[(0,plop(),1.4),(0,golpe(),.7),(.05,brillo(),.6)])
def plof(): t=T(.7); return junta(1.3,[(0,cae(.7)[::1],.8),(.62,golpe(),1.1),(.62,ruido(.3,200,2500)*np.exp(-T(.3)*14),.8)])
def cajon(): return junta(1.0,[(0,ruido(.5,250,1800)*np.sin(np.pi*T(.5)/.5)**.8,1),(.48,tic(.7),1)])
def papel(): return junta(.8,[(0,ruido(.22,2500,9500)*np.sin(np.pi*T(.22)/.22)**.7,1),(.26,ruido(.3,2000,9000)*np.sin(np.pi*T(.3)/.3)**1.5,.8)])
def tictac(): return junta(1.8,[(i*.45,tic(.5 if i&1 else .8),1) for i in range(4)])
def metal_(f,d): t=T(d); return sum(np.sin(2*np.pi*f*k*t+.3*np.sin(2*np.pi*5.5*t))/k**1.1 for k in range(1,8))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)*.35
def orquesta(): return junta(2.4,[(s,metal_(f,d),1) for s,f,d in((0,523,.22),(.25,523,.12),(.40,523,.12),(.55,659,.32),(.92,523,.22),(1.18,659,.22),(1.45,784,.7))]+[(s,metal_(f,.3),.6) for s,f in((0,330),(.55,392),(.92,330),(1.45,494))]+[(s,golpe(),.8) for s in(0,.55,.92,1.45,1.8)])
def trago(): t=T(.38); return junta(.9,[(0,np.sin(2*np.pi*np.cumsum(170+260*np.sin(np.pi*t/.38)**2)/SR)*np.sin(np.pi*t/.38)*1.2,1),(.34,plop(),.9)])
def tilin(): return junta(1.0,[(0,timbre(2093),1),(.11,timbre(2637),.8),(.24,timbre(2093),.5)])
def eructo(): return garganta([150,190,170,120],[A_,O_,O_,O_],.62,.35,.4)*np.sin(np.pi*T(.62)/.62)**.5
def pasoL(): return junta(1.5,[(0,pasito_(),1.2),(1.0,pasito_(),1)])
def apagar(): return junta(1.4,[(0,apaga(),1),(0,soplo(.8,300,2500),.5)])
EFECTOS=dict(pasoF=(pisoton,-3),tapa=(tapa,-3),campanada=(campanada,-4),prendeF=(prende,-6),plof=(plof,-6),toc=(lambda:tic(.6),-7),quemador=(quemador,-8),pop=(pop,-4),brillo=(brillo,-10),chispa=(chispa,-6),viva=(vitores,-9),cajon=(cajon,-7),papel=(papel,-9),susto=(susto,-4),enciende=(enciende,-5),tictac=(tictac,-6),apaga=(apagar,-4),orquesta=(orquesta,-6),pasoL=(pasoL,-6),zum=(zum,-6),trago=(trago,-2),tilin=(tilin,-6),eructo=(eructo,-5),viento=(viento_,-10),burbujas=(burbujas,-9),prende=(prende,-9),suelta=(suelta,-7),tiza=(tizas,-9))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; fuera=('prende','suelta','tiza')
    L=[x for x in ev if x[1] not in fuera and x[0]<i('s1')-.2]
    donde=dict(viva=('e1','i3'),toc=(),brillo=(),viento=(),papel=('e2','h2'),susto=('f1','g1')); dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in L if x[1] not in donde or any(dentro(x[0],l) for l in donde[x[1]])]
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 1.8,a1:3 1.2,a1:10 3,a2 1.0,a2:5 2.4,a2:8 2.8,a2:15 1.4,a2:21 2.8,a3 1.4,a3:8 1.8,a3:17 1.0,b1 1.8,b1:8 2.2,b1:18 1.6,b2 2.0,b2:3 2.6,c1 1.6,c1:10 2.4,c1:21 .9,c2 1.6,c2:7 1.0,c2:10 1.6,c3 2.0,c3:5 2.6,c3:11 3,c3:17 1.4,c4 1.6,c4:8 .7,d1 1.0,d1:9 1.6,d1:17 .9,d2 .8,d2:10 .5,d3 .9,d3:7 1.4,d4 .8,d4:10 2.8,d5 .6,e1 3,e1:18 2.2,e2 1.0,e2:12 .6,f1 .8,f1:13 2.2,f1:19 .8,f2 .7,f2:6 1.2,f2:18 .7,f3 1.0,f3:6 2.0,f4 .8,f4:9 1.0,g1 .7,g1:5 2.4,g2 1.8,g2:5 3,g2:12 2.0,g2:20 1.6,g3 2.8,g3:9 3,g4 1.0,g4:7 .8,h1 2.6,h1:10 3,h1:14 1.4,h2 1.6,h2:3 3,h2:13 2.2,h2:18 1.0,h3 .8,h3:8 .7,h4 .6,h5 1.2,h5:8 2.4,i1 .7,i1:13 .6,i2 .7,i3 .6,i3:14 .6,i3:19 1.6,j1 2.4,j1:16 1.4,j2 1.0,j2:7 1.4,j3 1.0'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('a1',2),('a1',9),('a2',20),('a3',20),('b1',20),('c3',15),('d1',14),('d2',9),('d4',9),('d5',5),('f1',12),('f3',2),('f4',8),('g1',1),('g4',6),('h1',16),('h3',7),('h4',2),('i2',6),('i3',17),('j1',15),('j2',11))]
    return [(0,1.8)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('d2')+.05,f('d2')+.5),(f('s3')+.04,i('s4')-.03)]
