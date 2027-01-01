# Los sonidos de «El pueblo de los secretos»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(22)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def baja(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(1500-900*(t/1.0)**.7+18*np.sin(2*np.pi*7*t))/SR)*np.sin(np.pi*t)**.8*.7+ruido(1.0,2500,8000)*np.sin(np.pi*t)*.12
def cruje(): t=T(1.5); e=np.interp(t,np.arange(0,1.55,.05),rng.uniform(.1,1,31)); return (np.tanh(3*np.sin(2*np.pi*np.cumsum(88+46*e)/SR))*e*.8+ruido(1.5,150,1800)*e*.9)*np.sin(np.pi*t/1.5)**.5
def golpazo(): return junta(1.3,[(0,golpe(),1.4),(0,madera(),1.6),(0,ruido(.5,250,3800)*np.exp(-T(.5)*11),1.5),(.10,madera(),.7)])
def tierno(): return junta(1.6,[(i*.14,timbre(q),.6) for i,q in enumerate((523,659,784,1047))])
def crece(): t=T(.85); f=np.interp(t,[0,.6,.85],[300,1150,1400])*(1+.03*np.sin(2*np.pi*13*t)); return junta(1.0,[(0,np.sin(2*np.pi*np.cumsum(f)/SR)*np.sin(np.pi*t/.85)**.6,.8),(0,ruido(.85,1800,7000)*np.sin(np.pi*t/.85)**1.5*(.6+.4*np.sin(2*np.pi*22*t)),.7)])
def cae(): t=T(.42); return junta(1.3,[(0,ruido(.42,500,5200)*(t/.42)**1.6,1.0),(0,np.sin(2*np.pi*np.cumsum(1300-2200*t)/SR)*np.sin(np.pi*t/.42)*.5,.7),(.40,golpe(),1.3),(.40,ruido(.45,200,3000)*np.exp(-T(.45)*9),1.5)])
def barre(): return junta(1.5,[(k*.36,ruido(.30,900,6500)*np.sin(np.pi*T(.30)/.30)**1.4,1-.1*k) for k in range(4)])
def metales(f,d,vib=6.,roto=.0): t=T(d); r=np.random.default_rng(3); q=f*(1+.02*np.sin(2*np.pi*vib*t)+roto*np.interp(t,np.linspace(0,d,14),r.uniform(-1,1,14))); p=np.cumsum(q)/SR; b=sum(np.sin(2*np.pi*p*k)/k**.55 for k in range(1,9)); return np.tanh(1.3*b)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.05)
def trompeta(): return junta(2.1,[(0,metales(466,.34,7,.02),.8),(.38,metales(440,.26,7,.05),.8),(.68,metales(587,.30,9,.09),.8),(1.02,metales(392,1.0,11,.13)*(.7+.3*np.sin(2*np.pi*23*T(1.0))),.9)])
def roncompeta(): return junta(2.4,[(s,metales(f,d,5,.05)*(.45+.55*(np.sin(2*np.pi*24*T(d))>-.2))*np.sin(np.pi*T(d)/d)**.5,g) for s,f,d,g in((0,118,.95,1),(1.15,230,.25,.4),(1.42,112,.95,1))])
def zumba(): t=T(1.9); f=118*(1+.02*np.sin(2*np.pi*3*t)); p=np.cumsum(f)/SR; b=sum(np.sin(2*np.pi*p*k)/k**.6 for k in range(1,14)); c=.75+.25*np.sin(2*np.pi*1.7*t); return (np.tanh(1.2*b)*.7+ruido(1.9,2500,8000)*.16)*c*np.minimum(1,t/.06)*np.minimum(1,(1.9-t)/.2)
def soplo(d,a,b): t=T(d); return ruido(d,a,b)*np.sin(np.pi*t/d)**.7
def susurro(): u=lambda g:[(0,ruido(.03,2500,8000),1.0*g),(.03,soplo(.20,500,1100)+soplo(.20,2200,3000)*.35,1.1*g),(.25,ruido(.02,1200,3000),.7*g),(.27,soplo(.26,800,1500)+soplo(.26,2300,3200)*.5,1.2*g)]; return junta(1.9,[(d+s,x,g) for d,q in((0,1),(.33,.7),(.60,.9),(.95,.7),(1.2,.9)) for s,x,g in u(q)])
def ronquido(f=92,g=1): t=T(.95); p=np.cumsum(f*(1+.10*np.sin(2*np.pi*2*t)))/SR; b=sum(np.sin(2*np.pi*p*k)/k**.5 for k in range(1,10)); a=(.35+.65*np.clip(np.sin(2*np.pi*27*t)*1.4,0,1)); x=(np.tanh(b)*.6+ruido(.95,250,2200)*1.0)*a*np.sin(np.pi*t/.95)**.6; return junta(1.75,[(0,x,g),(1.05,soplo(.6,1400,5000),.35*g)])
def ronca(): return junta(3.2,[(0,ronquido(),1),(1.65,ronquido(86),1)])
def roncan(): return junta(3.4,[(0,ronquido(92),1),(.5,ronquido(130),.6),(.95,ronquido(74),.8),(1.6,ronquido(96),1),(1.9,ronquido(150),.5)])
def pop(): t=T(.10); return junta(1.5,[(0,np.sin(2*np.pi*np.cumsum(420+2600*t*10)/SR)*np.exp(-t*26),1.6),(0,ruido(.05,400,5000)*np.exp(-T(.05)*70),1.0),(.10,brillo(),.9)])
def trofeo(): return junta(1.2,[(0,metal(880,.8,7),1.0),(0,golpe(),.6),(.22,metal(940,.5,10),.7),(.36,metal(900,.4,13),.5)])
EFECTOS=dict(crece=(crece,-5),cae=(cae,0),barre=(barre,-3),trompeta=(trompeta,-6),roncompeta=(roncompeta,-5),golpe=(golpazo,1),zumba=(zumba,-7),puerta=(cruje,-4),metal=(trofeo,-3),susurra=(susurro,-1),ronca=(ronca,-2),roncan=(roncan,-1),pop=(pop,-1),prende=(prende,-6),suelta=(suelta,-8),baja=(baja,-10),tiza=(tizas,-6),tierno=(tierno,-8))
def suenan(M): # lo que se nombra
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; Q=[]
    for x in sorted(x for x in ev if x[0]<i('s1')-.2 and x[1] not in('suelta','prende','baja','tiza')):
        if any(y[1]==x[1] and x[0]-y[0]<.35 for y in Q): continue
        Q.append(x)
    Q+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    Q+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='baja' and x[0]>=i('s5')]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(Q)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.6,a1:3 1.8,a2 1.8,a2:5 2.4,a3 1.8,a3:7 2.6,a4 1.6,a4:9 2.4,a5 2.0,a5:8 2.2,a6 1.4,a7 1.2,a7:13 2.0,b1 1.8,b1:6 2.4,b2 1.6,b3 1.4,b3:7 2.2,b3:17 2.8,b4 1.0,b4:5 2.2,b5 1.2,b5:7 2.4,c1 1.6,c1:5 .7,c1:14 1.4,c2 1.4,c2:10 .7,c3 .9,c3:11 1.2,d1 .7,d1:13 1.0,d2 2.2,d2:7 2.6,d3 1.0,d3:3 2.8,d4 1.8,d4:16 1.4,d5 2.0,d5:8 1.6,e1 1.0,e1:5 1.3,e1:17 1.8,e2 2.2,f1 1.6,f1:3 2.4,f2 .8,f3 .7,f4 1.0,f4:6 3,f5 1.2,f5:5 .7,g1 1.2,g1:7 2.0,g1:12 3,g2 1.0,g2:6 1.2,g3 .6,g3:13 .9,g4 .6,g4:8 1.0,g5 2.2,h1 1.4,h1:8 .8,h2 2.6,h2:7 3,h3 1.6,h3:12 2.4,k1 2.0'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.2),(i('s5',6),2.0),(i('s5',13),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('c1',9),('d3',2),('f3',4),('g1',6),('g4',7))]
    return [(0,2.6)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
