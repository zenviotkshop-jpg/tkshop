// Curvas de animacion comunes
export const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),L=(a,b,k)=>a+(b-a)*k,V=(a,b,k)=>a.map((v,i)=>L(v,b[i],k)),S=k=>{k=cl(k);return k*k*(3-2*k)},sal=k=>1-Math.pow(1-cl(k),3),ent=k=>Math.pow(cl(k),3),tramo=(t,a,b)=>cl((t-a)/(b-a)),reb=k=>{k=cl(k);return 1+2.2*Math.pow(k-1,3)+1.2*Math.pow(k-1,2)};
