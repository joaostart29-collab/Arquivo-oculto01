#!/usr/bin/env python3
"""Arquivo Oculto - transforma um roteiro (JSON) em video vertical 1080x1920 para TikTok.

Uso: python3 fazer_video.py roteiros/001-sinal-wow.json
Saida: saida/<id>.mp4  (+ saida/<id>-legenda.txt com a descricao e hashtags)

Roteiro:
{
  "id": "001-sinal-wow",
  "numero": 1,
  "titulo": "O sinal que veio do espaco",
  "descricao": "texto do post", "hashtags": ["#misterio", ...],
  "cenas": [ {"fala": "texto narrado", "svg": "<g>...</g> desenhado em 1080x1920", "destaque": ["palavra"]}, ... ]
}
"""
import json, os, re, subprocess, sys, tempfile, wave, shutil

AQUI = os.path.dirname(os.path.abspath(__file__))
VOZ = os.path.join(AQUI, "voz", "pt_BR-faber-medium.onnx")
W, H, FPS = 1080, 1920, 30
PAUSA = 0.35  # silencio entre cenas (s)
VELOCIDADE = "0.9"  # <1 fala mais rapido

FUNDO = """<defs>
<radialGradient id="vg" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#16202e"/><stop offset="1" stop-color="#05070b"/></radialGradient>
<filter id="grao"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .07 0"/></filter>
<filter id="brilho" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18"/></filter>
</defs><rect width="1080" height="1920" fill="url(#vg)"/>"""

MOLDURA = """<rect width="1080" height="1920" filter="url(#grao)"/>
<g font-family="Inter Display, Inter, sans-serif">
<rect x="60" y="120" width="300" height="64" rx="10" fill="none" stroke="#e8423a" stroke-width="4"/>
<text x="210" y="164" text-anchor="middle" font-size="32" font-weight="900" fill="#e8423a" letter-spacing="3">ARQUIVO #{num}</text>
<text x="1020" y="164" text-anchor="end" font-size="30" font-weight="700" fill="#8a96a8">Arquivo Oculto</text>
</g>"""


def sh(cmd):
    r = subprocess.run(cmd, capture_output=True, text=True)
    if r.returncode != 0:
        sys.exit(f"Erro em {cmd[0]}:\n{r.stderr[-2000:]}")
    return r.stdout


def duracao_wav(p):
    with wave.open(p) as w:
        return w.getnframes() / w.getframerate()


def narrar(texto, saida):
    # numeros por extenso ficam melhores na voz; o roteiro ja deve vir assim
    subprocess.run([sys.executable, "-m", "piper", "-m", VOZ, "-f", saida, "--length-scale", VELOCIDADE,
                    "--sentence-silence", "0.15"], input=texto, text=True, check=True, capture_output=True)


def desenhar(svgs, num, pasta):
    """Renderiza cada cena (SVG) em PNG 1080x1920 com o Chromium do Playwright."""
    html_dir = os.path.join(pasta, "html")
    os.makedirs(html_dir, exist_ok=True)
    paginas = []
    for i, s in enumerate(svgs):
        doc = f"""<!DOCTYPE html><html><head><meta charset="utf-8"><style>html,body{{margin:0;background:#05070b}}svg{{display:block}}</style></head>
<body><svg xmlns="http://www.w3.org/2000/svg" width="1080" height="1920" viewBox="0 0 1080 1920">{FUNDO}{s}{MOLDURA.replace('{num}', f'{num:03d}')}</svg></body></html>"""
        p = os.path.join(html_dir, f"c{i:02d}.html")
        open(p, "w").write(doc)
        paginas.append((p, os.path.join(pasta, f"c{i:02d}.png")))
    js = os.path.join(pasta, "render.js")
    open(js, "w").write("""const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
for(const [h,o] of JSON.parse(process.argv[2])){await p.goto('file://'+h);await p.waitForTimeout(150);await p.screenshot({path:o});}await b.close();})();""")
    sh(["node", js, json.dumps(paginas)])
    return [o for _, o in paginas]


