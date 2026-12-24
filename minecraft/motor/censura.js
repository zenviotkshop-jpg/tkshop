// La censura de la casa: la imagen en cubos gordos y cinta de no pasar. Se pinta sobre el lienzo final, debajo de los subtitulos.
const T1=document.createElement('canvas'),T2=document.createElement('canvas');
// pixela(c,lado,[x,y,ancho,alto]): lado del cubo en pixeles del video
export function pixela(c,lado,[x,y,w,h]=[0,0,1080,1920]){const a=Math.max(1,Math.round(w/lado)),b=Math.max(1,Math.round(h/lado));let W=w,H=h,s=T1,d=T2,o=c.canvas,ox=x,oy=y;
 // se reduce a mitades para que cada cubo sea la media de lo que tapa y no parpadee
 while(W/2>a&&H/2>b){const nw=Math.round(W/2),nh=Math.round(H/2);s.width=nw;s.height=nh;const q=s.getContext('2d');q.imageSmoothingEnabled=true;q.drawImage(o,ox,oy,W,H,0,0,nw,nh);o=s;ox=oy=0;W=nw;H=nh;[s,d]=[d,s]}
 s.width=a;s.height=b;const q=s.getContext('2d');q.imageSmoothingEnabled=true;q.drawImage(o,ox,oy,W,H,0,0,a,b);c.save();c.imageSmoothingEnabled=false;c.filter='saturate(1.55) contrast(1.22)';c.drawImage(s,0,0,a,b,x,y,w,h);c.restore()}
// cinta amarilla cruzada, con el texto corriendo
export function cinta(c,tx,y,ang,t=0,o={}){const{sz=76,h=132,col='#ffd23e',v=70,ent=1,lado=1}=o;if(ent<=0)return;c.save();c.translate(540,y);c.rotate(ang);c.translate(lado*1500*(1-Math.min(1,ent)),0);c.fillStyle='rgba(0,0,0,.35)';c.fillRect(-900,-h/2+14,1800,h);c.fillStyle=col;c.fillRect(-900,-h/2,1800,h);
 c.fillStyle='#15111c';for(const s of[-1,1])for(let x=-920;x<920;x+=56){c.beginPath();const a=s*(h/2-20),b=s*h/2;c.moveTo(x,a);c.lineTo(x+28,a);c.lineTo(x+44,b);c.lineTo(x+16,b);c.closePath();c.fill()}
 c.beginPath();c.rect(-900,-h/2,1800,h);c.clip();c.font=`900 ${sz}px Mont`;c.textBaseline='middle';c.textAlign='left';const w=c.measureText(tx).width+70;for(let x=-900-((t*v)%w+w)%w;x<900;x+=w)c.fillText(tx,x,4);c.restore()}
// rayos de luz de colores que salen de un punto (x,y); k 0..1: fuerza
const RAY=['255,90,200','90,240,255','255,210,74','180,138,255'];
export function rayos(c,x,y,k,t=0){if(k<=0)return;c.save();c.globalCompositeOperation='screen';c.translate(x,y);for(let i=0;i<18;i++){const a=i/18*6.283+t*.35+.12*Math.sin(t*2+i*1.7),w=.045+.05*Math.abs(Math.sin(i*2.3+t*3)),R=700+900*k*(.6+.4*Math.sin(i*1.9+t*4)),q=RAY[i%4],g=c.createRadialGradient(0,0,60,0,0,R);g.addColorStop(0,`rgba(${q},${.46*k})`);g.addColorStop(.35,`rgba(${q},${.26*k})`);g.addColorStop(1,`rgba(${q},0)`);c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(Math.cos(a-w)*R,Math.sin(a-w)*R);c.lineTo(Math.cos(a+w)*R,Math.sin(a+w)*R);c.closePath();c.fill()}
 const g=c.createRadialGradient(0,0,20,0,0,520+260*k);g.addColorStop(0,`rgba(255,250,235,${.62*k})`);g.addColorStop(.4,`rgba(255,220,240,${.20*k})`);g.addColorStop(1,'rgba(255,220,240,0)');c.fillStyle=g;c.fillRect(-900,-900,1800,1800);c.restore()}
