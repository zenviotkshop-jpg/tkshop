// La sombra larga de alguien, tumbada en el suelo: un dibujo a cuadros que oscurece lo que tiene debajo. Sirve para que un monstruo haga cosas (abrir la boca) sin enseñarlo.
// Los pies quedan en el origen y la cabeza, de perfil, en +z local. Vista desde los pies, la cabeza sale derecha y mira a la derecha (flip: a la izquierda).
import * as THREE from 'three';
const W=72,H=150;
export class SombraLarga{
 constructor(col=[.24,.23,.38]){const c=this.c=document.createElement('canvas');c.width=W;c.height=H;this.x=c.getContext('2d',{willReadFrequently:false});const t=this.t=new THREE.CanvasTexture(c);t.magFilter=t.minFilter=THREE.NearestFilter;t.generateMipmaps=false;t.flipY=true;
  const n=40,g=new THREE.PlaneGeometry(1,1,8,n),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),v=p.getY(i)+.5;p.setXYZ(i,x*(.62+.38*v*1.6),0,v)}
  const m=this.m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.ZeroFactor,blendDst:THREE.SrcColorFactor,
   uniforms:{t:{value:t},c:{value:new THREE.Vector3(...col)},k:{value:1}},vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'precision highp float;varying vec2 v;uniform sampler2D t;uniform vec3 c;uniform float k;void main(){float a=(1.-texture2D(t,v).r)*k;gl_FragColor=vec4(mix(vec3(1.),c,a),1.);}'});
  this.g=new THREE.Mesh(g,m);this.g.userData.sinSombra=1;this.g.frustumCulled=false;this.g.renderOrder=6;this.g.visible=false}
 // abre 0..1: la mandibula; cab: cuanto se inclina la cabeza; brazo: [izq,der] 0 pegado, 1 en alto; paso: angulo de andar
 dibuja({abre=0,cab=0,brazo=[.1,.1],paso=0,hilos=0,flip=0}={}){const c=this.x;c.setTransform(1,0,0,1,0,0);c.fillStyle='#fff';c.fillRect(0,0,W,H);c.imageSmoothingEnabled=false;if(flip){c.translate(W,0);c.scale(-1,1)}c.fillStyle='#000';const Y=y=>H-y; // y desde los pies
  const R=(x0,y0,x1,y1)=>c.fillRect(Math.round(x0),Math.round(Y(y1)),Math.round(x1-x0),Math.round(y1-y0)),s=Math.sin(paso)*4;
  // piernas y zapatos, faldones, tronco y hombros
  R(27+s,0,34+s,44);R(39-s,0,46-s,44);R(23+s,0,34+s,4);R(35-s,0,46-s,4);R(26,34,31,46);R(42,34,47,46);R(26,42,47,70);R(24,56,49,71);R(34,70,42,102);R(30,70,46,73);
  if(hilos)for(const x of[21,52,36])R(x,70,x+1,H);
  // brazos: hombro, codo y mano
  [[24,-1,brazo[0]],[49,1,brazo[1]]].forEach(([x,d,k])=>{for(let i=0;i<30;i++){const u=i/30,a=-1.45+k*2.6*Math.min(1,u*1.6),px=x+d*(2+Math.cos(a)*u*26*(.35+.65*k)),py=67+Math.sin(a)*u*30;R(px-3,py-3,px+3,py+3)}});
  // la cabeza, de perfil, un 45% mas grande de la cuenta: pelo, frente, narizota y dientes; la mandibula cuelga de atras
  c.save();c.translate(36,Y(98));c.rotate(-cab);c.scale(1.45,1.4);c.translate(-36,-Y(82));R(24,89,49,109);R(27,109,50,113);R(30,113,49,115);R(13,95,24,101);R(15,92,24,95);R(40,76,49,90);R(23,86,42,90);
  const D=abre>.10;for(let i=0;i<4;i++)R(24+i*4,D?82:84,27+i*4,87);
  c.save();c.translate(45,Y(85));c.rotate(-abre*.74);c.translate(-45,-Y(85));R(22,76,47,81);R(19,77,23,80);for(let i=0;i<4;i++)R(24+i*4,80,27+i*4,D?85:82);c.restore();c.restore();
  this.t.needsUpdate=true;return this}
 pon(x,z,dir,ancho,largo,o={}){this.g.visible=true;this.g.position.set(x,o.y??.03,z);this.g.rotation.y=dir;this.g.scale.set(ancho,1,largo);this.m.uniforms.k.value=o.k??1;return this.dibuja(o)}
}
