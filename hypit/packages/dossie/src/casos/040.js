// Caso 040: Caverna dos Cristais de Naica (México). Batidas = Moments de productions/040-cristais-de-naica.
// Palco 1080 x 960. Desenhos são ilustração própria.

const caverna = (w = 760, agua = false) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#2a1e18"/>
  ${[[80, 380, 260, 120, 14], [200, 360, 520, 160, 18], [420, 400, 700, 220, 12], [560, 60, 300, 330, 10], [120, 90, 330, 260, 9]].map(([x1, y1, x2, y2, s]) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#ecebd8" stroke-width="${s}" stroke-linecap="round" opacity=".9"/>`).join("")}
  ${agua ? `<rect y="120" width="760" height="300" fill="#2a6a8a" opacity=".55"/>` : ""}
</svg>`;

const termo = (w = 260) => `<svg viewBox="0 0 120 300" width="${w * 120 / 300}" height="${w}"><rect x="45" y="20" width="30" height="210" rx="15" fill="#ece2ca"/><rect x="52" y="60" width="16" height="170" fill="#c8102e"/><circle cx="60" cy="250" r="34" fill="#c8102e"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>CRISTAIS GIGANTES</span><span class="red">DEBAIXO DA TERRA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="cristais" data-anim="rise">${caverna(760)}</div>
  <div class="tab" style="left:120px;top:780px">PROFUNDIDADE <b data-in="s01" data-anim="type" data-delay="30" data-dur="6">~300 M</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="naica" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="naica" data-anim="type" data-delay="6" data-dur="8">MINA DE NAICA</em></div>
    <div class="row big"><span>ESTADO</span><em data-in="chihuahua" data-anim="type" data-dur="8">CHIHUAHUA</em></div>
    <div class="row big"><span>PAÍS</span><em class="red" data-in="chihuahua" data-anim="type" data-delay="20" data-dur="6">MÉXICO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s03" data-anim="type" data-delay="10" data-dur="6">2000</b></div>
  <div class="note center" style="top:300px" data-in="s03" data-anim="rise" data-delay="60">TÚNEL NOVO</div>
  <div class="stamp" style="left:160px;top:460px;font-size:80px" data-in="caverna" data-anim="stamp" data-r="-4">CÂMARA ESCONDIDA</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:120px" data-in="gesso" data-anim="rise">GIPSITA · MINERAL DO GESSO</div>
  <div class="bignum" style="top:300px" data-in="s04" data-anim="type" data-delay="80" data-dur="8">~11 M</div>
  <div class="note center" style="top:520px" data-in="grossura" data-anim="rise">1 M DE GROSSURA</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:470px;top:40px" data-in="graus" data-anim="pop">${termo(260)}</div>
  <div class="bignum" style="top:330px;color:#c8102e" data-in="graus" data-anim="type" data-delay="15" data-dur="8">~58 °C</div>
  <div class="tab" style="left:120px;top:600px">UMIDADE <b data-in="s05" data-anim="type" data-delay="110" data-dur="6">90%+</b></div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:160px" data-in="roupa" data-anim="rise">SÓ COM ROUPA RESFRIADA</div>
  <div class="stamp" style="left:200px;top:360px;font-size:84px" data-in="turnos" data-anim="stamp" data-r="-4">TURNOS CURTOS</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:160px;top:60px" data-in="agua" data-anim="fade">${caverna(760, true)}</div>
  <div class="note center" style="top:560px" data-in="agua" data-anim="rise" data-delay="20">ÁGUA QUENTE E MINERAIS</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:160px" data-in="temperatura" data-anim="rise">TEMPERATURA QUASE PARADA</div>
  <div class="stamp" style="left:220px;top:360px;font-size:96px" data-in="devagar" data-anim="stamp" data-r="-3">DEVAGAR</div>
</section>

<section class="sc" id="s09">
  <div class="paper index" style="left:160px;top:100px" data-in="garcia" data-anim="drop" data-r="-2">
    <div class="avatar"><b>JG</b></div><div class="index-text"><div class="small-label">J. M. GARCÍA-RUIZ</div><div class="tiny">GEÓLOGO</div></div>
  </div>
  <div class="bignum" style="top:420px;font-size:120px" data-in="levaram" data-anim="type" data-delay="20" data-dur="8">500 MIL ANOS</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:140px" data-in="s10" data-anim="rise" data-delay="10">BOMBAS LIGADAS SEM PARAR</div>
  <div class="tab" style="left:120px;top:320px">EM <b data-in="s10" data-anim="type" data-delay="110" data-dur="6">2015</b></div>
  <div class="stamp" style="left:180px;top:500px;font-size:80px" data-in="s10" data-delay="170" data-anim="stamp" data-r="-4">MINA PARADA</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:260px;top:100px" data-in="submersa" data-anim="fade">${caverna(560, true)}</div>
  <div class="stamp" style="left:220px;top:480px;font-size:96px" data-in="submersa" data-anim="stamp" data-delay="10" data-r="-4">SUBMERSA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>OS CRISTAIS</span><span class="red">CONTINUAM LÁ</span></div>
  <div class="art" style="left:260px;top:330px" data-in="s12" data-anim="rise">${caverna(560, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["naica", "gesso", "graus", "garcia", "submersa"];
export const hits = ["caverna"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
