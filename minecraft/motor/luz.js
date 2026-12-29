// Materiales con iluminacion comun: sol/luna con sombra, cielo, antorcha, focos y contraluz. Salida HDR lineal.
import * as THREE from 'three';
const V3=(x=0,y=0,z=0)=>({value:new THREE.Vector3(x,y,z)});
export const G={uShM:{value:new THREE.Matrix4()},uSh:{value:null},uShK:{value:1},uSun:V3(.4,.7,.5),uSunC:V3(1,1,1),uSky:V3(.3,.4,.7),uGnd:V3(.2,.2,.3),uTorch:V3(1.6,.85,.36),
 uFogC:V3(.2,.2,.4),uFogD:{value:.01},uCam:V3(),uPL:{value:[0,1,2,3].map(()=>new THREE.Vector4(0,-99,0,1))},uPC:{value:[0,1,2,3].map(()=>new THREE.Vector3())},uT:{value:0},uEmK:{value:1},uCorte:{value:-999},uTi:{value:[0,1,2].map(()=>new THREE.Vector4(0,0,0,0))},uTiB:{value:[0,1,2].map(()=>new THREE.Vector4(-999,-999,999,999))},uTiC:{value:[0,1,2].map(()=>new THREE.Vector3(1,1,1))}}; // uTi: manchas de color que se comen el decorado (x, z, radio, cuanto), dentro de la caja uTiB, del color uTiC. uCorte: apagon. Las luces del decorado con z menor que uCorte estan apagadas
