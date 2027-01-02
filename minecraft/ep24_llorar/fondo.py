# Los sonidos de «Prohibido llorar»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
import sonido as so
rng=np.random.default_rng(24)
def metal(f,d,k): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3),(4.2,.2))))*np.minimum(1,t/.002)
def pisada(): return junta(2.0,[(0,golpe(),1.6),(0,np.sin(2*np.pi*np.cumsum(70*np.exp(-T(1.4)*3)+32)/SR)*np.exp(-T(1.4)*2.6),1.3),(0,ruido(.7,120,1800)*np.exp(-T(.7)*8),1.6),(.03,crac(),.7)]+[(.15+i*.08,guija(.7),.5-.05*i) for i in range(8)])
def ding(f=880): return junta(1.1,[(0,metal(f,1.0,4),.9),(.20,metal(f*1.01,.9,4),.8),(.42,metal(f,.7,5),.7)])
def todas(): r=np.random.default_rng(3); return junta(2.6,[(s,metal(f,.8,5),r.uniform(.3,.8)) for s,f in zip(np.sort(r.uniform(0,1.8,26)),r.uniform(620,1500,26))])
def plic(): return junta(.9,[(0,so.gota(),1.5),(.10,ruido(.20,1200,6000)*np.exp(-T(.20)*26),.6),(.16,so.gota(),.7),(.30,so.gota(),.4)])
def luces(): t=T(1.1); return junta(1.3,[(0,golpe()[:int(SR*.5)],.7),(.02,np.sin(2*np.pi*np.cumsum(90+160*(t/1.1)**.5)/SR)*np.sin(np.pi*t/1.1)**.6,.9),(.02,np.sin(2*np.pi*np.cumsum(270+480*(t/1.1)**.5)/SR)*np.sin(np.pi*t/1.1)**.7,.5)])
def muere(): t=T(1.2); return junta(1.5,[(0,np.sin(2*np.pi*np.cumsum(420*np.exp(-t*3)+45)/SR)*np.exp(-t*2.4),1.1),(.0,ruido(1.0,80,600)*np.exp(-T(1.0)*3.5),.9)])
def roca(): t=T(1.1); return junta(1.5,[(0,ruido(1.1,90,1300)*(.55+.45*np.sin(2*np.pi*19*t))*np.sin(np.pi*t/1.1)**.5,1.5),(.75,golpe(),.8)]+[(.1+i*.1,guija(.6),.6) for i in range(8)])
def rin(): return junta(.8,[(i*.055,metal(1900,.25,12),.8) for i in range(9)])
def bebes():
    L=[]
    for s,f in((0,430),(.18,520),(.62,460),(.85,560)): t=T(.5); p=np.cumsum(f*(1+.18*np.sin(np.pi*t/.5)+.02*np.sin(2*np.pi*9*t)))/SR; L.append((s,sum(np.sin(2*np.pi*p*k)/k**.8*(1.8 if 900<f*k<1700 else .7) for k in range(1,9))*np.sin(np.pi*t/.5)**.6,.45))
    return junta(1.5,L)
def solloza(f,n,d=.34):
    L=[]
    for i in range(n): t=T(d); g=f*(1.15-.10*i); p=np.cumsum(g*(1.1-.35*t/d+.03*np.sin(2*np.pi*7*t)))/SR; L.append((i*(d+.06),(sum(np.sin(2*np.pi*p*k)/k**.8*(1.8 if 600<g*k<1300 else .7) for k in range(1,11))+ruido(d,700,3000)*.5)*np.sin(np.pi*t/d)**.6,.6-.06*i))
    return junta(n*(d+.06)+.2,L)
