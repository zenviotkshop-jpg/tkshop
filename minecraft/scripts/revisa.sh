#!/bin/bash
# revisa.sh video.mp4 : formato, volumen, negros y congelados. Dice cuantos fotogramas ha mirado: si no los mira, falla.
f=$1; ls -la "$f" | awk '{printf "%.1f MB\n",$5/1048576}'; ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,duration,sample_rate,channels -of csv=p=0 "$f"
T=$(mktemp -d); (ffmpeg -nostdin -hide_banner -i "$f" -map 0:a -af ebur128=framelog=quiet:peak=true -f null - > $T/a 2>&1; echo $? > $T/ea) &
(ffmpeg -nostdin -hide_banner -i "$f" -map 0:v -vf "scale=270:-1,blackdetect=d=0.1:pix_th=0.10,freezedetect=n=0.0015:d=0.5" -f null - > $T/v 2>&1; echo $? > $T/ev) & wait
[ "$(cat $T/ea)$(cat $T/ev)" = 00 ] || { echo "LA REVISION HA FALLADO"; tail -3 $T/a $T/v; exit 1; }
grep -E "I:|LRA:|Peak:" $T/a | tr '\n' ' '; echo; echo "fotogramas mirados: $(tr '\r' '\n' < $T/v | grep -o 'frame= *[0-9]*' | tail -1)"
grep -E "black_start|freeze_(start|duration)" $T/v | sed 's/.*\(black_start\)/\1/;s/.*lavfi.freezedetect.//'; echo "negros: $(grep -c black_start $T/v) | congelados: $(grep -c freeze_start $T/v)"
