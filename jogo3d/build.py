#!/usr/bin/env python3
"""Junta src/ em dist/index.html. Three.js r128 vem do cdnjs (permitido no artifact)."""
from pathlib import Path

base = Path(__file__).parent
src = base / "src"
css = (src / "estilo.css").read_text(encoding="utf-8")
js = "\n".join((src / f).read_text(encoding="utf-8") for f in ["dados.js", "jogo.js"])

html = f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#07080b">
<title>Arquivo Oculto: o jogo</title>
<meta name="claude:search" content="Jogo de detetive em 3D do canal Arquivo Oculto. Você controla um detetive numa mansão escura em noite de tempestade, examina objetos, resolve enigmas como quadro de luz, relógios, gaveta com segredo e luz ultravioleta, interroga suspeitos e acusa o culpado. Terceira ou primeira pessoa, controles de toque e teclado.">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Special+Elite&family=Source+Sans+3:wght@400;600;700&display=swap">
<style>
{css}
</style>
</head>
<body>
<div id="carregando">Abrindo o arquivo...</div>
<canvas id="cv"></canvas>

<div id="telaTitulo" hidden>
  <div class="tit-in">
    <div class="carimbo">Arquivo Oculto</div>
    <h1>A Casa dos Relógios</h1>
    <p class="caso">Caso 1 · Petrópolis, RJ</p>
    <p class="sinopse">Uma tempestade, uma mansão sem luz e um relógio de ouro que sumiu de um cofre fechado. Três hóspedes culpam um fantasma. Você não acredita em fantasma.</p>
    <div id="tituloEst"></div>
    <button class="btn" data-act="continuar" id="bContinuar">Continuar investigação</button>
    <button class="btn full" data-act="novo">Novo jogo</button>
    <div class="linha-btn"><button class="btn sec" data-act="controles">Controles</button><button class="btn sec" data-act="fichas">Fichas reais</button></div>
    <p class="rodape">Caso de ficção. Fichas com fatos reais. Do canal Arquivo Oculto · @arquivo.oculto012. Use fone de ouvido.</p>
  </div>
</div>

<div id="hud" hidden>
  <div class="hud-top">
    <div class="obj"><small id="salaNome">Hall de entrada</small><span id="objTxt"></span><div id="vidas"></div></div>
    <div class="hud-dir">
      <button class="hb" id="bMenu" aria-label="Pausa">Pausa</button>
      <button class="hb" id="bDossie">Dossiê <i id="nProvas">0</i></button>
      <button class="hb" id="bPista">Pista</button>
      <button class="hb" id="bAcusar" hidden>Acusar</button>
    </div>
  </div>
  <div class="dica-mov">Arraste à esquerda para andar, à direita para olhar</div>
  <div class="acoes">
    <button id="bAcao" hidden><b id="acaoVerbo">Examinar</b><small id="acaoLbl"></small></button>
    <div class="acoes-linha"><button class="hb" id="bLuz" hidden>Luz UV</button><button class="hb" id="bCam">1ª pessoa</button></div>
  </div>
</div>
<div id="joy"><div id="joyk"></div></div>
<div id="telaFim" hidden></div>

<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script>
{js}
</script>
</body>
</html>
"""
(base / "dist").mkdir(exist_ok=True)
(base / "dist" / "index.html").write_text(html, encoding="utf-8")
print("ok", len(html), "bytes")

def fontes_app():
    """Fontes (só o alfabeto latino, que cobre o português) embutidas em base64: o WebView não lê fonte por file://."""
    import base64, re
    pasta = base / "android/fontes"
    css = (pasta / "fontes.css").read_text(encoding="utf-8")
    blocos = [b for b in re.findall(r"@font-face \{.*?\}", css, re.S) if "latin-ext" not in b]
    def troca(m):
        return "url(data:font/woff2;base64," + base64.b64encode((pasta / m.group(1)).read_bytes()).decode() + ")"
    return "\n".join(re.sub(r"url\(fonts/([^)]+)\)", troca, b) for b in blocos)


# versão do app Android: Three.js e fontes dentro do APK (funciona sem internet)
app = (html
       .replace('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '')
       .replace('<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Special+Elite&family=Source+Sans+3:wght@400;600;700&display=swap">', '<style>' + fontes_app() + '</style>')
       .replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js', 'three.min.js'))
assert 'googleapis' not in app and 'cdnjs' not in app
(base / "android/app/src/main/assets/index.html").write_text(app, encoding="utf-8")
print("app ok")
