#!/usr/bin/env python3
"""Que planos ya renderizados se han quedado antiguos despues de un retoque, para rehacer solo esos.
cambian.py <episodio> <carpeta_fotogramas> [-q]   (-q: quita sus fotogramas; despues, render_final.sh hace solo los que faltan)
Pinta dos fotogramas de cada plano con el codigo de ahora (un minuto) y los compara con los que hay en la carpeta.
Si cambian los tiempos (voz nueva o guion), no vale: hay que renderizar el video entero."""
import sys,json,os,subprocess,tempfile,math; from concurrent.futures import ProcessPoolExecutor; import numpy as np; from PIL import Image
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); EN=(.2,.8)
def dif(x):
    n,a,b=x
    if not os.path.exists(b): return n,-1
    a,b=(np.asarray(Image.open(f).convert('RGB')).astype(int) for f in(a,b)); return n,int((np.abs(a-b).max(2)>12).sum())
if __name__=='__main__':
    ep,F=sys.argv[1:3]; subprocess.run(['npx','esbuild',f'{ep}/main.js','--bundle','--format=iife',f'--outfile=build/{ep}.js','--log-level=error'],cwd=R,check=True)
    P=json.load(open(f'{R}/build/{ep}.json'))['planos']; fr=[(n+1,round((a+(b-a)*k)*30)) for n,(a,b) in enumerate(P) for k in EN]
    with tempfile.TemporaryDirectory() as O:
        ps=[subprocess.Popen(['node','scripts/render.cjs',ep,'hoja',','.join(repr(f/30) for _,f in fr),O,f'{k}/4'],cwd=R,stdout=subprocess.DEVNULL) for k in range(4)]; assert all([p.wait()==0 for p in ps])
        with ProcessPoolExecutor(4) as ex: D=list(ex.map(dif,[(n,f'{O}/{i:03d}.jpg',f'{F}/f{f:05d}.jpg') for i,(n,f) in enumerate(fr)]))
    falta=sorted({n for n,k in D if k<0}); L=sorted({n for n,k in D if k>400}); print(len(P),'planos | antiguos:',L or 'ninguno',*(['| sin renderizar:',falta] if falta else []))
    if '-q' in sys.argv:
        q=[f'{F}/f{i:05d}.jpg' for n in L for i in range(math.floor(P[n-1][0]*30),math.ceil(P[n-1][1]*30)+1) if P[n-1][0]-1e-6<=i/30<P[n-1][1]-1e-6]; q=[f for f in q if os.path.exists(f)]; [os.remove(f) for f in q]; print('fotogramas quitados:',len(q))
