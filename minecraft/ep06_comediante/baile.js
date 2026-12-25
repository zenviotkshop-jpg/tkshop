// La marioneta, sin hilos, bailando breakdance. b: tiempos de compas (120 por minuto, los mismos de la musica: motor/fondos.py). Todo cae en el golpe.
import * as THREE from 'three';
const U=1/16,PI=Math.PI;
export const compas=T=>(T-.02)/.5,rebote=b=>Math.abs(Math.sin(PI*b));
export class Baile{
 constructor(M,suelto){this.M=M;this.br=new THREE.Group();suelto(this.br)}
 // cada cosa en su sitio: el brazo puesto y los pies en el suelo
 une(){const M=this.M;if(M.bi.h.parent!==M.torso)M.torso.add(M.bi.h);M.bi.h.position.set(13.6*U,22*U,0);M.root.position.z=0;M.g.rotation.z=0}
 // de cabeza: pivota sobre el pelo; las piernas se abren y se cierran con el golpe
 cabeza(x,y,z,s,vueltas,b,o={}){const q=rebote(b),a=Math.sin(PI*b);this.M.en(x,y,z,s,vueltas*2*PI).pose({ojos:3,abre:.35+.45*q,ceja:.4,cejaY:1.2,rx:PI,alto:102.3,pi:[.18*a,.10+1.1*Math.max(0,a),.55+.55*q],pd:[-.18*a,.10+1.1*Math.max(0,-a),.55+.55*q],bi:[0,1.45,.12],bd:[0,1.45,.12],dedi:.1,dedd:.1,mi:[0,0,0],md:[0,0,0],...o});return this.M}
 // de espaldas en el suelo, girando con las piernas en molinete
 espalda(x,y,z,s,vueltas,b,o={}){const a=b*PI;this.M.en(x,y,z,s,vueltas*2*PI).pose({ojos:3,abre:.6+.3*rebote(b),ceja:.4,cejaY:1.2,rx:-PI/2,alto:7.4,cab:[.25,0,0],pi:[-.75+.55*Math.sin(a),.12,.55+.35*Math.cos(a)],pd:[-.75-.55*Math.sin(a),.12,.55-.35*Math.cos(a)],bi:[-.25,1.25,.5],bd:[-.25,1.25,.5],...o});this.M.root.position.z=(o.eje??50)*U;return this.M}
 // el brazo izquierdo, por su cuenta: de pie sobre el hombro, con el codo de cintura y la mano de cabeza. El resto de la marioneta se coloca antes; esto solo mueve el brazo
 brazo(x,y,z,s,ry,b,o={}){const M=this.M,a=Math.sin(PI*b),q=rebote(b);if(M.bi.h.parent!==this.br)this.br.add(M.bi.h);M.bi.h.position.set(0,0,0);this.br.visible=true;this.br.position.set(x,y+(3.2*U+(o.salto??.34)*q)*s,z);this.br.scale.setScalar(s);this.br.rotation.set(o.rx||0,ry,o.rz||0);
  const co=o.codo??(.55+.45*a),la=o.lado??.28*Math.sin(PI*b/2);M.bi.h.rotation.set(PI-co*.45,0,la,'YXZ');M.bi.e.rotation.set(co,0,-la*1.6);M.bi.m.rotation.set(o.mano??(.75+.35*q),0,-la*.8);const d=o.dedos??(.15+.55*q);M.bi.d.forEach((f,i)=>{const v=Array.isArray(d)?d[i]:d;f.f.rotation.set(-v,0,(i-1.5)*.14);f.q.rotation.x=-v*1.1});M.bi.p.rotation.set(-.3,0,-.7);return this}
}
