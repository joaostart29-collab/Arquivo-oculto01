// Caso 008: o som "Bloop" (1997). Batidas = Moments do roteiro em productions/008-som-bloop.
// Palco 1080 x 960 (canvas y = 300); a legenda vive abaixo.

// Map of the South Pacific: lon -135..-30, lat 12..-62.
const K = 6.5;
const P = ([lon, lat]) => [(lon + 135) * K, (12 - lat) * K];
const sa = [
  [-77, 8], [-72, 12], [-62, 10.5], [-52, 5], [-50, 0], [-44, -2.5], [-35, -5.5], [-35, -9], [-39, -14], [-40, -20], [-44, -23],
  [-48, -26], [-48.5, -28.5], [-53, -34], [-57.5, -35], [-57, -38], [-62, -39], [-65, -41], [-63, -42.5], [-65, -45], [-67.5, -46.5],
  [-65.8, -47.8], [-69, -51], [-68.5, -52.5], [-70, -54.5], [-72.5, -53.5], [-75, -50], [-74, -46], [-73.5, -42], [-73.5, -37],
  [-71.5, -31], [-70.5, -25], [-70.2, -18], [-75, -15.5], [-76.5, -13], [-79.5, -8], [-81, -5], [-80, -1], [-80, 1], [-78.5, 3], [-77.5, 7],
];
const saPath = "M" + sa.map((p) => P(p).map((v) => v.toFixed(1)).join(" ")).join(" L") + " Z";
const ant = "M" + [[-135, -60.5], [-110, -61], [-80, -62], [-64, -62], [-57, -62], [-62, -60.5], [-66, -61.5], [-75, -62]].map((p) => P(p).join(" ")).join(" L");
const src = P([-100, -50]);
const rlyeh = P([-126.7, -47.15]);
const sensors = [[-95, 8], [-125, -5], [-110, 2]].map(P);

const wavePath = (() => {
  let d = "M0 130";
  for (let x = 0; x <= 860; x += 4) {
    const t = x / 860;
    const env = Math.min(1, t * 3.2) * Math.exp(-Math.max(0, t - 0.45) * 3.4);
    const y = 130 + 112 * env * Math.sin(x * 0.19 + Math.sin(x * 0.031) * 3) * (0.6 + 0.4 * Math.sin(x * 0.07));
    d += ` L${x} ${y.toFixed(1)}`;
  }
  return d;
})();

const spectro = (w, h, curve, id) => `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">
  <rect width="${w}" height="${h}" fill="#0c1418"/>
  ${Array.from({ length: 6 }, (_, i) => `<line x1="0" x2="${w}" y1="${(h / 6) * i}" y2="${(h / 6) * i}" stroke="rgba(160,220,230,.12)" stroke-width="2"/>`).join("")}
  ${Array.from({ length: 10 }, (_, i) => `<line y1="0" y2="${h}" x1="${(w / 10) * i}" x2="${(w / 10) * i}" stroke="rgba(160,220,230,.08)" stroke-width="2"/>`).join("")}
  <path d="${curve}" fill="none" stroke="rgba(227,40,61,.35)" stroke-width="26" stroke-linecap="round" ${id ? `data-in="${id}" data-anim="draw" data-dur="22"` : ""}/>
  <path d="${curve}" fill="none" stroke="#ff4a5c" stroke-width="9" stroke-linecap="round" ${id ? `data-in="${id}" data-anim="draw" data-dur="22"` : ""}/>
</svg>`;
const curveBig = "M40 300 C 220 296, 340 262, 430 190 S 610 62, 730 40";
const curveMini = "M14 120 C 90 118, 140 104, 178 76 S 250 26, 300 16";

const hydro = `<svg viewBox="0 0 220 420" width="220" height="420">
  <line x1="110" y1="0" x2="110" y2="150" stroke="#c9c2b2" stroke-width="5"/>
  <rect x="70" y="150" width="80" height="200" rx="38" fill="#2b2f33" stroke="#e9dfc8" stroke-width="4"/>
  <rect x="70" y="210" width="80" height="16" fill="#c8102e"/>
  <g fill="#e9dfc8">${Array.from({ length: 5 }, (_, i) => `<circle cx="${86 + i * 12}" cy="${300}" r="3.5"/>`).join("")}</g>
</svg>`;

