# Los sonidos de «Las palabras contadas»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(23)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def baja(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(1500-900*(t/1.0)**.7+18*np.sin(2*np.pi*7*t))/SR)*np.sin(np.pi*t)**.8*.7+ruido(1.0,2500,8000)*np.sin(np.pi*t)*.12
def golpazo(): return junta(1.3,[(0,golpe(),1.4),(0,madera(),1.6),(0,ruido(.5,250,3800)*np.exp(-T(.5)*11),1.5),(.10,madera(),.7)])
def tierno(): return junta(1.6,[(i*.14,timbre(q),.6) for i,q in enumerate((523,659,784,1047))])
def ronquido(f=92,g=1): t=T(.95); p=np.cumsum(f*(1+.10*np.sin(2*np.pi*2*t)))/SR; b=sum(np.sin(2*np.pi*p*k)/k**.5 for k in range(1,10)); a=(.35+.65*np.clip(np.sin(2*np.pi*27*t)*1.4,0,1)); x=(np.tanh(b)*.6+ruido(.95,250,2200)*1.0)*a*np.sin(np.pi*t/.95)**.6; return junta(1.75,[(0,x,g),(1.05,soplo(.6,1400,5000),.35*g)])
def ronca(): return junta(3.2,[(0,ronquido(),1),(1.65,ronquido(86),1)])
def pop(): t=T(.10); return junta(1.5,[(0,np.sin(2*np.pi*np.cumsum(420+2600*t*10)/SR)*np.exp(-t*26),1.6),(0,ruido(.05,400,5000)*np.exp(-T(.05)*70),1.0),(.10,brillo(),.9)])
def pit(f,d=.09,k=22): t=T(d); return np.sign(np.sin(2*np.pi*f*t))*.35*np.exp(-t*k)+np.sin(2*np.pi*f*t)*np.exp(-t*k)*.9
def soplo(d,a,b): t=T(d); return ruido(d,a,b)*np.sin(np.pi*t/d)**.7
def cuenta(): return junta(1.1,[(i*.085,pit(1500-62*i),1-.03*i) for i in range(12)])
def pita(): return junta(.4,[(0,pit(1320,.14,14),1.1),(0,golpe()[:int(SR*.3)],.35)])
def cero(): t=T(1.5); return junta(2.1,[(0,golpe(),1.3),(.05,np.tanh(1.6*(np.sin(2*np.pi*392*t)+.5*np.sin(2*np.pi*784*t)))*np.minimum(1,t/.01)*np.clip((1.5-t)/.25,0,1),.75),(1.35,np.sin(2*np.pi*np.cumsum(392-210*(T(.6)/.6))/SR)*np.exp(-T(.6)*4),.6)])
def tres(): return junta(.9,[(i*.16,pit(880-110*i,.14,16),1) for i in range(3)]+[(.34,golpe(),.8)])
def brilla(): return junta(1.3,[(i*.07,timbre(q),.5) for i,q in enumerate((784,988,1175,1568,1976))]+[(.2,brillo(),.6)])
def ja(f,d=.11): t=T(d); p=np.cumsum(f*(1.12-.9*t))/SR; b=sum(np.sin(2*np.pi*p*k)/k**.7*(1.7 if abs(f*k-900)<350 else .6) for k in range(1,12)); return b*np.sin(np.pi*t/d)**.7+ruido(d,900,3200)*np.sin(np.pi*t/d)*.5
def rien(): r=np.random.default_rng(5); return junta(1.9,[(s+i*.165+r.uniform(0,.02),ja(f*(1-.03*i)),g) for s,f,g in((0,230,.8),(.07,330,.7),(.15,170,.8),(.24,410,.5)) for i in range(8)])
def palmas(d,n,fin=.5): r=np.random.default_rng(9); t=T(d); L=[(x,ruido(.05,700,5200)*np.exp(-T(.05)*90),r.uniform(.3,1)) for x in np.sort(r.uniform(0,d-.1,n))]; return junta(d,L)*np.clip((d-t)/fin,0,1)
def gol(): t=T(1.9); r=np.random.default_rng(4); g=sum(np.sin(2*np.pi*np.cumsum(f*(1+.03*np.sin(2*np.pi*(4+i)*t+i)))/SR*k)/k for i,f in enumerate(r.uniform(190,420,9)) for k in(1,2,3)); return junta(2.0,[(0,golpe(),.7),(.06,(ruido(1.9,500,2600)*1.2+g*.11)*np.minimum(1,t/.15)*np.clip((1.9-t)/.9,0,1),1.0)])+.35*palmas(2.0,120)
def aplaude(): return junta(1.5,[(i*.25,ruido(.07,600,4200)*np.exp(-T(.07)*60),1.3) for i in range(6)])
def acople(): t=T(.95); return np.sin(2*np.pi*np.cumsum(1900+260*np.minimum(1,t/.5)+12*np.sin(2*np.pi*9*t))/SR)*np.minimum(1,t/.12)*np.clip((.95-t)/.35,0,1)*.8
def clac(): return junta(.5,[(0,madera(),1.1),(.13,metal(1500,.2,24),.7),(.20,metal(1700,.2,24),.6)])
def silbato(): t=T(1.25); v=sum(np.sin(2*np.pi*f*t*(1+.004*np.sin(2*np.pi*6*t))) for f in(587,740,880)); e=np.minimum(1,t/.05)*np.clip((1.25-t)/.3,0,1); return junta(2.6,[(0,(v*.4+ruido(1.25,1200,6000)*.35)*e,1.0)]+[(1.2+i*.28,ruido(.20,200,2400)*np.exp(-T(.20)*14),.9-.1*i) for i in range(5)])
def corre(): return junta(1.5,[(i*.13,ruido(.09,150,1500)*np.exp(-T(.09)*36)+np.sin(2*np.pi*95*T(.09))*np.exp(-T(.09)*40),1.2) for i in range(11)])
def campana(): return junta(2.6,[(0,metal(311,2.5,2.0),1.0),(0,metal(312.5,2.5,2.0),.6)])
def pagina(): t=T(.42); return junta(.7,[(0,ruido(.42,1500,9000)*(np.sin(np.pi*t/.42)**1.4)*(.6+.4*np.sin(2*np.pi*31*t)),1.1),(.36,ruido(.10,500,3500)*np.exp(-T(.10)*40),1.0)])
def despierta(): return junta(1.4,[(0,timbre(1047),.7),(.10,timbre(1319),.7),(.20,timbre(1568),.8),(.30,brillo(),.7)])
def fiesta(): t=T(2.2); return gol()[:0].sum()+junta(2.3,[(0,gol(),.9),(.1,palmas(2.1,170,.9),.9)])
def ritmo():
    b=1/2.1; r=np.random.default_rng(2); L=[]
    bombo=lambda:np.sin(2*np.pi*np.cumsum(46+120*np.exp(-T(.28)*34))/SR)*np.exp(-T(.28)*11)*1.5
    caja=lambda:ruido(.16,900,7000)*np.exp(-T(.16)*26)+np.sin(2*np.pi*190*T(.16))*np.exp(-T(.16)*30)*.7
    plato=lambda:ruido(.05,6000,14000)*np.exp(-T(.05)*80)
    bajo=lambda f,d:np.tanh(2*sum(np.sin(2*np.pi*f*k*T(d))/k for k in(1,2,3,4,5)))*np.exp(-T(d)*5)*np.minimum(1,T(d)/.004)
    for i in range(6): L+=[(i*b,bombo(),1.0),(i*b+b/2,plato(),.8),(i*b+b/4,plato(),.4),(i*b+3*b/4,plato(),.4)]+([(i*b,caja(),.9)] if i%2 else [])
    for i,f in enumerate((110,110,131,110,147,131,110,98,110,110,165)): L.append((i*b/2,bajo(f,.2),.55))
    for i,f in enumerate((880,1047,1319,1047,1175,1319,1568,1319)): L.append((b+i*b/4*(1.0),pit(f,.10,18),.45))
    x=junta(3.0,L); n=int(SR*2.62); x=x[:n]*np.clip((n-np.arange(n))/(SR*.10),0,1); return x
