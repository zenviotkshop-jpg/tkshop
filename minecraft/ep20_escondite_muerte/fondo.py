# Los sonidos de «El escondite»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(20)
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
def truena(): t=T(2.4); return junta(2.6,[(0,golpe(),1.5),(0,ruido(2.4,40,900)*np.exp(-t*1.5)*(.6+.4*np.sin(2*np.pi*7*t)),1.7),(0,ruido(.5,800,6000)*np.exp(-T(.5)*9),.6)])
def paso(): return junta(1.0,[(0,golpe(),1.5),(0,ruido(.7,40,500)*np.exp(-T(.7)*6),1.6),(.05,ruido(.35,1500,6000)*np.exp(-T(.35)*12),.35)])
def golpazo(): return junta(1.3,[(0,golpe(),1.4),(0,madera(),1.6),(0,ruido(.5,250,3800)*np.exp(-T(.5)*11),1.5),(.10,madera(),.7)])
def toc(): return junta(.3,[(0,madera(),1.6),(0,golpe()[:int(SR*.22)],.9)])
def chirria(): t=T(1.1); f=420+260*np.sin(2*np.pi*.9*t)+90*np.sin(2*np.pi*5*t); return (np.sin(2*np.pi*np.cumsum(f)/SR)+.6*np.sin(4*np.pi*np.cumsum(f)/SR))*(.45+.55*np.abs(np.sin(2*np.pi*17*t)))*np.sin(np.pi*t/1.1)**.6*.8+ruido(1.1,300,2500)*np.sin(np.pi*t/1.1)*.25
def carcajada(): return junta(2.2,[(k*.27,garganta([120-4*k,96-4*k],[A_,O_],.24,.35,.4)*np.sin(np.pi*T(.24)/.24)**.6,1.25-.08*k) for k in range(7)])
def nevada(): t=T(1.8); return junta(2.0,[(0,ruido(1.8,120,4200)*np.sin(np.pi*(t/1.8)**.6)**1.2,1.5),(.35,golpe(),.8),(.62,golpe(),.6)])
def reloj(): return junta(1.4,[(i*.26,metal(2100+(i%2)*500,.08,55),1.0) for i in range(5)])
def ola(): t=T(2.3); return junta(2.5,[(0,ruido(2.3,90,3200)*np.sin(np.pi*(t/2.3)**.65)**1.1*(1+.3*np.sin(2*np.pi*3*t)),1.7),(.5,chof(),.4)])
def splash(): return chof(1.1)
def ballena(): t=T(1.5); f=230+190*np.sin(np.pi*t/1.5)+14*np.sin(2*np.pi*6*t); return (np.sin(2*np.pi*np.cumsum(f)/SR)+.4*np.sin(4*np.pi*np.cumsum(f)/SR))*np.sin(np.pi*t/1.5)**.7*.9
def campana(): t=T(2.2); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*a for f,k,a in((392,1.4,1),(784,2,.6),(1180,3,.4),(1570,4,.25)))*np.minimum(1,t/.004)*.7
def susto(): return junta(.9,[(s,garganta([f,f*1.6,f*1.2],[A_,A_,A_],.6,.2,.3)*np.sin(np.pi*T(.6)/.6)**.5,.8) for s,f in((0,250),(.02,375))])
def crac(): return junta(1.4,[(0,golpe(),1.5),(0,madera(),1.4),(.30,madera(),1.0),(.44,madera(),.8),(.62,madera(),.6),(.72,madera(),.4)])
def dado(): return junta(.8,[(s,madera(),g) for s,g in((0,.9),(.11,1.1),(.20,.8),(.31,.9),(.40,.6),(.47,.5))])
def pinza(): return junta(.6,[(0,metal(2600,.12,45),1.0),(.10,metal(2600,.12,45),1.0),(.14,garganta([420,620,480],[A_,A_,A_],.4,.1,.2)*np.sin(np.pi*T(.4)/.4)**.5,.9)])
def destapa(): return junta(1.4,[(0,brillo(),.6)]+[(i*.07,timbre(q),.55) for i,q in enumerate((659,784,988,1319))])
def tierno(): return junta(1.6,[(i*.14,timbre(q),.6) for i,q in enumerate((523,659,784,1047))])
def trompetas(): return junta(1.6,[(0,trompeta(67,.16),.8),(.17,trompeta(72,.16),.8),(.34,trompeta(76,.5),.9),(.34,ruido(.5,2000,9000)*np.exp(-T(.5)*8),.4)])
def espachurra(): t=T(.5); return junta(.7,[(0,np.sin(2*np.pi*np.cumsum(700-1000*t)/SR)*np.exp(-t*5),1.0),(0,golpe(),.9)])
def tela(): t=T(.6); return ruido(.6,500,5200)*np.sin(np.pi*(t/.6)**.6)**1.5*1.1
def clic(): return junta(.3,[(0,metal(1700,.12,40),1.2),(0,madera(),.8)])
EFECTOS=dict(truena=(truena,-1),golpe=(golpazo,2),paso=(paso,-1),toc=(toc,0),chirria=(chirria,-6),carcajada=(carcajada,-2),nevada=(nevada,-2),reloj=(reloj,-6),cruje=(cruje,-2),ola=(ola,-1),splash=(splash,-4),ballena=(ballena,-7),campana=(campana,-8),susto=(susto,-2),crac=(crac,0),dado=(dado,-2),pinza=(pinza,-4),destapa=(destapa,-6),tierno=(tierno,-8),fiesta=(trompetas,-7),espachurra=(espachurra,-3),tela=(tela,0),clic=(clic,0),triste=(triste,-9),baja=(baja,-7),puerta=(madera,3),magia=(magia,-9),suelta=(suelta,-8),prende=(prende,-7),tiza=(tizas,-7))
def suenan(M): # lo que se nombra
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; Q=[]; dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.35
    donde=dict(truena=('a1',),paso=('a3','a7'),golpe=('a4','a6','d3','e2'),clic=('a6',),triste=('a4','b2'),espachurra=('b1',),toc=('b3',),chirria=('c1',),carcajada=('c3',),nevada=('c3',),reloj=('c4',),cruje=('d1','d2'),ola=('d4',),ballena=('d4',),campana=('e1','g2'),destapa=('e3',),tela=('f1',),splash=('f2',),pinza=('f2',),tierno=('f3','g4'),susto=('g1',),crac=('g1',),dado=('g3',),puerta=('g3',),fiesta=('g4',))
    for x in sorted(x for x in ev if x[0]<i('s1')-.2 and any(dentro(x[0],l) for l in donde.get(x[1],()))):
        if x[1]!='toc' and any(y[1]==x[1] and x[0]-y[0]<.7 for y in Q): continue
        if x[1]=='paso' and dentro(x[0],'a7') and any(y[1]=='paso' and dentro(y[0],'a7') for y in Q): continue
        Q.append(x)
    Q+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    Q+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='baja' and x[0]>=i('s5')]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(Q)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.6,a1:3 2.0,a2 1.8,a2:4 1.0,a3 2.2,a4 1.6,a4:7 2.4,a4:12 2.0,a5 .8,a6 1.4,a6:12 1.0,a6:30 .5,a7 2.4,b1 1.2,b1:18 1.6,b2 1.8,b2:14 2.2,b3 .5,c1 1.0,c1:9 1.6,c2 .8,c2:16 1.2,c3 2.4,c4 1.4,c4:8 2.6,d1 3,d2 2.6,d2:9 3,d3 1.6,d3:10 2.2,d3:23 2.8,d4 3,d4:17 .9,e1 .8,e1:9 .6,e2 1.0,e2:16 .6,e3 .5,e3:10 1.6,f1 2.0,f1:14 2.6,f2 3,f3 .6,f3:15 1.4,g1 .7,g1:11 2.6,g2 1.8,g2:6 .7,g2:15 2.0,g3 2.4,g3:10 3,g3:14 1.6,g4 2.6,g4:10 1.0,g4:15 .8,k1 1.8'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.2),(i('s5',6),2.0),(i('s5',13),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('a6',33),('c2',25),('e1',8),('e3',9),('f3',10),('g1',9),('g1',13),('g2',5),('g4',9),('g4',21))]
    return [(0,2.6)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
