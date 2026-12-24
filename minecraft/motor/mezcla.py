"""Mezcla comun a todos los episodios: efectos con tope, musica que se aparta con la voz, silencios, frenos de cinta y salida.
El mix.py de cada episodio solo elige los efectos y compone. Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]"""
import sys,os,json,wave,importlib.util as iu
import numpy as np
from scipy.signal import fftconvolve
from sonido import *
db=lambda x:10**(x/20); dB=lambda x:20*np.log10(x+1e-9); rms=lambda x:np.sqrt((x**2).mean())
def env(x,d): h=np.hanning(int(SR*d)); return np.maximum(0,fftconvolve(x,h/h.sum(),'same'))
class Mezcla:
    def __init__(s,ep):
        a=sys.argv; I=json.load(open(a[1])); s.D=I['dur']; s.N=int(SR*s.D); s.sal=a[2:4]; s.P=I['pal']; s.EV=I['ev']; s.VOZ=None
        if len(a)>4:
            v=wave.open(a[4]); assert v.getframerate()==SR; x=np.frombuffer(v.readframes(v.getnframes()),np.int16).reshape(-1,v.getnchannels()).mean(1)/32768; s.VOZ=np.zeros(s.N); n=min(s.N,len(x)); s.VOZ[:n]=x[:n]
        q=iu.spec_from_file_location('direccion',os.path.join(os.path.dirname(os.path.abspath(ep)),'direccion.py')); s.DIR=iu.module_from_spec(q); q.loader.exec_module(s.DIR)
        s.mus=np.zeros((s.N,2)); s.fx=np.zeros((s.N,2)); s.par=np.zeros(s.N)
    # tiempos: principio y final de una palabra (linea, numero), y cuando suena un efecto
    def ini(s,l,n=0): return [p[1] for p in s.P if p[3]==l][n]
    def fin(s,l,n=-1): return [p[2] for p in s.P if p[3]==l][n]
    def cuando(s,ef,a=0,b=1e9): return [e[0] for e in s.EV if e[1]==ef and a<=e[0]<b]
    def pon(s,t,x,g=1,pan=0,bus=None):
        i=int(t*SR); bus=s.mus if bus is None else bus
        if not 0<=i<s.N: return
        j=min(s.N,i+len(x)); bus[i:j,0]+=x[:j-i]*g*np.cos((pan+1)*np.pi/4)*1.2; bus[i:j,1]+=x[:j-i]*g*np.sin((pan+1)*np.pi/4)*1.2
    def toca(s,a,b,notas,neg,ins,g,pan=0,tr=0,bucle=0): # notas=[(midi o 0, negras)]; neg = segundos por negra, o una funcion del tiempo; ins(m,dura)
        t=a; neg_=neg if callable(neg) else (lambda _:neg)
        while 1:
            for m,l in notas:
                if t>=b-.03: return t
                d=l*neg_(t)
                if m: s.pon(t,ins(m+tr,d),g,pan)
                t+=d
            if not bucle: return t
    def silencio(s,a,b): s.par[max(0,int(a*SR)):int(b*SR)]=1
    def efectos(s,FX,PESO,sep=1.1,centro=()): # solo los que cuentan la historia, sin pisarse; ninguno pasa de su tope (dB respecto a la musica)
        ok=[]
        for e in sorted((e for e in s.EV if PESO.get(e[1])),key=lambda e:-PESO[e[1]]*(.5+e[2]/2)):
            if all(abs(e[0]-o[0])>=sep for o in ok): ok.append(e)
        s.ok=sorted(ok); nivel=lambda x:np.sqrt(np.convolve(x**2,np.ones(2205)/2205,'same').max()+1e-12)
        for t,n,g in s.ok: f,d=FX[n]; x=f(); s.pon(t,x/nivel(x),db(d),0 if n in centro else rng.uniform(-.2,.2),s.fx)
        print('efectos:',len(s.ok),'de',len(s.EV),'| sin sonido:',sorted({e[1] for e in s.EV}-set(FX)))
    def termina(s,G_FX=db(-3.5),G_MU=db(-3)):
        N,D,P,DIR=s.N,s.D,s.P,s.DIR; mus=s.mus+rev(s.mus,1.4,.24,N); fx=s.fx+rev(s.fx,1.5,.16,N)
        for l in getattr(DIR,'FRENOS',()): # la cinta entera se queda sin pilas: la musica se frena con la voz
            n=0
            for tx,d in DIR.FRASES[l]:
                q=len(tx.split(' '))
                if 'frena' in d: k,st,_=d['frena']; a,b=s.ini(l,n+k),s.fin(l,n+q-1)+.12
                n+=q
            i,j=int(a*SR),int(b*SR); u=np.arange(j-i)/(j-i); ps=i+np.concatenate([[0],np.cumsum(2**(-(st+7)*u[:-1]**1.1/12))]); z=np.stack([np.interp(ps,np.arange(i,j),mus[i:j,c]) for c in(0,1)],1); q=int(.05*SR); g=np.clip((1-u)/(q/(j-i)),0,1)[:,None]; mus[i:j]=z*g*(1-.35*u[:,None])+mus[i:j]*(1-g)
        mus/=rms(mus[np.abs(mus).max(1)>1e-3]); mus=np.tanh(mus*.42)/.42
        for (l0,n0),(l1,n1) in getattr(DIR,'PARADAS',()): s.silencio(s.fin(l0,n0)+.02,s.ini(l1,n1)+.07)
        aut=-26*env(s.par,.05); VOZ=s.VOZ; tt=np.arange(N)/SR; cola=np.clip((D-tt)/.25,0,1)[:,None]
        if VOZ is None: gm=.10*db(aut); gf=np.full(N,.10*db(-2.5)); vz=np.zeros(N); GS=2.6 # borrador sin voz: que se oiga bien solo con la musica
        else: # la voz llega ya tratada (scripts/interpreta.py): aqui no se satura ni se comprime, que la vuelve robotica
            act=env(np.abs(VOZ),.1); act/=act.max(); hab=act>.05; vz=VOZ/rms(VOZ[hab])*.135
            for l,g in getattr(DIR,'VOLUMEN',{}).items(): vz[int((s.ini(l)-.05)*SR):int((s.fin(l)+.05)*SR)]*=db(g)
            # la musica se aparta con la voz y solo vuelve a subir en las pausas largas (mas de ~0,7 s), sin bombear entre frase y frase
            k=int(SR*.36); c=np.concatenate([[0],np.cumsum(hab)]); i=np.arange(N); cerca=(c[np.minimum(N,i+k)]-c[np.maximum(0,i-k)])>0; du=env(cerca.astype(float),.45)
            V_MU,V_PA,V_FX=[float(q) for q in os.environ.get('NIVELES','-12.5,-9,-16.5').split(',')] # dB respecto a la voz: musica con voz, musica en pausas, efectos
            k=0; X=[]; Y=[] # la musica tambien interpreta (direccion.py): sube con la accion y se encoge con los susurros
            for l,gs in DIR.FRASES.items():
                for tx,d in gs: q=len(tx.split(' ')); assert P[k][3]==l,(l,P[k]); e=d.get('e',0); X+=[P[k][1],P[k+q-1][2]]; Y+=[e*(2.2 if e>0 else 3.5)]*2; k+=q
            aut=aut+env(np.interp(tt,X,Y)+20,.4)-20; gm=.135*db(V_PA+(V_MU-V_PA)*du+aut)/G_MU; gf=np.full(N,.135*db(V_FX)/G_FX/G_MU); GS=1.12
        M_,F_,V_=mus*gm[:,None]*G_MU,fx*gf[:,None]*G_FX*G_MU,np.stack([vz,vz],1)
        def salida(x,ruta):
            if VOZ is not None: # limitador muy rapido (1 ms): uno lento bajaba el grito entero y dejaba la voz siempre al mismo volumen
                import voz as Z; y=x*cola*GS; m=np.abs(y).max(1); y=y*np.minimum(Z.limitador(m,SR,.90,.001)/np.maximum(m,1e-9),1)[:,None]
            else: y=np.tanh(x*cola*GS*1.1)/1.1
            y=y*min(1,.91/np.abs(y).max()); o=wave.open(ruta,'wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((y*32767).astype(np.int16).tobytes())
        salida(M_+F_+V_,s.sal[0]); salida(F_+V_,s.sal[1])
        if VOZ is not None: # comprobacion: cuanto queda cada cosa por debajo de la voz
            v=rms(vz[hab]); m=np.sqrt((M_**2).mean(1)); f=np.sqrt(env((F_**2).mean(1),.2)); L=du<.05
            print('musica con voz',round(dB(rms(m[hab])/v),1),'| en pausas largas',round(dB(rms(m[L])/v),1),f'({L.mean()*D:.1f} s) | efectos, el mas fuerte con voz',round(dB(f[hab].max()/v),1),'y sin voz',round(dB(f[~hab].max()/v),1))
        print('dur',round(D,2),'| efectos frente a musica (dB):',round(dB(rms(F_)/rms(M_)),1),'| peor momento:',round(max(dB(rms(F_[int(t*SR):int(t*SR)+13230])/rms(M_)) for t,_,_ in s.ok),1))
        return M_,F_
