import numpy as np, wave, sys, json
SR=44100
tm=json.load(open('build/timemap_rec.json'))
f=lambda t: float(np.interp(t,tm['o'],tm['n'],left=t+tm['n'][0]-tm['o'][0],right=t+tm['n'][-1]-tm['o'][-1]))
T=float(sys.argv[2]); N=int(SR*T)
def load(p):
    w=wave.open(p);c=w.getnchannels();x=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,c)/32768
    return np.repeat(x,2,1) if c==1 else x
G_VOZ,G_SFX,G_MUS,G_MUS_VOTE=1.0,0.32,0.055,0.08
voz=load('assets/voz_rec.wav')[:N]
def comp(x,th=0.18,ratio=3.0):
    a=np.abs(x).max(1); env=np.convolve(a,np.ones(441)/441,'same')
    g=np.where(env>th,(th+(env-th)/ratio)/np.maximum(env,1e-9),1.0); return x*g[:,None]
voz=comp(voz); voz=voz/np.abs(voz).max()*0.9
vmix=np.zeros((N,2)); vmix[:len(voz)]=voz
venv=np.convolve(np.abs(vmix[:,0]),np.ones(4410)/4410,'same'); duck=1-0.55*np.clip(venv/0.05,0,1)
mix=np.zeros((N,2)); tt=np.arange(N)/SR
m=load('sfx/music.wav'); m=np.tile(m,(2,1))[:N]
env=np.full(N,G_MUS); env[(tt>=f(47.7))&(tt<f(50.5))]=0; env[tt>=f(50.5)]=G_MUS_VOTE
env*=np.clip((T-tt)/1.0,0,1)*np.clip(tt/0.3,0,1)
mix+=m*(env*duck)[:,None]
S={k:load(f'sfx/{k}.wav') for k in ['whoosh','pop','ting','sparkle','spray','notif','cash','boom','scratch','boing','tick']}
ev=[(0.05,'whoosh',.5),(0.12,'pop',.7),(1.52,'pop',.6),(2.56,'pop',.6),(3.88,'pop',.6),(5.45,'notif',.7),(7.1,'whoosh',.5),(8.0,'pop',.6),(9.2,'boom',.7),
(10.8,'whoosh',.5),(10.88,'pop',.6),(13.6,'pop',.6),(15.5,'whoosh',.5),(16.4,'pop',.5),(16.64,'pop',.5),(17.84,'boing',.7),(18.5,'whoosh',.6),(18.76,'pop',.6),
(20.5,'whoosh',.5),(21.35,'sparkle',.4),(22.46,'pop',.6),(23.9,'scratch',.6),(24.4,'whoosh',.5),(25.25,'sparkle',.4),(26.93,'pop',.6),(27.8,'scratch',.6),
(28.2,'whoosh',.5),(29.05,'sparkle',.4),(30.48,'pop',.6),(31.6,'scratch',.6),(31.9,'whoosh',.5),(32.9,'sparkle',.6),(33.44,'pop',.7),(34.88,'pop',.7),(35.52,'pop',.7),
(37.1,'whoosh',.5),(37.3,'tick',.8),(37.55,'tick',.8),(37.8,'tick',.8),(38.05,'tick',.8),(38.3,'tick',.8),(38.49,'ting',.9),(38.49,'sparkle',.6),(38.7,'pop',.6),
(39.7,'whoosh',.5),(40.16,'pop',.6),(42.0,'whoosh',.6),(42.72,'pop',.6),(43.84,'whoosh',.5),(44.0,'whoosh',.4),(46.3,'whoosh',.5),(48.0,'boom',.6),(49.44,'boom',.9),
(50.5,'whoosh',.6),(50.55,'pop',.6),(52.0,'pop',.7),(52.72,'pop',.7),(53.6,'pop',.7),(54.24,'ting',.6),(55.44,'pop',.6)]
fx=np.zeros((N,2))
for t,k,g in ev:
    i=int(f(t)*SR); x=S[k]
    if i<0 or i>=N: continue
    j=min(N,i+len(x)); fx[i:j]+=x[:j-i]*g*G_SFX
fx*=(0.5+0.5*duck)[:,None]
mix+=fx+vmix*G_VOZ
mix/=max(1,np.abs(mix).max()/0.95)
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close();print('mix ok')
