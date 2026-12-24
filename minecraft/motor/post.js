// Post: desenfoque de lente, resplandor, etalonaje, modo "ano viejo" (sepia con color selectivo), vineta y grano
import * as THREE from 'three';
const VS=`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`;
export class Post{
 constructor(r,W,H){this.r=r;this.W=W;this.H=H;const rt=(w,h,o={})=>new THREE.WebGLRenderTarget(w,h,{type:THREE.HalfFloatType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,...o});
  this.sc=rt(W,H,{samples:4,depthTexture:new THREE.DepthTexture(W,H,THREE.UnsignedIntType)});this.h1=rt(W/2|0,H/2|0);this.h2=rt(W/2|0,H/2|0);this.b=[4,8,16].map(k=>[rt(W/k|0,H/k|0),rt(W/k|0,H/k|0)]);
  this.sh=new THREE.WebGLRenderTarget(2048,2048,{depthTexture:new THREE.DepthTexture(2048,2048,THREE.UnsignedIntType)});
  this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.q=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.s=new THREE.Scene();this.s.add(this.q);this.q.frustumCulled=false;
  const M=(fs,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'precision highp float;varying vec2 v;'+fs,uniforms:u,depthTest:false,depthWrite:false});const t=()=>({value:null}),f=x=>({value:x});
  const DEP=`uniform sampler2D dp;uniform float nr,fr,foc,ap;float zz(vec2 u){float d=texture2D(dp,u).r;return nr*fr/(fr-d*(fr-nr));}float coc(vec2 u){float z=zz(u);return clamp(ap*(z-foc)/z,-1.,1.);}`;
  this.D={dp:{value:this.sc.depthTexture},nr:f(.1),fr:f(200),foc:f(8),ap:f(.5)};
  this.mPre=M(DEP+`uniform sampler2D a;void main(){vec4 c=texture2D(a,v);gl_FragColor=vec4(min(c.rgb,vec3(6.)),coc(v)*.5+.5);}`,{a:t(),...this.D});
  this.mBok=M(`uniform sampler2D a;uniform vec2 px;uniform float R;void main(){vec4 c0=texture2D(a,v);float k0=c0.a*2.-1.;vec3 s=c0.rgb;float w=1.,mx=abs(k0);for(int i=1;i<30;i++){float fi=float(i),r=sqrt(fi/30.),an=fi*2.39996;vec2 o=vec2(cos(an),sin(an))*r*R*px;vec4 c=texture2D(a,v+o);float k=c.a*2.-1.;float ak=abs(k);if(k>k0)ak=min(ak,max(abs(k0),0.)+.02);float ww=smoothstep(r-.12,r+.08,ak);s+=c.rgb*ww;w+=ww;mx=max(mx,k<0.?ww*abs(k):0.);}gl_FragColor=vec4(s/w,mx);}`,{a:t(),px:{value:new THREE.Vector2(2/W,2/H)},R:f(15*W/1080)});
  this.mBri=M(`uniform sampler2D a;uniform float th;void main(){vec3 c=texture2D(a,v).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(min(c,vec3(8.))*smoothstep(th,th+.9,l),1.);}`,{a:t(),th:f(.75)});
  this.mBl=M(`uniform sampler2D a;uniform vec2 d;void main(){vec4 s=texture2D(a,v)*.2042;s+=(texture2D(a,v+d*1.407)+texture2D(a,v-d*1.407))*.3040;s+=(texture2D(a,v+d*3.294)+texture2D(a,v-d*3.294))*.0939;gl_FragColor=s;}`,{a:t(),d:{value:new THREE.Vector2()}});
  this.mFin=M(`uniform sampler2D sc,bk,b0,b1,b2;uniform float viejo,onda,expo,sat,cont,vin,T,blo,neg,flash;uniform vec3 tin;uniform vec2 cen;float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
  void main(){vec4 s=texture2D(sc,v),k=texture2D(bk,v);vec3 c=mix(s.rgb,k.rgb,smoothstep(.06,.22,k.a));c+=(texture2D(b0,v).rgb*.5+texture2D(b1,v).rgb*.6+texture2D(b2,v).rgb*.7)*blo;
  c*=expo;c=c*(1.+c*.12)/(1.+c*.62);c=pow(max(c,0.),vec3(1./2.2));float l=dot(c,vec3(.299,.587,.114));
  c=clamp(mix(vec3(l),c,sat),0.,1.);c=mix(c,c*c*(3.-2.*c),cont);c*=tin;
  vec2 q=(v-cen)*vec2(.5625,1.);float w=viejo*(1.-smoothstep(onda-.06,onda,length(q)));float keep=1.-clamp(s.a,0.,1.);w*=1.-smoothstep(.2,.6,keep);
  l=dot(c,vec3(.33,.55,.12));vec3 sp=pow(l,1.05)*vec3(1.05,.94,.76)+vec3(.035,.022,.0);sp+=(h(floor(v*vec2(540.,960.))+floor(T*12.))-.5)*.09;float ry=h(vec2(floor(T*8.),floor(v.x*180.)));sp+=step(.9965,ry)*.10;sp*=1.-.35*pow(length((v-.5)*vec2(1.,1.1))*1.35,3.);c=mix(c,sp,w);
  if(viejo>0.&&onda<1.4){float e=smoothstep(.05,0.,abs(length(q)-onda+.02));c+=e*vec3(1.,.85,.5)*.8;}
  vec2 u=v-.5;c*=1.-vin*smoothstep(.25,.95,length(u*vec2(.9,1.05))*1.25);c+=(h(v*917.+T)-.5)*.018;c=mix(c,vec3(1.,.97,.9),flash);c*=1.-neg;gl_FragColor=vec4(c,1.);}`,
  {sc:{value:this.sc.texture},bk:{value:this.h2.texture},b0:{value:this.b[0][0].texture},b1:{value:this.b[1][0].texture},b2:{value:this.b[2][0].texture},viejo:f(0),onda:f(9),expo:f(1.15),sat:f(1.28),cont:f(.5),vin:f(.42),T:f(0),blo:f(.46),neg:f(0),flash:f(0),tin:{value:new THREE.Vector3(1,1,1)},cen:{value:new THREE.Vector2(.5,.6)}});
 }
 pase(m,dst){this.q.material=m;this.r.setRenderTarget(dst);this.r.render(this.s,this.cam)}
 render(scene,cam,shCam,matSombra){const r=this.r,D=this.D;
  scene.overrideMaterial=matSombra;const hid=[];scene.traverse(o=>{if(o.userData.sinSombra&&o.visible){o.visible=false;hid.push(o)}});r.setRenderTarget(this.sh);r.clear();r.render(scene,shCam);hid.forEach(o=>o.visible=true);scene.overrideMaterial=null;
  r.setRenderTarget(this.sc);r.clear();r.render(scene,cam);D.nr.value=cam.near;D.fr.value=cam.far;
  this.mPre.uniforms.a.value=this.sc.texture;this.pase(this.mPre,this.h1);this.mBok.uniforms.a.value=this.h1.texture;this.pase(this.mBok,this.h2);
  let src=this.h1.texture;for(let i=0;i<3;i++){const[a,b]=this.b[i];if(i==0){this.mBri.uniforms.a.value=src;this.pase(this.mBri,a)}else{this.mBl.uniforms.a.value=src;this.mBl.uniforms.d.value.set(0,0);this.pase(this.mBl,a)}
   for(let k=0;k<2;k++){this.mBl.uniforms.a.value=a.texture;this.mBl.uniforms.d.value.set((1+k)/a.width,0);this.pase(this.mBl,b);this.mBl.uniforms.a.value=b.texture;this.mBl.uniforms.d.value.set(0,(1+k)/a.height);this.pase(this.mBl,a)}src=a.texture}
  this.pase(this.mFin,null)}
}
