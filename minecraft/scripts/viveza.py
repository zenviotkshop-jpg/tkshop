#!/usr/bin/env python3
"""Suena viva o a robot? Compara cada latido de la voz con el siguiente. Uso: viveza.py voz.wav [otra.wav ...]   (poner siempre al lado la grabacion sin tocar)
Una voz viva cambia siempre un poco: en Enzo, el 28 % de los latidos son claramente distintos del anterior. Las versiones que el canal oyo roboticas: 9-17 %.
Es el unico medidor que ha coincidido con lo que oye el canal (DNSMOS, nota_voz.py, no)."""
import sys,numpy as np,librosa,parselmouth; from concurrent.futures import ProcessPoolExecutor
def f(n):
    x,sr=librosa.load(n,sr=22050); x=x[:int(110*sr)]; x=x/np.sqrt((x[np.abs(x)>.01]**2).mean()); s=parselmouth.Sound(x.astype(float),sr); p=s.to_pitch_ac(time_step=.01,pitch_floor=80,pitch_ceiling=480,silence_threshold=.06,voicing_threshold=.6,octave_cost=.02,octave_jump_cost=.6,voiced_unvoiced_cost=.2); q=p.selected_array['frequency']; t=p.xs(); R=[]; C=[]; W=int(.046*sr); w=np.hanning(W); D=[]
    
    M=librosa.feature.melspectrogram(y=x.astype(np.float32),sr=sr,n_fft=512,win_length=512,hop_length=220,n_mels=40,fmin=200,fmax=8000); M=10*np.log10(M+1e-8)
    for i in range(2,len(q)-2):
        if (q[i-2:i+3]>0).all():
            T=sr/q[i]; a=int(t[i]*sr); L=int(round(T))
            best=-1
            for d in range(int(T*.94),int(T*1.06)+2):
                u,v=x[a-d:a],x[a:a+d]
                if len(v)<d or a-d<0: continue
                c=(u@v)/np.sqrt((u@u)*(v@v)+1e-12); best=max(best,c)
            R.append(best); z=x[a-W//2:a-W//2+W]
            if len(z)==W:
                c=np.fft.irfft(20*np.log10(np.abs(np.fft.rfft(z*w,4096))+1e-6)); k=int(round(T)); r=np.arange(int(sr/480),int(sr/80)); pk=c[max(1,k-6):k+7].max(); P=np.polyfit(r,c[r],1); C.append(pk-np.polyval(P,k))
            k=min(int(t[i]*sr/220),M.shape[1]-2); D.append(np.abs(M[:,k+1]-M[:,k]).mean())
    R=np.array(R); return n,f"latidos seguidos: parecido mediana {np.median(R):.4f}, casi iguales (>.995) {(R>.995).mean()*100:.1f}%, muy distintos (<.9) {(R<.9).mean()*100:.1f}% | pico cepstral {np.mean(C):.2f} | cambio de timbre por 10 ms {np.mean(D):.2f} dB | tono {np.median(q[q>0]):.0f}"
if __name__=='__main__':
    with ProcessPoolExecutor(4) as ex:
        for n,r in ex.map(f,sys.argv[1:]): print(f"{n.split('/')[-1]:26s}",r)
