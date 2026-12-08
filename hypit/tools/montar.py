"""Monta authors/main.svml e os runs de uma produção no estilo dossiê.

Uso: python3 hypit/tools/montar.py <pasta-da-producao> <caso> [build-do-alinhamento]

- As batidas são os Moments do authors/script.svml (@{nome!}), na ordem do roteiro.
- O visual é o caso packages/dossie/src/casos/<caso>.js.
- Os efeitos saem do próprio caso: cada corte de cena (sNN) ganha um whoosh, cada data-anim="stamp"
  um carimbo, cada data-anim="type" a máquina de escrever, cada pista um sino, cada hit um boom com
  riser antes, data-split uma tesoura e data-spin o disco do telefone.
- Efeitos extras do caso ficam em <producao>/sons.json:
  [{"som": "bloop", "at": "bloop1", "offset": 0, "for": 78, "gain": 0.6}]  (offset e for em quadros)
- Com o build do alinhamento, runs/render.svrun reaproveita esse resultado.
"""
import json, re, sys
from pathlib import Path

HYPIT = Path(__file__).resolve().parents[1]
SOM_FRAMES = {"whoosh": 16, "stamp": 14, "boom": 60, "typing": 102, "typing-short": 27, "snip": 10, "riser": 48,
              "chime": 42, "dial": 36, "bloop": 78, "sonar": 54, "crack": 48, "gavel": 27, "bars": 39}


def moments(script):
    return list(dict.fromkeys(re.findall(r"@\{([a-z0-9-]+)!\}", script)))


def attrs(tag):
    return dict(re.findall(r'data-([a-z]+)="([^"$]*)"', tag))


def efeitos(caso_js, beats):
    fx = []  # (id, som, beat, offset, frames, gain)
    fx.append(("open-boom", "boom", beats[0], 0, 60, 0.55))
    for b in beats:
        if re.fullmatch(r"s\d\d", b) and b != "s01":
            fx.append((f"cut-{b}", "whoosh", b, -5, 16, 0.32))
    seen = set()
    for tag in re.findall(r"<[a-z]+[^>]*data-anim=\"(?:stamp|type)\"[^>]*>", caso_js):
        a = attrs(tag)
        if a.get("in") not in beats:
            continue
        d = int(float(a.get("delay", 0) or 0))
        key = (a["anim"], a["in"], d)
        if key in seen:
            continue
        seen.add(key)
        if a["anim"] == "stamp":
            fx.append((f"stamp-{a['in']}-{d}", "stamp", a["in"], d, 14, 0.6))
        else:
            n = int(float(a.get("dur", 0) or 0)) or 20
            som = "typing-short" if n <= 27 else "typing"
            fx.append((f"type-{a['in']}-{d}", som, a["in"], d, min(n, SOM_FRAMES[som]), 0.28))
    for tag in re.findall(r"<[a-z]+[^>]*data-split=\"[^\"]+\"[^>]*>", caso_js):
        b = re.search(r'data-split="([^"]+)"', tag).group(1)
        fx.append((f"snip-{b}", "snip", b, 5, 10, 0.55))
    for b in re.findall(r'data-spin="([^"]+)"', caso_js):
        fx.append((f"dial-{b}", "dial", b, -8, 36, 0.35))
    lista = lambda nome: re.findall(r'"([a-z0-9-]+)"', (re.search(nome + r"\s*=\s*\[([^\]]*)\]", caso_js) or [None, ""])[1])
    for b in lista("clues"):
        fx.append((f"clue-{b}", "chime", b, 0, 42, 0.22))
    for b in lista("hits"):
        fx.append((f"boom-{b}", "boom", b, 0, 60, 0.5))
        fx.append((f"riser-{b}", "riser", b, -48, 48, 0.3))
    return fx


