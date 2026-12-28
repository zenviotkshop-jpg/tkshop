# Los sonidos de «El palacio que se cayó del cielo»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(14)
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def zum(): t=T(.8); return ruido(.8,500,5000)*np.sin(np.pi*(t/.8)**.7)**2*1.5
def tilin(): return junta(1.0,[(0,timbre(2093),1),(.11,timbre(2637),.8),(.24,timbre(2093),.5)])
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def clin(): return junta(.6,[(0,metal(2350,.5,9),.8),(.05,metal(3130,.4,11),.6),(0,golpe()[:int(SR*.3)],.5)]) # la moneda que entra
def lluvia(): return junta(1.8,[(s,metal(f,.35,12),g) for s,f,g in zip(np.sort(rng.random(26))*1.35,1900+rng.random(26)*2100,.35+rng.random(26)*.5)])
def cohete(): t=T(1.5); u=t/1.5; return (np.sin(2*np.pi*np.cumsum(130+620*u**1.6)/SR)*.45+ruido(1.5,200,2400)*1.0)*np.minimum(1,t/.05)*np.sin(np.pi*np.minimum(1,u*.5+.5))**.6+.0*t
def pisoton(): return junta(1.0,[(0,golpe(),1.2),(0,ruido(.8,30,140)*np.exp(-T(.8)*6)*2.2,1),(.02,ruido(.4,400,3500)*np.exp(-T(.4)*12),.5)])
def tiembla(): t=T(2.0); return ruido(2.0,28,150)*(1+.6*np.sin(2*np.pi*11*t))*np.minimum(1,t/.25)*np.minimum(1,(2-t)/.5)*2.4+junta(2.0,[(s,tic(.5),.35) for s in np.arange(.3,1.8,.11)])[:len(t)]
def caida(): t=T(1.6); return np.sin(2*np.pi*np.cumsum(1500*np.exp(-t*.95))/SR)*np.minimum(1,t/.1)*np.linspace(.35,1,len(t))*.55+ruido(1.6,150,1500)*np.linspace(.1,1,len(t))*.7
def impacto(): return junta(2.4,[(0,golpe(),1.5),(0,ruido(2.0,24,120)*np.exp(-T(2.0)*2.4)*3,1),(.02,ruido(1.4,300,3500)*np.exp(-T(1.4)*4),.9),(.10,crac(),.8),(.32,golpe(),.7),(.35,lluvia()[:int(SR*1.5)],.35)])
def portones(): t=T(1.3); return ruido(1.3,60,420)*np.sin(np.pi*t/1.3)**.7*1.6+np.sin(2*np.pi*np.cumsum(150+60*np.sin(2*np.pi*1.4*t))/SR)*np.sign(np.sin(2*np.pi*24*t))*.16*np.sin(np.pi*t/1.3)
def enciende(): t=T(.7); return np.sin(2*np.pi*np.cumsum(90+900*np.minimum(1,t/.12))/SR)*np.exp(-t*6)*.7+ruido(.7,1500,8000)*np.exp(-t*14)*.8
def pitido(): return junta(.8,[(0,np.sin(2*np.pi*880*T(.13))*np.minimum(1,T(.13)/.005),.7),(.16,np.sin(2*np.pi*1318*T(.34))*np.exp(-T(.34)*6),.8)])
def alarma(): return junta(1.7,[(s,np.tanh(2*np.sin(2*np.pi*f*T(.26)))*np.minimum(1,T(.26)/.01)*np.minimum(1,(.26-T(.26))/.02),.5) for s,f in((0,740),(.28,554),(.80,740),(1.08,554))])
def ascens(): t=T(2.0); return junta(2.4,[(0,ruido(2.0,60,500)*np.minimum(1,t/.4)*np.minimum(1,(2-t)/.4),1),(0,np.sin(2*np.pi*np.cumsum(190-45*t)/SR)*np.minimum(1,t/.3)*np.minimum(1,(2-t)/.4)*.35,1)]+[(s,tilin(),.5) for s in(0,.28,.5)])
def portazo(): return junta(.9,[(0,golpe(),1.4),(0,ruido(.25,150,2500)*np.exp(-T(.25)*18),1.2),(.16,tic(.8),1.1)])
def toctoc(): return junta(1.1,[(s,junta(.3,[(0,golpe()[:int(SR*.2)],1),(0,ruido(.06,300,2600)*np.exp(-T(.06)*60),1.2)]),1) for s in(0,.24,.48)])
def rugido(): t=T(1.0); f=150+110*np.sin(np.pi*t/1.0); x=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR+2.2*np.sin(2*np.pi*31*t))); return (x*.6+ruido(1.0,250,2200)*.8)*np.sin(np.pi*(t/1.0)**.6)**.8
def tobogan(): t=T(1.6); return ruido(1.6,500,4200)*(1+.4*np.sin(2*np.pi*6*t))*np.minimum(1,t/.1)*np.minimum(1,(1.6-t)/.3)*.9+np.sin(2*np.pi*np.cumsum(950-430*t/1.6)/SR)*np.minimum(1,t/.1)*np.minimum(1,(1.6-t)/.3)*.3
def plof(): return junta(.9,[(0,golpe(),1.1),(0,ruido(.35,200,2500)*np.exp(-T(.35)*12),.9),(.12,plop(),.4)])
def chof(): return junta(1.1,[(0,golpe(),.8),(0,ruido(.8,400,5000)*np.exp(-T(.8)*6),1.1),(.2,plop(),.5),(.34,plop(),.4)])
def cuchara(): return junta(2.0,[(s,metal(f,.3,16),g) for s,f,g in((0,1480,.8),(.42,1390,.6),(.84,1480,.8),(1.26,1390,.6))])
def sorbe(): t=T(.42); return junta(.7,[(0,ruido(.42,700,4200)*np.sin(np.pi*t/.42)*(1+.7*np.sin(2*np.pi*26*t)),1.1),(.38,plop(),1.0)])
def tono(f,d): t=T(d); return sum(np.sin(2*np.pi*f*k*t)/k**1.1 for k in range(1,8))*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)*.35
def bajon(): return junta(1.5,[(s,tono(f,d),1) for s,f,d in((0,392,.24),(.27,370,.24),(.54,349,.24),(.81,330,.6))]) # el segundo, otra vez
EFECTOS=dict(cohete=(cohete,-6),clin=(clin,-5),golpeM=(pisoton,-4),chof=(chof,-6),plof=(plof,-5),rugido=(rugido,-6),tilin=(tilin,-7),empuja=(tobogan,-7),tiembla=(tiembla,-4),caida=(caida,-5),impacto=(impacto,-1),brillo=(brillo,-9),portones=(portones,-5),enciende=(enciende,-6),pitido=(pitido,-7),alarma=(alarma,-6),ascensores=(ascens,-6),portazo=(portazo,-1),susto=(susto,-5),lluviaM=(lluvia,-6),zum=(zum,-9),cuchara=(cuchara,-7),toctoc=(toctoc,-2),fanfarria=(bajon,-7),viva=(vitores,-9),sorbe=(sorbe,-3),prende=(prende,-9),suelta=(suelta,-7),tiza=(tizas,-9))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; fuera=('prende','suelta','tiza')
    L=[x for x in ev if x[1] not in fuera and x[0]<i('s1')-.2]
    donde=dict(empuja=('b3',),clin=('a2',),plof=(),susto=(),brillo=(),zum=('f2',),pitido=('d5',),golpeM=('f1',),tilin=('b3','g3'),cohete=('a1','f2','g4')); dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in L if x[1] not in donde or any(dentro(x[0],l) for l in donde[x[1]])]
    L=[x for k,x in enumerate(L) if not any(y[1]==x[1] and x[1]!='sorbe' and 0<=x[0]-y[0]<2.2 for y in L[:k])] # el mismo ruido, una vez
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 1.8,a1:3 2.6,a1:7 3,a2 1.4,a2:5 2.4,a3 1.6,a3:5 2.0,a3:9 2.8,b1 1.2,b1:12 1.8,b2 1.8,b2:9 2.4,b3 1.6,b3:5 1.2,b3:11 2.8,b3:17 1.2,b4 1.0,c1 1.6,c1:7 2.4,c2 1.0,c2:10 1.6,d1 1.0,d1:7 1.6,d1:9 3,d1:14 1.0,d2 1.6,d2:10 .9,d3 1.0,d3:2 2.4,d4 1.0,d5 1.0,d5:4 1.8,d6 .8,d7 1.6,d7:8 2.8,e1 3,e1:6 1.0,e1:11 .7,e2 .5,e3 1.0,e3:9 .7,e4 .8,e5 1.2,f1 1.2,f1:9 .9,f2 3,f2:10 1.4,f3 .6,g1 .8,g1:6 1.6,g2 2.2,g3 .8,g4 1.8,g4:10 2.8,g5 1.8,g5:5 2.6,g6 1.0,h1 1.8,h1:10 3,h1:13 1.6,h2 2.2,h3 .8,h4 1.6,h4:9 2.4,h5 1.0'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('a2',7),('b1',4),('c2',11),('d1',13),('d2',14),('d4',9),('d6',6),('e1',10),('e1',13),('e3',7),('f1',14),('g1',12),('g3',6),('h3',7),('h4',14))]+[(f(a)+.03,i(b)-.03) for a,b in(('d6','d7'),('e1','e2'),('f2','f3'),('f3','g1'),('g6','h1'))]
    return [(0,1.8)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
