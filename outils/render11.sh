#!/bin/bash
# render11.sh vNN nom  -> /home/user/prod/r2/out/nom.mp4 (journal : r2/render_vNN.log)
cd /home/user/prod/r2/$1
start=$(date +%s)
PUPPETEER_EXECUTABLE_PATH=/opt/pw-browsers/chromium nice npx -y hyperframes render -f 60 -q delivery -o /home/user/prod/r2/out/$2.mp4 > ../render_$1.log 2>&1
echo "EXIT $? $(( $(date +%s)-start ))s" >> ../render_$1.log
