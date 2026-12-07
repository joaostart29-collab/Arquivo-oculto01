"""Biblioteca de desenhos (SVG 1080x1920) para as cenas do Arquivo Oculto.

Regras de layout:
- area do desenho: y 230 a 1250 (abaixo disso ficam as legendas, de ~1300 a 1500)
- a parte de baixo (1550+) fica coberta pela interface do TikTok: so fundo
- cores: vermelho #e8423a (alerta), amarelo #ffd73b (destaque), azul gelo #9fc4ff, cinza #8a96a8
"""
import random

T = 'font-family="Inter Display, Inter, sans-serif"'
MONO = 'font-family="DejaVu Sans Mono, monospace"'
SERIF = 'font-family="DejaVu Serif, serif"'
R = random.Random(7)


def semente(n):
    R.seed(n)


def ceu(n=90, y0=200, y1=1350):
    return "".join(f'<circle cx="{R.randint(0,1080)}" cy="{R.randint(y0,y1)}" r="{R.choice([1.5,2,2.5,3.5])}" fill="#dfe8ff" opacity="{R.choice([.35,.5,.8,1])}"/>' for _ in range(n))


def lua(x=820, y=380, r=70):
    return (f'<circle cx="{x}" cy="{y}" r="{r*2.4}" fill="#cfe3ff" opacity=".18" filter="url(#brilho)"/>'
            f'<circle cx="{x}" cy="{y}" r="{r}" fill="#e9eef7"/><circle cx="{x+r*.35}" cy="{y-r*.2}" r="{r*.95}" fill="#141c28" opacity=".9"/>')


