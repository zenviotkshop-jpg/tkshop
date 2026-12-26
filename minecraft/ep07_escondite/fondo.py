# «Por mí y por todos» con la musica del canal (scripts/mezcla_fondo.py). Pocos efectos, pero que se oigan: cada golpe de voz sacude el bosque (golpe + pajaros), los «pop», las pisadas del que nadie ve y lo que Tuga nombra (el buzon dice «bee»)
from sonido import *
def trueno_(k=1.0): # una voz que mueve pinos: golpe hondo, un cuerpo que si se oye en un movil y las ramas detras
    t=T(1.1); c=sum(g*np.sin(2*np.pi*f*t*(1-.10*np.minimum(1,t*4)))*np.exp(-t*q) for f,g,q in((96,1,5),(188,.9,7),(301,.7,10),(470,.4,15)))*np.minimum(1,t/.004)
    h=ruido(1.1,900,5200)*np.minimum(1,np.maximum(0,t-.05)*9)*np.exp(-np.maximum(0,t-.16)*4.4)*(.55+.45*np.sin(2*np.pi*17*t+2*np.sin(2*np.pi*5*t))); return c*k+h*.42
def alas_(): # una bandada que sale de golpe: muchos aleteos, cada vez mas lejos
    d=1.5; n=int(SR*d); x=np.zeros(n)
    for i in range(16):
        f=rng.uniform(10,15); t=T(d); s=rng.uniform(0,.22); x+=(ruido(d,700,rng.uniform(2600,5200))*np.maximum(0,np.sin(2*np.pi*f*t+rng.uniform(0,6)))**3*np.minimum(1,np.maximum(0,t-s)*12)*np.exp(-np.maximum(0,t-s)*2.6))[:n]
    return x
def paso_(): # algo de quince metros que corre descalzo por la hierba
    t=T(.75); c=sum(g*np.sin(2*np.pi*f*t)*np.exp(-t*q) for f,g,q in((74,1,8),(148,1,11),(243,.7,16),(395,.35,24)))*np.minimum(1,t/.003); return c+ruido(.75,240,2300)*np.exp(-t*13)*.8+junta(.75,[(.10,loza(),.10),(.17,loza(),.07)])
def pasa_(): t=T(1.5); return ruido(1.5,120,1600)*np.exp(-((t-.62)/.28)**2)*1.6+garganta([52,64,58],[O_,O_,M_],1.5,.4,.2)*np.exp(-((t-.62)/.34)**2)*.7+junta(1.5,[(.95,paso_(),.9)])
def cruje_(): return junta(.8,[(0,chirr(),1),(.02,bonk(),.35),(.26,chirr(),.55)])
def lloro_(): # un bebe con la garganta de un gigante: dos pucheros y el berrido
    v=lambda f,d,g:(lambda t:garganta([f*.86,f*1.16,f*1.10,f*.80],[E_,A_,A_,E_],d,.10,.06)*(.80+.20*np.sin(2*np.pi*7.5*t))*np.minimum(1,t*22)*np.minimum(1,(d-t)*8)*g)(T(d))
    return junta(1.45,[(0,v(258,.30,.6),1),(.36,v(272,1.0,1),1)])
def risita_(): # se rie con toda la barriga
    x=[]; s=0
    for i in range(6): d=.15; x.append((s,garganta([320-8*i,372-10*i,300-8*i],[E_,A_,E_],d,.16)*np.sin(np.pi*T(d)/d)**.6,1-.07*i)); s+=.155 if i!=2 else .23
    return junta(1.35,x)
