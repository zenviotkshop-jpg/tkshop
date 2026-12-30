# Los sonidos de «El Pescador»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(19)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def corre(): t=T(1.5); e=np.sin(np.pi*(t/1.5)**.75)**1.4; return junta(1.6,[(0,ruido(1.5,180,3200)*e*(1+.45*np.sin(2*np.pi*13*t)),1.1),(0,ruido(1.5,3000,9000)*e*.35,1),(0,np.sin(2*np.pi*np.cumsum(150-60*t/1.5)/SR)*e*.5,1)]) # pasa ardiendo
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def magia(): return junta(1.8,[(i*.09,timbre(f),.42) for i,f in enumerate((523,659,784,1047,1319,1568,2093))]+[(0,brillo(),.5)])
def clavo(): return junta(.35,[(0,metal(1250,.30,16),1.0),(0,madera(),1.4),(0,golpe()[:int(SR*.25)],.8)])
def tiron(): t=T(.75); f=420+2600*(t/.75)**.55; return junta(1.0,[(0,metal(1650,.25,22),.8),(0,ruido(.75,500,7000)*np.exp(-t*5.5)*np.minimum(1,t/.01),1.2),(.02,np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t*4.2)*np.minimum(1,t/.02),.8)]) # el sedal que se lleva a alguien
def tironazo(): t=T(1.6); return junta(2.2,[(0,golpe(),1.4),(0,tiron(),1.2),(0,ruido(1.6,90,2600)*np.exp(-t*2.4),1.5)])
def baja(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(1500-900*(t/1.0)**.7+18*np.sin(2*np.pi*7*t))/SR)*np.sin(np.pi*t)**.8*.7+ruido(1.0,2500,8000)*np.sin(np.pi*t)*.12
def gong(): t=T(2.4); return sum(np.sin(2*np.pi*f*t+.6*np.sin(2*np.pi*f*1.41*t)*np.exp(-t*3))*np.exp(-t*k)*a for f,k,a in((98,1.1,1),(147,1.5,.7),(233,2.2,.5),(349,3,.3),(523,4,.2)))*np.minimum(1,t/.006)*.7
def gritos(): return junta(1.0,[(s,garganta([f,f*1.25,f*1.1],[A_,A_,A_],.8,.15,.2)*np.sin(np.pi*T(.8)/.8)**.5,.5) for s,f in((0,430),(.04,300),(.07,560),(.02,210))])
def palma(): return junta(.4,[(0,ruido(.09,700,5200)*np.exp(-T(.09)*52),1.6),(0,madera(),.8)])
def tensa(): t=T(.8); return (np.sin(2*np.pi*np.cumsum(150+330*(t/.8)**1.4)/SR)+.5*np.sin(2*np.pi*np.cumsum(302+660*(t/.8)**1.4)/SR))*(.6+.4*np.sin(2*np.pi*34*t))*np.minimum(1,t/.04)*np.minimum(1,(.8-t)/.08)*.8
def viento(): t=T(1.8); return ruido(1.8,250,2600)*np.sin(np.pi*(t/1.8)**.7)**1.3*1.2
def chof(k=1.0): t=T(1.1); return junta(1.3,[(0,ruido(1.1,220,5200)*np.exp(-t*4.2)*np.minimum(1,t/.012),1.5*k),(0,golpe(),.7*k),(.16,plop(),.5),(.29,plop(),.35)])
def chofon(): t=T(2.2); return junta(2.6,[(0,golpe(),1.6),(0,ruido(2.2,60,3600)*np.exp(-t*1.9)*np.minimum(1,t/.02),2.0),(.5,chof(),.5),(.9,chof(),.35)])
def metalico(): return junta(.8,[(0,metal(1480,.6,7),.9),(.09,metal(1980,.6,8),.6)])
def rasga(): t=T(.6); return ruido(.6,900,8500)*(.55+.45*np.sign(np.sin(2*np.pi*(38+30*t)*t)))*np.exp(-t*3)*1.3
def cruje(): t=T(1.5); e=np.interp(t,np.arange(0,1.55,.05),rng.uniform(.1,1,31)); return (np.tanh(3*np.sin(2*np.pi*np.cumsum(88+46*e)/SR))*e*.8+ruido(1.5,150,1800)*e*.9)*np.sin(np.pi*t/1.5)**.5
def ruge(): t=T(1.3); f=78+16*np.sin(2*np.pi*3.1*t)-22*t; b=np.tanh(3*np.sin(2*np.pi*np.cumsum(f)/SR+1.5*np.sin(2*np.pi*31*t))); return (b*.8+ruido(1.3,120,1500)*1.2*(.6+.4*np.sin(2*np.pi*27*t)))*np.minimum(1,t/.05)*np.exp(-t*1.6)
def triste(): return junta(1.3,[(0,trompeta(58,.30),1),(.32,trompeta(57,.30),1),(.64,trompeta(53,.60),1)])
def llora(): return junta(1.5,[(s,garganta([170,235,190,140],[A_,A_,O_,M_],.55,.25,.18)*np.sin(np.pi*T(.55)/.55),g) for s,g in((0,1),(.55,.8))])
EFECTOS=dict(tiron=(tiron,-3),tironazo=(tironazo,0),baja=(baja,-8),gong=(gong,-4),gritos=(gritos,-5),palma=(palma,-3),tensa=(tensa,-5),viento=(viento,-7),golpe=(golpe,-2),chof=(chof,-3),chofon=(chofon,0),madera=(madera,-3),plop=(plop,-3),metal=(metalico,-5),rasga=(rasga,-6),cruje=(cruje,-2),ruge=(ruge,-3),triste=(triste,-6),llora=(llora,-5),clavo=(clavo,-4),magia=(magia,-9),suelta=(suelta,-8),prende=(prende,-7),tiza=(tizas,-6))
def suenan(M): # lo que pesca, lo que cae al agua y poco mas
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.35
    donde=dict(tiron=('a1','a4','a6','b2','b3','c4','g3'),baja=('a3','b2','c2','g1'),gong=('a4','d1','e5','h2'),gritos=('a5',),palma=('c1','g3'),tensa=('c3','h1'),viento=('d1',),chof=('d2','f1','h1'),madera=('e4',),plop=('e3',),metal=('f1',),rasga=('f3',),cruje=('h1',),ruge=('h2',),tironazo=('h3',),chofon=('i2',),triste=('i2',),llora=('i3',))
    L=[x for x in ev if x[0]<i('s1')-.2 and any(dentro(x[0],l) for l in donde.get(x[1],()))]; Q=[]
    for x in sorted(L):
        if any(y[1]==x[1] and x[0]-y[0]<1.0 for y in Q): continue
        if x[1]=='viento' and any(y[1]=='viento' for y in Q): continue
        Q.append(x)
    L=Q
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='clavo' and x[0]>=i('s5')]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.6,a1:3 2.0,a2 1.0,a2:8 1.6,a3 1.8,a4 1.2,a5 1.8,a6 1.4,b1 1.8,b2 1.0,b2:13 .8,b3 .5,c1 1.2,c2 .8,c2:9 .6,c3 2.4,c3:4 1.0,c4 3,d1 2.0,d1:9 2.6,d1:16 3,d2 1.8,d2:7 1.2,d2:13 2.2,d3 1.2,d3:5 .9,e1 1.6,e1:13 1.2,e2 2.2,e2:2 .8,e3 1.2,e4 1.0,e5 .8,e5:15 1.4,f1 1.8,f1:9 .9,f2 1.4,f2:10 1.0,f2:17 1.8,f3 2.4,g1 .6,g1:18 .9,g2 .5,g3 .6,g3:6 1.2,g4 2.4,g4:10 3,h1 2.2,h1:5 3,h2 2.6,h2:10 1.2,i1 2.2,i1:7 1.0,i2 .8,i2:7 .7,i3 1.8,i3:10 1.0,k1 1.0,k1:2 1.6'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.2),(i('s5',5),1.8),(i('s5',16),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('a2',10),('a4',8),('b3',5),('c1',18),('c3',3),('e3',7),('e4',5),('e5',14),('g3',5),('h2',9),('h3',0),('i2',13),('k1',1))]+[(f(a)+.03,i(b)-.03) for a,b in(('a4','a5'),('b3','c1'),('e2','e3'),('g1','g2'),('g2','g3'),('h2','h3'),('i2','i3'),('k1','s1'))]
    return [(0,2.6)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
