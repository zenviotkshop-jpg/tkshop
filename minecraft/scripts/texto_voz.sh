#!/usr/bin/env bash
# Texto limpio para ElevenLabs a partir del guion (un parrafo por letra) y recuento: scripts/texto_voz.sh ep04_desaparecidos
set -e; cd "$(dirname "$0")/.."; cat > /tmp/_tv.mjs <<JS
import fs from 'fs';const s=fs.readFileSync('$1/guion.js','utf8');const{LINEAS}=await import('data:text/javascript,'+encodeURIComponent(s));
const P={};for(const[id,t]of LINEAS)(P[id[0]]??=[]).push(t.replace(/\*!?|[~|]/g,''));const x=Object.values(P).map(a=>a.join(' ')).join('\n\n')+'\n';fs.writeFileSync('$1/texto_para_la_voz.txt',x);
const n=x.split(/\s+/).filter(Boolean).length;console.log(x);console.error('palabras',n,'| caracteres',x.length);
JS
node /tmp/_tv.mjs; rm -f /tmp/_tv.mjs
