"""Tratamiento de la voz: tono, garganta, ritmo y acabado. Cada paso se eligio midiendo la calidad con DNSMOS (ver GUIA.md)."""
import wave,numpy as np,parselmouth,pyworld; from parselmouth.praat import call
def lee(f): w=wave.open(f); return np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,w.getnchannels()).mean(1)/32768,w.getframerate()
def tono(x,sr,lo=75,hi=330,paso=.005): # tono fiable: Praat y WORLD tienen que coincidir; sin saltos de octava
    s=parselmouth.Sound(x,sr); p=s.to_pitch_ac(paso,lo,15,True,.03,.42,.015,.7,.18,hi); f=p.selected_array['frequency'].copy(); t=p.xs(); g,tt=pyworld.harvest(x,sr,f0_floor=70,f0_ceil=340,frame_period=paso*1000); g=pyworld.stonemask(x,g,tt,sr); g=np.interp(t,tt,g); 
    r=np.where((f>0)&(g>0),f/np.maximum(g,1),1); mal=(np.abs(np.log2(r))>.35); f[mal&(g>0)]=g[mal&(g>0)]
    return t,f,g
def cinta(x,fo): # "cinta acelerada": sube tono y garganta a la vez sin artefactos
    from scipy.signal import resample_poly; from fractions import Fraction; q=Fraction(1/fo).limit_denominator(200); return resample_poly(x,q.numerator,q.denominator)
def curva(t,f,st,mel,med=None): # contorno nuevo: transpuesto y un poco mas expresivo, suave
    v=f>0; m=med or np.median(f[v]); return np.where(v,m*2**(st/12)*(np.maximum(f,1)/m)**mel,0)
from scipy.signal import fftconvolve,sosfilt,sosfiltfilt,butter,lfilter; from scipy.ndimage import maximum_filter1d,uniform_filter1d
db=lambda q:10**(q/20)
def campana(sr,f,g,q): A=db(g/2); w=2*np.pi*f/sr; a=np.sin(w)/(2*q); b=np.array([1+a*A,-2*np.cos(w),1-a*A]); c=np.array([1+a/A,-2*np.cos(w),1-a/A]); return b/c[0],c/c[0]
def estante(sr,f,g): A=db(g/2); w=2*np.pi*f/sr; c=np.cos(w); a=np.sin(w)/2*np.sqrt(2); r=2*np.sqrt(A)*a; b=A*np.array([(A+1)+(A-1)*c+r,-2*((A-1)+(A+1)*c),(A+1)+(A-1)*c-r]); d=np.array([(A+1)-(A-1)*c+r,2*((A-1)-(A+1)*c),(A+1)-(A-1)*c-r]); return b/d[0],d/d[0]
suave=lambda x,sr,s:np.maximum(0,fftconvolve(x,(lambda h:h/h.sum())(np.hanning(max(3,int(s*sr)|1))),'same'))
def ecualiza(x,sr,E): # E: lista de (f,g,q) o (f,g) para estante agudo
    for e in E: x=lfilter(*(campana(sr,*e) if len(e)==3 else estante(sr,*e)),x)
    return x
def deseseo(x,sr,tope=-13,maxr=9): # baja solo la banda de las eses, y solo cuando sobresale de las vocales de alrededor
    hi=sosfiltfilt(butter(3,4600,'hp',fs=sr,output='sos'),x); hi_env=np.sqrt(suave(hi**2,sr,.008)); voz=np.sqrt(suave(sosfilt(butter(2,[150,1800],'bp',fs=sr,output='sos'),x)**2,sr,.5)+1e-9); r=np.clip(voz*db(tope)/np.maximum(hi_env,1e-7),db(-maxr),1); r=suave(r,sr,.006); return x-hi+hi*r
def compresor(x,sr,umbral=-20,ratio=2.5,at=.006,rel=.09): # umbral en dB respecto al pico de referencia (nivel eficaz ya normalizado)
    e=np.sqrt(suave(x**2,sr,.012)+1e-10); L=20*np.log10(e); G=-np.maximum(0,L-umbral)*(1-1/ratio); h=int(sr*.001); g=G[::h]; o=np.empty_like(g); y=0.; a,b=np.exp(-.001/at),np.exp(-.001/rel)
    for i,v in enumerate(g): k=a if v<y else b; y=k*y+(1-k)*v; o[i]=y
    return x*db(np.interp(np.arange(len(x)),np.arange(len(o))*h,o))
def limitador(x,sr,techo,look=.03): # con anticipacion: no satura, baja el volumen un instante
    n=int(look*sr)|1; p=maximum_filter1d(np.abs(x),2*n+1); g=np.minimum(1,techo/np.maximum(p,1e-9)); return x*(lambda h:fftconvolve(g,h/h.sum(),'same'))(np.hanning(2*n+1))
def rotador(x,sr,f=200,n=3): # reparte los picos en el tiempo (como en la radio): misma voz, picos mas bajos
    c=(np.tan(np.pi*f/sr)-1)/(np.tan(np.pi*f/sr)+1)
    for _ in range(n): x=lfilter([c,1],[1,c],x)
    return x
rms=lambda q:np.sqrt((q**2).mean())
def acaba(x,sr,E,tope,ratio=2.3,umbral=-18,rot=1):
    x=sosfilt(butter(2,85,'hp',fs=sr,output='sos'),x); x=ecualiza(x,sr,E); act=suave(np.abs(x),sr,.1); act=act>act.max()*.06; x=x/rms(x[act])*.135
    if ratio>1: x=compresor(x,sr,umbral,ratio); 
    x=deseseo(x,sr,tope,7)
    if rot: x=rotador(x,sr)
    return x/rms(x[act])*.135