def main():
    prod = Path(sys.argv[1]).resolve()
    caso = sys.argv[2]
    alinhamento = sys.argv[3] if len(sys.argv) > 3 else None
    script = (prod / "authors" / "script.svml").read_text()
    beats = moments(script)
    caso_js = (HYPIT / "packages" / "dossie" / "src" / "casos" / f"{caso}.js").read_text()
    falta = sorted(set(re.findall(r'data-(?:in|out|until|from|to|split|spin)="([a-z0-9-]+)"', caso_js)) - set(beats))
    falta += [s for s in re.findall(r'<section class="sc" id="([a-z0-9-]+)"', caso_js) if s not in beats]
    if falta:
        sys.exit("O caso usa batidas que o roteiro não tem: " + ", ".join(sorted(set(falta))))
    fx = efeitos(caso_js, beats)
    extras = prod / "sons.json"
    if extras.exists():
        for i, e in enumerate(json.loads(extras.read_text())):
            fx.append((f"extra{i}-{e['som']}-{e['at']}", e["som"], e["at"], int(e.get("offset", 0)),
                       int(e.get("for", SOM_FRAMES[e["som"]])), float(e.get("gain", 0.5))))
    sons = sorted({f[1] for f in fx} | {"drone"})

    L = []
    w = L.append
    w('<?svml using="@hypit/markup@1"?>\n<svml>')
    for a, f in [("media", "@hypit/media@1")]:
        w(f'  <import as="{a}" from="{f}"/>')
    w('  <import as="copy" source="./script.svml"/>')
    for a, f in [("mediaop", "@hypit/media-operations@1"), ("whisperx", "@hypit/whisperx@1"),
                 ("semantic", "@hypit/narrative-temporal@1"), ("time", "@hypit/timeline-author@1"),
                 ("spatial", "@hypit/spatial@1"), ("fontsource", "@hypit/fontsource@1"), ("audio", "@hypit/audio-track@1"),
                 ("narrative-caption", "@hypit/narrative-caption@1"), ("caption-fine", "@hypit/caption-fine@1"),
                 ("film", "@hypit/film@1"), ("html", "@hypit/html-video@1"), ("dossie", "@arquivo/dossie@1")]:
        w(f'  <import as="{a}" from="{f}"/>')
    w('  <import as="look" source="../../../recipes/look.svs"/>\n')
    w('''  <!-- Gerado por hypit/tools/montar.py: edite o roteiro, o caso ou sons.json e rode de novo. -->
  <time:Clock id="clock" frame-rate="30"/>
  <spatial:Canvas id="canvas" width="1080" height="1920"/>
  <fontsource:Face id="display-font" package="@fontsource-variable/oswald" weight="700" style="normal"/>
  <fontsource:Face id="mono-font" package="@fontsource/special-elite" weight="400" style="normal"/>
  <fontsource:Face id="serif-font" package="@fontsource-variable/eb-garamond" weight="500" style="italic"/>

  <media:Audio id="voz-src" src="../assets/narracao.wav"/>
  <mediaop:Normalize id="voz-media" source={voz-src} clock={clock} video="none" audio="default" span-authority="audio"/>
  <whisperx:Alignment id="voz" narrative={copy.story} segment={copy.story.segment.narracao}
    media={voz-media.media} domain={voz-media.domain} language="pt"/>

  <time:Timeline id="program" clock={clock} end="fala.end+1.5s">
    <time:Window id="fala" from="start" for={voz-media.extent}/>
  </time:Timeline>
  <semantic:Projection id="story-time" narrative={copy.story} timeline={program.timeline}>
    <semantic:Map alignment={voz.alignment} domain={voz-media.domain} window={program.fala}/>
  </semantic:Projection>''')
    for b in beats:
        w(f'  <semantic:Instant id="b-{b}" projection={{story-time}} at={{copy.story.moment.{b}}}/>')
    w(f'''
  <dossie:Dossie id="dossie" timeline={{program.timeline}} within={{canvas.bounds}} during={{program.window}}
    font={{display-font}} mono={{mono-font}} serif={{serif-font}} caso="{caso}">''')
    for b in beats:
        w(f'    <dossie:Beat name="{b}" at={{b-{b}}}/>')
    w('''  </dossie:Dossie>

  <narrative-caption:Timing id="caption-timing" document={copy.story.caption}
    binding={copy.story.caption-binding} projection={story-time}/>
  <caption-fine:Style id="caption-main" recipe={look.caption.main} font={display-font}/>
  <caption-fine:Caption id="captions" document={copy.story.caption} timing={caption-timing}
    timeline={program.timeline} within={canvas.bounds}>
    <caption-fine:Use style={caption-main}/>
  </caption-fine:Caption>
''')
    for s in sons:
        w(f'  <media:Audio id="{s}-src" src="../../../packages/dossie/sons/{s}.wav"/>')
        w(f'  <mediaop:Normalize id="{s}-media" source={{{s}-src}} clock={{clock}} video="none" audio="default" span-authority="audio"/>')
    for (fid, som, b, off, n, g) in fx:
        if off:
            w(f'  <time:Instant id="i-{fid}" timeline={{program.timeline}} at={{b-{b}}} offset="{off:+d}f"/>')
            w(f'  <time:Window id="w-{fid}" timeline={{program.timeline}} from={{i-{fid}}} for="{n}f"/>')
        else:
            w(f'  <time:Window id="w-{fid}" timeline={{program.timeline}} from={{b-{b}}} for="{n}f"/>')
    w('''  <audio:Track id="voice" timeline={program.timeline}>
    <audio:Clip id="narracao" source={voz-media.media} during={program.fala} gain="0.9"/>
  </audio:Track>
  <audio:Track id="bed" timeline={program.timeline}>
    <audio:Clip id="drone" source={drone-media.media} during={program.window} gain="0.2" fade-out="1s"/>
  </audio:Track>
  <audio:Track id="sfx" timeline={program.timeline}>''')
    for (fid, som, b, off, n, g) in fx:
        fade = '' if som == "riser" else ' fade-out="2f"'
        w(f'    <audio:Clip id="{fid}" source={{{som}-media.media}} during={{w-{fid}}} gain="{g}"{fade}/>')
    w('''  </audio:Track>

  <film:Film id="main" canvas={canvas.canvas} timeline={program.timeline} appearance={look.film.main}>
    <film:Track source={dossie.visual}/>
    <film:Track source={captions.visual}/>
    <film:Track source={voice.audio}/>
    <film:Track source={bed.audio}/>
    <film:Track source={sfx.audio}/>
  </film:Film>
  <html:Video id="final" composition={main.composition} timeline={program.timeline}/>
</svml>''')
    (prod / "authors" / "main.svml").write_text("\n".join(L) + "\n")
    (prod / "runs").mkdir(exist_ok=True)
    head = '<?svml using="@hypit/markup/run@1"?>\n<svrun version="1">\n  <author source="../authors/main.svml"/>\n'
    (prod / "runs" / "align.svrun").write_text(head + '  <target output="voz.alignment"/>\n</svrun>\n')
    reuse = ""
    if alinhamento:
        reuse = (f'  <build-record id="alinhamento" build="{alinhamento}" output="voz.alignment"/>\n'
                 '  <satisfy output="voz.alignment" candidate="alinhamento"/>\n')
    (prod / "runs" / "render.svrun").write_text(head + '  <target output="final.video"/>\n' + reuse + "</svrun>\n")
    print(f"{len(beats)} batidas, {len(fx)} efeitos ({', '.join(sons)}) -> {prod}/authors/main.svml")


if __name__ == "__main__":
    main()