def ass_tempo(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def pedacos(fala):
    """Quebra a fala em blocos curtos (estilo legenda de TikTok)."""
    palavras = fala.split()
    blocos, atual = [], []
    for p in palavras:
        atual.append(p)
        txt = " ".join(atual)
        if len(atual) >= 4 or len(txt) >= 20 or re.search(r"[.!?,:;]$", p):
            blocos.append(txt); atual = []
    if atual:
        blocos.append(" ".join(atual))
    return blocos


def legendas(cenas, tempos, destaque_global):
    cab = f"""[Script Info]
ScriptType: v4.00+
PlayResX: {W}
PlayResY: {H}
WrapStyle: 0

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: L,Inter Display Black,86,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,3,2,70,70,430,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    linhas = []
    for cena, (ini, fala_dur) in zip(cenas, tempos):
        blocos = pedacos(cena["fala"])
        total = sum(len(b) for b in blocos) or 1
        t = ini
        dest = [d.lower() for d in cena.get("destaque", [])] + destaque_global
        for b in blocos:
            d = fala_dur * len(b) / total
            txt = b.upper()
            for palavra in dest:
                txt = re.sub(rf"(?i)\b({re.escape(palavra)})\b", r"{\\c&H3BD7FF&}\1{\\c&HFFFFFF&}", txt)
            linhas.append(f"Dialogue: 0,{ass_tempo(t)},{ass_tempo(t + d)},L,,0,0,0,,{{\\fscx92\\fscy92\\t(0,90,\\fscx100\\fscy100)}}{txt}")
            t += d
    return cab + "\n".join(linhas) + "\n"


def main(caminho):
    rot = json.load(open(caminho, encoding="utf-8"))
    rid, num, cenas = rot["id"], rot.get("numero", 1), rot["cenas"]
    os.makedirs(os.path.join(AQUI, "saida"), exist_ok=True)
    pasta = tempfile.mkdtemp(prefix="video-")
    print(f"[1/4] Narrando {len(cenas)} cenas...")
    audios, tempos, t = [], [], 0.0
    for i, c in enumerate(cenas):
        a = os.path.join(pasta, f"a{i:02d}.wav")
        narrar(c["fala"], a)
        d = duracao_wav(a)
        audios.append(a); tempos.append((t, d)); t += d + PAUSA
    total = t
    print(f"      duracao total: {total:.1f}s")
    print("[2/4] Desenhando cenas...")
    imgs = desenhar([c.get("svg", "") for c in cenas], num, pasta)
    print("[3/4] Animando...")
    clipes = []
    for i, (img, (_, d)) in enumerate(zip(imgs, tempos)):
        dur = d + PAUSA
        n = max(1, round(dur * FPS))
        out = os.path.join(pasta, f"v{i:02d}.mp4")
        zoom = "1.0+0.07*on/{n}".format(n=n) if i % 2 == 0 else "1.07-0.07*on/{n}".format(n=n)
        sh(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-i", img, "-vf",
            f"scale=2160:3840,zoompan=z='{zoom}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d={n}:s={W}x{H}:fps={FPS},format=yuv420p",
            "-frames:v", str(n), "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", out])
        clipes.append(out)
    lista = os.path.join(pasta, "lista.txt")
    open(lista, "w").write("".join(f"file '{c}'\n" for c in clipes))
    # audio: falas com pausas + trilha ambiente original (grave + ruido suave), sem direitos autorais
    falas = os.path.join(pasta, "falas.wav")
    partes = []
    filtro = ""
    for i, a in enumerate(audios):
        partes += ["-i", a]
        filtro += f"[{i}:a]aresample=44100,apad=pad_dur={PAUSA}[p{i}];"
    filtro += "".join(f"[p{i}]" for i in range(len(audios))) + f"concat=n={len(audios)}:v=0:a=1[out]"
    sh(["ffmpeg", "-y", "-loglevel", "error", *partes, "-filter_complex", filtro, "-map", "[out]", falas])
    ass = os.path.join(pasta, "leg.ass")
    open(ass, "w", encoding="utf-8").write(legendas(cenas, tempos, [d.lower() for d in rot.get("destaque", [])]))
    print("[4/4] Montando video final...")
    saida = os.path.join(AQUI, "saida", f"{rid}.mp4")
    sh(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", lista, "-i", falas,
        "-f", "lavfi", "-t", f"{total:.2f}", "-i", "sine=f=55:r=44100",
        "-f", "lavfi", "-t", f"{total:.2f}", "-i", "anoisesrc=c=brown:r=44100:a=0.5",
        "-filter_complex",
        f"[0:v]ass={ass}[v];[2:a]volume=0.05[s];[3:a]lowpass=f=300,volume=0.10[n];[s][n]amix=2,afade=t=in:d=2,afade=t=out:st={max(0, total - 2):.2f}:d=2[amb];"
        f"[1:a]volume=1.6[f];[f][amb]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.95[a]",
        "-map", "[v]", "-map", "[a]", "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p",
        "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", saida])
    leg = os.path.join(AQUI, "saida", f"{rid}-legenda.txt")
    open(leg, "w", encoding="utf-8").write(rot.get("descricao", "") + "\n\n" + " ".join(rot.get("hashtags", [])) + "\n")
    shutil.rmtree(pasta, ignore_errors=True)
    print(f"Pronto: {saida} ({total:.1f}s)")


if __name__ == "__main__":
    main(sys.argv[1])
