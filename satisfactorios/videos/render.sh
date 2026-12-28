#!/bin/bash
# render.sh nombre salida trozos : renderiza por trozos en paralelo y une con su sonido
cd "$(dirname "$0")"; n=$1; o=$2; p=${3:-3}; t=$(mktemp -d); NF=$(python3 -c "import $n as v;print(int(round(v.DUR*60)))"); export NUMBA_NUM_THREADS=1
c=(0); for i in $(seq 1 $p); do c+=($(( ${CORTES:+0} + NF*i/p ))); done; [ -n "$CORTES" ] && c=(0 $CORTES $NF)
for ((i=0;i<${#c[@]}-1;i++)); do python3 $n.py $t/$i.mp4 ${c[$i]} ${c[$((i+1))]} & echo "file $t/$i.mp4" >> $t/l; done; python3 ${n}_audio.py $t/a.wav; wait
ffmpeg -v error -y -f concat -safe 0 -i $t/l -i $t/a.wav -c:v copy -c:a aac -b:a 256k -movflags +faststart "$o" && rm -r $t; echo hecho $o
