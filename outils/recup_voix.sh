#!/bin/bash
# recup_voix.sh dossier N : copie les N dernières voix Speko (dans l'ordre d'appel) en l0.wav ... l(N-1).wav
# Accepte les deux formats de sortie Speko : fichier .wav direct (blob) ou .txt contenant le chemin du .wav.
D=$1; N=$2; R=/root/.claude/projects/-home-user-tiktok-videos/*/tool-results
k=0; for f in $(ls -tr $R/mcp-Speko-blob-*.wav $R/mcp-Speko-audio_synthesize-*.txt 2>/dev/null | tail -n $N); do
  case $f in *.wav) p=$f;; *) p=$(jq -r '.[0].text' $f | grep -o '/root[^ "]*\.wav' | head -1);; esac
  cp "$p" $D/l$k.wav; k=$((k+1)); done; ls $D/*.wav | wc -l