const sub = `<svg viewBox="0 0 520 170" width="520" height="170">
  <path d="M30 110 Q30 80 90 76 L420 72 Q500 80 506 104 Q500 128 420 136 L90 138 Q30 136 30 110 Z" fill="#15181b" stroke="#e9dfc8" stroke-width="4"/>
  <path d="M220 74 L236 30 L318 30 L330 72 Z" fill="#15181b" stroke="#e9dfc8" stroke-width="4"/>
  <line x1="280" y1="30" x2="280" y2="6" stroke="#e9dfc8" stroke-width="4"/>
  <path d="M30 110 L6 84 L6 136 Z" fill="#15181b" stroke="#e9dfc8" stroke-width="4"/>
  <g fill="#e9dfc8" opacity=".7">${Array.from({ length: 6 }, (_, i) => `<circle cx="${130 + i * 46}" cy="104" r="6"/>`).join("")}</g>
</svg>`;

const whale = `<svg viewBox="0 0 300 130" width="300" height="130">
  <path d="M10 70 Q40 30 120 34 Q200 36 238 60 L280 26 L276 70 L294 104 L240 84 Q200 112 120 108 Q40 104 10 70 Z" fill="#2b3a44" stroke="#e9dfc8" stroke-width="3"/>
  <circle cx="58" cy="64" r="5" fill="#e9dfc8"/>
</svg>`;

const eye = `<svg viewBox="0 0 420 220" width="420" height="220">
  <ellipse cx="210" cy="110" rx="200" ry="96" fill="#0d0b0b" stroke="rgba(233,223,200,.25)" stroke-width="4"/>
  <circle cx="210" cy="110" r="74" fill="#5c0a14"/><circle cx="210" cy="110" r="74" fill="none" stroke="#e3283d" stroke-width="6"/>
  <ellipse cx="210" cy="110" rx="16" ry="60" fill="#050404"/>
  <circle cx="236" cy="84" r="10" fill="rgba(255,255,255,.7)"/>
</svg>`;

