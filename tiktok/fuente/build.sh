set -e;cd "$(dirname "$0")";v=$1
rm -rf fr-$v; node render.js $v
python3 sfx.py $v
ffmpeg -y -loglevel error -framerate 30 -i fr-$v/%05d.jpg -i sfx-$v.wav -c:v libx264 -crf 18 -preset veryfast -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart $v.mp4
rm -rf fr-$v; ls -la $v.mp4
