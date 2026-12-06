import json, sys; sys.path.insert(0, "..")
from cenas import *
semente(3)
cenas = [
 {"fala": "Em 1872, um navio foi encontrado navegando sozinho no meio do oceano. Comida na mesa, carga intacta... e nenhuma pessoa a bordo.",
  "destaque": ["1872", "nenhuma pessoa"],
  "svg": ceu(70, 200, 900) + lua(240, 380) + mar(1080) + navio(560, 1080, 1.0)},
 {"fala": "O nome dele era Mary Celeste. Tinha saído de Nova York no dia sete de novembro, rumo a Gênova, na Itália, carregado com mais de mil e setecentos barris de álcool.",
  "destaque": ["mary celeste.", "álcool."],
  "svg": ceu(40, 200, 700) + mar(1120) + "".join(barril(200 + i * 170, 900 + (i % 2) * 40, .9) for i in range(5)) + texto(540, 700, "1.701 barris de álcool", 54, "#ffd73b", 900)},
 {"fala": "A bordo, dez pessoas. O capitão Benjamin Briggs, a esposa dele, Sarah, a filha de dois anos, Sophia, e sete tripulantes.",
  "destaque": ["benjamin briggs,", "dois anos,", "sete tripulantes."],
  "svg": ceu(40) + pessoas(10, 120, 1040, 93, "#9fc4ff", (0, 1, 2)) + texto(540, 640, "10 pessoas a bordo", 60, "#fff", 900)},
 {"fala": "No dia quatro de dezembro, a tripulação de outro navio, o Dei Gratia, avistou o Mary Celeste à deriva, entre os Açores e a costa de Portugal. Ninguém respondia.",
  "destaque": ["dei gratia,", "à deriva,", "ninguém respondia."],
  "svg": ceu(40) + mapa_ponto("Açores", 470, 680) + calendario(4, "dez", 1872, 540, 1000).replace('translate(340 770)', 'translate(640 820) scale(.55)')},
 {"fala": "Quando subiram a bordo, encontraram algo assustador. O navio estava em boas condições, com comida e água para seis meses. As roupas e os pertences de todos continuavam lá.",
  "destaque": ["boas condições,", "seis meses."],
  "svg": ceu(30, 200, 600) + mar(1150) + navio(540, 1150, .95) + numero_grande("6 meses", "de comida e água a bordo", "#fff", 560, 150)},
 {"fala": "Só faltava uma coisa: o bote salva-vidas. A última anotação no diário de bordo era de nove dias antes, perto de uma ilha dos Açores.",
  "destaque": ["bote salva-vidas.", "nove dias antes,"],
  "svg": papel(200, 330, 680, 760, ["DIARIO DE BORDO", "", "24 NOV - vento fraco", "25 NOV - avistada", "  ilha de Santa Maria", "", "26 NOV -", "27 NOV -", "28 NOV -"], -3, 44, "#efe9d8", False)
   + carimbo("ÚLTIMA ANOTAÇÃO", 540, 1190)},
 {"fala": "E tinha um detalhe: nove barris de álcool estavam vazios. Uma das teorias mais aceitas é que o capitão sentiu cheiro forte de vapor de álcool e teve medo de uma explosão.",
  "destaque": ["nove barris", "explosão."],
  "svg": ceu(30, 200, 600) + "".join(barril(200 + (i % 4) * 230, 560 + (i // 4) * 260, .95, i in (1, 6)) for i in range(8)) + brilho(540, 820, 300, "#e8423a", .14)},
 {"fala": "Todos teriam descido para o bote, presos ao navio por uma corda, esperando o perigo passar. Mas a corda pode ter se rompido. E o navio seguiu viagem sozinho.",
  "destaque": ["corda", "sozinho."],
  "svg": ceu(60, 200, 900) + mar(1080) + navio(760, 1080, .7, True) + '<path d="M480 1110 Q340 1150 220 1135" stroke="#c9a76a" stroke-width="5" fill="none" stroke-dasharray="18 12"/>'
   + '<path d="M120 1120 L280 1120 L255 1158 L140 1158z" fill="#4a3424"/>' + pessoas(3, 160, 1118, 50, "#9fc4ff")},
 {"fala": "Mas isso nunca foi provado. Nenhuma das dez pessoas foi encontrada. Até hoje, ninguém sabe o que aconteceu com quem estava no Mary Celeste. E você, qual é a sua teoria? Comenta aí.",
  "destaque": ["nunca foi provado.", "ninguém sabe", "comenta"],
  "svg": ceu(80, 200, 1000) + mar(1150) + interrogacao(880)},
]
rot = {"id": "003-mary-celeste", "numero": 3, "titulo": "O navio fantasma Mary Celeste",
 "descricao": "Encontrado à deriva em 1872: comida para 6 meses, carga intacta e NINGUÉM a bordo. 🚢👻 O que aconteceu com as 10 pessoas do Mary Celeste?",
 "hashtags": ["#misterio", "#maryceleste", "#naviofantasma", "#casosreais", "#curiosidades", "#historia", "#arquivooculto", "#fy", "#foryou"],
 "cenas": cenas}
json.dump(rot, open("003-mary-celeste.json", "w"), ensure_ascii=False, indent=1); print("003", sum(len(c["fala"].split()) for c in cenas), "palavras")