const iceHalf = (side) => `<svg viewBox="0 0 300 330" width="300" height="330">
  ${
    side === "l"
      ? `<path d="M300 20 L230 0 L150 40 L80 30 L20 120 L40 200 L0 250 L300 250 L282 210 L300 160 L270 110 Z" fill="#dfeef3" stroke="#9cc3d0" stroke-width="4"/>
         <path d="M0 250 L300 250 L300 330 L40 330 Z" fill="rgba(140,190,210,.35)"/>`
      : `<path d="M0 20 L70 10 L140 50 L220 60 L280 150 L300 250 L0 250 L18 210 L0 160 L30 110 Z" fill="#cfe4eb" stroke="#9cc3d0" stroke-width="4"/>
         <path d="M0 250 L300 250 L260 330 L0 330 Z" fill="rgba(140,190,210,.35)"/>`
  }
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O SOM MAIS ALTO</span><span class="red">DO FUNDO DO MAR</span></div>
  <div class="chip" style="left:110px;top:262px"><span data-in="ano" data-anim="type" data-dur="10">1997</span></div>
  <div class="paper wave-card" style="left:90px;top:340px" data-r="-1.5">
    <svg viewBox="0 0 860 260" width="860" height="260"><line x1="0" y1="130" x2="860" y2="130" stroke="rgba(29,26,22,.3)" stroke-width="2"/>
    <path d="${wavePath}" fill="none" stroke="#1d1a16" stroke-width="4" data-in="alto" data-anim="draw" data-dur="30"/></svg>
  </div>
  <div class="stamp" style="left:190px;top:660px;font-size:96px" data-in="nenhum" data-anim="stamp" data-r="-7">NÃO IDENTIFICADO</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">AGÊNCIA <b data-in="noaa" data-anim="type" data-dur="16">NOAA · EUA</b></div>
  <div class="sea" style="left:90px;top:190px">
    <div class="wave" style="top:24px"></div><div class="wave" style="top:58px"></div>
    <div class="ring sonar-ring" style="left:330px;top:220px" data-in="hidrofones" data-anim="pop" data-delay="4" data-out="s03"></div>
    <div class="ring sonar-ring" style="left:280px;top:170px" data-in="hidrofones" data-anim="pop" data-delay="14" data-out="s03"></div>
    <div class="hydro" style="left:370px;top:0px" data-in="hidrofones" data-anim="drop" data-dur="14">${hydro}</div>
  </div>
  <div class="note" style="left:110px;top:800px" data-in="hidrofones" data-anim="rise" data-delay="12">MICROFONE DEBAIXO D'ÁGUA</div>
</section>

<section class="sc" id="s03">
  <div class="folder" style="left:130px;top:20px" data-in="s03" data-anim="drop" data-r="-1.5">
    <div class="folder-tab">MARINHA DOS EUA</div>
    <div class="folder-body"><b>SISTEMA SOSUS</b><span>ESCUTA DO FUNDO DO MAR</span></div>
  </div>
  <div class="chip" style="left:600px;top:330px"><span data-in="guerrafria" data-anim="type" data-dur="16">GUERRA FRIA</span></div>
  <div class="sub-wrap" style="left:280px;top:470px" data-in="submarinos" data-anim="slideL" data-dur="18">${sub}</div>
  <div class="note" style="left:200px;top:700px" data-in="submarinos" data-anim="rise" data-delay="8">ALVO: SUBMARINOS SOVIÉTICOS</div>
</section>

<section class="sc" id="s04">
  <div class="paper spectro-card" style="left:100px;top:20px" data-r="1">
    <div class="small-label">ESPECTROGRAMA · PACÍFICO · 1997</div>
    ${spectro(760, 340, curveBig, "subia")}
    <div class="axis">TEMPO →</div>
  </div>
  <div class="note sm" style="left:600px;top:530px" data-in="varias" data-anim="rise" data-r="2">VÁRIOS REGISTROS</div>
  <div class="note sm" style="left:90px;top:620px" data-in="subia" data-anim="rise" data-delay="6">GRAVE, SUBINDO DE TOM</div>
  <div class="stamp" style="left:330px;top:730px;font-size:120px" data-in="bloop" data-anim="stamp" data-delay="10" data-r="-6">“BLOOP”</div>
</section>

<section class="sc" id="s05">
  <div class="map" style="left:180px;top:60px;width:700px;height:520px">
    <svg viewBox="0 0 683 500" width="683" height="500"><path class="land" d="${saPath}"/>
      <line x1="${sensors[0][0]}" y1="${sensors[0][1]}" x2="${src[0]}" y2="${src[1]}" class="dist" data-in="cincomil" data-anim="draw" data-dur="18"/></svg>
    ${sensors
      .map(
        ([x, y], i) =>
          `<div class="sensor" style="left:${x - 16}px;top:${y - 16}px" data-in="s05" data-anim="pop" data-delay="${i * 4}"></div><div class="ring mini-ring" style="left:${x - 40}px;top:${y - 40}px" data-in="mesmo" data-anim="pop" data-delay="${i * 5}"></div>`,
      )
      .join("")}
    <div class="src" style="left:${src[0] - 22}px;top:${src[1] - 22}px" data-in="cincomil" data-anim="pop"></div>
  </div>
  <div class="dist-label" style="left:430px;top:290px" data-in="cincomil" data-anim="pop" data-delay="10" data-r="-4">+ 5.000 KM</div>
  <div class="note center" style="top:700px" data-in="mesmo" data-anim="rise" data-delay="6">TODOS OUVIRAM O MESMO SOM</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:0px">ORIGEM <b data-in="isolado" data-anim="type" data-dur="20">50°S · 100°W</b></div>
  <div class="map" style="left:200px;top:170px;width:700px;height:520px">
    <svg viewBox="0 0 683 500" width="683" height="500"><path class="land" d="${saPath}" data-in="america" data-anim="draw" data-dur="26"/><path class="ice-edge" d="${ant}"/></svg>
    <div class="pin" data-r="-45" style="left:${src[0] - 22}px;top:${src[1] - 62}px" data-in="isolado" data-anim="drop"></div>
    <div class="pin-label" style="left:${src[0] - 150}px;top:${src[1] + 22}px" data-in="isolado" data-anim="rise" data-delay="6">PACÍFICO SUL</div>
    <div class="pin-label" style="left:${P([-66, -12])[0] - 40}px;top:${P([-66, -12])[1]}px" data-in="america" data-anim="rise" data-delay="12">AMÉRICA DO SUL</div>
  </div>
  <div class="note sm" style="left:110px;top:780px" data-in="isolado" data-anim="rise" data-delay="14">LONGE DE QUALQUER COSTA</div>
</section>

<section class="sc" id="s07">
  <div class="paper vol" style="left:100px;top:20px" data-r="-1">
    <div class="form-title">VOLUME DO SOM</div>
    <div class="vrow"><span>MAIOR BALEIA</span><i style="width:180px" data-in="baleia" data-anim="grow" data-dur="10"></i></div>
    <div class="vrow"><span class="red">BLOOP</span><i class="hot" style="width:520px" data-in="maisforte" data-anim="grow" data-dur="16"></i></div>
  </div>
  <div class="whale" style="left:660px;top:580px" data-in="baleia" data-anim="slideR" data-out="bicho" data-outmode="dim">${whale}</div>
  <div class="eye blink" style="left:100px;top:520px" data-in="bicho" data-anim="fade" data-dur="14">${eye}</div>
  <div class="chip" style="left:110px;top:460px" data-in="bicho" data-anim="pop"><span>TEORIA</span></div>
  <div class="note" style="left:230px;top:760px" data-in="bicho" data-anim="rise" data-delay="8">UM BICHO GIGANTE?</div>
</section>

<section class="sc" id="s08">
  <div class="cover" style="left:110px;top:30px" data-in="lovecraft" data-anim="pop" data-r="-4">
    <div class="cover-in"><b class="cth">CTHULHU</b><span>H. P. LOVECRAFT</span><span>1928</span></div>
  </div>
  <div class="mini-map" style="left:560px;top:150px" data-in="cthulhu" data-anim="fade">
    <svg viewBox="0 0 400 300" width="400" height="300">
      <line x1="70" y1="150" x2="330" y2="190" stroke="#e9dfc8" stroke-width="4" stroke-dasharray="14 12" data-in="cthulhu" data-anim="draw" data-dur="16"/>
      <circle cx="330" cy="190" r="16" fill="#e3283d"/><circle cx="70" cy="150" r="16" fill="#6b5a45" stroke="#d6b268" stroke-width="4"/>
    </svg>
    <div class="pin-label" style="left:240px;top:220px">BLOOP</div>
    <div class="pin-label" style="left:0px;top:70px">R'LYEH</div>
  </div>
  <div class="stamp" style="left:610px;top:520px;font-size:92px" data-in="cthulhu" data-anim="stamp" data-delay="10" data-r="-8">FICÇÃO</div>
</section>

<section class="sc" id="s09">
  <div class="chip" style="left:120px;top:0px"><span data-in="ano2008" data-anim="type" data-dur="10">2008</span></div>
  <div class="note sm" style="left:120px;top:100px" data-in="antartida" data-anim="rise">PERTO DA ANTÁRTIDA</div>
  <div class="ice" data-split="partindo" style="left:240px;top:190px;width:600px;height:330px" data-in="antartida" data-anim="drop" data-out="parecido" data-outmode="dim">
    <div class="half l">${iceHalf("l")}</div><div class="half r">${iceHalf("r")}</div>
    <div class="crack" data-in="partindo" data-anim="fade" data-dur="3"></div>
  </div>
  <div class="paper mini-spec" style="left:90px;top:570px" data-in="parecido" data-anim="slideL" data-r="-2"><div class="small-label">1997 · BLOOP</div>${spectro(320, 140, curveMini)}</div>
  <div class="paper mini-spec" style="left:610px;top:590px" data-in="parecido" data-anim="slideR" data-r="2"><div class="small-label">2008 · ICEBERG</div>${spectro(320, 140, curveMini)}</div>
  <div class="eq" style="left:500px;top:660px" data-in="parecido" data-anim="pop" data-delay="10">=</div>
</section>

<section class="sc" id="s10">
  <div class="paper form" style="left:110px;top:30px" data-r="1.2">
    <div class="form-title">NOAA · CONCLUSÃO</div>
    <div class="row"><span>FONTE</span><em class="red" data-in="tremor" data-anim="type" data-dur="14">TREMOR DE GELO</em></div>
    <div class="row"><span>O QUE FOI</span><em data-in="rachando" data-anim="type" data-dur="14">ICEBERG RACHANDO</em></div>
    <div class="row"><span>ONDE</span><em data-in="geleira" data-anim="type" data-dur="14">ANTÁRTIDA</em></div>
  </div>
  <div class="stamp" style="left:170px;top:600px;font-size:84px" data-in="geleira" data-anim="stamp" data-delay="16" data-r="-6">EXPLICAÇÃO OFICIAL</div>
</section>

<section class="sc" id="s11">
  <div class="open-q" style="top:40px" data-in="qual" data-anim="slideL"><i></i><span>QUAL ICEBERG</span><b>?</b></div>
  <div class="note center" style="top:270px" data-in="comparacao" data-anim="rise">CONCLUSÃO POR COMPARAÇÃO</div>
  <div class="paper mini-spec" style="left:360px;top:400px" data-in="comparacao" data-anim="drop" data-r="-2"><div class="small-label">1997 · ???</div>${spectro(320, 140, curveMini)}</div>
  <div class="stamp" style="left:230px;top:680px;font-size:100px" data-in="ninguem" data-anim="stamp" data-r="-7">NINGUÉM VIU</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>E PRA VOCÊ,</span><span class="red">O BLOOP FOI...</span></div>
  <div class="choice" style="left:110px;top:300px" data-in="gelo" data-anim="pop"><b>A</b><span>SÓ GELO</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="bichoq" data-anim="pop"><b>B</b><span>UM BICHO</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const clues = ["bloop", "cincomil", "isolado", "parecido", "tremor"];
export const hits = ["tremor"];

export const css = `
.wave-card{padding:20px 20px;width:900px}
.sea{width:900px;height:580px;overflow:hidden;background:linear-gradient(#0f2733,#07131a 70%,#040a0d);border:14px solid #e9dfc8;box-shadow:0 30px 60px rgba(0,0,0,.7);box-sizing:content-box}
.sea .wave{background:repeating-linear-gradient(90deg,rgba(180,220,235,.4) 0 46px,transparent 46px 120px)}
.sea>*{position:absolute}
.sonar-ring{width:160px;height:160px;border-color:rgba(120,210,230,.85);box-shadow:0 0 24px rgba(120,210,230,.6)}
.sonar-ring+.sonar-ring{width:260px;height:260px}
.sub-wrap,.whale,.eye,.hydro,.mini-map{width:fit-content}
.spectro-card{width:860px;padding:30px 50px 22px}
.spectro-card svg{display:block;margin-top:8px}
.axis{font-family:var(--mono);font-size:26px;text-align:right;margin-top:8px;opacity:.7}
.land{fill:rgba(233,223,200,.08);stroke:#e9dfc8;stroke-width:3;stroke-linejoin:round}
.ice-edge{fill:none;stroke:rgba(233,223,200,.45);stroke-width:3;stroke-dasharray:10 8}
.dist{stroke:#e3283d;stroke-width:5;stroke-dasharray:16 10}
.sensor{width:32px;height:32px;border-radius:50%;background:#e9dfc8;box-shadow:0 0 20px rgba(233,223,200,.8)}
.mini-ring{width:80px;height:80px;border-width:5px}
.src{width:44px;height:44px;border-radius:50%;background:#e3283d;box-shadow:0 0 30px rgba(227,40,61,.95)}
.dist-label{background:#c8102e;color:#fff;font-size:64px;letter-spacing:4px;padding:4px 22px 8px;box-shadow:0 14px 30px rgba(0,0,0,.6)}
.vol{width:880px}
.vrow{display:flex;align-items:center;gap:30px;margin-top:40px;font-size:50px;letter-spacing:3px}
.vrow span{width:300px;flex:none}
.vrow i{display:block;height:56px;background:#2b3a44;transform-origin:left center}
.vrow i.hot{background:#c8102e;box-shadow:0 0 30px rgba(200,16,46,.6)}
.cth{font-size:84px!important;letter-spacing:6px!important}
.ice .half{width:300px;height:330px;background:none;border:none;box-shadow:none}
.ice .half.r{left:300px}
.crack{position:absolute;left:290px;top:0;width:20px;height:260px;background:linear-gradient(#0b0a09,#0b0a09) center/6px 100% no-repeat}
.mini-spec{padding:16px 20px 20px;width:fit-content}
.mini-spec svg{display:block;margin-top:6px}
.eq{font-size:120px;color:#e3283d;text-shadow:0 0 24px rgba(227,40,61,.7)}
`;
