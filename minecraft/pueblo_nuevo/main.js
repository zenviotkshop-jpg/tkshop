// El pueblo de los 1.000 suscriptores, sin tapar: cuatro vistas para sacar fotos y, cuando toque, para el video de destaparlo.
// Foto vertical a tamano completo: ESC=1 AN=1080 scripts/hoja.sh pueblo_nuevo "1.9" foto_NO_PUBLICAR.png 1 1     (vistas: 1.9 de frente, 3.9 de lado, 5.9 desde abajo, 7.9 de cerca)
// Hasta llegar a la meta solo se ensena tapado o censurado: las fotos con NO_PUBLICAR en el nombre no se suben al repositorio, que es publico.
import {rodaje} from '../motor/rodaje.js';import {G} from '../motor/luz.js';import {caraReloj} from '../motor/reloj.js';import {puebloNuevo} from '../motor/pueblo_nuevo.js';
const X=rodaje([['a1','Tuga',.1]],{});const{E,F,Z,camara,plano}=X,PN=puebloNuevo(E);E.s.add(PN.g);
[[[0,30,84],[0,22,0],62],[[26,34,62],[0,21,-4],60],[[-9,-6,66],[0,24,-4],66],[[7,13,30],[-1,25,-6],70]].forEach(([p,a,f],i)=>plano(i*2,t=>{E.malla.visible=E.esfera.visible=E.camp.visible=E.nubes.visible=false;PN.mueve(t+i*3+4);E.amb('noche');E.luna.visible=false;G.uFogD.value=.0012;F.blo.value=.34;PN.tapado(0);PN.motores(.55,t);caraReloj(E.rc,{min:0,hor:12,mira:[0,.35],boca:.2,curva:1,ceja:.3});E.rt.needsUpdate=true;camara(p,a,f,t);Z.ap=0}));window.DUR=8;
X.arranca(()=>{},async()=>{PN.letra()});
