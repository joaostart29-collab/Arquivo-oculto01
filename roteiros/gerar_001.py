import json, random
random.seed(3)
def estrelas(n=90, y0=200, y1=1350):
    return "".join(f'<circle cx="{random.randint(0,1080)}" cy="{random.randint(y0,y1)}" r="{random.choice([1.5,2,2.5,3.5])}" fill="#dfe8ff" opacity="{random.choice([.35,.5,.8,1])}"/>' for _ in range(n))
T = 'font-family="Inter Display, Inter, sans-serif"'
MONO = 'font-family="DejaVu Sans Mono, monospace"'
# papel impresso de computador (formulario continuo)
def papel(x, y, w, h, linhas, destaque_linha=None):
    s = f'<g transform="rotate(-4 {x+w/2} {y+h/2})"><rect x="{x+14}" y="{y+18}" width="{w}" height="{h}" fill="#000" opacity=".45"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="#efe9d8"/>'
    for i in range(0, h, 64):
        s += f'<rect x="{x}" y="{y+i}" width="{w}" height="32" fill="#dfe8d2" opacity=".7"/>'
    for i in range(0, h, 40):
        s += f'<circle cx="{x+22}" cy="{y+20+i}" r="7" fill="#05070b"/><circle cx="{x+w-22}" cy="{y+20+i}" r="7" fill="#05070b"/>'
    for i, l in enumerate(linhas):
        s += f'<text x="{x+60}" y="{y+70+i*58}" {MONO} font-size="44" fill="#2b2b2b" letter-spacing="10">{l}</text>'
    return s + "</g>"
