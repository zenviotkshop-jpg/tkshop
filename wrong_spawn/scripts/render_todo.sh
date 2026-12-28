#!/bin/bash
# Todos los fotogramas de un trozo de video: render_todo.sh <carpeta> <tramo> [tramo...]   4 procesos; si se corta, sigue donde iba
cd "$(dirname "$0")/.."; F=$1; shift; mkdir -p build "$F"
for E in "$@"; do npx esbuild $E.js --bundle --format=iife --outfile=build/${E//\//_}.js --log-level=error || exit 1; for k in 0 1 2 3; do node scripts/render.cjs $E "$F" 30 $k 4 & done; wait; done
