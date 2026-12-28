#!/bin/bash
# Hoja de contacto: hoja.sh <tramo> <planos=1-20:.2,.8 | t1,t2> <salida.png> [columnas] [filas] [procesos]
cd "$(dirname "$0")/.."; mkdir -p build; N=${1//\//_}; npx esbuild $1.js --bundle --format=iife --outfile=build/$N.js --log-level=error || exit 1; O=$(mktemp -d); P=${6:-3}; for k in $(seq 0 $((P-1))); do ESC=${ESC:-0.4} node scripts/render.cjs $1 hoja "$2" $O $k $P & done; wait
ffmpeg -nostdin -v error -y -framerate 1 -pattern_type glob -i "$O/*.jpg" -vf "scale=${AN:-480}:-1,tile=${4:-4}x${5:-6}" "${3%.png}_%d.png"; rm -rf "$O"
