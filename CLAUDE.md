# Arquivo Oculto: rotina diária

Canal dark de TikTok e Instagram (Reels) sobre mistérios e curiosidades **reais**. O dono posta 3 vídeos por dia
(12h, 18h e 21h, horário de Brasília). Toda conversa com ele é em português do Brasil.

## Rotina diária (3 vídeos)
1. **Preparar a máquina** (se for nova): `./preparar.sh`. O Chromium do Playwright já vem instalado.
2. **Escolher 3 temas** em `temas.md` (fila de ideias), sem repetir nada de "Já publicados".
   Varie: um caso histórico, um da natureza/ciência e um brasileiro ou recente, quando possível.
   Se a fila tiver menos de 10 ideias, complete com novas.
3. **Pesquisar e conferir os fatos** de cada tema (WebSearch, pelo menos 2 fontes confiáveis).
   Datas, números e nomes precisam bater. Teorias são apresentadas como teorias.
   Nada de inventar falas, testemunhas ou detalhes. Evite descrições gráficas de mortes.
4. **Escrever** `roteiros/gerar_NNN.py` para cada um, no mesmo formato dos anteriores:
   - 8 a 10 cenas, 220 a 250 palavras, o que dá de 75 a 95 s (o mínimo para monetizar é 1 min).
   - Primeira frase = gancho forte. Última = pergunta + "Comenta aí."
   - Números por extenso na fala (a voz lê melhor); datas também ("mil novecentos e...").
   - `destaque`: 2 ou 3 palavras-chave por cena, copiadas exatamente como estão na fala
     (com a pontuação colada, como nos exemplos).
   - Desenhos com `cenas.py` (ceu, lua, montanhas, mar, navio, papel, carimbo, mapa_ponto,
     calendario, pessoas, barril, numero_grande, interrogacao...). Crie funções novas em `cenas.py`
     quando o tema pedir, e reutilize-as depois.
   - Área do desenho: y 230 a 1250. Nada claro atrás das legendas (y 1300 a 1500).
   - **Texto sem cara de IA**: leia e siga `.claude/skills/unslop-ptbr/SKILL.md` já no primeiro
     rascunho (roteiro e descrição do post) e rode a conferência final dela em cada roteiro.
5. **Conferir antes de renderizar**: gere as imagens das cenas (`fazer_video.desenhar`) e veja uma
   grade com todas. Corrija sobreposição de textos, cortes e baixo contraste.
6. **Gerar**: `python3 fazer_video.py roteiros/NNN-....json` (cerca de 2 min por vídeo).
   Confira a duração (75 a 95 s) e um quadro do meio do vídeo.
7. **Publicar os vídeos num link público**: no branch órfão `videos` deste repositório (que é
   público), deixe só os 3 .mp4 do dia e dê push com força:
   faça isso numa pasta separada, fora do repositório (assim nada da `main` é apagado): copie os .mp4 +
   README para uma pasta nova no scratchpad, `git init -b videos`, commit e
   `git push -f https://github.com/joaostart29-collab/Arquivo-oculto01 videos:videos`.
   Link: use o SHA do commit (o link pelo nome do branch fica em cache e dá 404 logo após o push):
   `https://raw.githubusercontent.com/joaostart29-collab/Arquivo-oculto01/<sha>/<arquivo>.mp4`
   (`git rev-parse videos-novo`; confira com `curl -sI` que responde 200).
8. **Agendar no Metricool** (conector Metricool, `createScheduledPost`, blogId `8624100`,
   TikTok e Instagram @arquivo.oculto012, fuso `America/Sao_Paulo`): um post por vídeo às 12:00,
   18:00 e 21:00 do dia (o melhor às 21h), publicado nas DUAS redes.
   **Um post SEPARADO por rede** (6 posts por dia), o formato que funcionou desde o primeiro dia.
   - TikTok: providers `[{"network":"tiktok"}]`, `tiktokData` com `title` (obrigatório, o título do
     vídeo) e `isAigc: true`, hashtags terminando em `#fy #foryou`.
   - Instagram: providers `[{"network":"instagram"}]`, `instagramData`
     `{"type":"REEL","showReelOnFeed":true,"isAiGenerated":true}`, hashtags terminando em `#reels #explore`.
   - media com o link acima, text = descrição + hashtags, autoPublish true. As marcações de IA são obrigatórias.
   Se um horário já passou, pule-o e avise. Se o Metricool falhar, entregue os vídeos para postagem manual.
   Depois de agendar, marque com send_later uma conferência 15 min após cada horário (getScheduledPosts).
   **"PUBLISHING" não é erro**: em 07/12 o Metricool levou cerca de 1 h para soltar os posts, e os
   reenvios feitos nesse meio tempo viraram vídeos repetidos. Com PUBLISHING, não reenvie: confira de
   novo 30 min depois e avise o dono. Só reenvie (post novo, mesma rede) se o status for de erro/falha.
   Um post em PUBLISHING não pode ser editado nem cancelado pela API.
9. **Avisar o dono** com SendUserFile (os 3 .mp4, display render) e uma mensagem curta: o que foi
   agendado em cada horário, com o título de cada vídeo. Ele pode pedir para trocar ou cancelar.
10. **Registrar** os temas em `temas.md` (Já publicados), commitar e dar push na `main`.

## Regras fixas
- Voz: Faber (piper `pt_BR-faber-medium`), velocidade 0.9. O dono aprovou: não mudar.
- Nunca usar trechos de vídeos, filmes ou músicas de terceiros (o TikTok só paga conteúdo original).
- Sem promessas de ganho; sem conteúdo sensacionalista sobre vítimas reais recentes.
