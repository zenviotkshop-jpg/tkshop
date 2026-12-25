"""Lo que le falta a la voz libre para sonar a la garganta de Tuga, medido contra «El Ojeras»: la s de aqui, los agudos con timbre en vez de soplo y el temblor natural de cada latido. Se le pasa a cada toma en voz_libre.py, antes de la cinta."""
import re,numpy as np,parselmouth; from scipy.signal import butter,sosfiltfilt,fftconvolve,resample_poly; from scipy.ndimage import map_coordinates,gaussian_filter1d
def zeta(t): return re.sub(r'[Zz]','θ',re.sub(r'[Cc](?=[eiéíEIÉÍ])','θ',t)) # la z y la c de «cinco» como en Espana: el modelo sesea, pero si se escriben con la zeta griega las pronuncia bien
F=np.array([0,1500,2500,3500,4500,5500,6500,7750,9750,12500,22050.]); S_ES=np.array([0,.3,11.2,9.8,6,-1.2,.6,-5,-17.5,-10,-6.])-1
def ese(y,sr,G=S_ES,cuanto=1.): # la s de Espana es mas grave y silba menos. Solo toca los instantes de s (ruido agudo y fuerte)
    n=1024; h=128; w=np.hanning(n+1)[:-1]; N=len(y); p=np.pad(y,(n,n)); f=np.fft.rfftfreq(n,1/sr); K=1+(len(p)-n)//h; Z=np.fft.rfft(np.lib.stride_tricks.sliding_window_view(p,n)[::h]*w); P=np.abs(Z)**2; hi=P[:,(f>3200)&(f<14000)].sum(1); lo=P[:,(f>80)&(f<3000)].sum(1); T=np.percentile(hi+lo,95); r=10*np.log10((hi+1e-12)/(lo+1e-12)); a=10*np.log10((hi+1e-12)/T)
    m=np.clip((r+1)/5,0,1)*np.clip((a+24)/6,0,1); k=np.hanning(7); m=np.clip(np.convolve(m,k/k.sum(),'same')*1.15,0,1)*cuanto; Z=Z*10**(m[:,None]*np.interp(f,F,G)[None]/20); X=np.fft.irfft(Z,n)*w; o=np.zeros(len(p)); q=np.zeros(len(p))
    for i in range(len(X)): o[i*h:i*h+n]+=X[i]; q[i*h:i*h+n]+=w*w
    return (o/np.maximum(q,1e-6))[n:n+N]
def peine(y,sr,corte=2400,w=.27,lo=60,hi=420,m=16): # limpia el soplo de los agudos: cada latido de la banda alta se promedia un poco con el de antes y el de despues, alineados muestra a muestra. w: peso de cada vecino (.33 = media de los tres)
    p=parselmouth.Sound(y.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=lo,pitch_ceiling=hi,silence_threshold=.03,voicing_threshold=.5,octave_jump_cost=.6,voiced_unvoiced_cost=.2); q=p.selected_array['frequency']; t=p.xs(); n=len(y); v=q>0
    if v.sum()<3: return y
    I=np.arange(n,dtype=float); f=np.interp(I/sr,t[v],q[v]); s=np.interp(I/sr,t,v.astype(float)); k=np.hanning(int(.012*sr)); s=np.clip(np.convolve(s,k/k.sum(),'same')*1.6-.6,0,1); T=sr/f; a=sosfiltfilt(butter(4,corte,'hp',fs=sr,output='sos'),y); c=sosfiltfilt(butter(3,[1500,6500],'bp',fs=sr,output='sos'),y); W=np.hanning(int(.012*sr)); W/=W.sum(); O=[]; H=64; j=np.arange(0,n,H); e0=fftconvolve(c*c,W,'same')[::H]
    for sg in(-1,1): # vecino de antes y de despues: el retardo que mejor casa
        C=[]
        for g in range(-m,m+1,2): z=map_coordinates(c,[I+sg*(T+g)],order=1,mode='nearest'); C.append(fftconvolve(c*z,W,'same')[::H]/np.sqrt(np.maximum(1e-14,e0*fftconvolve(z*z,W,'same')[::H])))
        C=gaussian_filter1d(np.array(C),1.2,axis=1); i=C.argmax(0); r=C.max(0); u=np.clip(i,1,len(C)-2); A,B,D=(C[u+z,np.arange(len(u))] for z in(-1,0,1)); d=(i-m//2)*2+np.where((i==u)&(A+D-2*B<-1e-6),np.clip((A-D)/np.minimum(2*(A+D-2*B),-1e-6),-1,1)*2,0); d=np.interp(I,j,gaussian_filter1d(d.astype(float),1.)); O.append((map_coordinates(a,[I+sg*(T+d)],order=3,mode='nearest'),np.interp(I,j,np.clip((r-.25)/.35,0,1))))
    (A,ra),(B,rb)=O; wa,wb=s*w*ra,s*w*rb; return y-a+a*(1-wa-wb)+wa*A+wb*B
def _ruido(n,sr,fc,r,m=.35): k=int(np.ceil(n/sr*400))+8; X=np.fft.rfft(r.standard_normal(k)); f=np.fft.rfftfreq(k,1/400); v=np.fft.irfft(X*np.where(f>1.2,(np.maximum(f,1.5)/fc)**-m/(1+(f/fc)**6),0),k); return np.interp(np.arange(n)/sr*400,np.arange(k),v/v.std())
def tiembla(y,sr,tono=1.6,vol=.6,fc=60,semilla=0): # ninguna garganta repite dos latidos iguales: cada uno, un 1-2 % mas corto o mas largo. A la voz libre le faltaba la mitad
    r=np.random.default_rng(semilla); n=len(y); d=np.cumsum(_ruido(n,sr,fc,r)*tono/100); u=np.linspace(0,n-1,max(2,int(n/sr*2))); d-=np.interp(np.arange(n),u,np.interp(u,np.arange(n),d)); return map_coordinates(resample_poly(y,4,1),[(np.arange(n)+d)*4],order=3,mode='nearest')*10**(_ruido(n,sr,fc,r)*vol/20)
def pule(y,sr,semilla=0,tono=1.6,vol=.6,w=.27): return tiembla(peine(ese(y,sr),sr,w=w),sr,tono,vol,semilla=semilla)
