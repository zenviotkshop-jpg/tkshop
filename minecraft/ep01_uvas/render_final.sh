#!/bin/bash
# Render completo: render_final.sh <carpeta_fotogramas> <salida.mp4> [voz.wav]   (4 partes en paralelo, reanudable)
set -e; cd "$(dirname "$0")"; F=$1; N=$(python3 -c "import json;print(round(json.load(open('../build/info.json'))['dur']*30))"); Q=$(( (N+3)/4 ))
for k in 0 1 2 3; do node render.cjs "$F" 30 $((k*Q)) $(((k+1)*Q)) & done; wait
test "$(ls "$F"/f*.jpg | wc -l)" = "$N"; python3 mix.py ../build/info.json ../build/mezcla.wav $3
ffmpeg -v error -y -framerate 30 -i "$F/f%05d.jpg" -i ../build/mezcla.wav -af "alimiter=limit=0.84:level=false" -c:v libx264 -preset medium -crf 23 -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 44100 -movflags +faststart -shortest "$2"; echo LISTO
