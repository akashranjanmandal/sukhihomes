#!/bin/bash
# Prepares a photo for the site. usage: ./add-photo.sh photo.jpg name [max width, default 1600]
set -e; cd "$(dirname "$0")"; max=${3:-1600}; tmp=$(mktemp -d)
ffmpeg -v error -y -i "$1" -vf "scale=$max:-2:flags=lanczos,unsharp=5:5:0.4" "$tmp/p.png" 2>/dev/null
for w in 640 1024 1600 2400; do [ $w -le $max ] && cwebp -quiet -q 78 -m 6 -resize $w 0 "$tmp/p.png" -o "assets/img/$2-$w.webp"; done
echo "$2: use w: $(sips -g pixelWidth "$tmp/p.png" | awk '/pixelW/{print $2}'), h: $(sips -g pixelHeight "$tmp/p.png" | awk '/pixelH/{print $2}')"; rm -r "$tmp"
