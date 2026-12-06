import json, sys; sys.path.insert(0, "..")
from cenas import *
semente(2)
cenas = [
 {"fala": "Nove jovens subiram uma montanha na Rússia em 1959. Semanas depois, encontraram a barraca deles rasgada... de dentro para fora.",
  "destaque": ["1959", "de dentro para fora."],
  "svg": ceu(60, 200, 900) + lua() + montanhas(980) + flocos(50) + barraca(540, 1170, 380)},
 {"fala": "Era fevereiro. Um grupo de estudantes experientes, liderado por Igor Dyatlov, atravessava os Montes Urais, na antiga União Soviética. Temperatura de quase trinta graus negativos.",
  "destaque": ["igor dyatlov", "trinta graus negativos."],
  "svg": ceu(50, 200, 800) + montanhas(900) + flocos(80) + pessoas(9, 170, 1180, 92, "#2c4260")
   + numero_grande("-30°C", "", "#9fc4ff", 640, 200)},
 {"fala": "Na noite de primeiro para dois de fevereiro, algo fez todos eles saírem correndo da barraca. Cortaram o tecido com facas e fugiram na escuridão.",
  "destaque": ["correndo", "facas"],
  "svg": ceu(70, 200, 900) + montanhas(980, False) + barraca(560, 1170, 340) + pegadas(560, 1200, 180, 1260, 7) + pegadas(600, 1200, 980, 1250, 7)},
 {"fala": "O mais estranho: muitos estavam descalços, ou só de meias e roupa de baixo. No meio da neve. Quem faria isso, a não ser que estivesse fugindo de algo terrível?",
  "destaque": ["descalços", "terrível?"],
  "svg": ceu(50) + montanhas(1000) + flocos(90) + pegadas(540, 640, 520, 1240, 12) + texto(540, 520, "pegadas de pés descalços", 46, "#9fc4ff", 800)},
 {"fala": "Os corpos foram achados a mais de um quilômetro dali. Alguns morreram de frio. Mas outros tinham ferimentos graves, como se tivessem sido atingidos por uma força enorme. Sem nenhum sinal de luta.",
  "destaque": ["um quilômetro", "força enorme.", "sem nenhum sinal"],
  "svg": ceu(40) + mapa_ponto("Montes Urais", 560, 640) + carimbo("SEM SINAL DE LUTA", 540, 1180)},
 {"fala": "Os investigadores soviéticos fecharam o caso com uma frase que só aumentou o mistério. A causa da morte foi uma força natural irresistível.",
  "destaque": ["força natural irresistível."],
  "svg": papel(190, 330, 700, 820, ["CASO ENCERRADO - 1959", "", "CAUSA DA MORTE:", "FORCA NATURAL", "IRRESISTIVEL", "", "GRUPO DYATLOV", "9 VITIMAS"], -3, 46, "#efe9d8", False)
   + carimbo("ARQUIVADO", 540, 1180)},
 {"fala": "Por décadas surgiram teorias de tudo: testes militares secretos, ataque de animais, até óvnis. Alguns relatos falam até de traços de radiação nas roupas.",
  "destaque": ["militares", "óvnis.", "radiação"],
  "svg": ceu(80) + brilho(780, 420, 160, "#ffd73b", .3) + '<circle cx="780" cy="420" r="18" fill="#ffd73b"/>'
   + montanhas(1000, False) + texto(540, 700, "teste militar? animal? óvni?", 50, "#ffd73b", 900)},
 {"fala": "Em 2021, cientistas suíços simularam o local e propuseram uma pequena avalanche de neve compacta, que teria atingido a barraca de surpresa no meio da noite.",
  "destaque": ["2021", "avalanche"],
  "svg": ceu(50, 200, 700) + '<path d="M0 520 L1080 900 L1080 1920 L0 1920z" fill="#2c4260"/><path d="M0 520 L1080 900 L1080 960 L0 600z" fill="#dfe8f2"/>'
   + "".join(f'<rect x="{180+i*120}" y="{600+i*44}" width="110" height="60" rx="8" fill="#c4d2e2" transform="rotate(20 {235+i*120} {630+i*44})"/>' for i in range(6))
   + barraca(820, 1080, 260, False)},
 {"fala": "Mas a avalanche não explica tudo. E até hoje, o Passo Dyatlov segue como um dos maiores mistérios do século vinte. O que você acha que aconteceu naquela noite? Comenta aí.",
  "destaque": ["não explica tudo.", "passo dyatlov", "comenta"],
  "svg": ceu(70, 200, 900) + montanhas(1000) + interrogacao(860)},
]
rot = {"id": "002-passo-dyatlov", "numero": 2, "titulo": "O incidente do Passo Dyatlov",
 "descricao": "9 alpinistas, uma barraca cortada por dentro e uma conclusão oficial assustadora: 'força natural irresistível'. 🏔️❄️ O que aconteceu no Passo Dyatlov?",
 "hashtags": ["#misterio", "#passodyatlov", "#casosreais", "#curiosidades", "#historia", "#russia", "#arquivooculto", "#fy", "#foryou"],
 "cenas": cenas}
json.dump(rot, open("002-passo-dyatlov.json", "w"), ensure_ascii=False, indent=1); print("002", sum(len(c["fala"].split()) for c in cenas), "palavras")