const COM=`precision highp float;
uniform mat4 uShM;uniform sampler2D uSh;uniform float uShK;uniform vec3 uSun,uSunC,uSky,uGnd,uTorch,uFogC,uCam;uniform float uFogD,uCorte;uniform vec4 uPL[4];uniform vec3 uPC[4];
float luzOn(vec3 wp){return uCorte<-900.?1.:smoothstep(uCorte-.4,uCorte+.4,wp.z);}
float sombra(vec3 wp,vec3 n){vec4 q=uShM*vec4(wp+n*.05,1.);vec3 c=q.xyz/q.w*.5+.5;if(c.x<.002||c.y<.002||c.x>.998||c.y>.998||c.z>1.)return 1.;float s=0.;for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)s+=step(c.z-.0011,texture2D(uSh,c.xy+vec2(i,j)*(1./2048.)).r);return mix(1.,s/9.,uShK);}
vec3 ilumina(vec3 a,vec3 n,vec3 wp,float ao,float bl,float em,vec3 rim,float relleno){
 bl*=luzOn(wp);float nl=max(dot(n,uSun),0.);float cara=n.y>.5?1.:n.y<-.5?.55:abs(n.z)>.5?.86:.72;
 vec3 l=mix(uGnd,uSky,n.y*.5+.5)*ao*cara;l+=uSunC*nl*(nl>0.?sombra(wp,n):0.)*mix(.75,1.,ao);
 l+=uTorch*(pow(bl,1.9)*1.05+bl*.10)*mix(.55,1.,ao)*mix(cara,1.,.5);
 for(int i=0;i<4;i++){vec3 d=uPL[i].xyz-wp;float r=length(d);float at=max(0.,1.-r/uPL[i].w);l+=uPC[i]*at*at*(max(dot(n,d/max(r,.001)),0.)*.8+.2);}
 vec3 v=normalize(uCam-wp);l+=relleno*(.35+.65*max(dot(n,v),0.));
 vec3 c=a*l;c+=rim*pow(1.-max(dot(n,v),0.),2.5)*(a+.15);
 return c+a*em;}
uniform vec4 uTi[3],uTiB[3];uniform vec3 uTiC[3];
vec3 unColor(vec3 a,vec3 c){float l=pow(max(dot(a,vec3(.3,.59,.11)),0.),.48);return mix(c*.13,mix(c*1.05,vec3(1.),smoothstep(.72,1.,l)*.30),smoothstep(.02,.80,l));}
// devuelve el color ya tenido; en w, lo que brilla (el borde de la mancha)
vec4 tine(vec3 a,vec3 wp){float e=0.;for(int i=0;i<3;i++){if(uTi[i].w<=0.)continue;vec4 b=uTiB[i];if(wp.x<b.x||wp.z<b.y||wp.x>b.z||wp.z>b.w)continue;vec2 g=floor(wp.xz*2.+.01);float d=length(wp.xz-uTi[i].xy)+fract(sin(dot(g,vec2(127.1,311.7)))*43758.5)*.7-uTi[i].z;if(d<0.){a=mix(a,unColor(a,uTiC[i]),uTi[i].w);e=max(e,.9*exp(d*1.6)*uTi[i].w);}}return vec4(a,e);}
vec3 niebla(vec3 c,vec3 wp){float d=length(uCam-wp);float f=1.-exp(-pow(d*uFogD,1.5));return mix(c,uFogC,f);}
`;
const lin='pow(tx.rgb,vec3(2.2))';
export const matMundo=arr=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:1,uniforms:{...G,uArr:{value:arr}},side:THREE.DoubleSide,
 vertexShader:`in float capa;in vec3 tinte;in vec3 luces;out vec3 vN,vW,vT,vL;out vec2 vU;flat out float vC;void main(){vN=normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vT=tinte;vL=luces;vU=uv;vC=capa;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`precision highp sampler2DArray;${COM.replaceAll('texture2D','texture')}uniform sampler2DArray uArr;uniform float uEmK;in vec3 vN,vW,vT,vL;in vec2 vU;flat in float vC;out vec4 o;void main(){vec4 tx=texture(uArr,vec3(vU,vC));if(tx.a<.5)discard;vec3 a=${lin}*pow(vT,vec3(2.2));float lum=max(tx.r,max(tx.g,tx.b));vec4 q=tine(a,vW);a=q.rgb;float e=vL.z*uEmK*smoothstep(.6,.95,lum)*luzOn(vW)+q.w;vec3 c=ilumina(a,normalize(vN),vW,vL.x,vL.y,e,vec3(0.),0.);o=vec4(niebla(c,vW),1.);}`});
export const matPieza=(map,o={})=>new THREE.ShaderMaterial({uniforms:{...G,uMap:{value:map},uBL:{value:o.bl??.3},uRim:{value:new THREE.Vector3(...(o.rim||[.25,.35,.7]))},uFill:{value:o.fill??.12},uEm:{value:o.em??0},uKeep:{value:o.keep??1},uCol:{value:new THREE.Vector3(...(o.col||[1,1,1]))},uGris:{value:o.gris??0},uPie:{value:-999},uDul:{value:-999},uDA:{value:new THREE.Vector3(.66,.012,.03)},uDB:{value:new THREE.Vector3(.80,.70,.66)},uDK:{value:2.6},uDM:{value:.05},uDW:{value:0},uMad:{value:-999},uMadN:{value:new THREE.Vector3(0,1,0)},uMadK:{value:1},uTY:{value:-999},uTC:{value:new THREE.Vector3(.2,1,.3)},uTK:{value:1}},side:THREE.DoubleSide,
 vertexShader:`varying vec3 vN,vW,vO;varying vec2 vU;varying vec3 vI;
 #ifdef USE_INSTANCING_COLOR
 #endif
 void main(){vU=uv;vO=position;vI=vec3(1.);mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 #endif
 #ifdef USE_INSTANCING_COLOR
 vI=instanceColor;
 #endif
 vN=normalize(mat3(m)*normal);vec4 w=m*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
 fragmentShader:`${COM}uniform sampler2D uMap;uniform float uBL,uFill,uEm,uKeep,uGris,uPie,uDul,uDK,uDM,uDW,uT,uMad,uMadK;uniform float uTY,uTK;uniform vec3 uTC;uniform vec3 uMadN,uRim,uCol,uDA,uDB;varying vec3 vN,vW,vI,vO;varying vec2 vU;
 float hh(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
 void main(){vec4 tx=texture2D(uMap,vU);if(tx.a<.5)discard;vec3 a=${lin}*uCol*vI;if(uGris>0.)a=mix(a,vec3(dot(a,vec3(.3,.59,.11))),uGris);vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;float em=uEm;vec3 rim=uRim;
 if(uPie>-900.){vec2 uvPx=vec2(textureSize(uMap,0));vec2 q=floor(vU*uvPx/2.);float g=hh(vec3(q,3.)),d=vW.y-uPie-(hh(vec3(q,9.))-.5)*.16;if(d<0.){float l=smoothstep(.10,.92,pow(dot(a,vec3(.3,.59,.11)),.42));vec2 b=floor(vU*uvPx/5.);float gr=step(.90,hh(vec3(b,1.)))*step(.35,hh(vec3(q,5.)));a=mix(vec3(.095,.100,.125),vec3(.40,.415,.455),l)*(.88+.20*g)*(1.-.34*gr);rim*=.45;em=0.;}else if(d<.055){a=vec3(1.,.93,.7);em=1.1;}}
 // madera: por debajo de uMad (altura en el mundo) todo son tablas con veta; la cara se sigue leyendo. uMadK: cuanto se nota la veta
 if(uMad>-900.){vec2 q=floor(vU*vec2(textureSize(uMap,0))/2.);float d=dot(vW,uMadN)-uMad-(hh(vec3(q,9.))-.5)*.14;if(d<0.){float l=pow(dot(a,vec3(.3,.59,.11)),.45);vec3 g=floor(vec3(vO.x*26.,vO.y*2.6+hh(floor(vO.xzx*26.))*3.,vO.z*26.));float v=hh(g);a=mix(vec3(.050,.020,.008),vec3(.60,.33,.145),smoothstep(.06,.88,l))*(1.-.42*uMadK*step(.66,v)*(.5+.5*hh(g+3.)));rim*=.35;em=0.;}else if(d<.05){a=vec3(1.,.62,.20);em=1.3;}}
 // caramelo: por debajo de uDul (altura en el mundo) todo son rayas duras y brillantes; la cara se sigue leyendo
 float dul=0.;if(uDul>-900.){vec2 q=floor(vU*vec2(textureSize(uMap,0))/2.);float d=vW.y-uDul-(hh(vec3(q,9.))-.5)*.12;if(d<0.){float l=dot(a,vec3(.3,.59,.11));vec3 sp=mix(vO,vW,uDW);vec3 b=mix(uDA,uDB,step(.5,fract((sp.x+sp.y*.9+sp.z)*uDK)));a=b*mix(uDM,1.,smoothstep(.012,.075,l));if(l>.97)a=mix(a,vec3(1.),.45);rim=vec3(.55,.42,.40);em=.05;dul=1.;}else if(d<.08&&uDA.r>.5){a=vec3(1.,.95,.88);em=1.8;}}
 if(uTK>0.){vec4 q=tine(a,vW);a=q.rgb;em+=q.w;}
 // de un solo color por debajo de uTY (altura en el mundo): lo que le pasa a quien es de otro
 if(uTY>-900.){vec2 q=floor(vU*vec2(textureSize(uMap,0))/2.);float d=vW.y-uTY-(hh(vec3(q,9.))-.5)*.14;if(d<0.){a=unColor(a,uTC);rim*=.4;em+=.10+.9*exp(d*9.);}}
 vec3 c=ilumina(a,n,vW,1.,uBL,em,rim,uFill);if(dul>0.){vec3 v=normalize(uCam-vW);c+=vec3(1.,.96,.92)*(.55*pow(max(dot(n,normalize(v+normalize(vec3(-.35,.75,.55)))),0.),26.)+mix(.34,.10,uDW)*smoothstep(.965,1.,sin(dot(vW,vec3(1.3,2.1,.6))*2.2-uT*2.4)));}gl_FragColor=vec4(niebla(c,vW),uKeep);}`});
