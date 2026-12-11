import json,sys,numpy as np,wave
v=sys.argv[1];d=json.load(open(f'sfx-{v}.json'));SR=44100
N=int((d['DUR']+.3)*SR);out=np.zeros(N);rng=np.random.default_rng(1)
def env(n,a,dec):t=np.arange(n)/SR;return np.minimum(1,t/max(a,1e-4))*np.exp(-t/dec)
def bp(x,lo,hi):
  X=np.fft.rfft(x);f=np.fft.rfftfreq(len(x),1/SR);X[(f<lo)|(f>hi)]=0;return np.fft.irfft(X,len(x))
def whoosh():
  n=int(.42*SR);x=rng.standard_normal(n);y=np.zeros(n);seg=n//12
  for i in range(12):
    s=slice(i*seg,(i+1)*seg+seg);c=300*(13.3**(i/11));y[s][:len(bp(x[s],c*.6,c*1.6))]+=bp(x[s],c*.6,c*1.6)*np.hanning(len(x[s]))
  return y*np.sin(np.linspace(0,np.pi,n))**1.5*.5
def impact():
  n=int(.7*SR);t=np.arange(n)/SR;f=55+60*np.exp(-t*30)
  return (np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.002,.22)*.9+bp(rng.standard_normal(n),80,3000)*env(n,.001,.03)*.5)
def click():n=int(.015*SR);return bp(rng.standard_normal(n),2000,4500)*env(n,.0005,.003)*.6
def pop():n=int(.08*SR);t=np.arange(n)/SR;f=600*np.exp(-t*12)+250;return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.002,.03)*.45
def tick():n=int(.025*SR);t=np.arange(n)/SR;return np.sin(2*np.pi*2400*t)*env(n,.0005,.006)*.25
def riser():
  n=int(.62*SR);t=np.arange(n)/SR;f=200*(8**(t/t[-1]))
  return (np.sin(2*np.pi*np.cumsum(f)/SR)*.25+bp(rng.standard_normal(n),1500,8000)*.25)*(t/t[-1])**2
def kick():n=int(.25*SR);t=np.arange(n)/SR;f=45+90*np.exp(-t*40);return np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.001,.08)*.35
def glitch():
  n=int(.32*SR);x=rng.standard_normal(n)*.5;g=np.repeat(rng.random(n//600+1)>.45,600)[:n];return bp(x,300,6000)*g*.6+np.sign(np.sin(2*np.pi*90*np.arange(n)/SR))*g*.08
def typ():n=int(.02*SR);return bp(rng.standard_normal(n),1200,3500)*env(n,.0005,.004)*.35
G={'glitch':glitch,'type':typ,'whoosh':whoosh,'impact':impact,'click':click,'pop':pop,'tick':tick,'riser':riser,'kick':kick}
cache={}
ev=list(d['SFX'])
for t,k in ev:
  if k not in cache:cache[k]=G[k]()
  s=cache[k];i=int(t*SR);j=min(N,i+len(s));
  if i<N: out[i:j]+=s[:j-i]
out=np.tanh(out*1.2)*.8
w=wave.open(f'sfx-{v}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype('<i2').tobytes());w.close()
