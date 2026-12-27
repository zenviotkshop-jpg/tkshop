"""Direccion de la voz de «Elige el pueblo nuevo»: con energia de presentador; el chiste, al final de cada linea."""
GENERAL=dict(actua=0.,v=1.0,m=1.3,techo=9,garganta=0,grave=1,blando=1,volumen=1.,cresta=9.,aire=.54,entrada=.12,baile=0)
NUEVA=dict(voz='tuga',voces={'R':'comediante','A':'abuela'})
VOCES=dict(
 N=dict(f=1.0,eq=[(200,-2.2,1.0),(400,-0.6,1.0),(800,2.2,1.0),(1600,0.9,1.0),(3200,2.0,1.0),(6400,-4.5,1.0),(10000,-2.1)],eses=-13,compresion=1.25),   # Tuga 
 R=dict(f=.80,eq=[(140,3,1),(2600,1.5,1)],eses=-12,compresion=1.5),   # el Rey Rata
 A=dict(f=1.0,eq=[(300,-1.5,1)],eses=-12,compresion=1.3))   # la abuela
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_FAROL
RESPIRA='soplo' # el aire se hace en interpreta.py
FRENOS=()
FRASES=dict(
 a1=[('!!¡En !!este !!pueblo!',dict(fin=1,v=1.0,t=2.4,g=3.0,e=.9,m=1.9,d=.16)),('¡Nos !!mudamos!',dict(fin=1,v=1.0,t=2.2,g=2.4,e=.8,m=1.8,d=.24)),('¡Y el pueblo nuevo...',dict(fin=1,v=1.04,t=1.0,g=.4,e=.2,m=1.6,d=.24)),('lo eliges !!tú!',dict(v=1.0,t=1.8,g=1.6,e=.6,m=1.75,d=.36))],
 b1=[('Uno: el ^^futurista.',dict(v=1.02,t=1.4,g=.8,e=.4,m=1.65,d=.24)),('Los coches vuelan.',dict(v=1.06,t=1.0,g=.2,e=.1,m=1.6,d=.26)),('Y mi abuela, !!también.',dict(v=1.0,t=1.4,g=.6,e=.3,m=1.7,d=.44))],
 c1=[('Dos: el del ^^desierto.',dict(v=1.02,t=1.4,g=.8,e=.4,m=1.65,d=.24)),('Hace tanto calor...',dict(fin=1,v=1.04,t=.9,g=.0,e=.0,m=1.6,d=.26)),('que Turbo fríe huevos en mi !!caparazón.',dict(v=1.06,t=1.4,g=.6,e=.3,m=1.7,d=.44))],
 d1=[('Tres: el ^^pesquero.',dict(v=1.02,t=1.4,g=.8,e=.4,m=1.65,d=.24)),('Aquí pescas peces.',dict(v=1.06,t=1.0,g=.2,e=.1,m=1.6,d=.28)),('O los peces te pescan a !!ti.',dict(v=1.02,t=1.4,g=.6,e=.3,m=1.7,d=.44))],
 e1=[('Cuatro: el ^^medieval.',dict(v=1.02,t=1.4,g=.8,e=.4,m=1.65,d=.24)),('Tiene castillo, caballeros y un dragón que !!ronca.',dict(v=1.06,t=1.3,g=.4,e=.3,m=1.7,d=.60))],
 f1=[('Cinco: el de la ^^selva.',dict(v=1.02,t=1.4,g=.8,e=.4,m=1.65,d=.24)),('Las casas están en los árboles.',dict(v=1.08,t=1.0,g=.2,e=.1,m=1.6,d=.28)),('Yo todavía estoy !!subiendo.',dict(v=.98,t=1.2,g=.4,e=.2,m=1.7,d=.48))],
 g1=[('Y seis: el del ^^terror.',dict(v=.98,t=1.2,g=.8,e=.4,m=1.65,d=.26)),('Hay fantasmas...',dict(fin=1,v=.98,t=.8,g=.0,e=.0,m=1.55,d=.30)),('y le tienen miedo a mi !!abuela.',dict(v=1.02,t=1.4,g=.6,e=.3,m=1.7,d=.52))],
 h1=[('Ya somos ^^cincuenta.',dict(v=1.04,t=1.3,g=.4,e=.3,m=1.65,d=.26)),('Cuando seamos !!mil...',dict(fin=1,v=1.0,t=1.6,g=.8,e=.4,m=1.7,d=.26)),('nos mudamos.',dict(v=1.0,t=1.2,g=.4,e=.2,m=1.6,d=.36))],
 h2=[('¿Cuál quieres?',dict(v=1.0,t=1.6,g=.8,e=.4,m=1.7,d=.26)),('¿Uno, dos, tres, cuatro, cinco o !!seis?',dict(v=.96,t=1.4,g=.6,e=.3,m=1.7,d=.36))],
 h3=[('Vota en los !!comentarios.',dict(v=1.0,t=1.8,g=1.4,e=.6,m=1.75,d=.32)),('Yo ya tengo la ^maleta hecha.',dict(v=1.02,t=1.2,g=.2,e=.2,m=1.6,d=1.5))])
