#!/usr/bin/env python3
"""Junta src/ num único dist/index.html (o artifact aceita só scripts inline)."""
from pathlib import Path

base = Path(__file__).parent
src = base / "src"
css = (src / "estilo.css").read_text(encoding="utf-8")
js = "\n".join((src / f).read_text(encoding="utf-8") for f in ["casos.js", "motor.js"])

html = f"""<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#141110">
<title>Arquivo Oculto: o jogo</title>
<meta name="claude:search" content="Jogo de detetive do canal Arquivo Oculto: casos de mistério, interrogatórios, enigmas, gatos escondidos e fichas de casos reais.">
<style>
{css}
</style>
</head>
<body>
<div id="app"></div>
<script>
{js}
</script>
</body>
</html>
"""
(base / "dist").mkdir(exist_ok=True)
(base / "dist" / "index.html").write_text(html, encoding="utf-8")
print("ok", len(html), "bytes")
