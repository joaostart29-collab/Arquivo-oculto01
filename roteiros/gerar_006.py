import json, sys; sys.path.insert(0, "..")
from cenas import *
semente(6)
cenas = [
 {"fala": "A uns trinta e cinco quilômetros do litoral de São Paulo existe uma ilha onde é proibido desembarcar. O motivo são as cobras.",
  "destaque": ["proibido desembarcar.", "cobras."],
  "svg": ceu(50, 200, 700) + mar(1080) + ilha(540, 1080, 640) + carimbo("PROIBIDO", 540, 600, -6)},
 {"fala": "É a Ilha da Queimada Grande, entre Itanhaém e Peruíbe. Ela tem cerca de quarenta e três hectares, e as estimativas falam em duas mil jararacas vivendo lá.",
  "destaque": ["queimada grande,", "duas mil"],
  "svg": ceu(40, 200, 500) + numero_grande("~2.000", "jararacas em 43 hectares", "#fff", 640, 190) + mar(1100) + ilha(540, 1100, 420)},
 {"fala": "A espécie não existe em nenhum outro lugar do mundo. É a jararaca-ilhoa, e o veneno dela é várias vezes mais forte que o da jararaca do continente.",
  "destaque": ["jararaca-ilhoa,", "várias vezes"],
  "svg": ceu(30) + cobra(540, 860, 1.6) + texto(540, 1180, "Bothrops insularis", 52, "#ffd73b", 800, extra='font-style="italic"')},
 {"fala": "Há milhares de anos, o mar subiu e separou a ilha do continente. As cobras ficaram presas lá, sem ratos nem outros bichos no chão para caçar.",
  "destaque": ["o mar subiu", "presas"],
  "svg": ceu(40, 200, 600) + mar(980) + ilha(330, 980, 380) + '<path d="M760 980 Q880 820 1080 800 V980z" fill="#1f3a2c"/>' + texto(540, 1240, "ilha ↔ continente", 48, "#8a96a8")},
 {"fala": "Então passaram a caçar aves que param na ilha durante a migração. Uma ave picada pode voar para longe antes de cair. Uma das explicações para o veneno tão forte é essa: ele precisa agir rápido.",
  "destaque": ["aves", "agir rápido."],
  "svg": ceu(50, 200, 800) + "".join(f'<path d="M{x} {y} q30 -30 60 0 q30 -30 60 0" stroke="#dfe8ff" stroke-width="7" fill="none"/>' for x, y in [(220, 420), (460, 340), (700, 460), (380, 560)]) + cobra(540, 1060, 1.2)},
 {"fala": "O nome tem a ver com os pescadores. Segundo a prefeitura de Itanhaém, eles colocavam fogo na mata da ilha para espantar os bichos.",
  "destaque": ["pescadores.", "fogo"],
  "svg": ceu(30, 200, 600) + mar(1100) + ilha(540, 1100, 620) + brilho(540, 880, 200, "#ff7a2f", .45) + brilho(420, 940, 120, "#ffb347", .4)},
 {"fala": "Lá em cima tem um farol. Por um tempo, faroleiros moraram na ilha com as famílias. Hoje o farol funciona sozinho, e ninguém mora lá.",
  "destaque": ["farol.", "ninguém mora"],
  "svg": ceu(90, 200, 900) + lua(240, 360) + mar(1120) + ilha(540, 1120, 640) + farol(600, 880, 1.2)},
 {"fala": "Desde os anos oitenta, a ilha é área protegida por lei. Só pesquisadores autorizados e a Marinha podem desembarcar. A jararaca-ilhoa está criticamente ameaçada de extinção.",
  "destaque": ["protegida", "criticamente ameaçada"],
  "svg": ceu(40) + carimbo("ÁREA PROTEGIDA", 540, 620, -5, "#ffd73b") + cobra(540, 1000, 1.1)},
 {"fala": "E você, se fosse pesquisador, teria coragem de passar um dia na Queimada Grande? Comenta aí.",
  "destaque": ["coragem", "comenta"],
  "svg": ceu(80, 200, 1000) + interrogacao(880)},
]
rot = {"id": "006-ilha-queimada-grande", "numero": 6, "titulo": "A ilha das cobras de São Paulo",
 "descricao": "A 35 km do litoral de SP existe uma ilha onde é proibido desembarcar: a Queimada Grande, lar de uma jararaca que só existe ali. 🐍🏝️",
 "hashtags": ["#misterio", "#ilhadascobras", "#queimadagrande", "#jararaca", "#brasil", "#curiosidades", "#arquivooculto", "#fy", "#foryou"],
 "cenas": cenas}
json.dump(rot, open("006-ilha-queimada-grande.json", "w"), ensure_ascii=False, indent=1); print("006", sum(len(c["fala"].split()) for c in cenas), "palavras")
