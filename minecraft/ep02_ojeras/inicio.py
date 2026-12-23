#!/usr/bin/env python3
"""«En este pueblo» no esta en la grabacion (el movil empezo a grabar tarde). Se monta con trozos ENTEROS de la misma voz, unidos en silencios, en el paso
n-vocal y en mitad de la "o" con la que empieza la grabacion. Crea voz_original.wav/.json y tono_fijo.json (la entonacion de la frase); despues, timbre.py.
Si llega el mp3 original de ElevenLabs, esto sobra: basta con alinear.py."""
import numpy as np,json,os,sys,wave; H=os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0,H+'/../motor'); import voz as A
x,sr=A.lee(H+'/voz_grabada.wav'); V=json.load(open(H+'/voz_grabada.json')); rms=A.rms
def nivel(z): h=int(.02*sr); return max(rms(z[i:i+h]) for i in range(0,max(1,len(z)-h),h//2))
REF=nivel(x[int(1.70*sr):int(2.6*sr)]) # la silaba mas fuerte de "Nochebuena, si no..."
def funde(a,b,ms): # une buscando fase
    n=int(ms*sr/1000); mejor=max(range(0,min(int(.008*sr),len(b)-n)),key=lambda d:float((a[-n:]*b[d:d+n]).sum()/(np.sqrt((b[d:d+n]**2).sum())+1e-9))); b=b[mejor:]; f=.5-.5*np.cos(np.linspace(0,np.pi,n)); return np.concatenate([a[:-n],a[-n:]*(1-f)+b[:n]*f,b[n:]]),len(a)-n
def corta(a,b,dB,ent=0,sal=0):
    z=x[int(a*sr):int(b*sr)].copy(); z*=REF*10**(dB/20)/nivel(z)
    if ent: q=int(ent*sr); z[:q]*=.5-.5*np.cos(np.linspace(0,np.pi,q))
    if sal: q=int(sal*sr); z[-q:]*=.5+.5*np.cos(np.linspace(0,np.pi,q))
    return z
sil=lambda s:np.zeros(int(s*sr))
def monta(v):
    m={}; en=corta(101.620,101.709,-4.5,.006); este=corta(38.361,38.655,-3) if v!='te2' else np.concatenate([corta(38.361,38.560,-3),corta(41.622,41.700,-4,.002)]); q=int(.018*sr); este[-q:]*=.5+.5*np.cos(np.linspace(0,np.pi,q))
    y,j=funde(en,este,8); m['este']=j/sr; m['fin_este']=len(y)/sr; y=np.concatenate([y,sil(.034)]); m['pueblo']=len(y)/sr
    if v=='seguido': # la "o" se une con la "o" real de la grabacion, en mitad de la vocal
        p=corta(28.668,28.905,-.5,.004); o=x[int(1.312*sr):int(1.42*sr)].copy(); g=nivel(p[-int(.03*sr):])/nivel(o[:int(.03*sr)]); y=np.concatenate([y,p]); r=x[int(1.312*sr):].copy(); w=int(.09*sr); r[:w]*=np.linspace(g,1,w); z,j=funde(y,r[:int(.4*sr)],26); m['o']=j/sr; c=1.312; tot=np.concatenate([z,r[int(.4*sr):]]); k=len(z)/sr-(c+.4)
        m['fin']=j/sr+.05; return tot,k,m
    p=corta(28.668,28.985,-.5,.004,.03); y=np.concatenate([y,p]); m['fin']=len(y)/sr; y=np.concatenate([y,sil(.085)]); r=x[int(1.398*sr):].copy(); q=int(.016*sr); r[:q]*=.5-.5*np.cos(np.linspace(0,np.pi,q)); k=len(y)/sr-1.398; return np.concatenate([y,r]),k,m
def tonos(m,v): # entonacion real de Enzo: en la grabacion la "o" llega a 191 Hz subiendo; la frase va baja y sube poco a poco hasta ahi (en una sola nota sonaba a robot)
    P=m['pueblo']; F=m['fin']; E=m['este']; G=m['fin_este']; O=m.get('o',P+.211)
    C=[(0,125),(E,122),(E+.06,127),(E+.11,137),(G-.06,135),(G,131),(P,132),(P+.05,137),(P+.10,149),(P+.15,164),(O,183),(F,190)]
    t=np.arange(0,F+.001,.01); f=np.interp(t,*zip(*C)); f=np.convolve(np.pad(f,3,'edge'),np.hanning(9)[1:-1]/np.hanning(9).sum(),'valid'); r=np.random.default_rng(4); w=np.convolve(r.normal(0,1,len(t)+8),np.hanning(9)/np.hanning(9).sum(),'valid') # temblor minimo, como una voz
    return [(float(a),round(float(b*(1+.006*c)),1)) for a,b,c in zip(t,f,w)]
if __name__=='__main__':
    v=sys.argv[1] if len(sys.argv)>1 else 'seguido'; y,k,m=monta(v); L=.2; y=np.concatenate([sil(L),y]); k+=L; T=[[round(a+L,3),b] for a,b in tonos(m,v)]
    W=[[L-.02,L+m['este']],[L+m['este'],L+m['fin_este']],[L+m['pueblo'],L+m['fin']]]+[[a+k,b+k] for a,b in V[3:]]; W[3][0]=max(W[3][0],W[2][1]); W[3][1]=max(W[3][1],W[3][0]+.05); W[4][0]=max(W[4][0],W[3][1])
    o=wave.open(H+'/voz_original.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close()
    json.dump([[round(float(a),3),round(float(b),3)] for a,b in W],open(H+'/voz_original.json','w')); json.dump({'tonos':T,'alarga':[T[-1][0],1.07]},open(H+'/tono_fijo.json','w')); print({a:round(b+L,3) for a,b in m.items()},W[:6],'desfase',round(k,3))
