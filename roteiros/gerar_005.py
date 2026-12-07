import json, sys; sys.path.insert(0, "..")
from cenas import *
semente(5)
cenas = [
 {"fala": "Na manhã de trinta de junho de mil novecentos e oito, uma explosão derrubou milhões de árvores na Sibéria. E ninguém achou uma cratera.",
  "destaque": ["milhões de árvores", "cratera."],
  "svg": ceu(60, 200, 600) + floresta_caida(540, 900, 30, 430)},
 {"fala": "Foi perto do rio Tunguska Pedregoso, numa área de floresta quase sem gente. Moradores da região viram uma bola de fogo cruzar o céu e ouviram estrondos como tiros de canhão.",
  "destaque": ["bola de fogo", "canhão."],
  "svg": ceu(70, 200, 900) + brilho(780, 420, 120, "#ffb347", .6) + '<path d="M780 420 L180 120" stroke="#ffb347" stroke-width="22" opacity=".45" stroke-linecap="round"/>' + "".join(arvore(80 + i * 130, 1200, .7) for i in range(8))},
 {"fala": "Num posto de comércio a uns sessenta quilômetros dali, um homem contou que o calor foi tão forte que parecia que a camisa ia pegar fogo. Depois, foi jogado longe da cadeira.",
  "destaque": ["sessenta quilômetros", "camisa"],
  "svg": ceu(30) + numero_grande("~60 km", "e mesmo assim o calor chegou", "#fff", 760, 200)},
 {"fala": "Sismógrafos em vários países registraram o tremor. Nas noites seguintes, o céu brilhou de um jeito estranho em partes da Europa.",
  "destaque": ["sismógrafos", "brilhou"],
  "svg": ceu(120, 200, 1000) + brilho(540, 700, 380, "#cfe3ff", .2) + '<path d="M120 900 L300 900 L330 820 L360 990 L390 760 L420 1040 L450 860 L480 900 L960 900" stroke="#e8423a" stroke-width="8" fill="none"/>'},
 {"fala": "Com a guerra e a revolução na Rússia, ninguém foi estudar o lugar por quase vinte anos. Só em mil novecentos e vinte e sete o pesquisador Leonid Kulik chegou lá.",
  "destaque": ["vinte anos.", "leonid kulik"],
  "svg": ceu(40) + calendario("1927", "expedição", "Leonid Kulik", 540, 800).replace('font-size="200"', 'font-size="120"')},
 {"fala": "Ele esperava achar um meteorito enorme. Achou árvores deitadas num círculo gigante, todas apontando para fora, numa área de mais de dois mil quilômetros quadrados.",
  "destaque": ["apontando para fora,", "dois mil quilômetros"],
  "svg": ceu(30, 200, 500) + floresta_caida(540, 860, 40, 460) + texto(540, 1250, "2.150 km² de floresta", 52, "#fff", 900)},
 {"fala": "No centro, as árvores continuavam de pé, mas sem galho nenhum. Pareciam postes.",
  "destaque": ["de pé,", "postes."],
  "svg": ceu(30, 200, 600) + "".join(arvore(180 + i * 180, 1200, 1.3, R.randint(-4, 4), False) for i in range(5))},
 {"fala": "A explicação mais aceita hoje é que um asteroide ou um pedaço de cometa explodiu no ar, a alguns quilômetros de altura, antes de bater no chão. Por isso não há cratera.",
  "destaque": ["explodiu no ar,", "não há cratera."],
  "svg": ceu(60, 200, 700) + brilho(540, 500, 220, "#ffb347", .55) + f'<circle cx="540" cy="500" r="60" fill="#fff2c4"/>' + '<line x1="540" y1="560" x2="540" y2="1180" stroke="#8a96a8" stroke-width="4" stroke-dasharray="14 14"/>' + texto(600, 880, "alguns km", 44, "#8a96a8", 800, "start") + "".join(arvore(80 + i * 130, 1200, .55, 0, False) for i in range(8))},
 {"fala": "Quase ninguém morava ali, e não há confirmação de mortes humanas. Mas nenhum pedaço grande da rocha foi encontrado até hoje. Para você, o que explodiu em cima da Sibéria? Comenta aí.",
  "destaque": ["nenhum pedaço", "comenta"],
  "svg": ceu(80, 200, 1000) + interrogacao(880)},
]
rot = {"id": "005-explosao-tunguska", "numero": 5, "titulo": "A explosão de Tunguska",
 "descricao": "Sibéria, 1908: algo explodiu no céu e derrubou milhões de árvores em mais de 2 mil km². Sem cratera. ☄️ O que aconteceu em Tunguska?",
 "hashtags": ["#misterio", "#tunguska", "#asteroide", "#siberia", "#ciencia", "#curiosidades", "#arquivooculto", "#fy", "#foryou"],
 "cenas": cenas}
json.dump(rot, open("005-explosao-tunguska.json", "w"), ensure_ascii=False, indent=1); print("005", sum(len(c["fala"].split()) for c in cenas), "palavras")
