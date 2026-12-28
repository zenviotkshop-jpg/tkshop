import numpy as np, wave, sys
SR=44100;T=float(sys.argv[2]);N=int(SR*T)
def load(p):
    w=wave.open(p);c=w.getnchannels();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,c)/32768
    return np.repeat(x,2,1) if c==1 else x
S={k:load(f'../sfx/{k}.wav') for k in ['whoosh','pop','ting','sparkle','boom','cash','tick','notif']}
rng=np.random.default_rng(3);tt=lambda d:np.arange(int(SR*d))/SR
def st(x):return np.stack([x,x],1)
# riser (antes de la revelación)
d=1.4;t=tt(d);n=rng.standard_normal(len(t));f=np.cumsum(200+1800*(t/d)**2)/SR
S['riser']=st((np.sin(2*np.pi*f)*.25+np.convolve(n,np.ones(6)/6,'same')*.35)*(t/d)**2)
# cepillado (ruido filtrado con vaivén)
d=1.4;t=tt(d);n=rng.standard_normal(len(t));hp=n-np.convolve(n,np.ones(4)/4,'same')
S['brush']=st(hp*(.5+.5*np.abs(np.sin(2*np.pi*7*t)))*.35*np.minimum(1,t*10)*np.minimum(1,(d-t)*10))
# salpicadura
d=.35;t=tt(d);n=rng.standard_normal(len(t));S['splat']=st(np.convolve(n,np.ones(10)/10,'same')*np.exp(-t*14)*1.2+np.sin(2*np.pi*(300-500*t)*t)*np.exp(-t*20)*.5)
# obturador de cámara
d=.12;t=tt(d);n=rng.standard_normal(len(t));S['shutter']=st(n*np.exp(-t*60)*.7+np.concatenate([np.zeros(int(SR*.05)),n[:len(t)-int(SR*.05)]*np.exp(-t[:len(t)-int(SR*.05)]*70)*.6]))
mix=np.zeros((N,2))
def add(k,t0,g):
    x=S[k];i=int(t0*SR)
    if i>=N:return
    j=min(N,i+len(x));mix[i:j]+=x[:j-i]*g
# música propia (sin copyright) muy baja; el usuario puede poner un sonido tendencia encima
m=load('../sfx/music.wav')[:N];env=np.full(N,.10);tv=np.arange(N)/SR;env[tv<8.2]=.06;env*=np.clip((T-tv)/1.2,0,1)
mix[:len(m)]+=m*env[:len(m),None]
ev=[(0.05,'whoosh',.5),(0.55,'pop',.6),(1.0,'splat',.7),(1.15,'pop',.6),(1.6,'splat',.7),(1.7,'pop',.6),(2.15,'splat',.7),
(2.95,'whoosh',.6),(3.6,'pop',.7),(4.2,'pop',.7),(5.75,'whoosh',.6),(6.7,'pop',.6),(7.3,'shutter',.9),
(6.8,'riser',.8),(8.2,'boom',1.0),(8.2,'sparkle',.6),(9.3,'pop',.6),(9.6,'pop',.6),(10.0,'pop',.6),
(11.0,'whoosh',.5),(11.0,'pop',.7),(11.75,'pop',.5),(12.45,'pop',.7),(12.45,'brush',.8),(13.9,'pop',.7),(14.1,'tick',.6),(14.4,'tick',.6),(14.7,'tick',.6),(15.35,'pop',.7),(15.4,'sparkle',.7),
(16.8,'whoosh',.6),(17.6,'whoosh',.4),(18.5,'ting',.9),(18.5,'sparkle',.6),(18.9,'pop',.6),(19.4,'pop',.6),
(20.6,'whoosh',.6),(21.2,'brush',.9),(21.4,'pop',.5),(22.6,'ting',1.0),(22.6,'sparkle',.7),(22.4,'pop',.6),
(25.4,'whoosh',.6),(25.4,'boom',.6),(25.7,'pop',.6),(26.7,'pop',.6),(27.4,'cash',.8),(27.7,'pop',.6),
(29.2,'whoosh',.5),(29.4,'pop',.7),(30.3,'tick',1.0),(30.32,'pop',.8),(30.5,'sparkle',.6)]
for t0,k,g in ev: add(k,t0,g*.75)
mix/=max(1,np.abs(mix).max()/0.95)
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close();print('mix ok')
