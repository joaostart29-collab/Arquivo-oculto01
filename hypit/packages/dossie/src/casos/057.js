// Caso 057: Ani, a capital abandonada (Kars, Turquia). Batidas = Moments de productions/057-ani.
// Palco 1080 x 960. Desenhos são ilustração própria.

const ruina = (w = 600) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#c9a77a"/>
  <rect y="300" width="600" height="100" fill="#9c7f54"/>
  <g fill="#8a5a3c">
    <rect x="210" y="130" width="180" height="175"/>
    <path d="M200 130 L300 70 L400 130 Z" fill="#6e452e"/>
    <rect x="285" y="210" width="30" height="95" fill="#3b2418"/>
    <rect x="235" y="160" width="16" height="40" fill="#3b2418"/><rect x="349" y="160" width="16" height="40" fill="#3b2418"/>
  </g>
  <g fill="#7a6650"><rect x="40" y="220" width="40" height="85"/><rect x="90" y="250" width="70" height="55"/><rect x="470" y="235" width="90" height="70"/></g>
  <path d="M300 70 L270 95 L330 95 Z" fill="#c9a77a"/>
</svg>`;

const cupula = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#2a2f3f"/>
  <path d="M60 200 Q150 60 240 200 Z" fill="#c2b49a"/>
  <rect x="50" y="200" width="200" height="40" fill="#a8977a"/>
  <path d="M150 90 L150 60" stroke="#e5b75a" stroke-width="8"/>
  <path d="M120 150 L180 150" stroke="#5a4d3a" stroke-width="6"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">FRONTEIRA <b data-in="armenia" data-anim="type" data-dur="8">TURQUIA · ARMÊNIA</b></div>
  <div class="stamp" style="left:200px;top:400px;font-size:96px" data-in="s01" data-anim="stamp" data-r="-4" data-delay="110">NINGUÉM MORA</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="ani" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>CIDADE</span><em data-in="ani" data-anim="type" data-delay="6" data-dur="6">ANI</em></div>
    <div class="row big"><span>PROVÍNCIA</span><em class="red" data-in="kars" data-anim="type" data-dur="6">KARS</em></div>
  </div>
  <div class="art" style="left:300px;top:560px" data-in="s02" data-anim="rise" data-delay="120">${ruina(480)}</div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="10" data-dur="6">961</b></div>
  <div class="stamp" style="left:160px;top:360px;font-size:90px" data-in="capital" data-anim="stamp" data-r="-3">CAPITAL ARMÊNIA</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:150px" data-in="cem" data-anim="type" data-dur="8">ATÉ 100 MIL</div>
  <div class="note center" style="top:420px" data-in="cem" data-anim="rise" data-delay="70">ESTIMATIVA DISCUTIDA</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:140px" data-in="igrejas" data-anim="rise">"CIDADE DAS 1001 IGREJAS"</div>
  <div class="stamp" style="left:250px;top:380px;font-size:96px" data-in="s05" data-anim="stamp" data-r="-3" data-delay="110">EXAGERO</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:240px;top:60px" data-in="catedral" data-anim="rise">${ruina(600)}</div>
  <div class="note center" style="top:520px" data-in="s06" data-anim="rise" data-delay="70">COMEÇADA EM 989</div>
  <div class="tab" style="left:360px;top:640px">ARQUITETO <b data-in="trdat" data-anim="type" data-dur="6">TRDAT</b></div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">DESTINO <b data-in="constantinopla" data-anim="type" data-dur="8">CONSTANTINOPLA</b></div>
  <div class="art" style="left:390px;top:230px" data-in="hagia" data-anim="rise">${cupula(300)}</div>
  <div class="note center" style="top:600px" data-in="hagia" data-anim="rise" data-delay="40">CONSERTO DA HAGIA SOFIA</div>
</section>

<section class="sc" id="s08">
  <div class="bignum" style="top:250px" data-in="mil" data-anim="type" data-dur="8">ANO ~1000</div>
  <div class="note center" style="top:520px" data-in="mil" data-anim="rise" data-delay="40">CATEDRAL PRONTA</div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="bizantinos" data-anim="drop" data-r="-1">
    <div class="form-title">CONQUISTAS</div>
    <div class="row big"><span>1045</span><em data-in="bizantinos" data-anim="type" data-delay="6" data-dur="8">BIZANTINOS</em></div>
    <div class="row big"><span>1064</span><em class="red" data-in="seljucidas" data-anim="type" data-dur="8">SELJÚCIDAS</em></div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="10" data-dur="6">1319</b></div>
  <div class="stamp" style="left:230px;top:350px;font-size:100px" data-in="terremoto" data-anim="stamp" data-r="-4">TERREMOTO</div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:120px;top:150px;font-size:76px" data-in="vazia" data-anim="stamp" data-r="-3">CIDADE VAZIA</div>
  <div class="tab" style="left:300px;top:450px">2016 <b data-in="unesco" data-anim="type" data-delay="40" data-dur="8">UNESCO</b></div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A CATEDRAL</span><span class="red">CONTINUA DE PÉ</span></div>
  <div class="art" style="left:390px;top:330px" data-in="s12" data-anim="rise" data-delay="20">${cupula(280)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["ani", "capital", "trdat", "hagia", "terremoto"];
export const hits = ["cem", "vazia"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
