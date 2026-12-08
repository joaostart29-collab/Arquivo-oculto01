#!/usr/bin/env bash
# Instala o que o robo precisa (voz Faber + motor de voz). Rodar uma vez por maquina.
set -e
cd "$(dirname "$0")"
pip install -q piper-tts soundfile numpy
mkdir -p voz
for f in pt_BR-faber-medium.onnx pt_BR-faber-medium.onnx.json; do
  [ -s "voz/$f" ] || curl -sSfL -o "voz/$f" "https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/$f"
done
# Hypit (videos no estilo dossie): pacotes, efeitos sonoros e o alinhamento local da fala.
if [ -d hypit ]; then
  (cd hypit && npm install --silent && python3 tools/sons.py packages/dossie/sons 120 \
    && npx hypit runtime use hypit.runtime.json \
    && HF_HUB_DISABLE_XET=1 npx hypit programs prepare && HF_HUB_DISABLE_XET=1 npx hypit programs up)
fi
echo "Pronto para gerar videos."
