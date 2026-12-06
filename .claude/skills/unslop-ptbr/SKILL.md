---
name: unslop-ptbr
description: >
  Tira o "jeito de texto de IA" de textos em português do Brasil e evita que ele
  apareça em textos novos. Feita para os roteiros narrados do Arquivo Oculto
  (TikTok e Instagram), as descrições dos posts e textos comerciais (WhatsApp,
  propostas). Use sempre que escrever ou revisar um texto em português que uma
  pessoa vai ler ou ouvir, e quando pedirem "humanizar", "tirar cara de IA",
  "deixar mais natural". Aplique já no primeiro rascunho, não só como revisão.
---

# Unslop PT-BR

Adaptação para português, com foco em narração, da skill
[unslop de asavvin-pixel](https://github.com/asavvin-pixel/unslop) (licença MIT, ver LICENSE).

Objetivo: o texto parecer escrito por alguém que pesquisou o caso e está contando para um amigo,
não montado por um modelo. Trocar palavras não basta. O que denuncia a IA é a **estrutura**:
toda frase com o mesmo peso, a moral no fim de cada parágrafo, adjetivo no lugar de fato.
Trabalhe em três níveis, do mais barato ao que mais importa.

## Nível 1. Pontuação e forma

- **Sem travessão (—).** É a marca mais conhecida de texto de IA. Use vírgula, ponto ou dois-pontos.
  Na narração, o travessão ainda atrapalha a voz.
- **Reticências: no máximo uma por roteiro.** "E nenhuma pessoa a bordo..." funciona uma vez; três vezes vira tique.
- **Nada de parênteses na fala.** A voz não lê parênteses; vire uma frase própria.
- **Emoji só na descrição do post**, nunca no roteiro. Na descrição, um ou dois, não um por frase.
- **Sem listas disfarçadas de frase**: "Comida, água, roupas, documentos, tudo..." Escolha os dois itens mais fortes.

## Nível 2. Palavras e frases feitas

Corte ou troque por um fato. Lista viva: se notar um tique novo repetido entre vídeos, acrescente aqui.

**Suspense fabricado** (o pior para o canal, porque soa a todo canal dark de IA):
"você não vai acreditar", "prepare-se", "o que ninguém te conta", "mas não para por aí",
"e é aí que tudo muda", "o que aconteceu depois vai te deixar sem palavras", "a verdade é assustadora",
"segredos sombrios", "envolto em mistério", "um verdadeiro mistério", "desafia a lógica",
"até hoje ninguém sabe" (no máximo uma vez, e só se for verdade).
Melhor: o próprio fato estranho. "Nove barris de álcool estavam vazios" assusta mais que "algo inexplicável".

**Adjetivo no lugar de fato**: "fascinante", "intrigante", "enigmático", "misterioso",
"assustador", "chocante", "bizarro", "incrível". Se precisa dizer que é assustador, o fato não foi bem contado.
Um adjetivo desses por roteiro, no máximo.

**Palavras de IA**: "mergulhar" (num tema), "jornada", "crucial", "fundamental", "essencial",
"intrigante", "notável", "verdadeiramente", "simplesmente", "de fato", "um testemunho de",
"deixou uma marca indelével", "até os dias de hoje", "nos anais da história", "no coração de".

**Conectivos de redação escolar**: "além disso", "ademais", "nesse sentido", "vale ressaltar",
"é importante destacar", "cabe lembrar", "por outro lado" em sequência. Use "e", "mas", "só que", ou nada.

**Paralelismo negativo**: "não é só X, é Y", "não apenas X, mas também Y", "mais do que X, Y".
Diga Y direto.

**Trio automático**: "frio, escuro e silencioso", "planejar, executar e esconder".
Dois itens costumam soar mais humanos. Três só quando forem mesmo três coisas.

**Inflar a importância**: "um dos maiores mistérios da humanidade", "mudou a história para sempre".
Só com base. Melhor: "O caso foi reaberto em 2019, sessenta anos depois."

**Fonte vaga**: "especialistas dizem", "muitos acreditam", "estudiosos afirmam".
Nomeie quem ("o procurador russo Andrei Kuryakov, em 2019") ou corte.

**Resumo no fim**: "Ou seja...", "Em resumo...", "No fim das contas...", e o parágrafo que termina explicando o que acabou de contar.

## Nível 3. Estrutura (o que mais importa)

- **Não mastigue a conclusão.** Contou o fato estranho? Não explique que ele é estranho. Confie em quem ouve.
- **Varie o ritmo.** Misture frase curta com frase média. Três frases seguidas do mesmo tamanho soam a máquina,
  e com a voz sintética isso fica pior. Uma frase solta e simples no meio ("Ninguém respondia.") vale mais que três de efeito.
- **Nomes, números, datas e lugares reais.** Pessoas usam o dobro de detalhes concretos que a IA.
  O nome da filha do capitão, o número de barris, o nome do outro navio. Só o que a pesquisa confirmou.
- **Repita o nome.** IA alterna "o navio", "a embarcação", "o veleiro fantasma", "a misteriosa nave".
  Gente repete "o Mary Celeste". Repita.
- **Gancho com fato, não com promessa.** Primeira frase = a coisa estranha, concreta.
  Ruim: "Essa história vai te arrepiar." Bom: "Em 1872, um navio foi encontrado navegando sozinho no meio do oceano."
- **Teoria é teoria.** Marque uma vez ("uma das teorias mais aceitas é...") e não encha cada frase de "talvez".
  Uma ressalva por ponto incerto, não uma por frase.
- **Final aberto quando o caso é aberto.** Não feche com lição. A pergunta final do canal ("E você, qual é a sua teoria? Comenta aí.")
  continua obrigatória, mas varie a pergunta de vídeo para vídeo; a mesma frase todo dia vira marca de robô.
- **Deixe uma frase "frouxa".** Uma frase comum, sem efeito, por roteiro. Tudo no volume máximo é assinatura de IA.

## Regras de verdade (nunca desligar)

- Nunca inventar detalhe para dar vida: fala de testemunha, horário, nome, número, "dizem que ele gritou".
  Detalhe inventado é pior que clichê, porque parece fato.
- Datas, números e nomes batem com as fontes da pesquisa (pelo menos 2).
- Sem descrição gráfica de morte. Sem sensacionalismo com vítimas reais.

## Conferência final (rode antes de gerar o vídeo)

```bash
python3 - roteiros/NNN-*.json <<'EOF'
import json,re,sys
t=" ".join(c["fala"] for c in json.load(open(sys.argv[1]))["cenas"])
P=r"—|\.\.\..*\.\.\.|não (é|são) (só|apenas)|não apenas|você não vai acreditar|prepare-se|ninguém te conta|não para por aí|tudo muda|envolto em mistério|segredos sombrios|verdadeiro mistério|desafia a lógica|mergulh|jornada|crucial|fundamental|verdadeiramente|simplesmente|além disso|ademais|vale ressaltar|é importante|nesse sentido|em resumo|ou seja|especialistas|muitos acreditam|fascinante|intrigante|enigmátic|indelével"
for m in re.finditer(P,t,re.I): print("ATENÇÃO:",t[max(0,m.start()-40):m.end()+40])
EOF
```

Depois, releia em voz alta (ou ouça o áudio):
1. Todo detalhe concreto vem da pesquisa. Nada inventado.
2. A primeira frase é um fato, não uma promessa.
3. Nenhum parágrafo termina explicando a si mesmo.
4. O ritmo varia; há pelo menos uma frase simples, sem efeito.
5. No máximo um adjetivo de suspense e uma reticência.
6. A pergunta final é diferente da do vídeo anterior.

Se for revisar texto de outra pessoa, mantenha o gênero e o sentido, e explique em uma ou duas frases o que mudou, só se perguntarem.
