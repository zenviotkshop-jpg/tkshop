"""Cuerdas, coro y golpes graves sintetizados, en estereo (vienen de minecraft/motor/fondos.py)."""
import numpy as np; from sonido import SR,T,hz,fft_filtro
R=np.random.default_rng(11); cents=lambda c:2**(c/1200)
def arco(ms,d,at=.5,re=.7,brillo=2100,voces=5,vib=4.8): # seccion de cuerda: varias sierras por nota, cada una con su afinacion, su vibrato y su sitio
    D=d+re; t=T(D); o=np.zeros((len(t),2))
    for m in ms:
        for j in range(voces):
            c=R.uniform(-8,8); fv=vib+R.uniform(-.5,.5); ph=2*np.pi*np.cumsum(hz(m)*cents(c+7*np.minimum(1,t/.8)*np.sin(2*np.pi*fv*t+R.uniform(0,6))))/SR+R.uniform(0,6); K=min(14,int(7000/hz(m))); x=sum(np.sin(ph*k)/k for k in range(1,K+1)); pan=(j+.5)/voces; o[:,0]+=x*np.cos(pan*np.pi/2); o[:,1]+=x*np.sin(pan*np.pi/2)
    e=np.minimum(1,t/at)**1.3*np.clip((D-t)/re,0,1)**1.3; return fft_filtro(o,110,brillo)*e[:,None]/voces/len(ms)**.5
def coro(ms,d,at=.8,re=1.0): x=arco(ms,d,at,re,5200,6,5.3); return (fft_filtro(x,480,820)*1.3+fft_filtro(x,1000,1350)*.8+fft_filtro(x,2300,2800)*.25+fft_filtro(x,None,420)*.7)
def grave(m,d=1.1,k=3.0): t=T(d); p=2*np.pi*hz(m)*t; x=(np.sin(p)+.55*np.sin(2*p)+.28*np.sin(3*p)+.10*np.sin(4*p))*np.exp(-t*k)*np.minimum(1,t/.02)*np.clip((d-t)/.1,0,1); return np.stack([x,x],1) # los armonicos son para que se oiga en un movil
def tambor_g(m=33): # tambor de concierto, afinado con el acorde
    t=T(1.9); p=2*np.pi*np.cumsum(hz(m)*(1+.9*np.exp(-t*26)))/SR; x=(np.sin(p)+.5*np.sin(2*p)+.25*np.sin(3.1*p))*np.exp(-t*3.1)+fft_filtro(R.standard_normal(len(t)),60,420)*np.exp(-t*13)*1.5; x*=np.minimum(1,t/.004)*np.clip((1.9-t)/.3,0,1); return np.stack([x,x],1)
def picado(m,v=1): t=T(.34); o=arco((m,),.10,.012,.24,2600,4)[:len(t)]; return o*v
