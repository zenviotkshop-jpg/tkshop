#!/bin/bash
# Junta fotogramas y sonido: montar.sh <carpeta de fotogramas> <sonido.wav> <salida.mp4>   (borrador para el movil: PRESET=faster TOPE=8M)   Deja el sonido a -14,5 LUFS (YouTube baja lo que pasa de -14) sin aplastarlo
set -e; F=$1 A=$2 O=$3
I=$(ffmpeg -nostdin -hide_banner -i "$A" -af ebur128=framelog=quiet -f null - 2>&1 | awk '/I:/{v=$2} END{print v}'); G=$(python3 -c "print(round(-14.5-($I),2))"); echo "medido $I LUFS, ganancia $G dB"
ffmpeg -nostdin -v error -y -framerate 30 -start_number 0 -i "$F/f%05d.jpg" -i "$A" -af "volume=${G}dB,alimiter=limit=0.84:attack=4:release=60:level=false" -c:v libx264 -preset ${PRESET:-medium} -crf ${CRF:-19} -maxrate ${TOPE:-20M} -bufsize 40M -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 320k -ar 48000 -movflags +faststart -shortest "$O"
