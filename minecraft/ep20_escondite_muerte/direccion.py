"""Direccion de la voz de «El escondite»: misteriosa con la Muerte, gamberra con los que pierden y tierna con Turbo y la abuela. Las frases estan en texto.py."""
GENERAL=dict(actua=0.,v=1.05,m=1.3,techo=9,garganta=0,grave=1,blando=1,volumen=1.,cresta=9.,aire=.42,entrada=.12,baile=0)
NUEVA=dict(voz='tuga',voces={'I':'segundo','O':'nube','A':'abuela','S':'turbo'})
VOCES=dict(
 N=dict(f=1.0,eq=[(200,-2.2,1.0),(400,-0.6,1.0),(800,2.2,1.0),(1600,0.9,1.0),(3200,2.0,1.0),(6400,-4.5,1.0),(10000,-2.1)],eses=-13,compresion=1.25),   # Tuga 
 I=dict(f=.86,eq=[(120,2.5,1),(3200,1.0,1)],eses=-12,compresion=1.5),   # la Muerte: alta y vieja
 O=dict(f=1.0,eq=[(200,-1.0,1)],eses=-12,compresion=1.4),   # Nube
 S=dict(f=1.0,eq=[(200,-1.6,1),(3200,1.5,1.0)],eses=-12,compresion=1.35),   # Turbo
 A=dict(f=1.0,eq=[(200,-1.0,1)],eses=-12,compresion=1.4))   # la abuela
CORO=[(.80,-7,.012,.99),(.90,-6,.005,1.01),(1.13,-6,.009,1.0),(1.26,-8,.020,.985)]
import sys,os; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../motor')); from cierre import FRASES_FAROL
RESPIRA='soplo' # el aire se hace en interpreta.py
FRENOS=()
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__))); from texto import T
FRASES=dict({i:f for i,_,f in T},**FRASES_FAROL)
