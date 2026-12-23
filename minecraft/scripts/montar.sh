#!/bin/bash
# Mezcla + video final: montar.sh <episodio> <carpeta_fotogramas> <salida_sin_extension> [voz.wav]
# ENTRA=0.6 quita esos segundos del principio (multiplos de 1/30)
# Saca dos versiones: <salida>.mp4 (con musica) y <salida>_sin_musica.mp4 (para poner encima el sonido de moda)
set -e; cd "$(dirname "$0")/.."; EP=$1; F=$2; O=$3; export ENTRA=${ENTRA:-0}; N0=$(python3 -c "print(round($ENTRA*30))")
python3 $EP/mix.py build/$EP.json build/$EP.wav build/${EP}_sin.wav $4
ffmpeg -v error -y -framerate 30 -start_number $N0 -i "$F/f%05d.jpg" -ss $ENTRA -i build/$EP.wav -af "alimiter=limit=0.84:level=false" -c:v libx264 -preset medium -crf ${CRF:-23} -maxrate 14M -bufsize 28M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 44100 -movflags +faststart -shortest "$O.mp4"
ffmpeg -v error -y -i "$O.mp4" -ss $ENTRA -i build/${EP}_sin.wav -map 0:v -map 1:a -c:v copy -af "alimiter=limit=0.84:level=false" -c:a aac -b:a 192k -ar 44100 -movflags +faststart -shortest "${O}_sin_musica.mp4"
echo LISTO
