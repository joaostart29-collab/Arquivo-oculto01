// Caso 035: o peixe do Buraco do Diabo (Devils Hole, Nevada). Batidas = Moments de productions/035-peixe-do-buraco-do-diabo.
// Palco 1080 x 960. Desenhos são ilustração própria.

const peixe = (w = 560, cor = "#3f7fd0") => `<svg viewBox="0 0 560 280" width="${w}" height="${w * 280 / 560}">
  <rect width="560" height="280" rx="18" fill="#0f2a3a"/>
  <path d="M90 140 Q200 50 360 110 L470 60 L450 140 L470 220 L360 170 Q200 230 90 140 Z" fill="${cor}"/>
  <circle cx="150" cy="128" r="12" fill="#fff"/><circle cx="153" cy="128" r="6" fill="#111"/>
  <path d="M220 100 Q260 140 220 180" stroke="#2a5a9a" stroke-width="6" fill="none"/>
  ${[[60, 60], [500, 240], [300, 40], [80, 230]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="none" stroke="#8ac" stroke-width="3"/>`).join("")}
</svg>`;

const buraco = (w = 700, nivel = 120) => `<svg viewBox="0 0 700 440" width="${w}" height="${w * 440 / 700}">
  <rect width="700" height="440" rx="18" fill="#c9a26a"/>
  <path d="M0 0 H700 V90 Q560 70 470 110 L470 440 H230 L230 110 Q140 70 0 90 Z" fill="#b08550"/>
  <rect x="230" y="${nivel}" width="240" height="${440 - nivel}" fill="#1a4a6a"/>
  <rect x="230" y="${nivel + 40}" width="120" height="18" fill="#7a6a5a"/>
  <rect x="230" y="${nivel + 120}" width="240" height="${320 - nivel}" fill="#081a2a"/>
  <text x="350" y="420" fill="#7aa" font-size="22" text-anchor="middle" font-family="monospace">? ? ?</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UM PEIXE,</span><span class="red">UM SÓ BURACO</span></div>
  <div class="art" style="left:190px;top:330px" data-in="buraco" data-anim="rise">${buraco(700)}</div>
  <div class="tab" style="left:120px;top:800px">ONDE <b data-in="deserto" data-anim="type" data-dur="8">DESERTO</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="hole" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="hole" data-anim="type" data-delay="6" data-dur="10">DEVILS HOLE</em></div>
    <div class="row big"><span>ESTADO</span><em data-in="nevada" data-anim="type" data-dur="8">NEVADA · EUA</em></div>
    <div class="row big"><span>PARQUE</span><em class="red" data-in="nevada" data-anim="type" data-delay="40" data-dur="10">VALE DA MORTE</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:260px;top:60px" data-in="s03" data-anim="rise">${peixe(560)}</div>
  <div class="bignum" style="top:400px" data-in="s03" data-anim="type" data-delay="30" data-dur="8">~2,3 CM</div>
  <div class="note center" style="top:620px" data-in="diabo" data-anim="rise">CYPRINODON DIABOLIS</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">ÁGUA <b data-in="quente" data-anim="type" data-dur="8">33–34 °C</b></div>
  <div class="stamp" style="left:150px;top:330px;font-size:72px" data-in="morreria" data-anim="stamp" data-r="-4">OUTRO PEIXE MORRERIA</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:190px;top:40px" data-in="plataforma" data-anim="fade">${buraco(700)}</div>
  <div class="note center" style="top:520px" data-in="plataforma" data-anim="rise" data-delay="20">PLATAFORMA DE ~20 M²</div>
  <div class="stamp" style="left:200px;top:640px;font-size:72px" data-in="fundo" data-anim="stamp" data-r="-3">FUNDO DESCONHECIDO</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">FIM DOS ANOS <b data-in="s06" data-anim="type" data-delay="6" data-dur="8">1960</b></div>
  <div class="note center" style="top:300px" data-in="fazenda" data-anim="rise">POÇOS DE IRRIGAÇÃO AO LADO</div>
  <div class="art" style="left:190px;top:420px" data-in="nivel" data-anim="fade">${buraco(700, 200)}</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:160px" data-in="reproduzir" data-anim="rise">SEM A PEDRA, SEM FILHOTES</div>
  <div class="stamp" style="left:220px;top:380px;font-size:110px" data-in="justica" data-anim="stamp" data-r="-5">NA JUSTIÇA</div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="suprema" data-anim="drop" data-r="1">
    <div class="form-title">DECISÃO</div>
    <div class="row big"><span>ANO</span><em data-in="s08" data-anim="type" data-delay="10" data-dur="8">1976</em></div>
    <div class="row big"><span>CORTE</span><em data-in="suprema" data-anim="type" data-dur="10">SUPREMA DOS EUA</em></div>
    <div class="row big"><span>VEREDITO</span><em class="red" data-in="manter" data-anim="type" data-dur="10">ÁGUA GARANTIDA</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:140px" data-in="s09" data-anim="rise" data-delay="10">TERREMOTOS A MILHARES DE KM</div>
  <div class="bignum" style="top:320px" data-in="ondas" data-anim="type" data-dur="10">ONDAS DE ~2 M</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s10" data-anim="type" data-delay="6" data-dur="8">2013</b></div>
  <div class="bignum" style="top:250px;color:#c8102e" data-in="recorde" data-anim="type" data-dur="8">SÓ 35</div>
  <div class="note center" style="top:480px" data-in="recorde" data-anim="rise" data-delay="30">MENOR CONTAGEM JÁ FEITA</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s11" data-anim="type" data-delay="6" data-dur="8">2025</b></div>
  <div class="stamp" style="left:220px;top:260px;font-size:100px" data-in="despencou" data-anim="stamp" data-r="-5">DESPENCOU</div>
  <div class="note center" style="top:520px" data-in="cativeiro" data-anim="rise">REFORÇO CRIADO EM CATIVEIRO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>CONTAGEM</span><span class="red">OUT/2026: 137</span></div>
  <div class="art" style="left:260px;top:330px" data-in="s12" data-anim="rise">${peixe(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["hole", "quente", "fazenda", "suprema", "ondas"];
export const hits = ["recorde"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
