#!/bin/bash
# Hoja de contacto rapida: hoja.sh <planos|t1,t2,...> <salida.png> [columnas] ; usa 4 procesos a media resolucion
cd "$(dirname "$0")"; npm --prefix .. run -s build -- --log-level=error || exit 1; O=$(mktemp -d); for k in 0 1 2 3; do ESC=${ESC:-0.45} node render.cjs hoja "$1" $O $k/4 & done; wait
ffmpeg -v error -y -framerate 1 -pattern_type glob -i "$O/*.jpg" -vf "scale=${AN:-250}:-1,tile=${3:-9}x3" "${2%.png}_%d.png"; rm -rf "$O"