def lloros(): r=np.random.default_rng(6); return junta(2.6,[(s,solloza(f,3),g) for s,f,g in zip(r.uniform(0,.9,9),r.uniform(150,430,9),r.uniform(.5,.9,9))])
def lloron(): return junta(2.0,[(0,solloza(190,4,.36),1.2),(.1,ruido(1.5,1500,6000)*np.sin(np.pi*T(1.5)/1.5)*.5,.6)])
def ja(f,d=.11): t=T(d); p=np.cumsum(f*(1.12-.9*t))/SR; return sum(np.sin(2*np.pi*p*k)/k**.7*(1.7 if abs(f*k-900)<350 else .6) for k in range(1,12))*np.sin(np.pi*t/d)**.7+ruido(d,900,3200)*np.sin(np.pi*t/d)*.5
def risas(): r=np.random.default_rng(5); return junta(1.9,[(s+i*.15+r.uniform(0,.02),ja(f*(1-.02*i)),g) for s,f,g in((0,430,.8),(.07,510,.7),(.25,470,.7),(.34,590,.5)) for i in range(7)])
def vidrio(): r=np.random.default_rng(7); return junta(1.3,[(i*.055,(metal(2300*r.uniform(.9,1.1),.10,40)),(1-i/20)) for i in range(18)]+[(0,ruido(1.0,60,300)*np.exp(-T(1.0)*3),.8)])
def chirria(): t=T(1.5); f=340+260*(t/1.5)+50*np.sin(2*np.pi*3*t); return np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*(np.sin(2*np.pi*23*t)>-.2)*np.sin(np.pi*t/1.5)**.7*.35+ruido(1.5,800,4000)*np.sin(np.pi*t/1.5)*.15
def unas(): return junta(1.4,[(s,rasca(),g) for s,g in((0,1),(.40,1.1),(.80,.9))])
def portones(): return junta(2.0,[(0,ruido(1.3,70,700)*np.sin(np.pi*T(1.3)/1.3)**.6*(.7+.3*np.sin(2*np.pi*11*T(1.3))),1.3),(0,bonk(),.9),(1.15,golpe(),.9),(.5,brillo(),.5)])
def golpea(): return junta(1.5,[(s,bonk(),1) for s in(0,.17,.34,.62,.79,.96)]+[(s,golpe()[:int(SR*.25)],.8) for s in(0,.17,.34,.62,.79,.96)])
def cae_algo(): return junta(1.0,[(0,caer(),1.1),(0,crac(),.9),(.14,caer(),.7)])
def arrulla(): t=T(.42); u=lambda f:np.sin(2*np.pi*np.cumsum(f*(1+.10*np.sin(2*np.pi*24*t)))/SR)*np.sin(np.pi*t/.42)**.8; return junta(1.5,[(0,u(420),.9),(.45,u(480),1),(.90,u(400),.9)])
def hojea(): return junta(1.0,[(i*.13,ruido(.12,900,6000)*np.hanning(int(SR*.12)),1.1) for i in range(6)])
def corta(): return junta(1.1,[(i*.17,tic(.45),1.1) for i in range(6)]+[(i*.17,ruido(.05,500,3000)*np.exp(-T(.05)*70),.8) for i in range(6)])
def tierno(): return junta(1.6,[(i*.14,timbre(q),.6) for i,q in enumerate((523,659,784,1047))])
def abraza(): return junta(1.9,[(0,tela(),1.0),(.10,tierno(),.9),(.05,np.sin(2*np.pi*65*T(.6))*np.exp(-T(.6)*5),.9)])
def descubre(): return junta(2.4,[(0,golpe(),1.0),(.05,colchon((45,52,57,61,64),2.2)*np.exp(-T(2.2)*1.1),1.0),(.10,brillo(),.4)])
def llueve(): return lluvia(2.6)
def hueco(): t=T(1.6); return (np.sin(2*np.pi*55*t)+.6*np.sin(2*np.pi*82*t)+.3*np.sin(2*np.pi*233*t))*np.sin(np.pi*t/1.6)**.8+ruido(1.6,60,400)*np.sin(np.pi*t/1.6)*.5
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def baja(): t=T(1.0); return np.sin(2*np.pi*np.cumsum(1500-900*(t/1.0)**.7+18*np.sin(2*np.pi*7*t))/SR)*np.sin(np.pi*t)**.8*.7+ruido(1.0,2500,8000)*np.sin(np.pi*t)*.12
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def corona(): return junta(1.6,[(0,clac(),.6)]+[(s,trompeta(m,d),.6) for s,m,d in((.02,67,.12),(.16,67,.12),(.30,72,.5),(.30,76,.5),(.30,79,.5))]+[(.34,brillo(),.6)])
def flow():
    b=.25; plato=lambda:ruido(.05,6000,14000)*np.exp(-T(.05)*80); bajo=lambda f,d:np.tanh(2*sum(np.sin(2*np.pi*f*k*T(d))/k for k in(1,2,3,4,5)))*np.exp(-T(d)*5)*np.minimum(1,T(d)/.004)
    L=[(0,clac(),.5)]; 
    for i in range(4): L+=[(i*2*b,bombo(),1.0),(i*2*b+b,tambor(),.8),(i*2*b+b/2,plato(),.6),(i*2*b+3*b/2,plato(),.6)]
    for i,f in enumerate((110,0,110,131,0,147,131,98)):
        if f: L.append((i*b,bajo(f,.22),.6))
    return junta(2.3,L)
