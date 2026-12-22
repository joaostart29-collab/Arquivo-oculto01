// Caso 049: Evento Carrington (1859). Batidas = Moments de productions/049-evento-carrington.
// Palco 1080 x 960. Desenhos são ilustração própria.

const sol = (w = 520, flare = true) => `<svg viewBox="0 0 400 400" width="${w}" height="${w}">
  <circle cx="200" cy="200" r="170" fill="#e8a33a"/>
  <circle cx="200" cy="200" r="170" fill="none" stroke="#f6d27a" stroke-width="8"/>
  <ellipse cx="160" cy="170" rx="34" ry="22" fill="#5a2e10"/><ellipse cx="215" cy="190" rx="22" ry="14" fill="#5a2e10"/>
  ${flare ? `<circle cx="172" cy="168" r="10" fill="#fff"/><circle cx="210" cy="186" r="8" fill="#fff"/>` : ""}
</svg>`;

const aurora = (w = 760) => `<svg viewBox="0 0 760 360" width="${w}" height="${w * 360 / 760}">
  <rect width="760" height="360" rx="18" fill="#0d1a2b"/>
  <path d="M0 200 Q190 60 380 170 T760 120 L760 260 Q570 180 380 260 T0 300 Z" fill="#3fbf7f" opacity=".75"/>
  <path d="M0 150 Q200 40 400 120 T760 80 L760 140 Q560 90 380 180 T0 220 Z" fill="#b85bd6" opacity=".45"/>
  <rect y="300" width="760" height="60" fill="#06101c"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>AURORA BOREAL</span><span class="red">EM CUBA</span></div>
  <div class="tab" style="left:120px;top:360px">ANO <b data-in="s01" data-anim="type" data-delay="10" data-dur="6">1859</b></div>
  <div class="art" style="left:160px;top:560px" data-in="cuba" data-anim="rise">${aurora(760)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="carrington" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>DATA</span><em data-in="s02" data-anim="type" data-delay="20" data-dur="8">1º DE SETEMBRO</em></div>
    <div class="row big"><span>LOCAL</span><em data-in="s02" data-anim="type" data-delay="90" data-dur="8">INGLATERRA</em></div>
    <div class="row big"><span>QUEM VIU</span><em class="red" data-in="carrington" data-anim="type" data-dur="8">R. CARRINGTON</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:280px;top:100px" data-in="s03" data-anim="rise" data-delay="10">${sol(520)}</div>
  <div class="note center" style="top:680px" data-in="luz" data-anim="rise">DOIS PONTOS DE LUZ</div>
</section>

<section class="sc" id="s04">
  <div class="paper index" style="left:160px;top:80px" data-in="hodgson" data-anim="drop" data-r="-2">
    <div class="avatar"><b>H</b></div><div class="index-text"><div class="small-label">RICHARD HODGSON</div><div class="tiny">VIU A MESMA COISA</div></div>
  </div>
  <div class="stamp" style="left:120px;top:460px;font-size:72px" data-in="erupcao" data-anim="stamp" data-r="-3">1ª ERUPÇÃO SOLAR</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:140px" data-in="particulas" data-anim="rise">NUVEM DE PARTÍCULAS</div>
  <div class="tab" style="left:120px;top:400px">CHEGOU EM <b data-in="s05" data-anim="type" data-delay="110" data-dur="8">MENOS DE 1 DIA</b></div>
</section>

<section class="sc" id="s06">
  <div class="stamp" style="left:150px;top:120px;font-size:68px" data-in="magnetica" data-anim="stamp" data-r="-3">MAIOR TEMPESTADE</div>
  <div class="tab" style="left:120px;top:460px">ALVO <b data-in="telegrafo" data-anim="type" data-dur="8">TELÉGRAFO</b></div>
</section>

<section class="sc" id="s07">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="choques" data-anim="drop" data-r="1">
    <div class="form-title">ESTRAGOS</div>
    <div class="row big"><span>OPERADORES</span><em data-in="choques" data-anim="type" data-delay="6" data-dur="8">CHOQUES</em></div>
    <div class="row big"><span>FAÍSCAS</span><em class="red" data-in="fogo" data-anim="type" data-dur="8">PAPEL EM CHAMAS</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:120px" data-in="s08" data-anim="rise" data-delay="20">BOSTON ↔ PORTLAND</div>
  <div class="stamp" style="left:140px;top:360px;font-size:70px" data-in="desligaram" data-anim="stamp" data-r="-3">SEM BATERIAS</div>
</section>

<section class="sc" id="s09">
  <div class="bignum" style="top:120px" data-in="duas" data-anim="type" data-dur="8">~2 HORAS</div>
  <div class="note center" style="top:380px" data-in="aurora" data-anim="rise">SÓ COM A CORRENTE DA TEMPESTADE</div>
</section>

<section class="sc" id="s10">
  <div class="paper form" style="left:140px;top:60px;width:800px" data-in="s10" data-anim="drop" data-r="-1" data-delay="20">
    <div class="form-title">SE FOSSE HOJE</div>
    <div class="row big"><span>RISCO</span><em data-in="s10" data-anim="type" data-delay="40" data-dur="8">SATÉLITES · GPS</em></div>
    <div class="row big"><span>RISCO</span><em class="red" data-in="energia" data-anim="type" data-dur="8">REDES DE ENERGIA</em></div>
  </div>
  <div class="tab" style="left:120px;top:620px">QUASE <b data-in="orbita" data-anim="type" data-dur="6">2012</b></div>
</section>

<section class="sc" id="s11">
  <div class="paper index" style="left:160px;top:80px" data-in="stereo" data-anim="drop" data-r="-2">
    <div class="avatar"><b>A</b></div><div class="index-text"><div class="small-label">SONDA STEREO A</div><div class="tiny">NASA · MEDIU A EXPLOSÃO</div></div>
  </div>
  <div class="stamp" style="left:120px;top:460px;font-size:66px" data-in="nove" data-anim="stamp" data-r="-3">9 DIAS DE SORTE</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>E SE FOSSE</span><span class="red">AMANHÃ?</span></div>
  <div class="art" style="left:330px;top:300px" data-in="s12" data-anim="rise" data-delay="20">${sol(420, false)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["carrington", "luz", "telegrafo", "desligaram", "nove"];
export const hits = ["duas"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
