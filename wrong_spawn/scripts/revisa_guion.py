#!/usr/bin/env python3
"""Revisa un guion antes de grabar nada: cuanto va a durar, si se parece demasiado a una referencia y si repite frases de otros episodios.
Uso: revisa_guion.py <ep/guion.md> [--ppm 165] [--min 12] [--max 14.5]
Formato: '## titulo' abre cada capitulo; lo que va entre [corchetes] es lo que se ve y no cuenta; lo demas es lo que se dice.
Acaba con error si la duracion no entra o si hay frases copiadas."""
import sys,re,os,glob,argparse,unicodedata
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..'); N=7 # siete palabras seguidas iguales ya no son casualidad
def limpia(t): return re.findall(r"[a-z0-9']+",unicodedata.normalize('NFKD',t.lower().replace('\u2019',"'")).encode('ascii','ignore').decode())
def hablado(t): t=re.sub(r'<!--.*?-->|\[[^\]]*\]','',t,flags=re.S); return '\n'.join(l for l in t.split('\n') if not l.startswith('#'))
def trozos(p,n=N): return {tuple(p[i:i+n]) for i in range(len(p)-n+1)}
def iguales(p,otro): # frases del guion que estan tal cual en el otro texto, juntando las que se solapan
    G=trozos(otro); o=[]; i=0
    while i<=len(p)-N:
        if tuple(p[i:i+N]) in G:
            j=i+N
            while j<len(p) and tuple(p[j-N+1:j+1]) in G: j+=1
            o.append(' '.join(p[i:j])); i=j
        else: i+=1
    return o
def main():
    a=argparse.ArgumentParser(); a.add_argument('guion'); a.add_argument('--ppm',type=float,default=165); a.add_argument('--min',type=float,default=12); a.add_argument('--max',type=float,default=14.5); a=a.parse_args()
    t=open(a.guion,encoding='utf-8').read(); mal=0; caps=re.split(r'^## +',t,flags=re.M)[1:]; total=0
    if not caps: sys.exit("El guion no tiene capitulos: cada uno empieza con '## titulo'")
    for c in caps:
        n=len(limpia(hablado(c.split('\n',1)[1] if '\n' in c else ''))); v=len(re.findall(r'\[[^\]]+\]',c)); s=n/a.ppm*60; print(f"{int(total/a.ppm):02d}:{int(total/a.ppm*60)%60:02d}  {c.splitlines()[0][:48]:48} {n:5} palabras  {s:4.0f} s  {v:3} planos{'  <- un plano cada '+str(round(s/v))+' s, se hace largo' if v and s/v>9 else '  <- sin planos' if not v else ''}"); total+=n
    m=total/a.ppm; ok=a.min<=m<=a.max; mal+=not ok; print(f"\nTotal: {total} palabras, unos {m:.1f} minutos a {a.ppm:.0f} por minuto ({'bien' if ok else f'fuera de {a.min:g}-{a.max:g}'})")
    P=limpia(hablado(t)); yo=os.path.abspath(a.guion)
    for f in sorted(glob.glob(f'{R}/referencias/*/transcripcion.txt')):
        q=iguales(P,limpia(re.sub(r'^\[[\d:]+\]','',open(f,encoding='utf-8').read(),flags=re.M))); mal+=bool(q); print(f"Referencia {f.split(os.sep)[-2]}: {len(q)} frases copiadas"+''.join(f'\n   COPIADA: {x}' for x in q))
    for f in sorted(glob.glob(f'{R}/ep*/guion.md')):
        if os.path.abspath(f)!=yo: q=iguales(P,limpia(hablado(open(f,encoding='utf-8').read()))); print(f"Episodio {f.split(os.sep)[-2]}: {len(q)} frases repetidas"+''.join(f'\n   repetida: {x}' for x in q))
    sys.exit(1 if mal else 0)
if __name__=='__main__': main()
