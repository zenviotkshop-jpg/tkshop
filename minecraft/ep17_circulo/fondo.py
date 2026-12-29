# Los sonidos de «El círculo»: lo que se nombra suena, y nada mas. En cada uno: (funcion, dB respecto a la voz)
from sonido import *
rng=np.random.default_rng(17)
def metal(f,d,k,g=1): t=T(d); return sum(np.sin(2*np.pi*f*q*t)*np.exp(-t*k*(1+.4*i))*a for i,(q,a) in enumerate(((1,1),(1.51,.6),(2.27,.5),(3.1,.3))))*np.minimum(1,t/.002)*g
def plop(): t=T(.22); return np.sin(2*np.pi*np.cumsum(380+1500*(t/.22)**2)/SR)*np.exp(-t*9)*np.minimum(1,t/.003)*1.2
def tizas(): return junta(1.0,[(i*.13,rasca()[:int(SR*.12)],.9) for i in range(6)])
def prende(): return junta(1.0,[(0,ruido(.30,900,6500)*np.exp(-T(.30)*14),1.1),(.06,timbre(1318),.6),(.12,timbre(1976),.5)])
def suelta(): t=T(1.1); return ruido(1.1,300,2600)*np.sin(np.pi*(t/1.1)**.7)**1.6+.25*brillo()[:len(t)]
def clin(): return junta(.6,[(0,metal(2350,.5,9),.8),(.05,metal(3130,.4,11),.6),(0,golpe()[:int(SR*.3)],.5)])
def madera(): t=T(.16); return np.sin(2*np.pi*210*t)*np.exp(-t*30)+ruido(.16,200,1800)*np.exp(-t*45)*.8
def gota(): t=T(.45); return junta(.6,[(0,np.sin(2*np.pi*np.cumsum(900+500*np.exp(-t*30))/SR)*np.exp(-t*9)*.7,1),(.01,timbre(1568),.4)])
def puerta(): return junta(1.0,[(0,madera(),1.0),(0,golpe(),.9),(.10,clac(),.6),(.12,crujido(.5)[:int(SR*.5)],.4)])
def crac(): return junta(.6,[(0,ruido(.05,1200,9000)*np.exp(-T(.05)*60),1.8),(0,madera(),1.4),(.035,ruido(.08,900,7000)*np.exp(-T(.08)*50),1.3),(.03,madera(),1.0),(.10,ruido(.10,700,8000)*np.exp(-T(.10)*32),1.5),(.11,madera(),1.1),(.19,ruido(.12,900,6000)*np.exp(-T(.12)*28),.9)])
def beee(): t=T(.8); f=330+14*np.sin(2*np.pi*7.5*t); x=sum(np.sin(2*np.pi*np.cumsum(f*k)/SR)*a for k,a in((1,1),(2,.8),(3,.6),(4,.35),(5,.2))); return x*(.65+.35*np.sin(2*np.pi*7.5*t))*np.minimum(1,t/.04)*np.minimum(1,(.8-t)/.15)*.45
def grillo(): return junta(2.0,[(s+i*.045,np.sin(2*np.pi*4300*T(.03))*np.sin(np.pi*T(.03)/.03),.8) for s in(0,.62,1.24) for i in range(5)])
def latido(): return junta(.9,[(0,golpe(),1.3),(.26,golpe(),1.0)])
def corre(): t=T(1.5); e=np.sin(np.pi*(t/1.5)**.75)**1.4; return junta(1.6,[(0,ruido(1.5,180,3200)*e*(1+.45*np.sin(2*np.pi*13*t)),1.1),(0,ruido(1.5,3000,9000)*e*.35,1),(0,np.sin(2*np.pi*np.cumsum(150-60*t/1.5)/SR)*e*.5,1)]) # pasa ardiendo
def cierra(): return junta(1.2,[(i*.045,timbre(f),.5) for i,f in enumerate((659,880,1175,1568))]+[(.18,golpe(),.9),(.18,ruido(.45,1500,8000)*np.exp(-T(.45)*9),.45)]) # la vuelta se cierra
def apaga(): t=T(.8); return np.sin(2*np.pi*np.cumsum(900*np.exp(-t*2.8)+90)/SR)*np.exp(-t*3.2)*.7+ruido(.8,1200,7000)*np.exp(-t*6)*.8
def congela(): return junta(1.0,[(0,clac(),.8),(0,metal(1760,.9,5),.55),(.03,metal(2637,.8,6),.45),(.02,ruido(.25,3500,11000)*np.exp(-T(.25)*16),.8)])
def frena(): t=T(.8); f=1500-500*(t/.8)+60*np.sin(2*np.pi*31*t); return np.tanh(2*np.sin(2*np.pi*np.cumsum(f)/SR))*np.exp(-t*3)*np.minimum(1,t/.02)*.35+ruido(.8,700,5200)*np.exp(-t*3.2)*1.1
def recorre(): t=T(2.2); return np.sin(np.pi*(t/2.2)**.8)**1.2*(ruido(2.2,900,5200)*.7+sum(np.sin(2*np.pi*np.cumsum(f*(1+.5*t/2.2))/SR+i) for i,f in enumerate((330,495,660)))*.16)
def onda(): t=T(1.6); return junta(1.7,[(0,ruido(1.6,50,500)*np.exp(-t*2.6)*np.minimum(1,t/.03)*2.0,1),(0,golpe(),1),(.05,ruido(1.4,1500,7000)*np.sin(np.pi*(T(1.4)/1.4)**.5)*.35,1)])
def borra(): return junta(1.5,[(i*.21,rasca()[:int(SR*.19)],1) for i in range(6)])
def tictac(): return junta(1.7,[(i*.13,madera()[:int(SR*.1)]*(1 if i%2 else .7),1) for i in range(12)])
def error(): t=T(.16); q=lambda f: np.sign(np.sin(2*np.pi*f*t))*np.sin(np.pi*t/.16)**.4*.4; return junta(.5,[(0,q(196),1),(.18,q(147),1)])
def aplauso():
    n=3.4; t=T(n); x=ruido(n,700,2600)*(.7+.3*np.sin(2*np.pi*1.7*t))*.55; x+=sum(np.sin(2*np.pi*np.cumsum(f*(1+.05*np.sin(2*np.pi*(4+i)*t+i))+30*np.sin(2*np.pi*.6*t+i))/SR) for i,f in enumerate((420,530,610,700,840)))*.07
    for s in rng.random(150)*(n-.06): i=int(s*SR); c=ruido(.03,900,6500)*np.exp(-T(.03)*120); x[i:i+len(c)]+=c*(.5+rng.random())*.9
    return x*np.minimum(1,t/.15)*np.minimum(1,(n-t)/.5)
