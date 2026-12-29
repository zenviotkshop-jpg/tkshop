# Los sonidos de «El pilla-pilla»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(15)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def zum(): t=T(.8); return ruido(.8,500,5000)*np.sin(np.pi*(t/.8)**.7)**2*1.5
def talan(): return junta(.9,[(0,metal(1175,.85,4.2),1),(0,metal(2360,.3,14),.35),(0,golpe()[:int(SR*.1)],.25)]) # la campana de mano, de laton
def campana_(): return junta(2.1,[(s,talan(),g) for s,g in((0,1),(.27,.8),(.54,1),(.81,.8),(1.08,.95))])
def campanas_(): return junta(2.8,[(i*.23,talan(),.95 if i%2 else .75) for i in range(9)])
def toque(): return junta(.6,[(0,palma(),1.2),(0,golpe()[:int(SR*.25)],1.0),(.02,ruido(.12,900,6000)*np.exp(-T(.12)*30),.8)])
def marca(): t=T(1.0); return junta(1.3,[(0,golpe(),1.2),(.02,ruido(1.0,1800,9000)*np.exp(-t*4.5)*(1+.5*np.sin(2*np.pi*23*t)),.9),(.05,np.sin(2*np.pi*np.cumsum(420-260*t)/SR)*np.exp(-t*4),.7)]) # quema, como un sello
def clin(): return junta(.6,[(0,metal(2350,.5,9),.8),(.05,metal(3130,.4,11),.6),(0,golpe()[:int(SR*.3)],.5)])
def coche(): t=T(1.9); f=78+34*np.sin(np.pi*t/1.9); x=np.tanh(2.4*np.sin(2*np.pi*np.cumsum(f)/SR)+1.3*np.sin(2*np.pi*np.cumsum(f*1.5)/SR)); return (x*.55+ruido(1.9,90,1400)*.7)*np.minimum(1,t/.2)*np.minimum(1,(1.9-t)/.4)+junta(1.9,[(.55,metal(415,.2,3)+metal(523,.2,3),.35),(.83,metal(415,.34,3)+metal(523,.34,3),.35)])[:len(t)]
def pasa(): t=T(.55); u=t/.55; return ruido(.55,200,3200)*np.sin(np.pi*u)**2*1.4+np.tanh(2*np.sin(2*np.pi*np.cumsum(170-70*u)/SR))*np.sin(np.pi*u)**2*.4
def goma(): t=T(.28); return junta(.5,[(0,np.sin(2*np.pi*np.cumsum(240+700*(t/.28)**1.5)/SR)*np.sin(np.pi*t/.28)*(1+.5*np.sin(2*np.pi*38*t)),.8),(.24,palma(),1.0)]) # el guante que se estira y chasquea
def boingg(): return boing()
def guau(): 
    def g(): t=T(.17); f=430+260*np.sin(np.pi*t/.17); return np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*(t/.17)**.6)+ruido(.17,500,2600)*np.sin(np.pi*t/.17)*.6
    return junta(.7,[(0,g(),1),(.27,g(),.85)])
