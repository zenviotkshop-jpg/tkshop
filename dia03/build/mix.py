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
env=np.full(N,G_MUS); env[(tt>=f(41.66))&(tt<f(44.25))]=0; env[tt>=f(44.25)]=G_MUS_VOTE
env*=np.clip((T-tt)/1.0,0,1)*np.clip(tt/0.3,0,1)
mix+=m*(env*duck)[:,None]
S={k:load(f'sfx/{k}.wav') for k in ['whoosh','pop','ting','sparkle','spray','notif','cash','boom','scratch','boing','tick']}
ev=[(0.05,'whoosh',.5),(0.12,'pop',.7),(1.44,'pop',.6),(2.84,'pop',.6),(4.45,'whoosh',.6),(5.0,'tick',.8),(7.2,'boom',.8),(7.6,'pop',.5),(8.48,'scratch',.5),
(10.0,'whoosh',.5),(10.7,'pop',.6),(12.4,'boom',.5),(13.5,'pop',.6),(15.5,'whoosh',.5),(16.55,'boing',.7),(17.8,'whoosh',.5),(17.95,'notif',.7),(18.1,'cash',.6),
(19.2,'sparkle',.6),(20.6,'pop',.7),(21.7,'tick',.8),(22.2,'tick',.8),(22.7,'tick',.8),(23.25,'whoosh',.6),(24.87,'boom',.8),(24.9,'scratch',.5),(25.5,'pop',.6),
(27.5,'whoosh',.5),(28.84,'spray',.7),(29.3,'spray',.6),(31.07,'ting',.9),(31.07,'sparkle',.6),(31.2,'pop',.6),(32.0,'pop',.6),(32.84,'whoosh',.6),(32.9,'pop',.6),
(35.25,'pop',.6),(36.6,'whoosh',.5),(39.0,'whoosh',.6),(40.9,'sparkle',.6),(41.7,'notif',.7),(42.0,'boom',.7),(43.04,'notif',.7),(44.25,'whoosh',.6),(44.3,'pop',.6),
(45.76,'pop',.7),(46.56,'pop',.7),(47.52,'pop',.7),(48.16,'ting',.6),(49.36,'pop',.6)]
fx=np.zeros((N,2))
for t,k,g in ev:
    i=int(f(t)*SR); x=S[k]
    if i<0 or i>=N: continue
    j=min(N,i+len(x)); fx[i:j]+=x[:j-i]*g*G_SFX
fx*=(0.5+0.5*duck)[:,None]
mix+=fx+vmix*G_VOZ
mix/=max(1,np.abs(mix).max()/0.95)
w=wave.open(sys.argv[1],'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close();print('mix ok')
