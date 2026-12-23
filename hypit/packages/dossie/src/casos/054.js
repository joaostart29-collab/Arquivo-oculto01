// Caso 054: Derinkuyu (Capadócia, Turquia). Batidas = Moments de productions/054-derinkuyu.
// Palco 1080 x 960. Desenhos são ilustração própria.

const corte = (w = 560) => `<svg viewBox="0 0 500 420" width="${w}" height="${w * 420 / 500}">
  <rect width="500" height="420" rx="18" fill="#a77d55"/>
  <rect width="500" height="50" fill="#c9a77a"/>
  <g fill="#3a2717">
    <rect x="60" y="80" width="140" height="40" rx="8"/><rect x="260" y="90" width="170" height="36" rx="8"/>
    <rect x="90" y="160" width="160" height="40" rx="8"/><rect x="300" y="170" width="120" height="38" rx="8"/>
    <rect x="50" y="240" width="130" height="40" rx="8"/><rect x="230" y="250" width="200" height="38" rx="8"/>
    <rect x="120" y="330" width="250" height="40" rx="8"/>
  </g>
  <rect x="236" y="50" width="22" height="320" fill="#3a2717"/>
</svg>`;

const porta = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <circle cx="150" cy="150" r="130" fill="#8c7a66" stroke="#4a3b2b" stroke-width="10"/>
  <circle cx="150" cy="150" r="26" fill="#4a3b2b"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s01" data-anim="type" data-delay="10" data-dur="6">1963</b></div>
  <div class="note center" style="top:260px" data-in="turquia" data-anim="rise">UMA PAREDE NO PORÃO</div>
  <div class="stamp" style="left:250px;top:480px;font-size:100px" data-in="tunel" data-anim="stamp" data-r="-4">UM TÚNEL</div>
</section>

<section class="sc" id="s02">
  <div class="art" style="left:260px;top:80px" data-in="s02" data-anim="rise" data-delay="20">${corte(560)}</div>
  <div class="note center" style="top:620px" data-in="cidade" data-anim="rise">UMA CIDADE INTEIRA</div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="derinkuyu" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="derinkuyu" data-anim="type" data-delay="6" data-dur="8">DERINKUYU</em></div>
    <div class="row big"><span>REGIÃO</span><em class="red" data-in="capadocia" data-anim="type" data-dur="8">CAPADÓCIA</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">NÍVEIS <b data-in="oito" data-anim="type" data-dur="6">8 OU MAIS</b></div>
  <div class="bignum" style="top:280px" data-in="oitenta" data-anim="type" data-dur="8">~85 M</div>
  <div class="note center" style="top:520px" data-in="oitenta" data-anim="rise" data-delay="60">PARA BAIXO</div>
</section>

<section class="sc" id="s05">
  <div class="bignum" style="top:160px" data-in="vinte" data-anim="type" data-dur="8">20 MIL</div>
  <div class="note center" style="top:420px" data-in="vinte" data-anim="rise" data-delay="40">PESSOAS, ANIMAIS E COMIDA</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:390px;top:100px" data-in="portas" data-anim="rise">${porta(300)}</div>
  <div class="note center" style="top:520px" data-in="portas" data-anim="rise" data-delay="40">PORTAS DE PEDRA QUE ROLAM</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:150px;top:160px;font-size:76px" data-in="andar" data-anim="stamp" data-r="-3">ANDAR POR ANDAR</div>
  <div class="note center" style="top:480px" data-in="s07" data-anim="rise" data-delay="90">PEDRA ATRÁS DE PEDRA</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:120px" data-in="s08" data-anim="rise" data-delay="20">QUEM COMEÇOU?</div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="frigios" data-anim="drop" data-r="-1">
    <div class="form-title">TEORIA</div>
    <div class="row big"><span>POVO</span><em data-in="frigios" data-anim="type" data-delay="6" data-dur="8">FRÍGIOS</em></div>
    <div class="row big"><span>HÁ</span><em class="red" data-in="frigios" data-anim="type" data-delay="40" data-dur="8">+2.700 ANOS</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ÉPOCA <b data-in="bizantina" data-anim="type" data-dur="8">BIZANTINA</b></div>
  <div class="stamp" style="left:240px;top:340px;font-size:100px" data-in="s09" data-anim="stamp" data-r="-3" data-delay="70">ABRIGO</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:140px" data-in="macia" data-anim="rise">ROCHA MACIA</div>
  <div class="stamp" style="left:200px;top:360px;font-size:90px" data-in="s10" data-anim="stamp" data-r="-3" data-delay="110">GERAÇÕES</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:260px;top:80px" data-in="visitantes" data-anim="rise">${corte(560)}</div>
  <div class="note center" style="top:620px" data-in="s11" data-anim="rise" data-delay="90">O RESTO SEGUE FECHADO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>TUDO POR CAUSA</span><span class="red">DE UMA REFORMA</span></div>
  <div class="art" style="left:390px;top:330px" data-in="s12" data-anim="rise" data-delay="20">${porta(280)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["tunel", "derinkuyu", "oitenta", "portas", "frigios"];
export const hits = ["vinte"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
