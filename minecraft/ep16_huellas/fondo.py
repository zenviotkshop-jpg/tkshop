# Los sonidos de «Las huellas»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(16)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def clin(): return junta(.6,[(0,metal(2350,.5,9),.8),(.05,metal(3130,.4,11),.6),(0,golpe()[:int(SR*.3)],.5)])
def guau(): 
    def g(): t=T(.17); f=430+260*np.sin(np.pi*t/.17); return np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*(t/.17)**.6)+ruido(.17,500,2600)*np.sin(np.pi*t/.17)*.6
    return junta(.7,[(0,g(),1),(.27,g(),.85)])
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def bota(): return junta(.8,[(0,golpe(),1.4),(0,ruido(.6,40,220)*np.exp(-T(.6)*8)*2.2,1),(.03,madera(),.7),(.15,crujido(.5)[:int(SR*.5)],.35)])
def doce(): return junta(3.4,[(0,campana(196,3.2),1.1),(1.1,campana(196,2.2),.9),(0,golpe(),.6)])
def respira_(): t=T(.9); return junta(2.2,[(0,ruido(.9,500,3600)*np.sin(np.pi*t/.9)**2*(1+.35*np.sin(2*np.pi*7*t)),.9),(1.1,ruido(.9,350,2400)*np.sin(np.pi*t/.9)**2*(1+.35*np.sin(2*np.pi*8*t)),1)])
def corre(): return junta(1.7,[(i*.14,junta(.2,[(0,golpe()[:int(SR*.14)],.9),(0,ruido(.06,300,2600)*np.exp(-T(.06)*50),1)]),.8 if i%2 else 1) for i in range(11)])
def enciende(): return junta(1.4,[(i*.075,timbre(f),.55-.05*i) for i,f in enumerate((784,988,1175,1568,1976))]+[(0,ruido(.5,2500,9000)*np.exp(-T(.5)*7),.25)])
def paso(): return junta(.6,[(0,golpe()[:int(SR*.2)],.9),(.02,timbre(880),.45),(.05,timbre(1318),.30)]) # pisa y se enciende
def fantasma(): t=T(1.8); return sum(np.sin(2*np.pi*f*t+1.6*np.sin(2*np.pi*4.6*t+i))*a for i,(f,a) in enumerate(((523,.5),(784,.35),(1046,.2))))*np.sin(np.pi*(t/1.8)**.6)**1.5*.7
def gota(): t=T(.45); return junta(.6,[(0,np.sin(2*np.pi*np.cumsum(900+500*np.exp(-t*30))/SR)*np.exp(-t*9)*.7,1),(.01,timbre(1568),.4)])
def quema(): t=T(1.3); g=(rng.random(len(t))<.0022).astype(float)*rng.random(len(t)); c=np.convolve(g,np.exp(-T(.006)*900)*np.sign(rng.standard_normal(int(SR*.006))),'same'); return junta(1.4,[(0,ruido(1.3,2200,9500)*np.exp(-t*3.2)*np.minimum(1,t/.01),1.0),(0,c*2.6,1),(0,ruido(.5,120,700)*np.exp(-T(.5)*9),.8)])
def puerta(): return junta(1.0,[(0,madera(),1.0),(0,golpe(),.9),(.10,clac(),.6),(.12,crujido(.5)[:int(SR*.5)],.4)])
def chirria(): t=T(1.1); f=300+190*np.sin(2*np.pi*.75*t)+25*np.sin(2*np.pi*9*t); return np.tanh(2.2*np.sin(2*np.pi*np.cumsum(f)/SR)*(.55+.45*np.sign(np.sin(2*np.pi*31*t))))*np.sin(np.pi*(t/1.1)**.7)*.5+ruido(1.1,400,2600)*np.sin(np.pi*t/1.1)*.25
def crujen(): return junta(1.7,[(s,junta(.3,[(0,madera(),1.0),(0,ruido(.10,1500,7000)*np.exp(-T(.10)*45),1.0)]),g) for s,g in((0,.8),(.16,1),(.27,.7),(.48,1),(.60,.9),(.86,1),(.96,.7),(1.22,1))]+[(0,ruido(1.6,40,200)*np.sin(np.pi*T(1.6)/1.6)*1.4,.6)])
def monstruo(): t=T(1.5); f=78+26*np.sin(np.pi*(t/1.5)**.7)+5*np.sin(2*np.pi*27*t); x=np.tanh(3.2*np.sin(2*np.pi*np.cumsum(f)/SR)+1.8*np.sin(2*np.pi*np.cumsum(f*1.51)/SR)); return (x*.7+ruido(1.5,150,1500)*.8*(1+.5*np.sin(2*np.pi*31*t)))*np.minimum(1,t/.08)*np.minimum(1,(1.5-t)/.5)
def crac(): return junta(.6,[(0,ruido(.05,1200,9000)*np.exp(-T(.05)*60),1.8),(0,madera(),1.4),(.035,ruido(.08,900,7000)*np.exp(-T(.08)*50),1.3),(.03,madera(),1.0),(.10,ruido(.10,700,8000)*np.exp(-T(.10)*32),1.5),(.11,madera(),1.1),(.19,ruido(.12,900,6000)*np.exp(-T(.12)*28),.9)])
def cuelga(): return junta(1.3,[(0,clac(),.7),(.03,metal(1568,1.2,3.0),.55),(.06,metal(2349,1.0,3.6),.35),(.10,brillo()[:int(SR*.9)],.35)])
def fugaz(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(2300-1500*(t/1.0)**.8)/SR)*np.sin(np.pi*(t/1.0)**.5)*.45+ruido(1.0,2500,8000)*np.sin(np.pi*(t/1.0)**.5)*.35
def beee(): t=T(.8); f=330+14*np.sin(2*np.pi*7.5*t); x=sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)*a for k,a in((1,1),(2,.8),(3,.6),(4,.35),(5,.2))); return x*(.65+.35*np.sin(2*np.pi*7.5*t))*np.minimum(1,t/.04)*np.minimum(1,(.8-t)/.15)*.45
def grillo(): return junta(2.0,[(s+i*.045,np.sin(2*np.pi*4300*T(.03))*np.sin(np.pi*T(.03)/.03),.8) for s in(0,.62,1.24) for i in range(5)])
def pasitos(): return junta(1.8,[(i*.11,junta(.12,[(0,golpe()[:int(SR*.08)],.7),(0,ruido(.04,700,4000)*np.exp(-T(.04)*70),1)]),.8 if i%2 else 1) for i in range(15)])
def boingg(): return boing()
def latido(): return junta(.9,[(0,golpe(),1.3),(.26,golpe(),1.0)])
EFECTOS=dict(suelta=(suelta,-8),enciende=(enciende,-7),paso=(paso,-6),guau=(guau,-6),beee=(beee,-7),fantasma=(fantasma,-8),gota=(gota,-7),quema=(quema,-5),grave=(susto,-7),golpe=(golpe,-4),boing=(boingg,-8),doce=(doce,-3),chirria=(chirria,-7),plop=(plop,-7),puerta=(puerta,-3),clac=(clac,-5),latido=(latido,-4),pasos=(corre,-8),crujen=(crujen,-4),monstruo=(monstruo,-4),bota=(bota,-3),crac=(crac,1),respira=(respira_,-4),brillo=(brillo,-9),cuelga=(cuelga,-6),fugaz=(fugaz,-7),pasitos=(pasitos,-7),grillo=(grillo,-9),prende=(prende,-7),tiza=(tizas,-7))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; fuera=('prende','suelta','tiza')
    L=[x for x in ev if x[1] not in fuera and x[0]<i('s1')-.2]
    donde=dict(plop=('d3','i1','l2'),grave=('c3','f3','h2','e2'),brillo=('j1',),golpe=('c4','f3'),enciende=('a1','l3'),chirria=('d2','e2','f2'),pasos=('f1',),quema=('c1','c2','j3','l1'),paso=('a1','f3'),latido=('e2',),doce=('d2','l2'),monstruo=('g2','g3'),cuelga=('j2','j3','k2'),gota=('b1','k3'),clac=('e1','h2')); dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in L if x[1] not in donde or any(dentro(x[0],l) for l in donde[x[1]])]
    L=[x for k,x in enumerate(L) if not any(y[1]==x[1] and x[1] not in('gota','bota','cuelga','paso') and 0<=x[0]-y[0]<2.2 for y in L[:k])]
    L=[x for k,x in enumerate(L) if not any(y[1]==x[1] and x[1] in('gota','paso') and 0<=x[0]-y[0]<2.2 for y in L[:k])] # una gota y una pisada, no toda la fila
    b=[x for x in L if x[1]=='bota' and dentro(x[0],'g3')][2:]; L=[x for x in L if x not in b]
    fijo=('crac','golpe','quema','doce','respira','monstruo','crujen','cuelga','chirria','clac','guau','beee','fugaz'); Q=[]
    for x in sorted(L): Q+=[x] if x[1] in fijo or not Q or x[0]-Q[-1][0]>1.1 else []
    L=Q
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='grillo'][:1] if not any(x[1]=='grillo' for x in L) else []
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.0,a1:3 2.8,a2 1.6,a3 2.0,a3:10 1.4,b1 .8,b1:10 1.1,b2 1.0,c1 .8,c1:9 2.2,c2 1.4,c2:10 2.0,c3 1.0,c3:8 .8,c4 1.4,c4:15 2.4,d1 1.6,d2 1.8,d3 .9,d3:7 1.8,e1 .7,e2 1.0,e2:8 2.2,f1 1.4,f1:6 2.8,f2 2.6,f3 1.4,f3:12 2.0,f3:21 2.6,g1 .7,g2 1.8,g2:7 2.4,g3 3,h1 .8,h2 .6,h4 .5,i1 .7,i1:6 .9,j1 2.0,j1:6 3,j2 1.8,j2:5 2.4,j3 2.6,j4 2.0,k1 1.0,k2 1.4,k3 1.0,l1 1.2,l1:10 2.0,l2 2.2,l2:11 1.2,l3 1.2'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',7),.6),(i('s5',13),2.4),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('c1',8),('e2',7),('e2',18),('g3',13),('i1',5),('j4',10),('k3',6),('l1',4),('l2',16))]+[(f(a)+.03,i(b)-.03) for a,b in(('b2','c1'),('d2','d3'),('h1','h2'),('h2','h3'),('h3','h4'),('h4','i1'),('l3','s1'))]+[(f('h3',0)+.02,i('h3',1)-.02)]
    return [(0,2.0)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