def bota(): return junta(.8,[(0,golpe(),1.4),(0,ruido(.6,40,220)*np.exp(-T(.6)*8)*2.2,1),(.03,madera(),.7),(.15,crujido(.5)[:int(SR*.5)],.35)])
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def botas(): return junta(1.9,[(s,bota(),.9) for s in(0,.56,1.12)])
def doce(): return junta(3.4,[(0,campana(196,3.2),1.1),(1.1,campana(196,2.2),.9),(0,golpe(),.6)])
def portones(): t=T(2.3); return junta(2.8,[(0,golpe(),1.3),(0,ruido(2.3,40,360)*np.sin(np.pi*t/2.3)**.6*2.0,1),(.1,(np.sin(2*np.pi*np.cumsum(120+50*np.sin(2*np.pi*1.1*t))/SR)*np.sign(np.sin(2*np.pi*21*t))*.18*np.sin(np.pi*t/2.3)),1),(2.1,golpe(),1.4)])
def pi_(): t=T(.42); x=np.sin(2*np.pi*440*t)*np.minimum(1,t/.01)*np.minimum(1,(.42-t)/.02); return junta(1.3,[(0,x,.7),(.72,x,.7)])
def cuelga(): t=T(.16); x=np.sin(2*np.pi*425*t)*np.minimum(1,t/.008)*np.minimum(1,(.16-t)/.01); return junta(1.0,[(0,clac(),1.0),(.18,x,.6),(.46,x,.6),(.74,x,.6)])
def mensaje(): return junta(.8,[(0,np.sin(2*np.pi*1046*T(.12))*np.exp(-T(.12)*10),.8),(.12,np.sin(2*np.pi*1568*T(.40))*np.exp(-T(.40)*7),.9)])
def pared(): return junta(1.0,[(s,junta(.4,[(0,golpe()[:int(SR*.3)],.9),(0,metal(340,.3,14),.5)]),g) for s,g in((0,1),(.05,.8),(.12,.9),(.19,.6))]) # todos contra las taquillas
def respira_(): t=T(.9); return junta(2.2,[(0,ruido(.9,500,3600)*np.sin(np.pi*t/.9)**2*(1+.35*np.sin(2*np.pi*7*t)),.9),(1.1,ruido(.9,350,2400)*np.sin(np.pi*t/.9)**2*(1+.35*np.sin(2*np.pi*8*t)),1)])
def corre(): return junta(1.7,[(i*.14,junta(.2,[(0,golpe()[:int(SR*.14)],.9),(0,ruido(.06,300,2600)*np.exp(-T(.06)*50),1)]),.8 if i%2 else 1) for i in range(11)])
def olas_(): return olas(3.0)
def viva(): return vitores(1.5)
EFECTOS=dict(campana=(campana_,-6),campanas=(campanas_,-6),toque=(toque,-4),marca=(marca,-4),clin=(clin,-6),coche=(coche,-8),pasa=(pasa,-7),goma=(goma,-6),boing=(boingg,-8),guau=(guau,-6),bota=(bota,-3),botas=(botas,-6),doce=(doce,-3),portones=(portones,-4),pi=(pi_,-9),cuelga=(cuelga,-7),mensaje=(mensaje,-6),pared=(pared,-6),respira=(respira_,-7),pasos=(corre,-8),olas=(olas_,-7),plop=(plop,-7),brillo=(brillo,-9),chss=(shh,-7),viva=(viva,-11),tictac=(tictac,-8),grave=(susto,-7),prende=(prende,-7),suelta=(suelta,-8),tiza=(tizas,-7))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; fuera=('prende','suelta','tiza')
    L=[x for x in ev if x[1] not in fuera and x[0]<i('s1')-.2]
    donde=dict(viva=('a1',),grave=('c2','i2'),brillo=('e2','j2'),tictac=('d1',),pasos=('a1','i1'),boing=('d2','h1'),toque=('a3','b2','b4','f2'),goma=('d2','f3','g1','k3'),campana=('a2','c2','f1')); dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in L if x[1] not in donde or any(dentro(x[0],l) for l in donde[x[1]])]
    L=[x for k,x in enumerate(L) if not any(y[1]==x[1] and x[1] not in('pasa','bota') and 0<=x[0]-y[0]<2.2 for y in L[:k])]
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.0,a1:3 2.8,a2 1.4,a2:6 2.4,a2:13 1.0,a3 2.0,b1 1.2,b1:7 1.0,b1:16 1.6,b1:19 2.6,b2 1.8,b2:7 2.2,b3 1.6,b3:8 2.8,b4 1.6,c1 1.8,c1:8 2.6,c1:16 1.4,c1:21 1.0,c2 1.2,c2:8 1.8,c2:13 2.4,c3 1.6,c3:9 2.8,d1 .8,d1:7 1.4,d2 .8,d2:8 1.4,d2:15 .7,d3 1.2,d4 .8,d5 .8,d5:9 1.6,e1 1.2,e1:9 1.6,e1:19 .8,e2 1.4,e2:10 .9,e2:13 1.8,e3 .7,f1 1.8,f1:13 2.4,f2 1.8,f2:10 2.6,f3 1.6,f3:6 2.0,f3:10 .8,f4 1.0,g1 .9,g2 .7,h1 1.0,h1:15 1.6,h2 .8,i1 2.6,i1:8 3,i2 2.2,i2:6 1.2,j1 1.6,j1:12 2.2,j1:20 .7,j2 .6,k1 2.2,k1:3 2.8,k2 1.2,k2:9 1.6,k2:20 .8,k3 2.2,k3:13 1.2,k4 2.4,k4:6 3,k5 1.0'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('b1',18),('e2',11),('e3',13),('g2',7),('h1',14),('i2',9),('j1',19),('j2',10),('k1',2),('k3',15))]+[(f(a)+.03,i(b)-.03) for a,b in(('d5','e1'),('e2','e3'),('j1','j2'),('j2','k1'),('k5','s1'))]
    return [(0,2.0)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
