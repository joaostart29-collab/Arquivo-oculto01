// Caso 048: Lençóis Maranhenses (MA). Batidas = Moments de productions/048-lencois-maranhenses.
// Palco 1080 x 960. Desenhos são ilustração própria.

const dunas = (w = 760, agua = true) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#7ab8e0"/>
  <path d="M0 200 Q120 120 240 200 Q360 110 480 200 Q600 120 760 190 L760 420 L0 420 Z" fill="#f2ecdc"/>
  <path d="M0 300 Q160 230 320 300 Q480 220 640 300 Q700 280 760 290 L760 420 L0 420 Z" fill="#e6dcc4"/>
  ${agua ? `<ellipse cx="240" cy="250" rx="90" ry="22" fill="#2aa6a0"/><ellipse cx="520" cy="255" rx="110" ry="24" fill="#3a8ad0"/><ellipse cx="390" cy="350" rx="80" ry="18" fill="#2aa6a0"/>` : ""}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UM "DESERTO"</span><span class="red">CHEIO DE LAGOAS</span></div>
  <div class="tab" style="left:120px;top:360px">ESTADO <b data-in="maranhao" data-anim="type" data-dur="6">MARANHÃO</b></div>
  <div class="art" style="left:160px;top:560px" data-in="lagoas" data-anim="rise">${dunas(760)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="lencois" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="lencois" data-anim="type" data-delay="6" data-dur="8">LENÇÓIS</em></div>
    <div class="row big"><span>PAISAGEM</span><em data-in="vista" data-anim="type" data-dur="8">DUNAS BRANCAS</em></div>
    <div class="row big"><span>PERTO DE</span><em class="red" data-in="s02" data-anim="type" data-delay="150" data-dur="8">BARREIRINHAS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="stamp" style="left:140px;top:180px;font-size:76px" data-in="s03" data-anim="stamp" data-delay="20" data-r="-3">NÃO É DESERTO</div>
  <div class="note center" style="top:480px" data-in="muito" data-anim="rise">CHOVE MUITO</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:120px" data-in="baixas" data-anim="rise">A ÁGUA DESCE</div>
  <div class="art" style="left:160px;top:280px" data-in="baixas" data-anim="fade" data-delay="20">${dunas(760)}</div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="agua" data-anim="drop" data-r="1">
    <div class="form-title">O SEGREDO</div>
    <div class="row big"><span>EM CIMA</span><em data-in="agua" data-anim="type" data-delay="6" data-dur="6">AREIA</em></div>
    <div class="row big"><span>EMBAIXO</span><em class="red" data-in="agua" data-anim="type" data-delay="50" data-dur="8">SOLO QUE SEGURA</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:120px" data-in="s06" data-anim="type" data-delay="10" data-dur="8">MILHARES</div>
  <div class="note center" style="top:360px" data-in="azuis" data-anim="rise">LAGOAS VERDES E AZUIS</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:300px;top:160px;font-size:110px" data-in="secam" data-anim="stamp" data-r="-4">SECAM</div>
  <div class="note center" style="top:480px" data-in="novo" data-anim="rise">E VOLTAM NO ANO SEGUINTE</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:160px" data-in="s08" data-anim="rise" data-delay="20">ALGUMAS NÃO SECAM</div>
  <div class="stamp" style="left:300px;top:360px;font-size:110px" data-in="peixes" data-anim="stamp" data-r="3">PEIXES</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">PARQUE NACIONAL <b data-in="s09" data-anim="type" data-delay="60" data-dur="6">1981</b></div>
  <div class="bignum" style="top:300px" data-in="hectares" data-anim="type" data-dur="8">155 MIL HA</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">JULHO <b data-in="s10" data-anim="type" data-delay="30" data-dur="6">2024</b></div>
  <div class="note center" style="top:260px" data-in="unesco" data-anim="rise">UNESCO</div>
  <div class="stamp" style="left:140px;top:440px;font-size:76px" data-in="mundial" data-anim="stamp" data-r="-3">PATRIMÔNIO MUNDIAL</div>
</section>

<section class="sc" id="s11">
  <div class="bignum" style="top:120px" data-in="visitantes" data-anim="type" data-dur="8">440 MIL</div>
  <div class="note center" style="top:360px" data-in="visitantes" data-anim="rise" data-delay="30">VISITANTES EM 2024</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>LAGOAS QUE VÊM</span><span class="red">E SOMEM</span></div>
  <div class="art" style="left:260px;top:320px" data-in="s12" data-anim="rise" data-delay="30">${dunas(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["lencois", "muito", "agua", "secam", "mundial"];
export const hits = ["agua"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
