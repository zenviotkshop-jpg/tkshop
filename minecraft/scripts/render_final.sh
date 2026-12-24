#!/bin/bash
# Render completo: render_final.sh <episodio> <carpeta_fotogramas>   (4 procesos que se reparten los fotogramas uno a uno; reanudable: solo hace los que faltan). Despues: montar.sh
set -e; cd "$(dirname "$0")/.."; F=$2; N=$(python3 -c "import json;print(round(json.load(open('build/$1.json'))['dur']*30))")
for k in 0 1 2 3; do node scripts/render.cjs $1 "$F" 30 $k $N 4 & done; wait
test "$(ls "$F"/f*.jpg | wc -l)" = "$N"; echo FOTOGRAMAS $N
