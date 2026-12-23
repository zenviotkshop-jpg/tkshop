#!/usr/bin/env python3
"""Estira y afina silabas de la voz ya montada (cambia voz.wav y voz.json; volver a pasar alinear.py lo deshace).
Uso: canta.py <episodio> <palabra n> <ini,fin,nota MIDI,duracion[,pausa[,umbral]]> ...   ini y fin en segundos de voz.wav; umbral (0-1): cuanto mas alto, solo se estira lo mas fuerte de la vocal
Las palabras n, n+1... se quedan con el tiempo de cada silaba y todo lo que va detras se retrasa."""
import sys,json,wave,numpy as np,parselmouth
from parselmouth.praat import call
ep,n=sys.argv[1],int(sys.argv[2]); S=[tuple(map(float,a.split(','))) for a in sys.argv[3:]]
v=wave.open(f'{ep}/voz.wav'); sr=v.getframerate(); x=np.frombuffer(v.readframes(v.getnframes()),np.int16)/32768; P=json.load(open(f'{ep}/voz.json'))
def silaba(y,midi,dur,ultima,umbral=.45):
    m=.05; s=parselmouth.Sound(np.concatenate([np.zeros(int(m*sr)),y,np.zeros(int(m*sr))]),sr); d=len(y)/sr; M=call(s,'To Manipulation',.005,75,350)
    r=y.copy(); h=int(.01*sr); e=np.array([np.sqrt((r[i:i+h]**2).mean()) for i in range(0,len(r)-h,h)]); fu=np.flatnonzero(e>e.max()*umbral)*.01; a,b=m+max(.035,fu[0]),m+min(d-.03,fu[-1]+.01) # la vocal es lo que se estira
    k=(dur-(d-(b-a)))/(b-a); D=call('Create DurationTier','d',0,s.duration)
    for t,q in((0,1),(a,1),(a+.004,k),(b-.004,k),(b,1),(s.duration,1)): call(D,'Add point',t,q)
    f=440*2**((midi-69)/12); T=call('Create PitchTier','p',0,s.duration)
    for t in np.linspace(m,m+d,60):
        u=(t-a)/(b-a); sal=(t-m if t<a else a-m+(min(t,b)-a)*k); vib=.25*np.sin(2*np.pi*4.6*sal)*np.clip(u*1.6-.4,0,1); caida=-1.6*np.clip(.12-u,0,.12)/.12; call(T,'Add point',t,f*2**((vib+caida)/12))
    call([T,M],'Replace pitch tier'); call([D,M],'Replace duration tier'); z=call(M,'Get resynthesis (overlap-add)').values[0]; i=np.flatnonzero(np.abs(z)>np.abs(z).max()*.004); z=z[i[0]:i[-1]+1]
    g=np.ones(len(z)); q=int(.012*sr); g[:q]=np.linspace(0,1,q); q=int((min(.35,dur*.35) if ultima else .08)*sr); g[-q:]=np.cos(np.linspace(0,np.pi/2,q))**1.0; return z*g*(np.abs(y).max()/np.abs(z).max())
out=[x[:int(S[0][0]*sr)]]; pos=len(out[0])/sr; q=int(.004*sr)
for j,(a,b,midi,dur,*p) in enumerate(S):
    z=silaba(x[int(a*sr):int(b*sr)],midi,dur,j==len(S)-1,p[1] if len(p)>1 else .45); P[n+j]=[round(pos,3),round(pos+len(z)/sr,3)]; z=np.concatenate([z,np.zeros(int((p[0] if p else 0)*sr))]); out.append(z); pos+=len(z)/sr
fin=S[-1][1]; d=pos-fin; out.append(x[int(fin*sr):]); y=np.concatenate(out)
for k in range(n+len(S),len(P)): P[k]=[round(P[k][0]+d,3),round(P[k][1]+d,3)]
o=wave.open(f'{ep}/voz.wav','wb'); o.setnchannels(1); o.setsampwidth(2); o.setframerate(sr); o.writeframes((np.clip(y,-1,1)*32767).astype(np.int16).tobytes()); o.close(); json.dump(P,open(f'{ep}/voz.json','w')); print(f'todo lo de detras se retrasa {d:.2f} s; duracion {len(y)/sr:.2f} s')