def bajon(): t=T(2.0); return np.sin(2*np.pi*np.cumsum(120*np.exp(-t*1.1)+34)/SR)*np.exp(-t*1.6)*1.3+ruido(2.0,60,400)*np.exp(-t*2.4)*.8
def magia(): return junta(1.8,[(i*.09,timbre(f),.42) for i,f in enumerate((523,659,784,1047,1319,1568,2093))]+[(0,brillo(),.5)])
def tac(): return junta(.3,[(0,madera(),1.1),(0,clac()[:int(SR*.2)],.6)])
def zumba(): t=T(.8); return np.tanh(2.5*np.sin(2*np.pi*98*t)*(.5+.5*np.sign(np.sin(2*np.pi*23*t))))*np.exp(-t*2.5)*.5+ruido(.8,2500,9000)*(rng.random(len(t))<.02)*2*np.exp(-t*2)
EFECTOS=dict(suelta=(suelta,-8),fuego=(corre,-6),corre=(corre,-4),cierra=(cierra,-5),apaga=(apaga,-5),congela=(congela,-5),frena=(frena,-3),recorre=(recorre,-6),onda=(onda,-5),borra=(borra,-4),reloj=(tictac,-6),beee=(beee,-4),error=(error,-9),tac=(tac,-5),chirria=(tac,-9),tiza=(tizas,-6),clin=(clin,-8),zumba=(zumba,-8),latido=(latido,-4),plop=(plop,-8),gota=(gota,-7),aplauso=(aplauso,-9),bajon=(bajon,-3),magia=(magia,-6),puerta=(puerta,-1),crac=(crac,1),golpe=(golpe,-3),grillo=(grillo,-9),prende=(prende,-7),enciende=(prende,-9))
def suenan(M):
    i=M.ini; ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]
    donde=dict(suelta=('i2',),fuego=('a1',),corre=('a3','c1','d1','e1','g2'),cierra=('a1','a2','d1','d4','i2'),apaga=('c2','e4','j4'),congela=('d3','i3'),frena=('g2',),recorre=('i4',),onda=('d4','e3','i4'),borra=('e4','l1'),reloj=('e2',),beee=('e3',),error=('f1',),tac=('f2','l2'),chirria=(),tiza=('f3','h1','h2'),clin=('f3',),zumba=(),latido=('j3',),plop=('g4',),gota=('i3',),aplauso=('j1',),bajon=('j4',),magia=('l1',),puerta=('l3',),crac=('l3',),golpe=('j3',),enciende=(),grillo=(),prende=()); dentro=lambda t,l:i(l)-.25<=t<=M.fin(l)+.3
    L=[x for x in ev if x[0]<i('s1')-.2 and any(dentro(x[0],l) for l in donde[x[1]])]
    L=[x for k,x in enumerate(L) if not any(y[1]==x[1] and x[1]!='tac' and 0<=x[0]-y[0]<2.2 for y in L[:k])]
    fijo=('cierra','beee','apaga','congela','frena','golpe','bajon','puerta','crac','tac','onda','error','aplauso','magia'); Q=[]
    for x in sorted(L): Q+=[x] if x[1] in fijo or not Q or x[0]-Q[-1][0]>1.0 else []
    L=Q
    L+=[x for x in ev if x[1]=='suelta' and x[0]>=i('s4')][:1] or [(i('s4'),'suelta',1)]
    L+=[x for x in ev if x[1]=='prende' and x[0]>=i('s4')-.2][:1]+[x for x in ev if x[1]=='tiza' and x[0]>=i('s5')][:1]; return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios
    i,f=M.ini,M.fin
    C='a1 2.0,a1:3 2.6,a2 2.0,a3 2.4,b1 1.2,b1:9 .8,c1 1.4,c1:2 2.6,c2 2.2,c3 2.4,d1 1.6,d1:11 2.4,d2 2.0,d3 1.0,d4 1.8,e1 1.8,e1:7 2.4,e2 1.2,e3 1.8,e4 1.2,e4:14 .9,f1 1.4,f2 .6,f3 1.2,f4 .8,f4:9 1.8,g1 1.6,g2 2.6,g2:8 1.6,g3 1.2,g4 .7,h1 1.2,h1:9 1.6,h2 1.0,h3 1.8,h3:13 1.2,h4 .5,i1 .7,i2 2.6,i2:6 3,i3 2.2,i3:9 1.4,i4 2.4,i4:8 3,j1 2.6,j1:4 1.6,j2 .9,j3 .6,j4 1.8,j4:6 2.4,k1 .5,k2 .8,l1 1.0,l1:7 2.2,l2 .8,l2:3 1.6,l3 1.4,l4 2.0'
    L=[]
    for q in C.split(','): k,c=q.split(' '); l,_,n=k.partition(':'); L.append((i(l,int(n or 0)),float(c)))
    L+=[(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',9),2.4),(M.D,3)]
    S=[(f(l,n)+.03,i(l,n+1)-.03) for l,n in(('b1',8),('g2',7),('g4',2),('i2',10),('i3',6),('i3',8),('j3',5),('j4',5),('j4',11),('k1',5),('k1',7),('l1',6),('l2',1),('l2',2))]+[(f(a)+.03,i(b)-.03) for a,b in(('d3','d4'),('g4','h1'),('h4','i1'),('i1','i2'),('j3','j4'),('j4','k1'),('l4','s1'))]
    return [(0,2.0)]+sorted(L),[(a,b) for a,b in S if b-a>.05]+[(f('s3')+.04,i('s4')-.03)]
