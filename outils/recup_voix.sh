#!/bin/bash
# recup_voix.sh dossier N : copie les N dernières voix Speko (dans l'ordre d'appel) en l0.wav ... l(N-1).wav
D=$1; N=$2; R=/root/.claude/projects/-home-user-tiktok-videos/*/tool-results
k=0; for f in $(ls -tr $R/mcp-Speko-audio_synthesize-*.txt | tail -n $N); do
  p=$(jq -r '.[0].text' $f | grep -o '/root[^ "]*\.wav' | head -1); cp "$p" $D/l$k.wav; k=$((k+1)); done; ls $D/*.wav | wc -l
