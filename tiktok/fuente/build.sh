set -e;cd "$(dirname "$0")";v=$1;F=${FPS:-30}
rm -rf fr-$v; FPS=$F node render.js $v
python3 sfx.py $v
VF="null"; [ "$F" = 60 ] && VF="tmix=frames=2,fps=30"
ffmpeg -y -loglevel error -framerate $F -i fr-$v/%05d.jpg -i sfx-$v.wav -vf "$VF" -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -shortest -movflags +faststart $v.mp4
rm -rf fr-$v; ls -la $v.mp4
