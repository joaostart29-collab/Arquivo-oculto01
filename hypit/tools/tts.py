"""Narração com a identidade vocal do canal (voz/narrador.py: Faber dirigido e masterizado).

Uso: python3 hypit/tools/tts.py <pasta-da-producao>
Lê authors/script.svml (segmento <narracao>: uma cena por linha, || separa as legendas) e fala o lado
falado (depois do | em <exibido|falado>). Grava assets/narracao.wav e assets/cenas-tempos.json.

Direção automática: gancho e pergunta final mais lentos, respiro entre frases, pausa depois de ":" e
antes de viradas ("Mas", "Só que", "Até que"). Direção manual no roteiro, com comentários que a
legenda ignora: <!--pausa-->, <!--pausa longa-->, <!--lento-->, <!--intenso-->, <!--normal-->.
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

RAIZ = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(RAIZ / "voz"))
import narrador  # noqa: E402

ENTRE_CENAS = 0.45
VIRADAS = r"(Mas|Só que|Até que|Mesmo assim|Quinze anos depois|Anos depois)"


def linhas_faladas(script, direcao=False):
    body = script[script.index("<narracao>") + 10 : script.index("</narracao>")]
    if direcao:
        body = re.sub(r"<!--\s*((?:pausa|lento|normal|intenso)[^-]*)-->", lambda m: f"[{m.group(1).strip()}]", body)
    body = re.sub(r"<!--.*?-->", " ", body, flags=re.S)
    body = re.sub(r"<([^|>]*)\|([^>]*)>", lambda m: m.group(2), body)
    body = re.sub(r"@\{[a-z0-9-]+!\}", "", body).replace("||", " ")
    return [" ".join(l.split()) for l in body.splitlines() if l.strip()]


def dirige(linha, i, n):
    t = re.sub(r":\s+", ": [pausa curta] ", linha)
    t = re.sub(r"([.!?,])\s+" + VIRADAS + r"\b", r"\1 [pausa curta] \2", t)
    if i == 0 or i == n - 1:
        t = "[lento] " + t
    return t


def main():
    prod = Path(sys.argv[1])
    script = (prod / "authors" / "script.svml").read_text()
    linhas = linhas_faladas(script, direcao=True)
    (prod / "assets").mkdir(exist_ok=True)
    partes, tempos, pos = [], [], 0.0
    for i, texto in enumerate(linhas):
        x = narrador.sintetiza(dirige(texto, i, len(linhas)))
        dur = len(x) / narrador.SR
        tempos.append([round(pos, 3), round(pos + dur, 3)])
        partes.append(x)
        pos += dur
        if i + 1 < len(linhas):
            partes.append(np.zeros(int(ENTRE_CENAS * narrador.SR), "float32"))
            pos += ENTRE_CENAS
    x = np.concatenate(partes)
    x = x / max(1e-6, float(np.max(np.abs(x)))) * 0.8
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        sf.write(f.name, x, narrador.SR)
        narrador.masteriza(f.name, prod / "assets" / "narracao.wav")
    (prod / "assets" / "cenas-tempos.json").write_text(json.dumps(tempos))
    palavras = sum(len(l.split()) for l in linhas_faladas(script))
    print(f"{len(linhas)} linhas, {palavras} palavras, {pos:.1f} s -> {prod}/assets/narracao.wav")


if __name__ == "__main__":
    main()