EFECTOS=dict(baja_n=(cuenta,-5),pita=(pita,-5),cero=(cero,-5),tres=(tres,-4),pop=(pop,-2),golpe=(golpazo,0),brilla=(brilla,-7),rien=(rien,-4),tierno=(tierno,-8),gol=(gol,-3),aplaude=(aplaude,-2),acople=(acople,-9),clac=(clac,-3),silbato=(silbato,-5),corre=(corre,-2),campana=(campana,-5),pagina=(pagina,-3),despierta=(despierta,-6),ronca=(ronca,-2),fiesta=(fiesta,-4),ritmo=(ritmo,2),prende=(prende,-6),suelta=(suelta,-8),baja=(baja,-10),tiza=(tizas,-6))
def suenan(M): # lo que se nombra
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; Q=[]
    for x in sorted(x for x in ev if x[0]<i('s1')-.2 and x[1] not in('suelta','prende','baja','tiza')):
        if any(y[1]==x[1] and x[0]-y[0]<.35 for y in Q): continue
        Q.append(x)
    Q+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    Q+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='ritmo' and x[0]>=i('s5')][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(Q)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.6,a1:3 1.8,a2 1.8,a2:5 2.2,a2:10 1.0,a2:15 2.6,a3 1.8,a3:6 2.0,a4 1.8,a4:7 2.4,a5 1.8,a5:7 2.4,b1 1.8,b1:6 2.6,b1:13 1.2,b2 1.0,b2:6 2.4,b3 1.8,b3:7 1.2,b4 .8,c1 1.6,c1:6 2.6,c1:11 1.2,c2 1.2,c2:9 .7,c3 1.2,c3:9 .5,c3:16 .9,c4 1.6,c4:3 2.8,c4:16 .6,d1 1.4,d1:6 2.0,d1:11 2.9,d2 1.4,d2:6 .7,d3 .5,d3:6 1.4,e1 1.8,e1:8 1.4,e2 1.0,e3 .8,f1 1.6,f1:11 1.8,f1:14 1.0,f2 1.0,f2:15 2.2,f3 1.2,f3:4 1.0,f3:8 2.0,f4 1.0,f4:6 1.0,f4:12 2.0,g1 1.0,g1:5 2.0,g2 1.2,g2:5 2.2,g3 1.8,g3:6 2.2,g4 1.6,g4:11 1.8,g4:16 2.2,g5 2.4,g5:16 1.6,h1 1.0,h1:7 2.4,h2 2.0,h2:6 1.8,h3 2.4,h3:5 3,h4 1.6,h4:13 1.4,k1 1.2,k1:7 2.0'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.2),(i('s5',9),1.6),(i('s5',14),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('a2',14),('c3',15),('d2',5),('d2',12),('h1',6))]
    return [(0,2.6)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03),(f('s5',13)+.02,i('s5',14)-.05)]