def toca_(): return junta(1.5,[(0,palma(.7),.8),(0,campana(523,1.4),.55),(.02,campana(784,1.3),.4),(.05,brillo(),.55)])
def onda_(): t=T(1.5); return ruido(1.5,300,4200)*(t/1.5)**1.4*np.minimum(1,(1.5-t)*6)*1.1+junta(1.5,[(.10+i*.085,campana(f,.7),.16+.03*i) for i,f in enumerate((523,587,659,784,880,1047,1175,1319,1568))])
def pop_(): return junta(.6,[(0,pop(300),1),(.012,pop(520),.5),(0,palma(1.1),.35)])
def bee_(): return junta(.8,[(0,bee(372,.66),1)])
def portazo_(): return junta(.7,[(0,bonk(),1),(0,golpe()[:int(SR*.4)],.6),(.02,caer(),.5)])
def disimula_(): return junta(1.3,[(0,silbido(),1),(.13,silbido()*.45,1)])
def prende_(): return junta(1.3,[(0,ruido(.45,500,3800)*np.exp(-((T(.45)-.10)/.09)**2),.8),(.07,campana(659,1.2),.5),(.13,campana(988,1.1),.45),(.16,brillo(),.4)]) # la llama coge y el papel se enciende
def suelta_(): t=T(1.4); return ruido(1.4,350,2600)*np.sin(np.pi*np.minimum(1,t/1.4))**2*.8+junta(1.4,[(.12+i*.12,campana(f,.8),.20) for i,f in enumerate((659,784,988,1175,1319,1568))]) # sale volando
def tiza_(): return junta(.62,[(i*.052,ruido(.06,1800,7600)*np.exp(-T(.06)*46)+.5*bonk()[:int(SR*.06)]*np.exp(-T(.06)*60),1-.04*i) for i in range(9)]) # Turbo escribe a toda velocidad
EFECTOS=dict(tiza=(tiza_,-3),prende=(prende_,-3),suelta=(suelta_,-5),golpe=(trueno_,-5),pajaros=(alas_,-6),portazo=(portazo_,-2),pop=(pop_,-1),cruje=(cruje_,-3),pisada=(paso_,-1),pasa=(pasa_,0),llanto=(lloro_,-1),toca=(toca_,-2),onda=(onda_,-5),bee=(bee_,-1),risa=(risita_,-1),silbido=(disimula_,-5),boing=(boing,-4)) # cuantos dB por debajo (o por encima) de la voz se nota cada uno en un movil
def suenan(M):
    ev=[(t,n,g) for t,n,g in M.EV if n in EFECTOS]; i,f=M.ini,M.fin; L=[]
    pone=lambda n,a,b,g=1,mx=9: L.extend([(t,n,g) for t,m,_ in ev if m==n and a<=t<b][:mx])
    pone('golpe',0,i('a2'),1.1); pone('pajaros',0,i('a2'),1); pone('portazo',i('a3'),i('a4')); pone('golpe',i('a4')-.2,f('a4'),1.15); pone('pop',i('a5'),f('a5'))
    pone('cruje',i('b1'),f('b1')); pone('golpe',i('b5')-.2,f('b5'),.9)
    pone('golpe',i('d3')-.2,f('d3')+.1,1.0); pone('pasa',i('d4')-.3,f('d4')); pone('pisada',i('d4'),i('e1'),1,3)
    pone('pisada',i('f1')-.3,i('f1',2)+.2,1.1,1); pone('llanto',i('f1',8)-.3,i('f2')); pone('toca',i('f4')-.2,f('f4')); pone('onda',i('f4'),f('f4'))
    pone('pop',i('g1')-.2,f('g1')); pone('bee',i('g1'),f('g1')+.1); pone('risa',f('g3'),i('h1')); pone('silbido',i('h2')-.2,f('h2'))
    pone('prende',i('s4')-.2,M.D); pone('suelta',i('s4'),M.D); pone('tiza',i('s5'),M.D)
    return sorted(L)
def guion_musical(M): # (segundo, capas) y silencios: la musica se calla antes de lo que da miedo y antes de «un bebe»
    i,f=M.ini,M.fin
    return [(0,1.2),(i('a2'),1.6),(i('a2',9),2.6),(i('a3',6),1.2),(i('a4'),.7),(i('a5'),1.6),(i('b1'),1.3),(i('b1',7),1.8),(i('b2'),1.5),(i('b3'),1.0),(i('b3',4),1.6),(i('b4'),.7),(i('b5'),1.4),(i('c1'),.8),(i('c1',8),.5),
            (i('d1'),1.0),(i('d1',8),1.7),(i('d2'),1.1),(i('d3'),.6),(i('d4'),2.4),(i('d4',6),2.8),(i('e1'),.6),(i('e1',8),.9),(i('e2'),.8),(i('e2',3),.5),(i('e3'),1.0),(i('e3',3),1.5),(i('e3',7),.6),
            (i('f1'),1.6),(i('f1',2),.6),(i('f1',8),1.8),(i('f2'),1.2),(i('f3'),2.0),(i('f3',3),1.5),(i('f3',13),2.2),(i('f4'),.6),(i('f4',3),3),(i('g1'),2.6),(i('g2'),1.4),(i('g2',6),.6),(i('g3'),.5),(f('g3')+.1,2.4),
            (i('h1'),1.8),(i('h2'),1.6),(i('h3'),2.0),(i('h3',5),2.4),(i('s1'),1.8),(i('s1',-1)-.5,2.4),(i('s2'),2.2),(i('s2',3),3),(i('s3'),.9),(i('s4'),1.4),(i('s4',1),3),(i('s5'),1.6),(i('s5',5),2.6),(M.D,3)], \
           [(f('a2',8)+.03,i('a2',9)-.03),(f('a3')+.02,i('a5')-.05),(f('b4')+.04,i('b5')+.25),(f('d2')+.05,i('d3',3)+.55),(f('e2',3)+.03,i('e2',5)-.03),(f('f1',7)+.02,i('f1',8)-.03),(f('f4',2)+.10,i('f4',3)-.03),(f('g1',9)+.02,i('g1',10)+.35),(f('g3')+.02,f('g3')+.10),(f('s3')+.04,i('s4')-.03)]
