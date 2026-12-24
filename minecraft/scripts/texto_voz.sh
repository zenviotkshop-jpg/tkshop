#!/usr/bin/env bash
# Texto limpio para ElevenLabs a partir del guion (un parrafo por letra) y recuento: scripts/texto_voz.sh ep04_desaparecidos
set -e; cd "$(dirname "$0")/.."; cat > /tmp/_tv.mjs <<JS
import fs from 'fs';const{LINEAS}=await import(process.cwd()+'/$1/guion.js');
const F=(process.env.VOZ_CIERRE||process.cwd()+'/motor/voz_cierre')+'/fonemas.json',G={};if(fs.existsSync(F))for(const s of JSON.parse(fs.readFileSync(F,'utf8')))(G[s.l]??=[]).push(s.w);const limpia=t=>t.replace(/\\*!?|[~|]/g,''),hay=(id,t)=>(G[id]||[]).join(' ')===limpia(t);if(LINEAS.some(l=>hay(...l)))console.error('ya grabadas, no se piden:',LINEAS.filter(l=>hay(...l)).map(l=>l[0]).join(' '));
const P={};for(const[id,t]of LINEAS)if(!hay(id,t))(P[id[0]]??=[]).push(t.replace(/\*!?|[~|]/g,''));const x=Object.values(P).map(a=>a.join(' ')).join('\n\n')+'\n';fs.writeFileSync('$1/texto_para_la_voz.txt',x);
const n=x.split(/\s+/).filter(Boolean).length;console.log(x);console.error('palabras',n,'| caracteres',x.length);
JS
node /tmp/_tv.mjs; rm -f /tmp/_tv.mjs
