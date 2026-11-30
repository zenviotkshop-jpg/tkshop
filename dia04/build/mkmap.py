# Mapa de tiempos: audio nuevo (words_new) -> guion de la animación (words.txt), alineando palabras iguales
import sys,difflib,json
rd=lambda p:[(float(a),float(b),w) for a,b,w in (l.strip().split(' ',2) for l in open(p,encoding='utf8') if l.strip())]
O=rd('words.txt'); N=rd(sys.argv[1])
sm=difflib.SequenceMatcher(None,[w for _,_,w in O],[w for _,_,w in N],autojunk=False)
o=[];n=[]
for blk in sm.get_matching_blocks():
    for k in range(blk.size):
        oa,na=O[blk.a+k][0],N[blk.b+k][0]
        if not n or (na>n[-1]+0.05 and oa>o[-1]+0.05): o.append(oa);n.append(na)
o.append(o[-1]+10);n.append(n[-1]+10)
json.dump({'o':o,'n':n},open('timemap.json','w'));print(len(o),'anclas')
