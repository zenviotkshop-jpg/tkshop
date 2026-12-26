"""La z de Espana en una voz que sesea. La z y la s se dicen con la lengua en el mismo sitio; lo que cambia es que la z casi no silba. Aqui se le quita el silbido solo a las z (y a la c de «cinco»), con las medidas de la z de «El Ojeras»."""
import numpy as np
F=np.array([0,500,1000,2250,3750,5500,7750,11000,16000,22050.]); Z=np.array([-40,-42,-43,-39,-42,-40,-32,-34,-40,-46.]) # cuanto queda cada banda por debajo de la vocal de al lado (dB por banda, medido en 43 z de Tuga)
AN=np.array([1000,1000,1000,1500,1500,2000,2500,4000,5000,6000.]) # ancho con el que se midio cada banda, para pasar a densidad
def castiza(x,sr,P,cuanto=1.): # P: [(fonema, inicio, fin)...] seguidos
    n=512; h=64; w=np.hanning(n+1)[:-1]; y=np.pad(x,(n,n)); f=np.fft.rfftfreq(n,1/sr); K=1+(len(y)-n)//h; Q=np.fft.rfft(np.lib.stride_tricks.sliding_window_view(y,n)[::h]*w); E=np.abs(Q)**2; t=(np.arange(K)*h-n/2)/sr; hi=E[:,(f>3000)&(f<12000)].sum(1); lo=E[:,(f>150)&(f<2500)].sum(1); r=10*np.log10((hi+1e-12)/(lo+1e-12)); G=np.zeros((K,len(f))); df=f[1]; hechas=[]
    for i,(q,a,b) in enumerate(P):
        if q!='z': continue
        V=[E[(t>=u)&(t<=v)].sum(1).max(initial=0) for k,u,v in P[max(0,i-2):i+3] if k in 'aeiou' and v-u>.025]
        if not V or max(V)<=0: continue
        lim0=P[i-1][1]+(P[i-1][2]-P[i-1][1])*.35 if i and P[i-1][2]>a-.02 else a-.06; lim1=P[i+1][1]+(P[i+1][2]-P[i+1][1])*.65 if i+1<len(P) and P[i+1][1]<b+.02 else b+.06
        I=np.flatnonzero((t>=lim0)&(t<=lim1)); s=np.flatnonzero((r[I]>-6)) # el trozo que silba, que no siempre cae justo donde dice el alineador
        c=I[s] if len(s) else I[(t[I]>=a)&(t[I]<=b)]
        if not len(c): continue
        j0,j1=c[0],c[-1]; m=np.zeros(K); m[j0:j1+1]=1; k=np.hanning(int(.014*sr/h)|1); m=np.clip(np.convolve(m,k/k.sum(),'same')*1.25,0,1)
        obj=10*np.log10(max(V)+1e-14)+np.interp(f,F,Z-10*np.log10(AN/df)); act=10*np.log10(E[j0:j1+1].mean(0)+1e-14); g=np.ones(9)/9; act=np.convolve(np.pad(act,4,'edge'),g,'valid'); d=np.clip(obj-act,-34,0); d[f<350]*=np.clip((f[f<350]-150)/200,0,1); G=np.minimum(G,m[:,None]*d[None]*cuanto); hechas.append((round(float(t[j0]),2),round(float(t[j1]),2),round(float(d[(f>3000)&(f<6500)].mean()),1)))
    X=np.fft.irfft(Q*10**(G/20),n)*w; o=np.zeros(len(y)); c=np.zeros(len(y))
    for i in range(K): o[i*h:i*h+n]+=X[i]; c[i*h:i*h+n]+=w*w
    return (o/np.maximum(c,1e-6))[n:n+len(x)],hechas