colunas = ["1 1 1 1 1 1 1", "1 1 2 1 1 1 1", "1 1 1 1 3 1 1", "1 1 6 1 1 1 1", "1 1 E 1 1 1 2", "1 1 Q 1 1 1 1", "2 1 U 1 1 1 1", "1 1 J 1 1 1 1", "1 1 5 1 1 1 1", "1 1 1 1 1 2 1", "1 1 1 1 1 1 1"]
cenas = [
 {"fala": "Em 1977, um telescópio captou um sinal vindo do espaço tão estranho, que o cientista escreveu uma única palavra no papel. Uau.",
  "destaque": ["1977", "espaço", "uau"],
  "svg": estrelas() + '<circle cx="540" cy="760" r="300" fill="#e8423a" opacity=".22" filter="url(#brilho)"/>'
   + f'<text x="540" y="860" text-anchor="middle" font-family="DejaVu Serif, serif" font-style="italic" font-weight="700" font-size="300" fill="#e8423a" transform="rotate(-8 540 760)">Wow!</text>'
   + '<path d="M0 1350 Q540 1250 1080 1350 V1920 H0z" fill="#0a0f16"/>'},
 {"fala": "Era a noite de quinze de agosto. O radiotelescópio Big Ear, em Ohio, nos Estados Unidos, vasculhava o céu atrás de sinais de outras civilizações.",
  "destaque": ["big ear", "civilizações"],
  "svg": estrelas() + '<path d="M0 1180 H1080 V1920 H0z" fill="#0b1219"/>'
   + '<path d="M120 1180 L180 900 L900 900 L960 1180z" fill="#2a3a4d"/><path d="M180 900 L900 900 L880 930 L200 930z" fill="#4c6681"/>'
   + "".join(f'<line x1="{200+i*68}" y1="930" x2="{150+i*76}" y2="1180" stroke="#5f7d9b" stroke-width="3"/>' for i in range(11))
   + '<rect x="830" y="640" width="60" height="540" fill="#3a4f66"/><path d="M780 640 h160 v30 h-160z" fill="#5f7d9b"/>'
   + '<path d="M860 640 L540 300" stroke="#7fe3ff" stroke-width="4" stroke-dasharray="14 12" opacity=".8"/><circle cx="540" cy="300" r="14" fill="#7fe3ff"/><circle cx="540" cy="300" r="60" fill="#7fe3ff" opacity=".25" filter="url(#brilho)"/>'
   + f'<text x="540" y="1250" text-anchor="middle" {T} font-size="44" font-weight="800" fill="#8a96a8">Ohio, EUA · 15 de agosto de 1977</text>'},
 {"fala": "Dias depois, o astrônomo Jerry Ehman revisava as impressões do computador, quando viu uma sequência de letras e números. Seis, E, Q, U, J, cinco.",
  "destaque": ["jerry ehman", "seis,", "cinco."],
  "svg": papel(170, 300, 740, 760, colunas)
   + f'<g {MONO} font-size="120" font-weight="700" fill="#ffd73b" text-anchor="middle"><text x="540" y="1270" letter-spacing="24">6EQUJ5</text></g>'},
 {"fala": "Aquilo indicava um sinal muito forte, numa frequência bem estreita, perto da frequência do hidrogênio. Justamente a que cientistas imaginavam que outra civilização usaria para se comunicar.",
  "destaque": ["hidrogênio", "civilização"],
  "svg": '<g transform="translate(110 420)"><rect width="860" height="720" rx="24" fill="#0d1520" stroke="#24364a" stroke-width="3"/>'
   + "".join(f'<line x1="60" y1="{80+i*130}" x2="820" y2="{80+i*130}" stroke="#1c2a3a" stroke-width="2"/>' for i in range(5))
   + '<polyline fill="none" stroke="#5f7d9b" stroke-width="5" points="' + " ".join(f"{60+i*19},{600-random.randint(0,40)}" for i in range(19)) + ' 440,120 460,600 ' + " ".join(f"{480+i*19},{600-random.randint(0,40)}" for i in range(18)) + '"/>'
   + '<circle cx="440" cy="120" r="70" fill="#ffd73b" opacity=".3" filter="url(#brilho)"/><circle cx="440" cy="120" r="12" fill="#ffd73b"/>'
   + f'<text x="440" y="690" text-anchor="middle" {T} font-size="38" font-weight="800" fill="#ffd73b">1420 MHz · hidrogênio</text></g>'},
 {"fala": "Ehman circulou a sequência com caneta vermelha e escreveu ao lado: Wow! Por isso, ele ficou conhecido como o Sinal Wow.",
  "destaque": ["vermelha", "sinal wow"],
  "svg": papel(170, 300, 740, 760, colunas)
   + '<g transform="rotate(-4 540 680)"><ellipse cx="370" cy="690" rx="70" ry="230" fill="none" stroke="#e8423a" stroke-width="12" transform="rotate(4 370 690)"/>'
   + '<text x="470" y="560" font-family="DejaVu Serif, serif" font-style="italic" font-weight="700" font-size="140" fill="#e8423a">Wow!</text></g>'},
 {"fala": "O sinal durou setenta e dois segundos. Exatamente o tempo que o telescópio levava para passar por um ponto do céu. Ou seja, vinha lá de fora, não da Terra.",
  "destaque": ["setenta e dois segundos", "não da terra"],
  "svg": estrelas() + '<circle cx="540" cy="760" r="330" fill="none" stroke="#24364a" stroke-width="26"/>'
   + '<path d="M540 430 A330 330 0 1 1 290 545" fill="none" stroke="#ffd73b" stroke-width="26" stroke-linecap="round"/>'
   + f'<text x="540" y="810" text-anchor="middle" {T} font-size="210" font-weight="900" fill="#fff">72s</text>'
   + f'<text x="540" y="900" text-anchor="middle" {T} font-size="44" font-weight="700" fill="#8a96a8">de sinal, e depois nada</text>'},
 {"fala": "O problema? Ele nunca mais apareceu. Astrônomos apontaram para a mesma região, na constelação de Sagitário, dezenas de vezes. Silêncio.",
  "destaque": ["nunca mais", "sagitário", "silêncio."],
  "svg": estrelas(60)
   + "".join(f'<circle cx="{x}" cy="{y}" r="11" fill="#fff"/><circle cx="{x}" cy="{y}" r="34" fill="#9fc4ff" opacity=".25" filter="url(#brilho)"/>' for x, y in [(330,520),(470,600),(600,560),(720,680),(600,800),(460,860),(350,760),(780,900)])
   + '<polyline fill="none" stroke="#9fc4ff" stroke-width="3" opacity=".6" points="330,520 470,600 600,560 720,680 600,800 460,860 350,760 470,600"/><line x1="720" y1="680" x2="780" y2="900" stroke="#9fc4ff" stroke-width="3" opacity=".6"/>'
   + '<circle cx="560" cy="700" r="120" fill="none" stroke="#e8423a" stroke-width="6" stroke-dasharray="20 14"/>'
   + f'<text x="540" y="1150" text-anchor="middle" {T} font-size="56" font-weight="900" fill="#e8423a">SEM NOVO SINAL</text>'},
 {"fala": "Em 2024, pesquisadores propuseram uma explicação natural. Uma nuvem de hidrogênio que teria brilhado de repente, atingida pela energia de uma estrela morta.",
  "destaque": ["2024", "estrela morta."],
  "svg": estrelas(70)
   + "".join(f'<circle cx="{540+random.randint(-260,260)}" cy="{700+random.randint(-200,200)}" r="{random.randint(90,190)}" fill="#3f7fd6" opacity=".16" filter="url(#brilho)"/>' for _ in range(9))
   + '<circle cx="250" cy="420" r="26" fill="#fff"/><circle cx="250" cy="420" r="110" fill="#cfe3ff" opacity=".45" filter="url(#brilho)"/>'
   + '<path d="M250 420 L560 700" stroke="#cfe3ff" stroke-width="10" opacity=".7"/><path d="M250 420 L700 620" stroke="#cfe3ff" stroke-width="5" opacity=".45"/>'
   + f'<text x="540" y="1180" text-anchor="middle" {T} font-size="44" font-weight="800" fill="#8a96a8">nuvem de hidrogênio + estrela de nêutrons?</text>'},
 {"fala": "Mas ninguém conseguiu provar. Até hoje, quase cinquenta anos depois, o Sinal Wow continua sem resposta. E você? Acha que era alguém tentando falar com a gente? Comenta aí.",
  "destaque": ["ninguém", "sem resposta.", "comenta"],
  "svg": estrelas() + '<circle cx="540" cy="1820" r="560" fill="#123a5e"/><circle cx="540" cy="1820" r="560" fill="none" stroke="#4fa3ff" stroke-width="8" opacity=".6"/>'
   + '<circle cx="540" cy="640" r="250" fill="#e8423a" opacity=".18" filter="url(#brilho)"/>'
   + f'<text x="540" y="800" text-anchor="middle" {T} font-size="420" font-weight="900" fill="#fff">?</text>'},
]
rot = {"id": "001-sinal-wow", "numero": 1, "titulo": "O Sinal Wow! de 1977",
 "descricao": "Em 1977 um telescópio captou 72 segundos de um sinal vindo do espaço… e ele nunca mais apareceu. 👽📡 O que você acha que foi?",
 "hashtags": ["#misterio", "#sinalwow", "#espaço", "#curiosidades", "#astronomia", "#aliens", "#arquivooculto", "#fy", "#foryou"],
 "cenas": cenas}
json.dump(rot, open("/home/user/canal-dark/roteiros/001-sinal-wow.json", "w"), ensure_ascii=False, indent=1)
print("ok", sum(len(c["fala"].split()) for c in cenas), "palavras")
