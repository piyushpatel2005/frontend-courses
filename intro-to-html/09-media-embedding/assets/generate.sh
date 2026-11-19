#!/usr/bin/env bash
# Original procedural teaching media; no downloaded images or recordings.
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -hide_banner -loglevel error -y -f lavfi -i "aevalsrc=0.12*(sin(2*PI*440*t)*between(t\,0\,1)+sin(2*PI*660*t)*between(t\,2\,3)):s=16000:d=4" -c:a pcm_s16le tones.wav
ffmpeg -hide_banner -loglevel error -y -f lavfi -i "color=c=0x13243a:s=320x180:r=12:d=4" -f lavfi -i "color=c=0x36d7b7:s=32x32:r=12:d=4" -i tones.wav -filter_complex "[0:v][1:v]overlay=x='16+48*t':y=72:shortest=1[v]" -map '[v]' -map 2:a -t 4 -c:v libx264 -preset veryslow -crf 34 -pix_fmt yuv420p -c:a aac -b:a 24k -movflags +faststart moving-square.mp4
ffmpeg -hide_banner -loglevel error -y -i moving-square.mp4 -c:v libvpx-vp9 -crf 45 -b:v 0 -c:a libopus -b:a 20k moving-square.webm
ffmpeg -hide_banner -loglevel error -y -i tones.wav -c:a libmp3lame -b:a 24k tones.mp3
ffmpeg -hide_banner -loglevel error -y -i tones.wav -c:a libvorbis -q:a 0 tones.ogg
ffmpeg -hide_banner -loglevel error -y -i moving-square.mp4 -frames:v 1 -update 1 ../03-video-captions-poster/moving-square-poster.png
