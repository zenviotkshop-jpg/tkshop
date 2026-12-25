// Pruebas de los decorados: MAIN=pruebas scripts/hoja.sh ep06_comediante "0.5,1.5,..." salida.png
import * as THREE from 'three';import * as P from '../motor/personajes.js';import {rodaje} from '../motor/rodaje.js';import {L,V,S,cl} from '../motor/montaje.js';import {valle,ponValle} from '../motor/valle.js';import {Marioneta} from '../motor/comediante.js';import * as W from './lugares.js';import {LINEAS} from './guion.js';
const X=rodaje(LINEAS,{vel:.8});const{E,F,G,Z,add,suelto,ver,camara,plano,foc,pon}=X;const tuga=add('tuga',P.TUGA),tur=add('tur',P.TURBO);tuga.gf.visible=tur.gf.visible=false;const M=new Marioneta(E.mt);[M.g,M.cruz,M.gh].forEach(suelto);
const PL=W.playa(E.arr),JA=W.jardin(E.arr),ME=W.mercadillo(E.arr),FU=W.fuente(E.arr),PE=W.peluqueria(E.arr),NU=W.nubes(E.arr),GL=suelto(W.globo(E.arr)),MAR=new W.Mar(E),SI=suelto(W.sillon(E));suelto(MAR.g);const SETS=[PL,JA,ME,FU,PE,NU];SETS.forEach(c=>E.s.add(c.M));const VA=valle(E,{nieve:0});suelto(VA.g);window.DUR=20;
const mia=()=>{SETS.forEach(c=>c.M.visible=false)},sala=(c,am='dia')=>{E.malla.visible=E.esfera.visible=E.camp.visible=false;c.M.visible=true;c.M.position.set(0,0,0);c.M.rotation.y=0;Z.act=c;Z.shC=[0,-2];Z.shK=14;E.amb(am);Z.ap=.01};
let i=0;const pr=fn=>{plano(i,fn);i++};
pr((t,u)=>{sala(PL);MAR.pon(t);ver(tuga,0,0,3,0);M.en(0,0,-2,1,0).pose({});M.tensa(0,30,-2,{});camara([1,2.2,12],[0,3.4,-3],62,t)});
pr((t,u)=>{sala(PL);MAR.pon(t);camara([-3,4,6],[-10,4,-30],62,t);});
pr((t,u)=>{sala(PL);MAR.pon(t);camara([2,3.0,-12],[2,2.6,6],66,t)});
pr((t,u)=>{sala(JA);ver(tuga,0,0,3,0);M.en(0,0,-3,1,0).pose({});camara([0,2.0,9],[0,3.6,-8],66,t)});
pr((t,u)=>{sala(ME);ver(tuga,0,0,3,0);M.en(1,0,-4,1,0).pose({});camara([1.4,2.0,8.5],[-.4,3.6,-8],68,t)});
pr((t,u)=>{sala(FU);ver(tuga,0,0,3,0);camara([2,3.0,11],[0,4.6,-10],66,t)});
pr((t,u)=>{sala(PE,'dia');pon(SI,0,0,-1,0);camara([0,2.2,7],[0,2.4,-4],62,t)});
pr((t,u)=>{sala(NU,'ocaso');E.nubes.visible=false;pon(GL,0,9,0);M.cruz.visible=true;M.cruz.position.set(0,5,0);M.cruz.scale.setScalar(1);camara([4,8,22],[0,11,0],66,t)});
// el pueblo desde el mar: valle con la playa delante (girada)
pr((t,u)=>{E.amb('dia');ponValle(X,VA,0,0,0);PL.M.visible=true;PL.M.rotation.y=Math.PI;PL.M.position.set(0,0,29.9);MAR.pon(t,{});MAR.g.position.set(0,0,29.9);MAR.g.rotation.y=Math.PI;Z.act=VA;G.uFogD.value=.0022;Z.shC=[0,28];Z.shK=22;camara([3,13,57],[0,10,-20],64,t)});
pr((t,u)=>{E.amb('dia');ponValle(X,VA,0,0,0);PL.M.visible=true;PL.M.rotation.y=Math.PI;PL.M.position.set(0,0,29.9);MAR.pon(t,{});MAR.g.position.set(0,0,29.9);MAR.g.rotation.y=Math.PI;Z.act=VA;G.uFogD.value=.0022;Z.shC=[0,28];Z.shK=22;camara([2,4,46],[0,14,-40],62,t)});
X.arranca(mia,async()=>{},()=>{});
