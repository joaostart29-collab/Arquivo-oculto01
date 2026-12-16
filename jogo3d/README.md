# Arquivo Oculto: o jogo (3D)

Jogo de investigação em 3D para celular, feito com Three.js. Você controla um detetive dentro da
mansão de Augusto Lenz, em Petrópolis, e resolve o caso "A Casa dos Relógios".

- `src/dados.js`: o caso (provas, suspeitos, falas, acusação, solução, códigos das fichas reais).
- `src/jogo.js`: o mundo 3D, controles, enigmas, conversas, dossiê e salvamento.
- `src/estilo.css`: interface.
- `python3 build.py` gera `dist/index.html` (um arquivo só).

Controles: no celular, arraste à esquerda para andar e à direita para olhar. No teclado, WASD,
Shift para correr, E examina, F liga a luz UV, V troca a câmera, Tab abre o dossiê.
