# Los sonidos de «Elige el pueblo nuevo»: uno por chiste, y nada mas
from sonido import *
rng=np.random.default_rng(9)
def aire(): t=T(.5); return ruido(.5,300,3200)*np.sin(np.pi*(t/.5)**.6)**1.5
def nave(): t=T(1.2); return np.sin(2*np.pi*np.cumsum(260+320*np.exp(-((t-.5)/.22)**2))/SR)*np.sin(np.pi*t/1.2)*.6+ruido(1.2,400,3000)*np.sin(np.pi*t/1.2)**2*.7
def cohete(): t=T(1.4); return ruido(1.4,70,1100)*np.minimum(1,t/.08)*np.minimum(1,(1.4-t)/.5)*(1+.3*np.sin(2*np.pi*23*t))*1.6
def freir(): t=T(1.8); return ruido(1.8,2500,9000)*np.minimum(1,t/.03)*np.exp(-t*.9)*(.45+.55*(rng.random(len(t))>.35))
def chapuzon(): return junta(1.1,[(0,ruido(.7,250,3500)*np.exp(-T(.7)*6)*np.minimum(1,T(.7)/.01)*2,1),(.18,ruido(.6,900,6000)*np.exp(-T(.6)*5),.6)])
def ronca(): t=T(.9); return junta(2.3,[(0,garganta([70,82,64],[O_,A_,O_],.9,.3,.4)*np.sin(np.pi*t/.9)**.7+ruido(.9,150,900)*np.sin(np.pi*t/.9)*(.5+.5*np.sign(np.sin(2*np.pi*27*t))),1),(1.15,ruido(1.0,700,2600)*np.sin(np.pi*T(1.0))**1.5,.5)])
def marcha(): return junta(1.4,[(i*.30,golpe()[:int(SR*.22)],.7) for i in range(4)])
def buu(): t=T(1.2); return garganta([300,460,420,260],[O_,O_,O_,O_],1.2,.25)*np.sin(np.pi*t/1.2)**.7
def tic(): t=T(.16); return (np.sin(2*np.pi*880*t)+.4*np.sin(2*np.pi*1760*t))*np.exp(-t*30)
def fallo(): return junta(1.0,[(0,trompeta(58,.28),1),(.30,trompeta(54,.55),1)])
EFECTOS=dict(aire=(aire,-12),nave=(nave,-8),cohete=(cohete,-6),freir=(freir,-7),chapuzon=(chapuzon,-6),ronca=(ronca,-4),marcha=(marcha,-7),buu=(buu,-7),tic=(tic,-11),fallo=(fallo,-10),papel=(pagina,-13),susto=(susto,-6),brillo=(brillo,-10))
def suenan(M): return sorted([(t,n,g) for t,n,g in M.EV if n in EFECTOS])
def guion_musical(M):
    i,f=M.ini,M.fin; N=[(0,2.2),(i('a1',5),1.2),(i('a1',9),2.4)]
    for l in 'bcdefg': N+=[(i(l+'1'),2.2),(f(l+'1')-.9,1.2)]
    return N+[(i('h1'),1.6),(i('h1',5),2.8),(i('h2'),1.2),(i('h2',2),2.6),(i('h3'),3)],[(f('a1',4)+.04,i('a1',5)-.03),(f('g1',6)+.03,i('g1',7)-.03),(f('h1',5)+.04,i('h1',6)-.02)]
