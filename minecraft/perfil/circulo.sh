#!/bin/bash
# circulo.sh <carpeta> <salida.png>: cada PNG recortado en circulo, grande y a 98 y 48 px, sobre fondo claro y oscuro
python3 - "$1" "$2" <<'PY'
import sys,glob
from PIL import Image,ImageDraw
F=sorted(glob.glob(sys.argv[1]+'/*.png'));W=420;H=560;o=Image.new('RGB',(W*len(F),H),'#ffffff');d=ImageDraw.Draw(o);d.rectangle([0,430,W*len(F),H],fill='#0f0f0f')
def cir(im,n):
    a=im.convert('RGB').resize((n,n),Image.LANCZOS);m=Image.new('L',(n*4,n*4),0);ImageDraw.Draw(m).ellipse([0,0,n*4-1,n*4-1],fill=255);return a,m.resize((n,n),Image.LANCZOS)
for i,f in enumerate(F):
    im=Image.open(f)
    for n,x,y in((400,10,15),(98,60,446),(48,220,470),(32,320,480)): a,m=cir(im,n);o.paste(a,(i*W+x,y),m)
o.save(sys.argv[2])
PY
