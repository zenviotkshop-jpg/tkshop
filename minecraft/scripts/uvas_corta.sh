#!/bin/bash
# Video de «Las doce uvas» corta: uvas_corta.sh <carpeta de «acorta_uvas.py monta»> <salida sin extension>. Los pasos de antes, en acorta_uvas.py
set -e; cd "$(dirname "$0")/.."; F=$1; O=$2; AAC="-c:a aac -b:a 320k -aac_coder fast -aac_tns 0 -aac_pns 0 -aac_is 0 -ar 44100"; L="alimiter=limit=0.93:level=false"
ffmpeg -v error -y -framerate 30 -i "$F/f%05d.jpg" -i "$F.wav" -af $L -c:v libx264 -preset medium -crf ${CRF:-23} -maxrate 14M -bufsize 28M -pix_fmt yuv420p $AAC -movflags +faststart -shortest "$O.mp4"
ffmpeg -v error -y -i "$O.mp4" -i "${F}_sin.wav" -map 0:v -map 1:a -c:v copy -af $L $AAC -movflags +faststart -shortest "${O}_sin_musica.mp4"
