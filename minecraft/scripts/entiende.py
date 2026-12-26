#!/usr/bin/env python3
"""Lo que entiende un oyente (Whisper) de la voz YA montada: con sus trucos de cinta y, si se le da, con la musica y los efectos encima. Va por tramos de unos 25 s, que es lo que cuesta lo mismo que una frase suelta.
Uso: QWEN=<carpeta> entiende.py <episodio> [mezcla.wav o video]"""
import sys,os,json,tempfile,subprocess,re,numpy as np,soundfile as sf; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import alinear; from voz_nueva import falla
ep=sys.argv[1]; V=json.load(open(f'{ep}/voz.json')); a=sys.argv[2] if len(sys.argv)>2 else f'{ep}/voz.wav'; LARGO=27.; T=tempfile.mkdtemp(); subprocess.run(['ffmpeg','-v','error','-y','-i',a,'-vn','-ac','1','-ar','16000',T+'/a.wav'],check=True); x,sr=sf.read(T+'/a.wav')
L=[]; k=0
for l in alinear.guion(ep): t=re.sub(r'\*!?|[~|]','',l[1]); n=len(t.split()); L.append((l[0],t,V[k][0],V[k+n-1][1])); k+=n
assert k==len(V),(k,len(V)); B=[]; F=[]
for l in L: # tramos: varias lineas seguidas, sin pasar de LARGO
    if B and l[3]-B[-1][0][2]<LARGO: B[-1].append(l)
    else: B.append([l])
for i,b in enumerate(B): p=max(0,b[0][2]-.18); q=min(b[-1][3]+.25,(b[-1][3]+B[i+1][0][2])/2 if i+1<len(B) else 1e9); f=f'{T}/{i}.wav'; sf.write(f,x[int(p*sr):int(q*sr)],sr); F.append(f)
W=T+'/t.json'; json.dump(dict(whisper=os.environ['QWEN']+'/whisper',oye=F),open(W,'w')); subprocess.run([os.environ['QWEN']+'/py',H+'/../motor/clona.py',W],check=True,env={**os.environ,'HF_HUB_OFFLINE':'1','OMP_NUM_THREADS':str(os.cpu_count())},stderr=subprocess.DEVNULL); O=json.load(open(T+'/t_oido.json')); m=0
for b,f in zip(B,F): k=falla(' '.join(l[1] for l in b),O[f]); m+=len(k); print(f'{b[0][0]}-{b[-1][0]} ({b[0][2]:.1f}-{b[-1][3]:.1f} s)  {k or "todo"}'+(f'\n     se oye: «{O[f]}»' if k else ''))
print(f'{ep}: {len(V)} palabras, {m} sitios donde no se entiende lo escrito')
