import sys,wave,subprocess,numpy as np
w=wave.open(sys.argv[1]);sr=w.getframerate();x=np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
H=sr//100;n=len(x)//H;e=np.sqrt((x[:n*H].reshape(n,H)**2).mean(1));db=20*np.log10(e+1e-6)
new=(db>-38).astype(float)
words=[(float(a),float(b),t) for a,b,t in (l.strip().split(' ',2) for l in open(sys.argv[2],encoding='utf8'))]
m=int((words[-1][1]+1)*100);orig=np.zeros(m)
for a,b,_ in words: orig[int(a*100):int(b*100)+1]=1
# pausas reales del audio nuevo
out=subprocess.run(['ffmpeg','-i',sys.argv[1],'-af','silencedetect=n=-38dB:d=0.15','-f','null','-'],capture_output=True,text=True).stderr
import re
ends=[float(v) for v in re.findall(r'silence_end: ([0-9.]+)',out)]
starts=[float(v) for v in re.findall(r'silence_start: ([0-9.]+)',out)]
N,M=len(orig),len(new);band=400;INF=1e9
D=np.full((N+1,M+1),INF,dtype=np.float32);D[0,0]=0;P=np.zeros((N+1,M+1),dtype=np.int8)
for i in range(1,N+1):
    c=int(i*M/N);lo=max(1,c-band);hi=min(M,c+band)
    for j in range(lo,hi+1):
        cost=abs(orig[i-1]-new[j-1]);a=D[i-1,j-1];b=D[i-1,j]+0.2;cc=D[i,j-1]+0.2
        if a<=b and a<=cc: D[i,j]=cost+a;P[i,j]=0
        elif b<=cc: D[i,j]=cost+b;P[i,j]=1
        else: D[i,j]=cost+cc;P[i,j]=2
i,j=N,M;mp=np.zeros(N+1)
while i>0 and j>0:
    mp[i]=j;p=P[i,j]
    if p==0:i-=1;j-=1
    elif p==1:i-=1
    else:j-=1
f=lambda t: mp[min(N,max(1,int(round(t*100))))]/100
# anclas: inicio de cada frase (tras hueco >=0.15) ajustado a la pausa real más cercana
anc=[(words[0][0],f(words[0][0]))]
for k in range(1,len(words)):
    if words[k][0]-words[k-1][1]>=0.15:
        g=f(words[k][0]);best=min(ends,key=lambda e:abs(e-g)) if ends else g
        anc.append((words[k][0],best if abs(best-g)<0.6 else g))
anc.append((words[-1][1],f(words[-1][1])))
anc=sorted(set(anc));o=[];nn=[]
for a,b in anc:
    if not nn or (b>nn[-1]+0.05 and a>o[-1]+0.05): o.append(a);nn.append(b)
for a,b in zip(o,nn): print(f'{a:.2f}->{b:.2f}',end='  ')
print()
fi=lambda t: float(np.interp(t,o,nn))
with open(sys.argv[3],'w') as fo:
    for a,b,t in words: fo.write(f'{fi(a):.3f} {fi(b):.3f} {t}\n')
import json;json.dump({'o':o,'n':nn},open(sys.argv[4],'w'))
