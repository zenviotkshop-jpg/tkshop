"""Mezcla comun a todos los episodios: efectos con tope, musica que se aparta con la voz, silencios, frenos de cinta y salida.
El mix.py de cada episodio solo elige los efectos y compone. Uso: mix.py info.json salida.wav salida_sin_musica.wav [voz.wav]"""
import sys,os,json,wave,importlib.util as iu
import numpy as np
from scipy.signal import fftconvolve,lfilter
from sonido import *
db=lambda x:10**(x/20); dB=lambda x:20*np.log10(x+1e-9); rms=lambda x:np.sqrt((x**2).mean())
def env(x,d): h=np.hanning(int(SR*d)); return np.maximum(0,fftconvolve(x,h/h.sum(),'same'))
oido=lambda x:lfilter([1,-2,1],[1,-1.98917,.98919922],lfilter([1.53084,-2.65098,1.16907],[1,-1.66364,.71259],x)) # filtro K (el de los LUFS): el nivel como lo nota el oido
class Mezcla:
    def __init__(s,ep):
        a=sys.argv; I=json.load(open(a[1])); s.D=I['dur']; s.N=int(SR*s.D); s.sal=a[2:4]; s.P=I['pal']; s.EV=I['ev']; s.VOZ=None
        if len(a)>4:
            v=wave.open(a[4]); assert v.getframerate()==SR; x=np.frombuffer(v.readframes(v.getnframes()),np.int16).reshape(-1,v.getnchannels()).mean(1)/32768; s.VOZ=np.zeros(s.N); n=min(s.N,len(x)); s.VOZ[:n]=x[:n]
        q=iu.spec_from_file_location('direccion',os.path.join(os.path.dirname(os.path.abspath(ep)),'direccion.py')); s.DIR=iu.module_from_spec(q); q.loader.exec_module(s.DIR)
        s.mus=np.zeros((s.N,2)); s.fx=np.zeros((s.N,2)); s.par=np.zeros(s.N); s.cintas=[]; s.flojas=[]; s.NIV=[]
    # tiempos: principio y final de una palabra (linea, numero), y cuando suena un efecto
    def ini(s,l,n=0): return [p[1] for p in s.P if p[3]==l][n]
    def fin(s,l,n=-1): return [p[2] for p in s.P if p[3]==l][n]
    def cuando(s,ef,a=0,b=1e9): return [e[0] for e in s.EV if e[1]==ef and a<=e[0]<b]
    def pon(s,t,x,g=1,pan=0,bus=None):
        i=int(t*SR); bus=s.mus if bus is None else bus
        if not 0<=i<s.N: return
        x=np.array(x,float); k=min(len(x)//3,int(.006*SR)); x[len(x)-k:]*=np.linspace(1,0,k) # ningun sonido acaba de golpe: haria un chasquido
        j=min(s.N,i+len(x)); bus[i:j,0]+=x[:j-i]*g*np.cos((pan+1)*np.pi/4)*1.2; bus[i:j,1]+=x[:j-i]*g*np.sin((pan+1)*np.pi/4)*1.2
    def toca(s,a,b,notas,neg,ins,g,pan=0,tr=0,bucle=0,bus=None): # notas=[(midi o 0, negras)]; neg = segundos por negra, o una funcion del tiempo; ins(m,dura)
        t=a; neg_=neg if callable(neg) else (lambda _:neg)
        while 1:
            for m,l in notas:
                if t>=b-.03: return t
                d=l*neg_(t)
                if m: s.pon(t,ins(m+tr,d),g,pan,bus)
                t+=d
            if not bucle: return t
    def freno(s,a,b,st=9): s.cintas.append((a,b,st)) # la musica se queda sin pilas entre a y b, y ahi se calla
    def floja(s,a,b): s.flojas.append((a,b)) # la cinta va un poco floja: la afinacion se mece
    def tapada(s,bus,P): # suma a la musica una pista que suena detras de algo: P=[(segundo, 0..1)], 0 = como detras de una pared (620 Hz; menos no se oiria en un movil), 1 = sin nada delante
        F=[620,860,1250,1900,2900,4600,8000,None]; i0=max(0,int(P[0][0]*SR)-SR//4); x=bus[i0:]; k=np.interp(np.arange(len(x))/SR+i0/SR,*zip(*P))*(len(F)-1)
        for j,f in enumerate(F):
            g=np.clip(1-np.abs(k-j),0,1)
            if g.any(): s.mus[i0:]+=np.stack([fft_filtro(x[:,c],None,f) if f else x[:,c] for c in(0,1)],1)*g[:,None]
    def niveles(s,L): s.NIV=sorted(L) # [(segundo, dB)]: cuanto tiene que sonar cada tramo de musica respecto a los demas; manda sobre lo que haya salido al componer
    def silencio(s,a,b): s.par[max(0,int(a*SR)):int(b*SR)]=1
    def efectos(s,FX,PESO,sep=1.1,centro=()): # solo los que cuentan la historia, sin pisarse; ninguno pasa de su tope (dB respecto a la musica)
        ok=[]
        for e in sorted((e for e in s.EV if PESO.get(e[1])),key=lambda e:-PESO[e[1]]*(.5+e[2]/2)):
            if all(abs(e[0]-o[0])>=sep for o in ok): ok.append(e)
        s.ok=sorted(ok); nivel=lambda x:np.sqrt(np.convolve(x**2,np.ones(2205)/2205,'same').max()+1e-12)
        for t,n,g in s.ok: f,d=FX[n]; x=f(); s.pon(t,x/nivel(x),db(d),0 if n in centro else rng.uniform(-.2,.2),s.fx)
        print('efectos:',len(s.ok),'de',len(s.EV),'| sin sonido:',sorted({e[1] for e in s.EV}-set(FX)))
    def termina(s,G_FX=db(-3.5),G_MU=db(-3)):
        N,D,P,DIR=s.N,s.D,s.P,s.DIR
        if s.NIV:
            y=oido(s.mus.mean(1))**2; g=np.zeros(N)
            for (a,o),(b,_) in zip(s.NIV,s.NIV[1:]+[(D,0)]):
                i,j=max(0,int(a*SR)),min(N,int(b*SR)); q=y[i:j][:(j-i)//2205*2205].reshape(-1,2205).mean(1) if j-i>=2205 else np.zeros(1); q=q[q>q.max()*.01]; g[i:j]=np.clip(o-16-10*np.log10(q.mean()+1e-9),-16,12) if len(q) and q.max()>1e-7 else 0
            s.mus*=db(env(g+40,.12)-40)[:,None]
        mus=s.mus+rev(s.mus,1.4,.24,N); fx=s.fx+rev(s.fx,1.5,.16,N)
        for l in getattr(DIR,'FRENOS',()): # la cinta entera se queda sin pilas: la musica se frena con la voz
            n=0
            for tx,d in DIR.FRASES[l]:
                q=len(tx.split(' '))
                if 'frena' in d: k,st,_=d['frena']; a,b=s.ini(l,n+k),s.fin(l,n+q-1)+.12
                n+=q
            s.cintas.append((a,b,st))
        for a,b in s.flojas:
            i,j=max(0,int(a*SR)),min(N,int(b*SR)); u=np.arange(j-i)/SR; v=np.minimum(1,np.minimum(u,u[::-1])/.4); ps=np.clip(np.arange(i,j)+SR*.0018*v*np.sin(2*np.pi*.85*u),0,N-1); q=np.arange(max(0,i-400),min(N,j+400)); mus[i:j]=np.stack([np.interp(ps,q,mus[q,c]) for c in(0,1)],1)
        for a,b,st in s.cintas:
            i,j=int(a*SR),int(b*SR); u=np.arange(j-i)/(j-i); ps=i+np.concatenate([[0],np.cumsum(2**(-(st+7)*u[:-1]**1.1/12))]); z=np.stack([np.interp(ps,np.arange(i,j),mus[i:j,c]) for c in(0,1)],1); q=int(.05*SR); g=np.clip((1-u)/(q/(j-i)),0,1)[:,None]; mus[i:j]=z*g*(1-.35*u[:,None])+mus[i:j]*(1-g)
        mus/=rms(mus[np.abs(mus).max(1)>1e-3]); mus=np.tanh(mus*.42)/.42
        for (l0,n0),(l1,n1) in getattr(DIR,'PARADAS',()): s.silencio(s.fin(l0,n0)+.02,s.ini(l1,n1)+.07)
        aut=-26*env(s.par,.05); VOZ=s.VOZ; tt=np.arange(N)/SR; cola=np.clip((D-tt)/.25,0,1)[:,None]
        if VOZ is None: gm=.135*db(aut); gf=np.full(N,.10*db(-2.5)); vz=np.zeros(N); GS=2.6 # borrador sin voz: que se oiga bien solo con la musica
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
