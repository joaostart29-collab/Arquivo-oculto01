# Arquivo Oculto: o jogo

Jogo de detetive para celular (HTML5, offline, progresso salvo no aparelho).

- `src/casos.js`: os casos (cenas em SVG, provas, suspeitos, enigma, acusação, solução, ficha real).
  Para criar um caso novo, copie um bloco `CASOS.push({...})` e troque os dados.
- `src/motor.js`: telas, regras, sons (WebAudio), modo Plantão e terminal secreto.
- `src/estilo.css`: visual.
- `python3 build.py` junta tudo em `dist/index.html` (um arquivo só).

Easter eggs: um gato preto por caso (5 gatos liberam o Caso 000), o carimbo da mesa tocado 5 vezes
abre o terminal, e códigos escondidos nas cenas liberam fichas reais de episódios do canal.
