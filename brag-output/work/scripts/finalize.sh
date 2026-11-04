#!/usr/bin/env bash
# Picks the poster frame, bakes it in as frame 0 (replacing, not adding, a frame), and writes the final MP4s.
# Usage: bash work/scripts/finalize.sh   (from brag-output/)
set -euo pipefail
cd "$(dirname "$0")/../.."
command -v ffmpeg >/dev/null || export PATH="$PATH:$LOCALAPPDATA/Microsoft/WinGet/Links:/c/Users/$USERNAME/AppData/Local/Microsoft/WinGet/Links"

bake () { # $1 render, $2 poster-time, $3 poster.jpg, $4 final.mp4
  ffmpeg -v error -y -ss "$2" -i "$1" -frames:v 1 -q:v 2 "$3"
  ffmpeg -v error -y -i "$1" -i "$3" \
    -filter_complex "[0:v][1:v]overlay=0:0:enable='eq(n\,0)'[v]" \
    -map "[v]" -map 0:a -c:v libx264 -preset slow -crf 16 -pix_fmt yuv420p -r 30 \
    -c:a copy -movflags +faststart "$4"
}
# 10.5 s: settled product shot (headline + live home page + typed search)
bake work/render-landscape.mp4 10.5 teolohiya-brag.jpg teolohiya-brag.mp4
bake work/render-vertical.mp4 10.5 teolohiya-brag-vertical.jpg teolohiya-brag-vertical.mp4
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,r_frame_rate,nb_frames -of compact teolohiya-brag.mp4 teolohiya-brag-vertical.mp4 2>/dev/null || true
