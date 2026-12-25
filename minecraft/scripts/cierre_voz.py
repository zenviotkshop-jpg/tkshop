#!/usr/bin/env python3
"""La voz del final comun (motor/cierre_guion.js) se graba una vez y se reutiliza: asi, en cada video solo se gastan creditos en la historia y en la frase del numero.
Uso: cierre_voz.py guarda <episodio>   despues de fonemas.py, con la voz ya aprobada -> motor/voz_cierre/voz.wav y fonemas.json
A partir de ahi es automatico: texto_voz.sh no pide las frases guardadas, y fonemas.py las pega en la grabacion nueva (pega). Una frase vale si dice exactamente lo mismo que la guardada; si cambia una palabra (el numero, por ejemplo), se pide otra vez solo esa.
     cierre_voz.py cambia <episodio> <otro>   si sube el numero cuando la voz ya esta grabada: pone en <episodio> la frase del numero que se grabo para <otro>. Despues, interpreta.py <episodio>
Se guarda la grabacion sin tocar, no la voz de Tuga: pasa por interpreta.py junto con el resto y suena igual."""
import sys,os,re,json,wave,numpy as np
H=os.path.dirname(os.path.abspath(__file__)); D=os.environ.get('VOZ_CIERRE',H+'/../motor/voz_cierre'); SR=44100; AIRE=.25
pal=lambda t: re.sub(r'\*!?|[~|]','',t).split(' ')
def lee(f): w=wave.open(f); assert (w.getframerate(),w.getnchannels())==(SR,1); return np.frombuffer(w.readframes(w.getnframes()),np.int16)/32768
def escribe(f,x): w=wave.open(f,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(np.round(np.clip(x,-1,1)*32767).astype(np.int16).tobytes()); w.close()
def guardadas(): # {linea: sus palabras}
    f=D+'/fonemas.json'; G={}
    for s in json.load(open(f)) if os.path.exists(f) else []: G.setdefault(s['l'],[]).append(s['w'])
    return G
def faltan(L): G=guardadas(); return [l for l in L if G.get(l[0])!=pal(l[1])]
def mueve(s,d): return {**s,'a':round(s['a']+d,3),'b':round(s['b']+d,3),'f':[[n,round(p+d,3),round(q+d,3)] for n,p,q in s['f']]}
def fuerza(x,S): return np.sqrt(np.mean(np.concatenate([x[int(s['a']*SR):int(s['b']*SR)] for s in S])**2))
def trozo(x,S,i,j): # el audio de las palabras i..j-1, cortado en los silencios de los lados
    a=max(S[i]['a']-AIRE,(S[i-1]['b']+S[i]['a'])/2 if i else 0,0); b=min(S[j-1]['b']+AIRE,(S[j-1]['b']+S[j]['a'])/2 if j<len(S) else len(x)/SR); y=x[int(a*SR):int(b*SR)].copy(); m=int(.01*SR); y[:m]*=np.linspace(0,1,m); y[-m:]*=np.linspace(1,0,m); return y,int(a*SR)/SR
def pega(L,x,S): # L: el guion entero; x,S: la grabacion nueva y sus sonidos, sin las frases guardadas
    G=guardadas(); viejas=[l[0] for l in L if G.get(l[0])==pal(l[1])]
    if not viejas: return x,S
    vx=lee(D+'/voz.wav'); VS=json.load(open(D+'/fonemas.json')); vx=vx*fuerza(x,S)/fuerza(vx,VS); X=[]; O=[]; t=0; k=0
    orden=list(G); sigue=lambda p,q: orden.index(q)==orden.index(p)+1 # el final corto se salta frases de la grabacion guardada
    while k<len(L): # por tandas de lineas seguidas de la misma grabacion
        v=L[k][0] in viejas; n=k+1
        while n<len(L) and (L[n][0] in viejas)==v and (not v or sigue(L[n-1][0],L[n][0])): n+=1
        ids={l[0] for l in L[k:n]}; z,Z=(vx,VS) if v else (x,S); q=[i for i,s in enumerate(Z) if s['l'] in ids]; assert q==list(range(q[0],q[-1]+1)),('no van seguidas',ids)
        if k==0: y,a=x[:int(min(len(x)/SR,Z[q[-1]]['b']+AIRE if n==len(L) or q[-1]+1==len(Z) else (Z[q[-1]]['b']+Z[q[-1]+1]['a'])/2)*SR)],0. # la historia empieza donde siempre: RESPIRA no se mueve
        else: y,a=trozo(z,Z,q[0],q[-1]+1)
        O+=[mueve(Z[i],t-a) for i in q]; X.append(y); t+=len(y)/SR; k=n
    print('final reutilizado:',' '.join(viejas)); return np.concatenate(X),O
def cambia(ep,otro): # la frase del numero, de silencio a silencio y con la fuerza que tenia; lo de antes no se mueve
    x,S=lee(f'{ep}/voz_original.wav'),json.load(open(f'{ep}/voz_fonemas.json')); y,Y=lee(f'{otro}/voz_original.wav'),json.load(open(f'{otro}/voz_fonemas.json')); p,q=[[i for i,s in enumerate(Z) if s['l']=='z3'] for Z in(S,Y)]
    v=lambda Z,i:' '.join(Z[k]['w'] for k in i); assert Z_IGUAL(v(S,p),v(Y,q)),('no es la misma frase',v(S,p),v(Y,q)); a=(S[p[0]-1]['b']+S[p[0]]['a'])/2; b=(S[p[-1]]['b']+S[p[-1]+1]['a'])/2; t,ini=trozo(y,Y,q[0],q[-1]+1); t=t*fuerza(x,[S[i] for i in p])/fuerza(y,[Y[i] for i in q])
    d=len(t)/SR-(b-a); N=S[:p[0]]+[mueve(Y[i],a-ini) for i in q]+[mueve(s,d) for s in S[p[-1]+1:]]; escribe(f'{ep}/voz_original.wav',np.concatenate([x[:int(a*SR)],t,x[int(b*SR):]])); json.dump(N,open(f'{ep}/voz_fonemas.json','w'),ensure_ascii=False); print('antes:',v(S,p),'| ahora:',v(Y,q),f'| lo que sigue se mueve {d:+.2f} s')
Z_IGUAL=lambda a,b: (a.split()[0],a.split()[-1])==(b.split()[0],b.split()[-1]) # «Tenemos ... suscriptores.»
if __name__=='__main__':
    if sys.argv[1]=='cambia': cambia(sys.argv[2],sys.argv[3]); sys.exit()
    assert sys.argv[1]=='guarda',__doc__; ep=sys.argv[2]; x=lee(f'{ep}/voz_original.wav'); S=json.load(open(f'{ep}/voz_fonemas.json')); q=[i for i,s in enumerate(S) if s['l'][0]=='z']; y,a=trozo(x,S,q[0],q[-1]+1)
    os.makedirs(D,exist_ok=True); escribe(D+'/voz.wav',y); json.dump([mueve(S[i],-a) for i in q],open(D+'/fonemas.json','w'),ensure_ascii=False); print('guardado:',' '.join(dict.fromkeys(S[i]['l'] for i in q)),f'| {len(q)} palabras, {len(y)/SR:.1f} s')
