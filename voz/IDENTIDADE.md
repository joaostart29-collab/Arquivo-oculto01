# Identidade vocal do Arquivo Oculto

Definida em 08/12/2026. Custo: zero. Tudo roda na máquina, sem conta, sem crédito, sem API.

## A voz: Faber natural, dirigido
- Base: Piper `pt_BR-faber-medium` (motor Piper, licença MIT; voz do projeto rhasspy/piper-voices,
  baixada do Hugging Face). Era a voz que o dono já tinha aprovado; foi a mais clara no teste.
- Direção (`voz/narrador.py`): respiro entre frases, pausa antes de viradas ("Mas", "Até que") e
  depois de dois-pontos, gancho e pergunta final mais lentos, reticências com pausa de suspense,
  ênfase em palavra-chave.
- Tratamento (ffmpeg), sem efeito: o dono pediu voz natural, "sem efeitos artificiais" (08/12).
  Nada de mudar o tom nem pôr eco. Só a limpeza padrão de locução: corpo no grave, menos "caixa",
  presença na dicção, sibilantes domadas, compressão suave, volume -16 LUFS (padrão Reels/TikTok).
- Limite honesto: entre as vozes masculinas pt-BR gratuitas e de uso comercial livre, nenhuma é
  naturalmente tão grave quanto um locutor de documentário. Para chegar lá sem efeito, o caminho
  gratuito é o Chatterbox Multilingual (Resemble AI, licença MIT, fala português) clonando uma
  gravação de referência de uma voz grave que o canal tenha direito de usar (a do dono, por exemplo).

## Teste comparativo sem efeito (mesmo texto de suspense, transcrito de volta pelo Whisper)
| Voz (gratuita) | Grave (F0 médio) | Pronúncia |
|---|---|---|
| Faber + direção (escolhida) | ~137 Hz | perfeita |
| Kokoro pm_alex (Apache 2.0) | ~137 Hz | perfeita |
| Piper cadu | ~130 Hz | errou "algo" |
| Piper jeff | ~147 Hz | voz chapada, errou "Imagine" e "algo" |
Amostras em `voz/amostras/`.

## Descartadas e por quê
- Coqui XTTS v2 (clonagem): pesos abertos, mas licença Coqui Public Model License é NÃO comercial.
  O canal monetiza, então não serve.
- Edge TTS / vozes neurais da Microsoft pelo navegador: sem custo, mas é uso não oficial do serviço
  de leitura do Edge, sem licença para uso comercial. Risco de parar ou de problema de direitos.
- ElevenLabs, Murf, Play.ht e parecidos: plano grátis com limite e, em geral, sem direito comercial
  ou exportação; os bons recursos são pagos.

## Como manter a mesma identidade em todo vídeo
- Sempre gerar a narração com `python3 hypit/tools/tts.py <producao>` (usa `voz/narrador.py`).
  Não mudar voz, velocidade nem a cadeia `MASTER` sem o dono ouvir uma amostra antes.
- Direção manual no roteiro (a legenda ignora): `<!--pausa-->`, `<!--pausa longa-->`, `<!--lento-->`,
  `<!--intenso-->`, `<!--normal-->`. Use pouco: no máximo 2 ou 3 por vídeo, antes da revelação.
- Mesma assinatura sonora: o drone e os efeitos originais de `hypit/tools/sons.py`.
- Teste rápido de qualquer texto: `python3 voz/narrador.py "texto [pausa] com direção" saida.wav`.
