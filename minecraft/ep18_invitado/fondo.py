# Los sonidos de «El Invitado»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(18)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def latido(): return junta(.9,[(0,golpe(),1.3),(.26,golpe(),1.0)])
def corre(): t=T(1.5); e=np.sin(np.pi*(t/1.5)**.75)**1.4; return junta(1.6,[(0,ruido(1.5,180,3200)*e*(1+.45*np.sin(2*np.pi*13*t)),1.1),(0,ruido(1.5,3000,9000)*e*.35,1),(0,np.sin(2*np.pi*np.cumsum(150-60*t/1.5)/SR)*e*.5,1)]) # pasa ardiendo
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def magia(): return junta(1.8,[(i*.09,timbre(f),.42) for i,f in enumerate((523,659,784,1047,1319,1568,2093))]+[(0,brillo(),.5)])
def grillo(): return junta(2.0,[(s+i*.045,np.sin(2*np.pi*4300*T(.03))*np.sin(np.pi*T(.03)/.03),.8) for s in(0,.62,1.24) for i in range(5)])
def puf(): t=T(.7); return junta(1.0,[(0,ruido(.7,250,5200)*np.exp(-t*6.5)*np.minimum(1,t/.012)*1.5,1),(.03,plop(),.6),(.10,timbre(1568),.30),(.16,timbre(2093),.25)])
def nam(): return junta(1.2,[(0,madera(),1.6),(0,golpe(),1.2),(.0,ruido(.10,900,6500)*np.exp(-T(.10)*38),1.4),(.30,np.sin(2*np.pi*np.cumsum(260-150*(T(.30)/.30))/SR)*np.sin(np.pi*T(.30)/.30)**.7,1.1),(.55,madera(),.6)]) # mordisco y trago
def ruge(): t=T(1.3); f=78+16*np.sin(2*np.pi*3.1*t)-22*t; b=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR+1.5*np.sin(2*np.pi*31*t))); return (b*.8+ruido(1.3,120,1500)*1.2*(.6+.4*np.sin(2*np.pi*27*t)))*np.minimum(1,t/.05)*np.exp(-t*1.6)
def toctoc(): return junta(.30,[(0,madera(),1.4),(0,golpe()[:int(SR*.25)],1.1),(0,ruido(.05,500,3000)*np.exp(-T(.05)*70),1)])
def ronca(): t=T(1.9); e=np.sin(np.pi*np.clip(t/.95,0,1))**.8*(t<.95)+.7*np.sin(np.pi*np.clip((t-1.05)/.8,0,1))**.8; return (ruido(1.9,90,900)*(.5+.5*np.sign(np.sin(2*np.pi*34*t)))*1.4+np.tanh(2*np.sin(2*np.pi*62*t))*.4)*e
def boton(): return junta(.6,[(0,plop(),1.3),(.05,metal(2350,.5,9),.8),(.12,metal(2960,.4,11),.5)])
def rayo(): t=T(.7); return ruido(.7,800,11000)*np.exp(-t*7)*(rng.random(len(t))<.35)*2.6+.6*np.sin(2*np.pi*np.cumsum(120*np.exp(-t*4)+40)/SR)*np.exp(-t*5)
def vomito(): t=T(1.0); return (ruido(1.0,200,3400)*(.55+.45*np.sin(2*np.pi*(17+9*t)*t))*1.4+np.tanh(2.5*np.sin(2*np.pi*np.cumsum(150-60*t+25*np.sin(2*np.pi*11*t))/SR))*.45)*np.minimum(1,t/.04)*np.exp(-t*2.6)
def eructo(): t=T(1.9); f=96+34*np.exp(-t*3)+9*np.sin(2*np.pi*7*t); b=np.tanh(3.2*np.sin(2*np.pi*np.cumsum(f)/SR)*(.6+.4*np.sin(2*np.pi*23*t))); return (b*.85+ruido(1.9,250,4200)*1.25*np.minimum(1,t/.15))*np.minimum(1,t/.03)*np.exp(-t*1.1)
def campanada(): t=T(2.2); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*a for f,k,a in((196,1.2,1),(392,1.6,.7),(466,2,.55),(588,2.4,.45),(784,3,.4),(1176,4,.25)))*np.minimum(1,t/.004)*.6
def campana(): return junta(1.4,[(0,metal(520,1.3,3.5),.9),(.02,metal(780,1.1,4.5),.6),(0,ruido(.9,300,2600)*np.sin(np.pi*T(.9)/.9),.5)])
def temblor(): t=T(1.8); return (ruido(1.8,40,420)*2.2+np.sin(2*np.pi*44*t)*.6)*(.7+.3*np.sin(2*np.pi*9*t))*np.sin(np.pi*t/1.8)**.5
def glup(): t=T(.45); return junta(.8,[(0,np.sin(2*np.pi*np.cumsum(170+240*(t/.45)**2)/SR)*np.sin(np.pi*t/.45),1.2),(.42,plop(),.8)])
def encoge(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(260+1500*(t/1.0)**1.6+30*np.sin(2*np.pi*13*t))/SR)*np.sin(np.pi*t)**.5*.7
def burbuja(): return junta(1.1,[(q,plop()[:int(SR*.18)],g) for q,g in((0,.9),(.17,.6),(.31,1),(.52,.7),(.70,.9))])
def chirr(): t=T(.45); return ruido(.45,1500,8000)*np.exp(-t*9)*.6+metal(1480,.45,6)*.8
def sal(): return junta(.9,[(i*.13,ruido(.07,3500,12000)*np.exp(-T(.07)*40),1.3) for i in range(6)])
def clavo(): return junta(.35,[(0,metal(1250,.30,16),1.0),(0,madera(),1.4),(0,golpe()[:int(SR*.25)],.8)])
def salta(): return plop()
EFECTOS=dict(golpe=(golpe,-2),ruge=(ruge,-3),puf=(puf,-6),nam=(nam,-3),toctoc=(toctoc,-1),ronca=(ronca,-4),boton=(boton,-3),corre=(corre,-6),rayo=(rayo,-5),plop=(plop,-7),burbuja=(burbuja,-6),vomito=(vomito,1),eructo=(eructo,-1),campanada=(campanada,-3),campana=(campana,-6),temblor=(temblor,-3),glup=(glup,-4),encoge=(encoge,-6),chirr=(chirr,-5),sal=(sal,-7),clavo=(clavo,-3),magia=(magia,-8),grillo=(grillo,-8),suelta=(suelta,-8),prende=(prende,-7),tiza=(tizas,-6))
def suenan(M): # pocos: cada transformacion no suena, solo las que presentan la norma; dos botones, no once
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]
    donde=dict(golpe=('a1','f4','g8'),ruge=('a1','f4'),puf=('a3','b3','e1','j2'),nam=('a4','b4','h1'),toctoc=('b5',),ronca=('b1',),boton=('a5','i2'),corre=('b3','h2'),rayo=('b3',),burbuja=('c1','h1'),vomito=('c2',),eructo=('i1',),campanada=('f3',),campana=('b1',),temblor=('h3',),glup=('h3',),encoge=('i2',),chirr=(),sal=('g7',),grillo=('g5',)); dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in ev if x[0]<i('s1')-.2 and any(dentro(x[0],l) for l in donde.get(x[1],()))]
    rep=('toctoc','campanada','puf','golpe'); Q=[]
    for x in sorted(L):
        if x[1] not in rep and any(y[1]==x[1] and x[0]-y[0]<(.9 if x[1]=='boton' else 2.2) for y in Q): continue
        if x[1]=='golpe' and i('f4')+1.5<x[0]<i('f5'): continue
        Q.append(x)
    L=Q
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='clavo' and x[0]>=i('s5')]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.4,a1:3 2.0,a1:9 2.8,a2 1.2,a3 1.8,a4 2.4,a5 1.4,b1 .8,b1:4 1.2,b1:9 1.8,b2 1.0,b3 1.8,b3:7 2.6,b4 1.0,b5 .6,b6 1.4,b6:9 .8,c1 .8,c1:5 1.6,c2 1.4,c3 2.0,c4 2.4,d1 1.0,d1:10 .7,d2 1.2,d3 1.4,d3:10 .9,e1 1.6,e1:5 2.2,e2 1.6,e3 2.2,e4 2.6,e5 1.0,f1 1.0,f2 .8,f2:5 .6,f3 1.6,f4 3,f5 2.8,f5:4 1.0,g1 1.6,g2 1.2,g2:6 2.0,g3 .8,g4 1.2,g5 .5,g6 1.0,g7 1.2,g7:6 1.8,g8 1.6,g8:5 .8,h1 .6,h1:9 1.2,h2 1.4,h3 1.8,h3:5 2.4,h3:11 2.6,i1 3,i2 2.6,i2:9 1.6,j1 1.6,j2 1.0,j2:8 1.4,k1 1.0,k1:5 1.8'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',9),2.4),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('a3',4),('b3',9),('b5',10),('g3',4),('g5',2),('g8',8),('h1',3),('h3',4),('j2',10),('k1',6))]+[(f(a)+.03,i(b)-.03) for a,b in(('a4','a5'),('b4','b5'),('e5','f1'),('g4','g5'),('g5','g6'),('h3','i1'),('i2','j1'),('k1','s1'))]
    return [(0,2.4)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
