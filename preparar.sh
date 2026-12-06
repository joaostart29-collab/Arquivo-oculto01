#!/usr/bin/env bash
# Instala o que o robo precisa (voz Faber + motor de voz). Rodar uma vez por maquina.
set -e
cd "$(dirname "$0")"
pip install -q piper-tts
mkdir -p voz
for f in pt_BR-faber-medium.onnx pt_BR-faber-medium.onnx.json; do
  [ -s "voz/$f" ] || curl -sSfL -o "voz/$f" "https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/$f"
done
echo "Pronto para gerar videos."