export const matCielo=()=>new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{uA:V3(),uB:V3(),uC:V3(),uStar:{value:1},uGlow:V3(),uGDir:V3(0,.1,-1),uGP:{value:8}},
 vertexShader:`varying vec3 vD;void main(){vD=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);gl_Position.z=gl_Position.w;}`,
 fragmentShader:`precision highp float;uniform vec3 uA,uB,uC,uGlow,uGDir;uniform float uStar,uGP;varying vec3 vD;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 void main(){vec3 d=normalize(vD);float y=clamp(d.y,-.1,1.);vec3 c=mix(uC,uB,smoothstep(-.02,.28,y));c=mix(c,uA,smoothstep(.22,.75,y));
 c+=uGlow*pow(max(dot(d,normalize(uGDir)),0.),uGP);
 vec2 s=vec2(atan(d.x,-d.z)*46.,d.y*52.);vec2 g=floor(s),f=fract(s);float r=h(g);if(r>.972){float z=.12+.16*h(g+7.);vec2 q=abs(f-.5);if(max(q.x,q.y)<z*.5)c+=uStar*vec3(.9,.95,1.)*(.5+1.2*h(g+3.))*smoothstep(.02,.2,d.y);}
 gl_FragColor=vec4(c,1.);}`});
export const matSombra=new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:`void main(){mat4 m=modelMatrix;
 #ifdef USE_INSTANCING
 m=m*instanceMatrix;
 #endif
 gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.);}`,fragmentShader:`void main(){gl_FragColor=vec4(1.);}`});
