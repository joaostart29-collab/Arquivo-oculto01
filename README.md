# Arquivo Oculto: robo de videos para TikTok

Canal dark de misterios e curiosidades reais. Cada video e um "arquivo" numerado.

## Como gerar um video
```bash
./preparar.sh                      # uma vez
python3 roteiros/gerar_004.py      # cria roteiros/004-....json
python3 fazer_video.py roteiros/004-....json
# sai em saida/004-....mp4 e saida/004-...-legenda.txt
```

## Regras do canal
- So casos reais e verificaveis; nada inventado. Teorias sao apresentadas como teorias.
- Video de 75 a 95 s (o Programa de Recompensas exige mais de 1 min).
- Gancho forte na primeira frase; final com pergunta para gerar comentarios.
- Numeros por extenso na fala (a voz le melhor). Destaques em amarelo nas legendas.
- Desenhos de cena com cenas.py; area util y 230-1250; nada claro atras das legendas (y 1300-1500).
- Ao postar: marcar "Conteudo gerado por IA".
- Registrar cada tema novo em temas.md.
