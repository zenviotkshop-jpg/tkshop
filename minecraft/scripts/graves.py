#!/usr/bin/env python3
"""Se le va la voz a grave al personaje? Uso: graves.py <episodio> [voz.wav] [voz_anterior.wav]
Lista las palabras normales (sin trucos de cinta ni otros personajes) cuyo tono cae mas de 6 semitonos por debajo de lo habitual: tiene que salir 0.
Con la voz anterior, avisa tambien de los golpes nuevos (chasquidos que salen de un silencio) y de cuanto se ha movido cada tramo respecto a la imagen."""
import sys,os,json,importlib.util,numpy as np; H=os.path.dirname(os.path.abspath(__file__)); sys.path[:0]=[H,H+'/../motor']; import voz as Z,parselmouth
ep=sys.argv[1]; f=sys.argv[2] if len(sys.argv)>2 else f'{ep}/voz.wav'; sp=importlib.util.spec_from_file_location('d',f'{ep}/direccion.py'); D=importlib.util.module_from_spec(sp); sp.loader.exec_module(D)
x,sr=Z.lee(f); T=json.load(open(f[:-4]+'.json')); S=json.load(open(f'{ep}/voz_fonemas.json')); p=parselmouth.Sound(x.astype(float),sr).to_pitch_ac(time_step=.005,pitch_floor=55,pitch_ceiling=520,silence_threshold=.04,voicing_threshold=.45,octave_cost=.012,octave_jump_cost=.5,voiced_unvoiced_cost=.15); t,q=p.xs(),p.selected_array['frequency']
G=[]; F=[]; k=0
for l,gs in D.FRASES.items():
    for tx,d in gs: n=len(tx.split(' ')); G.append((l,k,n,any(e in d for e in('frena','corre','hondo','coro','nota')) or d.get('voz','N')!='N')); k+=n
for l,k,n,ef in G:
    for j in range(k,k+n):
        h=q[(t>=T[j][0])&(t<=T[j][1])&(q>0)]
        if not ef and len(h)>3: F.append((T[j][0],l,S[j]['w'],np.median(h),np.percentile(h,8)))
M=np.median([r[3] for r in F]); L=[r for r in F if 12*np.log2(r[4]/M)<-6]; print(f'{len(F)} palabras normales, tono habitual {M:.0f} Hz | se van a grave: {len(L)}')
for r in L: print(f'   {r[0]:6.2f}s {r[1]} {r[2]:14s} baja a {r[4]:.0f} Hz ({12*np.log2(r[4]/M):+.1f} semitonos)')
if len(sys.argv)>3:
    a,_=Z.lee(sys.argv[3]); h=int(.004*sr); n=min(len(a),len(x))//h; E=lambda v:10*np.log10((v[:n*h].reshape(n,h)**2).mean(1)+1e-9); A,B=E(a),E(x); g=[i*h/sr for i in range(8,n-8) if B[i]>-55 and B[i]>max(np.median(B[i-6:i-2]),np.median(B[i+4:i+8]))+12 and B[i]>A[max(0,i-6):i+7].max()+8]; e=lambda v:20*np.log10(np.sqrt(Z.suave(v**2,sr,.012))[::32]+1e-4); m=int(.12*sr/32); r=[]
    for l,k,n,ef in G:
        u,v=int(max(0,T[k][0]-.1)*sr),int((T[k+n-1][1]+.1)*sr); P,Q=e(a[u:v]),e(x[u:v]); N=min(len(P),len(Q)); P,Q=P[:N]-P.mean(),Q[:N]-Q.mean(); r.append(abs(int(np.argmax([float((P[max(0,-i):N-max(0,i)]*Q[max(0,i):N-max(0,-i)]).sum()) for i in range(-m,m+1)]))-m)*32/sr*1000)
    print('golpes nuevos:',[round(z,2) for z in g] or 0,f'| se mueve respecto a la anterior: mediana {np.median(r):.0f} ms, maximo {max(r):.0f} ms (mas de 40 obliga a repetir el render)')
