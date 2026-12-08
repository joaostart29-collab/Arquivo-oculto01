"""Narrador do Arquivo Oculto: voz neural gratuita + direção (pausas, ritmo, ênfase) + masterização.

Tudo local e gratuito: Piper (licença MIT, vozes pt_BR) ou Kokoro-82M (Apache 2.0), e ffmpeg.

Direção no texto (fora do texto, nada disso é falado):
  [pausa] [pausa curta] [pausa longa] [pausa 0.8]   silêncio
  [lento] [normal] [intenso]                        ritmo até a próxima marca
  *palavra*                                         ênfase: respiro antes, mais devagar e um pouco mais alto
  ...                                               fim de frase com suspense (pausa maior)

Uso: python3 voz/narrador.py "texto" saida.wav [--voz faber|cadu|jeff|alex] [--cru]
"""
import argparse, re, subprocess, sys, tempfile
from pathlib import Path

import numpy as np
import soundfile as sf

AQUI = Path(__file__).resolve().parent
SR = 48000

# Identidade vocal do canal: escolhida em 08/12/2026 (ver voz/IDENTIDADE.md).
PADRAO = {"voz": "faber", "ritmo": {"lento": 1.0, "normal": 0.9, "intenso": 0.85}}

PAUSAS = {"": 0.6, "curta": 0.3, "longa": 1.1}
ENTRE_FRASES = 0.38
SUSPENSE = 0.75

# Limpeza padrão de locução (sem efeito: não muda o tom nem põe eco, a pedido do dono em 08/12):
# corpo no grave, menos "caixa" no médio, presença para a dicção, sibilantes domadas,
# compressão suave e volume de -16 LUFS.
MASTER = ",".join([
    "highpass=f=60",
    "lowshelf=f=140:g=3.5",
    "equalizer=f=330:t=q:w=1.2:g=-2.5",
    "equalizer=f=3400:t=q:w=1.0:g=2",
    "deesser=i=0.35",
    "acompressor=threshold=-21dB:ratio=3:attack=8:release=140:makeup=3",
    "loudnorm=I=-16:TP=-1.5:LRA=9",
])


def _piper(texto, voz, escala):
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        subprocess.run([sys.executable, "-m", "piper", "-m", str(AQUI / f"pt_BR-{voz}-medium.onnx"), "-f", f.name,
                        "--length-scale", str(escala), "--sentence-silence", "0"],
                       input=texto, text=True, check=True, capture_output=True)
        x, sr = sf.read(f.name, dtype="float32")
    return x, sr


_kokoro = None


def _alex(texto, escala):
    global _kokoro
    if _kokoro is None:
        from kokoro_onnx import Kokoro
        _kokoro = Kokoro(str(AQUI / "kokoro" / "kokoro-v1.0.onnx"), str(AQUI / "kokoro" / "voices-v1.0.bin"))
    x, sr = _kokoro.create(texto, voice="pm_alex", speed=1.0 / escala, lang="pt-br")
    return x.astype("float32"), sr


def _resample(x, sr):
    if sr == SR:
        return x
    n = int(len(x) * SR / sr)
    return np.interp(np.linspace(0, len(x) - 1, n), np.arange(len(x)), x).astype("float32")


def _apara(x, limiar=0.008):
    idx = np.where(np.abs(x) > limiar)[0]
    if not len(idx):
        return x[:0]
    a, b = max(0, idx[0] - int(0.01 * SR)), min(len(x), idx[-1] + int(0.06 * SR))
    return x[a:b]


def pedacos(texto):
    """Quebra o texto dirigido em (tipo, valor, modo): fala, pausa."""
    modo, out = "normal", []
    for tok in re.split(r"(\[[^\]]+\])", texto):
        if not tok.strip():
            continue
        m = re.fullmatch(r"\[(.+)\]", tok.strip())
        if m:
            cmd = m.group(1).strip().lower()
            if cmd in ("lento", "normal", "intenso"):
                modo = cmd
            elif cmd.startswith("pausa"):
                arg = cmd[5:].strip()
                out.append(("pausa", float(arg) if re.fullmatch(r"[\d.]+", arg) else PAUSAS.get(arg, 0.6), modo))
            continue
        # Frases: cada uma vira um pedaço, com respiro entre elas.
        for frase in re.findall(r"[^.!?…]+(?:\.\.\.|[.!?…]+)?", tok):
            frase = frase.strip()
            if not frase:
                continue
            partes = re.split(r"(\*[^*]+\*)", frase)
            for p in partes:
                if not p.strip():
                    continue
                if p.startswith("*"):
                    out.append(("pausa", 0.14, modo))
                    out.append(("enfase", p.strip("*").strip(), modo))
                else:
                    out.append(("fala", p.strip(), modo))
            suspense = frase.endswith("...") or frase.endswith("…")
            out.append(("pausa", SUSPENSE if suspense else ENTRE_FRASES, modo))
    while out and out[-1][0] == "pausa":
        out.pop()
    return out


def sintetiza(texto, voz=None):
    voz = voz or PADRAO["voz"]
    ritmo = PADRAO["ritmo"]
    blocos = []
    for tipo, valor, modo in pedacos(texto):
        if tipo == "pausa":
            if blocos and blocos[-1][0] == "pausa":
                blocos[-1] = ("pausa", max(blocos[-1][1], valor))
            else:
                blocos.append(("pausa", valor))
            continue
        fala = valor.replace("...", ".").replace("…", ".")
        escala = ritmo[modo] * (1.12 if tipo == "enfase" else 1.0)
        x, sr = _alex(fala, escala) if voz == "alex" else _piper(fala, voz, escala)
        x = _apara(_resample(x, sr))
        if tipo == "enfase":
            x = x * 1.25
        blocos.append(("fala", x))
    partes = []
    for b in blocos:
        partes.append(np.zeros(int(b[1] * SR), "float32") if b[0] == "pausa" else b[1])
    return np.concatenate(partes) if partes else np.zeros(1, "float32")


def masteriza(entrada, saida):
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(entrada), "-af", MASTER, "-ar", str(SR), "-ac", "1",
                    str(saida)], check=True)


def narra(texto, saida, voz=None, cru=False):
    x = sintetiza(texto, voz)
    x = x / max(1e-6, float(np.max(np.abs(x)))) * 0.8
    if cru:
        sf.write(str(saida), x, SR)
        return
    with tempfile.NamedTemporaryFile(suffix=".wav") as f:
        sf.write(f.name, np.concatenate([x, np.zeros(int(0.4 * SR), "float32")]), SR)
        masteriza(f.name, saida)


if __name__ == "__main__":
    ap = argparse.ArgumentParser()
    ap.add_argument("texto")
    ap.add_argument("saida")
    ap.add_argument("--voz", default=None)
    ap.add_argument("--cru", action="store_true")
    a = ap.parse_args()
    narra(a.texto, a.saida, a.voz, a.cru)
