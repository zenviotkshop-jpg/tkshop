"""Direccion de la voz, frase a frase, como a un narrador. Lo que no se pone usa GENERAL.
v = velocidad (menos de 1, mas despacio) | t = semitonos sobre el tono general | g = volumen en dB | techo = Hz a partir de los que se frenan los agudos | m = melodia (menos de 1, mas contenida) | d = segundos de pausa despues | i = cuanto se conserva de las pausas de dentro (1 = todas)"""
GENERAL=dict(tono=5,techo=250,garganta=1.12,v=.90,t=0,g=0,m=1,d=.24,i=.38)
LINEAS=dict(
 a1=dict(v=.90,d=.15), a2=dict(v=.85,t=-.4,d=.34), a3=dict(v=.90,d=.20,i=.5), a4=dict(v=.92,d=.10), a5=dict(v=.97,t=.6,g=1.2,d=.50), a6=dict(v=.87,t=-.3,d=.40,i=.8),
 b1=dict(v=.93,t=.3,d=.18), b2=dict(v=.92,d=.16,i=.6), b3=dict(v=.90,t=.3,d=.40), c1=dict(v=.86,d=.20,i=.4), c2=dict(v=.92,d=.44,i=.85),
 d1=dict(v=.93,t=.3,d=.13), d2=dict(v=.84,t=-.5,g=-.8,d=.34,i=.7), d3=dict(v=.90,t=-.3,g=-.6,d=.60,i=.7), d4=dict(v=.82,t=-1,g=-1.6,m=.88,d=.56),
 e1=dict(v=.85,t=-.5,g=-.6,d=.30,i=.9), e2=dict(v=.91,t=-.2,d=.20), e3=dict(v=.85,d=.55,i=.6), e4=dict(v=1,t=.6,g=1.3,d=.50),
 f1=dict(v=.95,d=.24,i=.4), f2=dict(v=.85,t=-.4,g=-.8,d=.34,i=.6), f3=dict(v=.91,d=.16), f4=dict(v=.85,t=-.2,d=.46,i=.6),
 g1=dict(v=.92,t=-.5,d=.30,i=.5), g3=dict(v=.92,t=.3,d=.34), g4=dict(v=.90,t=.5,d=.50,i=1), g5=dict(v=.93,t=.2,d=.32,i=.5),
 h1=dict(v=.83,t=-.6,g=-1.2,m=.92,d=.52,i=.85), h2=dict(v=.85,t=-.4,g=-.8,d=1.15,i=1), h3=dict(v=.92,t=.3,d=.36,i=.4),
 i1=dict(v=.87,t=-.3,g=-.6,d=.32,i=.8), i2=dict(v=.87,t=-.5,g=-.8,d=.22,i=.6), i3=dict(v=.91,d=.34,i=.45), i5=dict(v=1,t=0,d=.40,i=1), i6=dict(v=.92,t=.3,d=.59,i=.6),
 j1=dict(v=.91,d=.18,i=.45), j2=dict(v=.92,t=.2,d=.44,i=.6), j3=dict(v=.85,d=.14), j4=dict(v=.85,t=-.4,g=-.6,m=.92,d=.52,i=.7), j5=dict(v=.87,d=.34,i=.85), j6=dict(v=.80,t=-.7,g=-1,m=.92,i=1))
CANTADAS=['i5'] # conservan su nota para que casen con la musica
ACABADO=dict(eq=[(300,-1.5,1),(3000,2.5,.8),(9000,9)],eses=-12,compresion=1.6)
