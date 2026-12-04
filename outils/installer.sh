#!/bin/bash
# Réinstalle tout le moteur vidéo dans /home/user/prod depuis ce dépôt.
set -e
R=$(cd "$(dirname "$0")/.." && pwd)
P=/home/user/prod
mkdir -p $P/r2/out $P/audio/n $P/outils
cp -rn $R/moteur/r2/. $P/r2/
cp -n $R/moteur/audio/*.json $P/audio/ 2>/dev/null || true
cp $R/outils/*.py $R/outils/render11.sh $P/outils/
cp $R/outils/norm.py $P/audio/; cp $R/outils/render11.sh $P/r2/
cp $R/moteur/props.js $R/moteur/FORMAT_PIXEL.txt $P/
pip install -q faster-whisper soundfile scipy pyloudnorm
python3 -c "from faster_whisper import WhisperModel; WhisperModel('small', device='cpu', compute_type='int8')" >/dev/null 2>&1 || true
echo "moteur installé dans $P"
