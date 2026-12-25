# «Las doce uvas» recortada, con una sola musica de fondo (scripts/mezcla_fondo.py). Solo suenan los efectos sin los que no se entiende lo que pasa: ocho en minuto y medio
from sonido import *
EFECTOS=dict(dong=(lambda:campana(116.5,4),-3),puf=(puf,-6),otrolado=(otrolado,-8),estallido=(estallido,-6),aparece=(brillo,-9))
def momentos(M): # la primera vez que suena cada cosa a partir de una palabra
    q=lambda ef,t:next((x for x in M.cuando(ef,t-.6)),t); i,f=M.ini,M.fin
    return dict(campana=q('dong',i('a2')),puf=q('puf',i('a2',5)),tarde=q('dong',i('d2',6)),otro=q('otrolado',i('d3',3)),ultima=q('dong',i('f8',1)),fin_=f('f8')+.05,vuelven=q('estallido',i('g1')),busca=q('puf',f('g4')),aparece=q('aparece',i('h4',7)))
def suenan(M): m=momentos(M); return [(m[k],n,g) for k,n,g in(('campana','dong',.8),('puf','puf',1),('tarde','dong',1),('otro','otrolado',.8),('ultima','dong',.9),('vuelven','estallido',.9),('busca','puf',.7),('aparece','aparece',1))]
def guion_musical(M): # (segundo, capas) y silencios. El tema no cambia nunca: solo se le quitan y ponen capas
    i,f,m=M.ini,M.fin,momentos(M); tu=i('e4')-.05; uno=i('g2',5)-.03
    return [(0,1.2),(m['puf'],1.2),(m['puf']+.7,.7),(i('a4'),1.2),(i('c1'),1.8),(i('d1'),2.4),(m['tarde'],3),(m['tarde']+1,.6),(i('e2'),.9),(tu-.3,1.4),(i('e5'),1.6),(i('f1'),2),(i('f6'),2.2),(i('f8'),2.6),(m['fin_'],3),(i('g1'),3),(uno-.2,2.6),(uno+.4,.6),(i('g4'),1),(i('h2'),1.5),(i('h4'),2.2),(m['aparece'],3),(i('h5'),1.6),(i('z3'),1.6),(i('z5'),2.2),(i('z6'),3),(M.D,3)], \
           [(m['puf']-.04,m['puf']+.55),(m['tarde']-.04,m['tarde']+1.1),(tu,tu+.30),(m['fin_'],m['vuelven']),(uno-.05,uno+.55),(m['aparece']-.55,m['aparece'])]