EFECTOS=dict(temblor=(pisada,-2),ojos=(luces,-4),paso=(pisada,2),gota=(plic,-1),timbrebici=(rin,-7),golpe=(cae_algo,-2),bebes=(bebes,-7),campana=(ding,-4),portazo=(portazo,1),campanas=(todas,-4),hondo=(hueco,-5),piedra=(roca,-1),apaga=(muere,-2),abrazo=(abraza,-5),tierno=(tierno,-8),risas=(risas,-7),revela=(descubre,-4),rasca=(unas,0),puertas=(portones,-1),paloma=(arrulla,-4),lluvia=(llueve,-9),lloros=(lloros,-6),lloron=(lloron,-5),hojas=(hojea,-3),golpes=(golpea,-2),cuchillo=(corta,-4),cristales=(vidrio,-3),chirria=(chirria,-7),cerrojo=(clac,0),brillo=(brillo,-7),corona=(corona,-5),flow=(flow,-3),prende=(prende,-6),suelta=(suelta,-8),baja=(baja,-10),tiza=(tizas,-6))
def suenan(M): # lo que se nombra
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; Q=[]
    for x in sorted(x for x in ev if x[0]<i('s1')-.2 and x[1] not in('suelta','prende','baja','tiza')):
        if any(y[1]==x[1] and x[0]-y[0]<.35 for y in Q): continue
        Q.append(x)
    Q+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    Q+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]
    for n in('corona','flow','tiza'): Q+=[x for x in ev if x[1]==n and x[0]>=i('s5')][:1]
    return sorted(Q)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.6,a1:3 1.8,a1:8 2.4,a2 1.8,a2:6 2.2,a2:15 1.0,a2:21 2.6,a3 1.6,a3:12 1.2,a4 1.8,a4:10 2.2,a5 1.4,a5:11 1.8,a6 1.6,a6:13 2.6,b1 1.6,b1:8 1.0,b2 .9,b3 1.6,b3:15 1.0,b4 1.2,b4:6 .7,c1 .8,c1:7 1.6,c1:22 2.0,c2 1.0,c3 1.4,c3:7 1.0,c4 .9,d1 .7,d2 1.6,d2:5 2.6,d3 1.2,d3:6 2.0,d3:13 2.9,d4 .8,d4:8 .5,d4:20 1.0,e1 2.2,e1:6 1.8,e2 1.4,e2:12 1.0,e3 1.2,e4 1.6,e4:4 2.9,f1 1.6,f1:10 1.0,f2 1.8,f3 1.0,f3:8 1.6,f3:13 .8,f3:18 2.0,f4 1.2,f4:10 1.0,f4:17 1.8,g1 .7,g2 1.0,g2:11 1.8,g2:17 2.2,g3 2.4,g3:6 3,h1 2.4,h1:5 2.6,h2 2.2,h2:14 2.8,k1 2.0,k1:3 2.4'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.2),(i('s5',7),2.2),(i('s5',20),2.8),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('d1',5),('d1',7),('d3',12),('f3',17),('f4',16),('e2',19))]
    return [(0,2.6)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
