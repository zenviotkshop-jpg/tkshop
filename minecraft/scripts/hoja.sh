#!/bin/bash
# Hoja de contacto rapida: hoja.sh <episodio> <planos|t1,t2,...> <salida.png> [columnas] [filas] ; 4 procesos a resolucion reducida (ESC, AN)
cd "$(dirname "$0")/.."; npx esbuild $1/${MAIN:-main}.js --bundle --format=iife --outfile=build/$1.js --log-level=error || exit 1; O=$(mktemp -d); for k in 0 1 2 3; do ESC=${ESC:-0.4} node scripts/render.cjs $1 hoja "$2" $O $k/4 & done; wait
ffmpeg -v error -y -framerate 1 -pattern_type glob -i "$O/*.jpg" -vf "scale=${AN:-250}:-1,tile=${4:-9}x${5:-3}" "${3%.png}_%d.png"; rm -rf "$O"
