"""Le pone a una voz el tamano y la altura de Tuga sin que suene a maquina: encoge la garganta (como la cinta mas rapida) y, aparte, coloca el tono donde se quiera. Dura lo mismo que antes.
La cinta sola sube las dos cosas a la vez, y una voz inventada ya habla mas agudo que la de «El Ojeras»: acababa chillando. Y mover la garganta con un filtro (cinta.garganta) la volvia robotica (naturalidad 3,6; asi, 4,0 o mas)."""
import numpy as np,parselmouth; from parselmouth.praat import call
def loma(t,a,b,q0,q1): r=np.clip(np.minimum((t-(a-q0))/(q0+(b-a)*.45),((b+q1)-t)/(q1+(b-a)*.45)),0,1); return .5-.5*np.cos(np.pi*r)
def talla(x,sr,f=1.,hz=None,piso=None,viveza=1.,suelo=.35,md=None,sube=()): # f: garganta (1.2 = un 20 % mas pequena); hz: tono mediano; piso: Hz por debajo de los que casi no baja; viveza: cuanto se exagera la melodia; md: tono mediano de esa voz en Hz, si x es solo un trozo; sube: [(desde,hasta,semitonos)] palabras que tienen que destacar mas
    s=parselmouth.Sound(np.pad(np.asarray(x,float),(int(.05*sr),int(.05*sr))),sr*f); s=call(s,'Resample',sr,50) if f!=1 else s; m=call(s,'To Manipulation',.01,75*f,600*f); p=call(m,'Extract pitch tier'); n=call(p,'Get number of points')
    if n<3: return np.asarray(x,float)
    T=np.array([call(p,'Get time from index',i+1) for i in range(n)]); V=12*np.log2(np.array([call(p,'Get value at index',i+1) for i in range(n)])/f); md=12*np.log2(md) if md else np.median(V); q=12*np.log2(hz) if hz else md; V=q+(V-md)*viveza; t=T*f-.05 # el sonido va f veces mas rapido hasta que se le devuelve su duracion
    for a,b,k in sube: V=V+k*loma(t,a,b,.12,.16)
    if piso: L=12*np.log2(piso); V=np.where(V<L,L+(V-L)*suelo,V)
    p2=call('Create PitchTier','t',0,s.duration); [call(p2,'Add point',float(t),float(2**(v/12))) for t,v in zip(T,V)]; d=call('Create DurationTier','d',0,s.duration); call(d,'Add point',s.duration/2,f); call([p2,m],'Replace pitch tier'); call([d,m],'Replace duration tier')
    y=call(m,'Get resynthesis (overlap-add)').values[0][int(.05*sr):]; return np.pad(y,(0,max(0,len(x)-len(y))))[:len(x)]
if __name__=='__main__': # talla.py entrada.wav salida.wav f hz piso [viveza]
    import sys,soundfile as sf; a=sys.argv[1:]; x,sr=sf.read(a[0]); x=x if x.ndim==1 else x.mean(1); y=talla(x,sr,*[float(v) or None for v in a[2:]]); sf.write(a[1],y/np.abs(y).max()*.85,sr,subtype='PCM_16'); print(len(x)/sr,len(y)/sr)