def brilho(x, y, r, cor="#e8423a", op=.22):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{cor}" opacity="{op}" filter="url(#brilho)"/>'


def texto(x, y, txt, tam=44, cor="#8a96a8", peso=800, ancora="middle", extra=""):
    return f'<text x="{x}" y="{y}" text-anchor="{ancora}" {T} font-size="{tam}" font-weight="{peso}" fill="{cor}" {extra}>{txt}</text>'


def numero_grande(txt, sub="", cor="#fff", y=820, tam=230):
    s = brilho(540, y - tam * .35, 300, "#e8423a", .16)
    s += texto(540, y, txt, tam, cor, 900)
    if sub:
        s += texto(540, y + 90, sub, 46, "#8a96a8", 700)
    return s


def interrogacao(y=800):
    return brilho(540, y - 160, 250, "#e8423a", .18) + texto(540, y, "?", 420, "#fff", 900)


def carimbo(txt, x=540, y=1120, ang=-8, cor="#e8423a"):
    w = len(txt) * 40 + 90
    return (f'<g transform="rotate({ang} {x} {y})" opacity=".92"><rect x="{x-w/2}" y="{y-60}" width="{w}" height="104" rx="10" fill="none" stroke="{cor}" stroke-width="8"/>'
            + texto(x, y + 18, txt, 60, cor, 900, extra='letter-spacing="4"') + "</g>")


def papel(x, y, w, h, linhas, ang=-4, fonte=44, cor_fundo="#efe9d8", formulario=True):
    s = f'<g transform="rotate({ang} {x+w/2} {y+h/2})"><rect x="{x+14}" y="{y+18}" width="{w}" height="{h}" fill="#000" opacity=".45"/><rect x="{x}" y="{y}" width="{w}" height="{h}" fill="{cor_fundo}"/>'
    if formulario:
        for i in range(0, h, 64):
            s += f'<rect x="{x}" y="{y+i}" width="{w}" height="32" fill="#dfe8d2" opacity=".7"/>'
        for i in range(0, h, 40):
            s += f'<circle cx="{x+22}" cy="{y+20+i}" r="7" fill="#05070b"/><circle cx="{x+w-22}" cy="{y+20+i}" r="7" fill="#05070b"/>'
    for i, l in enumerate(linhas):
        s += f'<text x="{x+60}" y="{y+70+i*fonte*1.32:.0f}" {MONO} font-size="{fonte}" fill="#2b2b2b">{l}</text>'
    return s + "</g>"


def montanhas(y=1000, neve=True):
    s = ""
    camadas = [("#1a2636", 0, 160), ("#22324a", 60, 230), ("#2c4260", 130, 300)]
    for cor, dy, amp in camadas:
        pts = [(0, y + dy)]
        x = 0
        while x < 1080:
            x += R.randint(120, 220)
            pts.append((min(x, 1080), y + dy - R.randint(amp // 3, amp)))
        pts += [(1080, y + dy + 60), (1080, 1920), (0, 1920)]
        s += f'<path d="M{" L".join(f"{a},{b}" for a, b in pts)}z" fill="{cor}"/>'
        if neve:
            for (a1, b1), (a2, b2) in zip(pts[1:-4], pts[2:-3]):
                pass
    s += f'<path d="M0 {y+180} Q540 {y+120} 1080 {y+180} V1920 H0z" fill="#5d7490"/><path d="M0 {y+200} Q540 {y+150} 1080 {y+210} V1920 H0z" fill="#3e5068"/>'
    return s


def flocos(n=70):
    return "".join(f'<circle cx="{R.randint(0,1080)}" cy="{R.randint(220,1300)}" r="{R.choice([2,3,4,5])}" fill="#fff" opacity="{R.choice([.4,.6,.9])}"/>' for _ in range(n))


def barraca(x=540, y=1150, larg=360, rasgos=True):
    h = larg * .45
    s = (f'<ellipse cx="{x}" cy="{y+8}" rx="{larg*.62}" ry="22" fill="#9fb2c7" opacity=".6"/>'
         f'<path d="M{x-larg/2} {y} L{x-larg*.32} {y-h} L{x+larg*.32} {y-h} L{x+larg/2} {y}z" fill="#c9a76a"/>'
         f'<path d="M{x-larg*.32} {y-h} L{x+larg*.32} {y-h} L{x+larg*.2} {y-h-18} L{x-larg*.2} {y-h-18}z" fill="#e0c48c"/>'
         f'<path d="M{x} {y-h} L{x} {y}" stroke="#8c7040" stroke-width="5"/>')
    if rasgos:
        s += (f'<path d="M{x-larg*.2} {y-h*.75} l18 30 -14 26 20 34" stroke="#05070b" stroke-width="9" fill="none" stroke-linecap="round"/>'
              f'<path d="M{x+larg*.18} {y-h*.8} l-14 34 16 28 -12 30" stroke="#05070b" stroke-width="9" fill="none" stroke-linecap="round"/>')
    return s


def pegadas(x0=560, y0=1190, x1=200, y1=1440, n=9):
    s = ""
    for i in range(n):
        t = i / (n - 1)
        x, y = x0 + (x1 - x0) * t + (14 if i % 2 else -14), y0 + (y1 - y0) * t
        s += f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="11" ry="20" fill="#8ea3bb" transform="rotate(30 {x:.0f} {y:.0f})"/>'
    return s


def mar(y=1050):
    s = f'<rect x="0" y="{y}" width="1080" height="{1920-y}" fill="#0c1a2a"/>'
    for i, cor in enumerate(["#12263c", "#16304b", "#1b3a5a"]):
        yy = y + 40 + i * 70
        d = f"M0 {yy} " + " ".join(f"Q{x+45} {yy-18} {x+90} {yy} T{x+180} {yy}" for x in range(0, 1080, 180)) + f" V1920 H0z"
        s += f'<path d="{d}" fill="{cor}"/>'
    return s


def navio(x=540, y=1060, esc=1.0, velas_rasgadas=False):
    g = f'<g transform="translate({x} {y}) scale({esc})">'
    g += '<path d="M-260 0 L260 0 L210 70 L-220 70z" fill="#2a1d14"/><path d="M-260 0 L260 0 L250 14 L-252 14z" fill="#4a3424"/>'
    g += '<rect x="-112" y="-430" width="10" height="430" fill="#3a2a1e"/><rect x="88" y="-470" width="10" height="470" fill="#3a2a1e"/>'
    for mx, top in [(-107, -410), (93, -450)]:
        for k in range(3):
            yy = top + k * 120
            w = 130 - k * 14 + (k * 30)
            path = f"M{mx-w/2} {yy} L{mx+w/2} {yy} L{mx+w/2+10} {yy+100} L{mx-w/2-10} {yy+100}z"
            g += f'<path d="{path}" fill="#d9cfb8" opacity="{.55 if velas_rasgadas else .9}"/>'
            if velas_rasgadas:
                g += f'<path d="M{mx-10} {yy+20} l20 30 -16 30" stroke="#0c1a2a" stroke-width="8" fill="none"/>'
    g += '<path d="M98 -460 L300 -10" stroke="#3a2a1e" stroke-width="4"/><path d="M-107 -400 L-280 -10" stroke="#3a2a1e" stroke-width="4"/>'
    return g + "</g>"


def barril(x, y, esc=1.0, vazio=False):
    s = f'<g transform="translate({x} {y}) scale({esc})"><ellipse cx="0" cy="130" rx="80" ry="16" fill="#000" opacity=".35"/>'
    s += '<path d="M-70 0 Q-90 65 -70 130 L70 130 Q90 65 70 0z" fill="#7a4a26"/>'
    s += "".join(f'<path d="M{-60+i*24} 2 Q{-74+i*30} 65 {-60+i*24} 128" stroke="#5c3519" stroke-width="3" fill="none"/>' for i in range(6))
    s += '<rect x="-80" y="22" width="160" height="12" fill="#3b3b3b"/><rect x="-80" y="96" width="160" height="12" fill="#3b3b3b"/><ellipse cx="0" cy="0" rx="70" ry="16" fill="#9a6538"/>'
    if vazio:
        s += texto(0, -30, "VAZIO", 30, "#e8423a", 900)
    return s + "</g>"


def calendario(dia, mes, ano, x=540, y=700):
    return (f'<g transform="translate({x-200} {y-230})"><rect x="12" y="16" width="400" height="440" rx="26" fill="#000" opacity=".4"/><rect width="400" height="440" rx="26" fill="#efe9d8"/>'
            f'<path d="M0 26 a26 26 0 0 1 26 -26 h348 a26 26 0 0 1 26 26 v94 h-400z" fill="#e8423a"/>'
            + texto(200, 85, mes.upper(), 52, "#fff", 900) + texto(200, 320, str(dia), 200, "#14110f", 900) + texto(200, 400, str(ano), 50, "#5a5550", 800)
            + "</g>")


def pessoas(n, x0=150, y=1000, esp=None, cor="#9fc4ff", destaque=()):
    esp = esp or (780 / max(1, n - 1) if n > 1 else 0)
    s = ""
    for i in range(n):
        x = x0 + i * esp
        c = "#e8423a" if i in destaque else cor
        s += f'<circle cx="{x}" cy="{y-150}" r="28" fill="{c}"/><path d="M{x-38} {y} Q{x-40} {y-110} {x} {y-112} Q{x+40} {y-110} {x+38} {y}z" fill="{c}"/>'
    return s


def mapa_ponto(rotulo, x=540, y=700):
    s = f'<circle cx="540" cy="720" r="380" fill="#0f2236" stroke="#24415f" stroke-width="4"/>'
    for i in range(-2, 3):
        s += f'<ellipse cx="540" cy="720" rx="{380-abs(i)*90}" ry="380" fill="none" stroke="#1b3550" stroke-width="2"/>' if i != 0 else '<line x1="540" y1="340" x2="540" y2="1100" stroke="#1b3550" stroke-width="2"/>'
    for yy in (560, 720, 880):
        s += f'<line x1="170" y1="{yy}" x2="910" y2="{yy}" stroke="#1b3550" stroke-width="2"/>'
    s += brilho(x, y, 90, "#e8423a", .45) + f'<circle cx="{x}" cy="{y}" r="16" fill="#e8423a"/>'
    s += texto(x, y - 40, rotulo, 46, "#fff", 900)
    return s


def arvore(x, y, esc=1.0, ang=0, galhos=True, cor="#1f3a2c"):
    """Pinheiro; ang gira em torno da base (90 = derrubado para a direita). galhos=False: tronco pelado."""
    g = f'<g transform="translate({x} {y}) rotate({ang}) scale({esc})"><rect x="-9" y="-260" width="18" height="260" fill="#4a3424"/>'
    if galhos:
        for k in range(4):
            yy, w = -270 + k * 55, 50 + k * 26
            g += f'<path d="M0 {yy-50} L{w} {yy+30} L{-w} {yy+30}z" fill="{cor}"/>'
    else:
        g += '<path d="M0 -190 l-30 -26 M0 -140 l28 -22 M0 -90 l-24 -18" stroke="#4a3424" stroke-width="6"/>'
    return g + "</g>"


def floresta_caida(cx=540, cy=900, n=26, raio=420):
    """Arvores deitadas em leque, apontando para fora do centro (Tunguska)."""
    import math
    s = brilho(cx, cy, 160, "#ffb347", .25)
    for i in range(n):
        a = 360 * i / n + R.randint(-5, 5)
        d = R.randint(raio // 3, raio)
        x, y = cx + d * math.cos(math.radians(a)), cy + d * math.sin(math.radians(a)) * .55
        s += arvore(x, y, .6, a + 90, False)
    for dx in (-30, 25):
        s += arvore(cx + dx, cy + 40, .5, 0, False)
    return s


def cobra(x, y, esc=1.0, cor="#b89a4a"):
    g = f'<g transform="translate({x} {y}) scale({esc})">'
    g += f'<path d="M-200 40 Q-130 -40 -60 40 T80 40 T200 -10" stroke="{cor}" stroke-width="34" fill="none" stroke-linecap="round"/>'
    g += '<path d="M-200 40 Q-130 -40 -60 40 T80 40 T200 -10" stroke="#5c4a22" stroke-width="34" fill="none" stroke-dasharray="6 30"/>'
    g += f'<ellipse cx="222" cy="-20" rx="38" ry="26" fill="{cor}" transform="rotate(-25 222 -20)"/>'
    g += '<circle cx="236" cy="-30" r="5" fill="#05070b"/><path d="M256 -32 l26 -6 m-26 6 l24 8" stroke="#e8423a" stroke-width="4"/>'
    return g + "</g>"


def ilha(x=540, y=1080, larg=620):
    return (f'<path d="M{x-larg/2} {y} Q{x-larg*.32} {y-260} {x-larg*.05} {y-300} Q{x+larg*.2} {y-330} {x+larg*.36} {y-150} Q{x+larg*.46} {y-60} {x+larg/2} {y}z" fill="#1f3a2c"/>'
            f'<path d="M{x-larg/2} {y} Q{x-larg*.3} {y-120} {x-larg*.1} {y-150} Q{x+larg*.15} {y-160} {x+larg/2} {y}z" fill="#2b4d38"/>')


def farol(x, y, esc=1.0, aceso=True):
    g = f'<g transform="translate({x} {y}) scale({esc})">'
    if aceso:
        g += '<path d="M0 -250 L-420 -330 L-420 -170z" fill="#ffd73b" opacity=".18"/>' + brilho(0, -250, 70, "#ffd73b", .5)
    g += '<path d="M-40 0 L-26 -220 L26 -220 L40 0z" fill="#efe9d8"/><rect x="-30" y="-150" width="60" height="26" fill="#e8423a"/><rect x="-33" y="-70" width="66" height="26" fill="#e8423a"/>'
    g += '<rect x="-30" y="-270" width="60" height="50" fill="#2a2a2a"/><rect x="-22" y="-262" width="44" height="34" fill="#ffd73b"/><path d="M-36 -270 L0 -300 L36 -270z" fill="#e8423a"/>'
    return g + "</g>"


def palicada(x=540, y=1180, n=9, entalhe="CROATOAN", idx=4):
    s = ""
    larg = 96
    x0 = x - n * larg / 2
    for i in range(n):
        h = 520 + (i * 37) % 60
        xx = x0 + i * larg
        s += f'<path d="M{xx+6} {y} L{xx+6} {y-h} L{xx+larg/2} {y-h-50} L{xx+larg-6} {y-h} L{xx+larg-6} {y}z" fill="{"#6b4a2e" if i!=idx else "#7d5634"}" stroke="#3a2718" stroke-width="4"/>'
    xi = x0 + idx * larg + larg / 2
    s += f'<text x="{xi}" y="{y-300}" {SERIF} font-size="42" font-weight="700" fill="#e8d9b0" text-anchor="middle" transform="rotate(-90 {xi} {y-300})" letter-spacing="4">{entalhe}</text>'
    return s
