// Caso 056: Cratera de Vargeão (SC). Batidas = Moments de productions/056-cratera-de-vargeao.
// Palco 1080 x 960. Desenhos são ilustração própria.

const cratera = (w = 600) => `<svg viewBox="0 0 600 420" width="${w}" height="${w * 420 / 600}">
  <rect width="600" height="420" rx="18" fill="#5e7d3b"/>
  <ellipse cx="300" cy="210" rx="250" ry="170" fill="#4c6a2e" stroke="#9cbc5c" stroke-width="10"/>
  <ellipse cx="300" cy="210" rx="190" ry="125" fill="#587a35"/>
  <g fill="#e9e1c8"><rect x="270" y="300" width="22" height="18"/><rect x="300" y="296" width="26" height="22"/><rect x="334" y="304" width="18" height="14"/></g>
  <path d="M40 120 L560 120 M40 300 L560 300" stroke="#7d9a49" stroke-width="3" opacity=".6"/>
</svg>`;

const cone = (w = 280) => `<svg viewBox="0 0 280 280" width="${w}" height="${w}">
  <rect width="280" height="280" rx="20" fill="#3d3a38"/>
  <path d="M140 40 L240 240 L40 240 Z" fill="#6b6460"/>
  <g stroke="#2a2725" stroke-width="5"><path d="M140 40 L100 240"/><path d="M140 40 L140 240"/><path d="M140 40 L180 240"/><path d="M140 40 L70 240"/><path d="M140 40 L210 240"/></g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ESTADO <b data-in="sc" data-anim="type" data-dur="8">SANTA CATARINA</b></div>
  <div class="art" style="left:240px;top:250px" data-in="cratera" data-anim="rise">${cratera(600)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="vargeao" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>CIDADE</span><em data-in="vargeao" data-anim="type" data-delay="6" data-dur="8">VARGEÃO</em></div>
    <div class="row big"><span>DIÂMETRO</span><em class="red" data-in="doze" data-anim="type" data-dur="8">~12 KM</em></div>
    <div class="row big"><span>DESNÍVEL</span><em data-in="cento" data-anim="type" data-dur="8">ATÉ 150 M</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:400px;top:120px" data-in="cones" data-anim="rise">${cone(280)}</div>
  <div class="note center" style="top:500px" data-in="cones" data-anim="rise" data-delay="40">CONES DE ESTILHAÇAMENTO</div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:240px;top:200px;font-size:100px" data-in="quartzo" data-anim="stamp" data-r="-3">QUARTZO</div>
  <div class="note center" style="top:480px" data-in="s04" data-anim="rise" data-delay="90">MARCAS DE CHOQUE</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:160px" data-in="s05" data-anim="rise" data-delay="10">A CONCLUSÃO</div>
  <div class="stamp" style="left:220px;top:360px;font-size:110px" data-in="asteroide" data-anim="stamp" data-r="-4">ASTEROIDE</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">ROCHA <b data-in="basalto" data-anim="type" data-dur="8">BASALTO</b></div>
  <div class="note center" style="top:330px" data-in="s06" data-anim="rise" data-delay="150">POUCAS NO MUNDO</div>
</section>

<section class="sc" id="s07">
  <div class="bignum" style="top:150px" data-in="lava" data-anim="type" data-dur="8">134 MI</div>
  <div class="note center" style="top:400px" data-in="lava" data-anim="rise" data-delay="40">ANOS: IDADE DA LAVA</div>
  <div class="stamp" style="left:300px;top:560px;font-size:80px" data-in="depois" data-anim="stamp" data-r="-3">IMPACTO DEPOIS</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">IDADE <b data-in="debate" data-anim="type" data-dur="8">EM DEBATE</b></div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="zircao" data-anim="drop" data-r="-1">
    <div class="form-title">ESTIMATIVA</div>
    <div class="row big"><span>ZIRCÃO</span><em class="red" data-in="zircao" data-anim="type" data-delay="10" data-dur="8">~123 MI ANOS</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="bignum" style="top:250px" data-in="setenta" data-anim="type" data-dur="8">70 A 110 MI</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:130px;top:230px;font-size:70px" data-in="dinossauros" data-anim="stamp" data-r="-3">ERA DOS DINOSSAUROS</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:240px;top:70px" data-in="prefeitura" data-anim="rise">${cratera(600)}</div>
  <div class="note center" style="top:600px" data-in="meteoro" data-anim="rise">"CIDADE DO METEORO"</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UMA CIDADE</span><span class="red">DENTRO DA CRATERA</span></div>
  <div class="art" style="left:400px;top:330px" data-in="s12" data-anim="rise" data-delay="20">${cone(260)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["cratera", "cones", "quartzo", "asteroide", "meteoro"];
export const hits = ["doze", "dinossauros"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
