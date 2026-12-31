# Los sonidos de «El mas tonto del mundo»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(21)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def clavo(): return junta(.35,[(0,metal(1250,.30,16),1.0),(0,madera(),1.4),(0,golpe()[:int(SR*.25)],.8)])
def baja(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(1500-900*(t/1.0)**.7+18*np.sin(2*np.pi*7*t))/SR)*np.sin(np.pi*t)**.8*.7+ruido(1.0,2500,8000)*np.sin(np.pi*t)*.12
def chof(k=1.0): t=T(1.1); return junta(1.3,[(0,ruido(1.1,220,5200)*np.exp(-t*4.2)*np.minimum(1,t/.012),1.5*k),(0,golpe(),.7*k),(.16,plop(),.5),(.29,plop(),.35)])
def cruje(): t=T(1.5); e=np.interp(t,np.arange(0,1.55,.05),rng.uniform(.1,1,31)); return (np.tanh(3*np.sin(2*np.pi*np.cumsum(88+46*e)/SR))*e*.8+ruido(1.5,150,1800)*e*.9)*np.sin(np.pi*t/1.5)**.5
def golpazo(): return junta(1.3,[(0,golpe(),1.4),(0,madera(),1.6),(0,ruido(.5,250,3800)*np.exp(-T(.5)*11),1.5),(.10,madera(),.7)])
def campana(): t=T(2.2); return sum(np.sin(2*np.pi*f*t)*np.exp(-t*k)*a for f,k,a in((392,1.4,1),(784,2,.6),(1180,3,.4),(1570,4,.25)))*np.minimum(1,t/.004)*.7
def tierno(): return junta(1.6,[(i*.14,timbre(q),.6) for i,q in enumerate((523,659,784,1047))])
def espachurra(): t=T(.5); return junta(.7,[(0,np.sin(2*np.pi*np.cumsum(700-1000*t)/SR)*np.exp(-t*5),1.0),(0,golpe(),.9)])
def barrito(): t=T(1.15); f=np.interp(t,[0,.12,.55,.9,1.15],[330,560,690,620,380])*(1+.02*np.sin(2*np.pi*27*t)); p=np.cumsum(f)/SR; b=sum(np.sin(2*np.pi*p*k)/k**.7 for k in(1,2,3,4,5)); return np.tanh(1.5*b*(.75+.25*np.sin(2*np.pi*31*t)))*np.minimum(1,t/.05)*np.minimum(1,(1.15-t)/.25)*.8+ruido(1.15,900,5200)*np.sin(np.pi*t/1.15)*.22
def maulla(): t=T(.75); f=np.interp(t,[0,.18,.45,.75],[520,900,820,430]); p=np.cumsum(f)/SR; return sum(np.sin(2*np.pi*p*k)*a for k,a in((1,1),(2,.7+0*t),(3,.35),(4,.2)))*np.sin(np.pi*(t/.75)**.7)**.8*.7
def mastica(): return junta(1.3,[(s,junta(.3,[(0,ruido(.12,500,6500)*np.exp(-T(.12)*28),1.5),(0,madera(),1.3),(.05,madera(),.7)]),g) for s,g in((0,1),(.34,.9),(.68,1),(1.0,.7))])
def trota(): return junta(1.7,[(s,junta(.5,[(0,golpe(),1.4),(0,ruido(.35,60,900)*np.exp(-T(.35)*11),1.7)]),g) for s,g in((0,.6),(.21,.75),(.42,.9),(.63,1),(.84,1),(1.05,1))])
def llamas():
    t=T(2.4); c=np.zeros(len(t)); r=np.random.default_rng(5)
    for s in r.uniform(0,2.2,46): k=int(s*SR); q=int(.03*SR); c[k:k+q]+=r.uniform(.4,1)*r.standard_normal(q)*np.exp(-np.arange(q)/SR*160)
    return (ruido(2.4,60,1400)*(.7+.3*np.sin(2*np.pi*5*t))*1.5+c*1.3)*np.minimum(1,t/.15)*np.minimum(1,(2.4-t)/.7)
def risilla(): return junta(1.3,[(k*.17,garganta([330+25*(k%2),260],[E_ if 'E_' in globals() else A_,A_],.14,.2,.35)*np.sin(np.pi*T(.14)/.14)**.6,1-.08*k) for k in range(6)])
def bota(): return junta(.8,[(s,junta(.3,[(0,np.sin(2*np.pi*np.cumsum(190+160*np.exp(-T(.2)*30))/SR)*np.exp(-T(.2)*16),1.5),(0,ruido(.06,400,4000)*np.exp(-T(.06)*60),.8)]),g) for s,g in((0,1),(.34,.6),(.56,.35))])
def cascara(): return junta(.9,[(s,junta(.2,[(0,ruido(.08,1500,9000)*np.exp(-T(.08)*50),1.6),(0,metal(2300,.05,60),.5)]),g) for s,g in((0,1),(.12,.7),(.19,.9),(.36,.8),(.41,.5))])
EFECTOS=dict(maulla=(maulla,-4),golpe=(golpazo,2),mastica=(mastica,0),barrita=(barrito,-3),corre=(trota,2),espachurra=(espachurra,-1),campana=(campana,-4),llamas=(llamas,-1),crac=(cascara,1),bota=(bota,1),risilla=(risilla,-3),tierno=(tierno,-8),prende=(prende,-6),suelta=(suelta,-8),baja=(baja,-10),tiza=(tizas,-6))
def suenan(M): # lo que se nombra
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; Q=[]
    for x in sorted(x for x in ev if x[0]<i('s1')-.2 and x[1] not in('suelta','prende','baja','tiza')):
        if any(y[1]==x[1] and x[0]-y[0]<.35 for y in Q): continue
        Q.append(x)
    Q+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    Q+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='baja' and x[0]>=i('s5')]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(Q)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.6,a1:3 1.8,a2 1.8,a3 2.0,a3:9 2.4,a4 1.4,a4:9 2.0,a4:16 1.0,a5 1.8,a5:5 2.6,b1 1.0,b2 1.8,b3 1.4,b3:5 2.4,b4 2.6,b4:12 3,b4:23 1.6,b5 2.4,b5:6 2.8,c1 .8,c1:16 .6,c2 .5,c3 1.6,c3:10 .8,c4 2.8,c4:10 3,c4:16 1.6,d1 1.0,d1:10 .5,d2 .6,d3 1.0,d3:5 2.6,d3:20 3,d4 3,d4:6 1.4,d5 1.0,d5:7 1.6,d5:12 .8,e1 .6,e2 1.2,e2:4 1.8,e3 2.2,e4 .7,e4:10 .4,f1 .5,f2 .6,f2:3 1.2,f3 1.6,f4 2.0,f4:9 1.2,g1 .9,g1:9 2.2,g1:16 3,h1 1.2,h1:13 3,h2 2.4,h3 1.2,k1 1.6,k1:6 2.4'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.2),(i('s5',6),2.0),(i('s5',13),2.6),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('b1',6),('d1',9),('d2',0),('e4',9),('f2',2),('g1',8))]
    return [(0,2.6)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
