# Arquivo Oculto: rotina diária

Canal dark de TikTok e Instagram (Reels) sobre mistérios e curiosidades **reais**. O dono posta 3 vídeos por dia
(12h, 18h e 21h, horário de Brasília). Toda conversa com ele é em português do Brasil.

## Rotina diária (3 vídeos)
1. **Preparar a máquina** (se for nova): `./preparar.sh`. Antes de começar, rode getScheduledPosts do
   dia: se os horários já tiverem posts, não produza de novo (evita vídeo repetido). O Chromium do Playwright já vem instalado.
2. **Escolher 3 temas** em `temas.md` (fila de ideias), sem repetir nada de "Já publicados".
   Varie: um caso histórico, um da natureza/ciência e um brasileiro ou recente, quando possível.
   Se a fila tiver menos de 10 ideias, complete com novas.
3. **Pesquisar e conferir os fatos** de cada tema (WebSearch, pelo menos 2 fontes confiáveis).
   Datas, números e nomes precisam bater. Teorias são apresentadas como teorias.
   Nada de inventar falas, testemunhas ou detalhes. Evite descrições gráficas de mortes.
4. **Escrever o roteiro** em `hypit/productions/NNN-tema/authors/script.svml` (copie o formato do 008/009).
   **Desde 08/12/2026 todo vídeo sai no estilo dossiê do Hypit** (o dono aprovou; o formato antigo
   de `fazer_video.py` não é mais usado).
   - 12 linhas = 12 cenas, 220 a 260 palavras (75 a 95 s). Cada linha começa com `@{sNN!}`;
     `||` separa as legendas curtas (2 a 4 palavras) e também fecha cada linha, menos a última
     (que termina em "Comenta aí." sem `||`; com `||` ali o alinhamento falha com "Caption Cue break").
   - Primeira frase = gancho forte (fato, não promessa). Última = pergunta + "Comenta aí."
   - Números e nomes difíceis em texto duplo: `<1997,|mil novecentos e noventa e sete,>` (exibido|falado).
   - Batidas `@{nome!}` nas palavras em que algo aparece na tela; o Moment vai no lado falado.
     Evite batida na ÚLTIMA palavra de uma linha (o alinhamento erra ali): ponha na palavra anterior
     e use `data-delay` no visual.
   - **Texto sem cara de IA**: siga `.claude/skills/unslop-ptbr/SKILL.md` e rode a conferência final.
5. **Narrar e montar** (pasta `hypit`):
   - `python3 tools/tts.py productions/NNN-tema` (identidade vocal do canal, ver `voz/IDENTIDADE.md`).
   - Visual: `packages/dossie/src/casos/NNN.js` (registre em `casos/index.js`) com 12 `<section class="sc"
     id="sNN">` usando as classes e `data-*` do README do pacote; `clues`, `hits`, `badge` opcionais.
     Efeitos extras em `productions/NNN-tema/sons.json`.
   - `python3 tools/montar.py productions/NNN-tema NNN` e, na pasta da produção,
     `npx hypit build runs/align.svrun --follow` (alinhamento local, ~1 min). Exporte com
     `npx hypit get <build> --output voz.alignment --to drafts/alignment`, veja as batidas com
     `python3 ../../tools/beats.py authors/script.svml drafts/alignment/value.json` e rode o montar de
     novo passando o build: `python3 ../../tools/montar.py . NNN <build>`.
   - Se o WhisperX não responder: `HF_HUB_DISABLE_XET=1 npx hypit programs up` (na pasta hypit).
     Se reclamar de NLTK punkt_tab, copie o punkt_tab para o nltk_data do ambiente do programa.
6. **Conferir e renderizar**: `npx hypit studio --run runs/render.svrun --port 5191` e
   `npx hypit snapshot --studio http://localhost:5191 --at-frame <um quadro no fim de cada cena> --grid 4x3
   --cell 300 --to drafts/frames/v1`. Olhe a grade: nada cortado na borda, nada sobreposto, carimbos
   dentro da tela. O Studio guarda o componente na memória: reinicie depois de editar o caso.
   Render: `npx hypit build runs/render.svrun --follow` (~8 min), depois
   `npx hypit get <build> --output final.video --to drafts/final` e copie o mp4 para `saida/`.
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
8b. **Instagram pela API oficial (desde 10/12/2026, no lugar do Metricool)**: o plano grátis do Metricool
   (20 posts/mês) acabou. Para cada vídeo, grave `hypit/productions/NNN-tema/legenda-instagram.txt`
   (descrição + hashtags do Instagram) e marque com send_later, no horário do post, a execução de
   `python3 publicar_instagram.py <link raw pelo SHA> <legenda-instagram.txt>`. O script publica o Reels
   com rótulo de IA pelo graph.facebook.com (chave no ambiente, conta 17841477187090269) e devolve o link.
   Se der erro, confira no perfil se o post saiu antes de repetir. A chave do Facebook vence: se a API
   responder 190/token expirado, peça ao dono um token novo (Gerar token no app "Arquivo Oculto Publicador").
   TikTok: Metricool só quando o limite do mês renovar; senão, entregue para postagem manual.
9. **Avisar o dono** com SendUserFile (os 3 .mp4, display render) e uma mensagem curta: o que foi
   agendado em cada horário, com o título de cada vídeo. Ele pode pedir para trocar ou cancelar.
10. **Registrar** os temas em `temas.md` (Já publicados), commitar e dar push na `main`.

## Regras fixas
- Voz: identidade "Faber Cinema" (`voz/narrador.py`, ver `voz/IDENTIDADE.md`), gratuita e local.
  Não trocar a voz nem o tratamento sem o dono ouvir uma amostra antes.
- Nunca usar trechos de vídeos, filmes ou músicas de terceiros (o TikTok só paga conteúdo original).
- Sem promessas de ganho; sem conteúdo sensacionalista sobre vítimas reais recentes.
