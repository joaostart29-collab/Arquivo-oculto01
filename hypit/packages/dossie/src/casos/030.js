// Caso 030: Parque Nacional de Sete Cidades (Piauí). Batidas = Moments de productions/030-sete-cidades.
// Palco 1080 x 960. Desenhos são ilustração própria.

const rocks = (w = 760, paint = false) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect x="0" y="0" width="760" height="380" rx="18" fill="#e8b070"/>
  <rect x="0" y="300" width="760" height="80" fill="#8a9a4a"/>
  <path d="M60 300 V150 Q60 120 90 120 H170 Q200 120 200 150 V300 Z" fill="#8a5a3a"/>
  <path d="M230 300 V90 Q230 60 265 60 H330 Q360 60 360 90 V300 Z" fill="#7a4a2e"/>
  <path d="M390 300 V170 Q390 140 420 140 H470 Q500 140 500 170 V300 Z" fill="#8a5a3a"/>
  <path d="M530 300 V110 H700 V300 H660 V200 Q615 150 570 200 V300 Z" fill="#7a4a2e"/>
  ${[150, 200, 250].map(y => `<path d="M230 ${y} H360 M530 ${y - 30} H700" stroke="#5a3420" stroke-width="4"/>`).join("")}
  ${paint ? `<g stroke="#c8102e" stroke-width="5" fill="none"><circle cx="295" cy="130" r="14"/><path d="M295 144 V180 M275 158 H315 M295 180 L280 205 M295 180 L310 205"/><path d="M420 200 q20 -20 40 0 t40 0"/></g>` : ""}
</svg>`;

const mapPi = (w = 420) => `<svg viewBox="0 0 420 480" width="${w}" height="${w * 480 / 420}">
  <path d="M230 20 L300 60 L320 160 L360 260 L320 380 L240 460 L160 420 L120 300 L80 200 L140 120 Z" fill="#c9a874" stroke="#ece2ca" stroke-width="5"/>
  <circle cx="230" cy="80" r="14" fill="#c8102e"/><text x="250" y="88" fill="#ece2ca" font-size="26" font-family="monospace">SETE</text><text x="250" y="116" fill="#ece2ca" font-size="26" font-family="monospace">CIDADES</text>
  <circle cx="210" cy="180" r="9" fill="#ece2ca"/><text x="110" y="215" fill="#ece2ca" font-size="24" font-family="monospace">TERESINA</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>RUÍNAS</span><span class="red">NO SERTÃO?</span></div>
  <div class="art" style="left:160px;top:300px" data-in="s01" data-anim="rise" data-delay="10">${rocks(760)}</div>
  <div class="tab" style="left:120px;top:720px">ONDE <b data-in="piaui" data-anim="type" data-dur="8">PIAUÍ</b></div>
</section>

<section class="sc" id="s02">
  <div class="art" style="left:80px;top:60px" data-in="s02" data-anim="rise" data-delay="6">${mapPi(380)}</div>
  <div class="paper form" style="left:470px;top:120px;width:560px" data-in="cidades" data-anim="drop" data-r="1">
    <div class="form-title">PARQUE NACIONAL</div>
    <div class="row big"><span>CRIADO</span><em data-in="cidades" data-anim="type" data-delay="20" data-dur="8">1961</em></div>
    <div class="row big"><span>PERTO DE</span></div><div class="row big"><em data-in="piracuruca" data-anim="type" data-dur="10">PIRACURUCA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:160px;top:40px" data-in="s03" data-anim="fade">${rocks(760)}</div>
  <div class="note center" style="top:460px" data-in="muralhas" data-anim="rise">MURALHAS, TORRES E ARCOS</div>
  <div class="stamp" style="left:220px;top:600px;font-size:100px" data-in="nome" data-anim="stamp" data-r="-5">7 GRUPOS</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:0px">VISITA EM <b data-in="s04" data-anim="type" data-delay="10" data-dur="8">1928</b></div>
  <div class="paper index" style="left:160px;top:220px" data-in="schwennhagen" data-anim="drop" data-r="-2">
    <div class="avatar"><b>LS</b></div><div class="index-text"><div class="small-label">LUDWIG SCHWENNHAGEN</div><div class="tiny">AUSTRÍACO</div></div>
  </div>
  <div class="note center" style="top:560px" data-in="ousada" data-anim="rise">UMA IDEIA OUSADA</div>
</section>

<section class="sc" id="s05">
  <div class="paper news" style="left:150px;top:100px" data-in="s05" data-anim="drop" data-delay="6" data-r="-2">
    <div class="form-title">A TEORIA DELE</div><b data-in="fenicios" data-anim="type" data-dur="10">FENÍCIOS</b>
    <div class="tiny">HÁ UNS 3 MIL ANOS</div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:160px;top:40px" data-in="s06" data-anim="fade" data-delay="6">${rocks(760)}</div>
  <div class="note center" style="top:460px" data-in="construidas" data-anim="rise">PAREDES RETAS DEMAIS?</div>
  <div class="stamp" style="left:150px;top:600px;font-size:84px" data-in="brasil" data-anim="stamp" data-r="-4">CIDADES PERDIDAS</div>
</section>

<section class="sc" id="s07">
  <div class="paper form" style="left:140px;top:60px" data-in="s07" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">O QUE DIZ A GEOLOGIA</div>
    <div class="row big"><span>ROCHA</span><em data-in="arenito" data-anim="type" data-dur="8">ARENITO</em></div>
    <div class="row big"><span>PERÍODO</span><em data-in="devoniano" data-anim="type" data-dur="10">DEVONIANO</em></div>
    <div class="row big"><span>IDADE</span><em class="red" data-in="devoniano" data-anim="type" data-delay="30" data-dur="12">MILHÕES DE ANOS</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:160px;top:40px" data-in="s08" data-anim="fade">${rocks(760)}</div>
  <div class="note center" style="top:460px" data-in="erosao" data-anim="rise">RACHADURAS + CHUVA + VENTO</div>
  <div class="stamp" style="left:220px;top:600px;font-size:100px" data-in="erosao" data-anim="stamp" data-delay="40" data-r="-5">EROSÃO</div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:160px;top:40px" data-in="s09" data-anim="fade" data-delay="6">${rocks(760, true)}</div>
  <div class="stamp" style="left:120px;top:460px;font-size:80px" data-in="pinturas" data-anim="stamp" data-r="-4">PINTURAS RUPESTRES</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:120px" data-in="s10" data-anim="type" data-delay="10" data-dur="12">~6 MIL ANOS</div>
  <div class="note center" style="top:420px" data-in="sinais" data-anim="rise">FIGURAS E SINAIS AINDA EM ESTUDO</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:0px">IPHAN</div>
  <div class="bignum" style="top:180px" data-in="sitios" data-anim="type" data-dur="8">26</div>
  <div class="note center" style="top:420px" data-in="sitios" data-anim="rise" data-delay="20">SÍTIOS ARQUEOLÓGICOS NO PARQUE</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>NATUREZA</span><span class="red">OU LENDA?</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${rocks(760, true)}</div>
  <div class="cta" data-in="lenda" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["cidades", "schwennhagen", "fenicios", "arenito", "pinturas"];
export const hits = ["brasil"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
