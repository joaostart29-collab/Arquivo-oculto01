// Caso 061: Kolmanskop (Namíbia). Batidas = Moments de productions/061-kolmanskop.
// Palco 1080 x 960. Desenhos são ilustração própria.

const casa = (w = 600) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#3b4a5e"/>
  <rect x="150" y="110" width="300" height="230" fill="#c9b69a"/>
  <path d="M130 115 L300 40 L470 115 Z" fill="#8a5a3c"/>
  <rect x="260" y="200" width="80" height="140" fill="#3b2a20"/>
  <rect x="180" y="160" width="50" height="50" fill="#3b2a20"/><rect x="370" y="160" width="50" height="50" fill="#3b2a20"/>
  <path d="M0 400 L0 300 Q150 250 300 290 Q450 320 600 270 L600 400 Z" fill="#e0b070"/>
  <path d="M262 400 L262 280 Q300 265 338 285 L338 400 Z" fill="#d9a560"/>
</svg>`;

const diamante = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#2a2f3f"/>
  <path d="M90 120 L120 80 L180 80 L210 120 L150 230 Z" fill="#bfe3f2"/>
  <path d="M90 120 L210 120 M120 80 L150 120 L180 80 M150 120 L150 230" stroke="#7fb8d0" stroke-width="4" fill="none"/>
  <path d="M230 60 L238 78 L256 86 L238 94 L230 112 L222 94 L204 86 L222 78 Z" fill="#fff6c8"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">DESERTO <b data-in="namibia" data-anim="type" data-dur="8">NAMÍBIA</b></div>
  <div class="art" style="left:290px;top:300px" data-in="janela" data-anim="rise">${casa(500)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="kolmanskop" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>CIDADE</span><em data-in="kolmanskop" data-anim="type" data-delay="6" data-dur="8">KOLMANSKOP</em></div>
    <div class="row big"><span>PERTO DE</span><em data-in="luderitz" data-anim="type" data-dur="8">LÜDERITZ</em></div>
  </div>
  <div class="stamp" style="left:200px;top:560px;font-size:84px" data-in="s02" data-anim="stamp" data-r="-4" data-delay="130">NINGUÉM MORA</div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">NOME <b data-in="coleman" data-anim="type" data-dur="8">JOHNNY COLEMAN</b></div>
  <div class="note center" style="top:330px" data-in="s03" data-anim="rise" data-delay="120">1905 · TEMPESTADE DE AREIA</div>
  <div class="stamp" style="left:150px;top:520px;font-size:62px" data-in="abandonar" data-anim="stamp" data-r="-3">CARROÇA ABANDONADA</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">1908 <b data-in="lewala" data-anim="type" data-dur="8">ZACHARIAS LEWALA</b></div>
  <div class="art" style="left:390px;top:280px" data-in="diamante" data-anim="pop" data-delay="15">${diamante(300)}</div>
</section>

<section class="sc" id="s05">
  <div class="stamp" style="left:110px;top:300px;font-size:64px" data-in="corrida" data-anim="stamp" data-r="-3">CORRIDA DE DIAMANTES</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:290px;top:60px" data-in="cidade" data-anim="rise">${casa(500)}</div>
  <div class="bignum" style="top:470px;font-size:140px" data-in="mil" data-anim="type" data-dur="8">~1.000 PESSOAS</div>
</section>

<section class="sc" id="s07">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="s07" data-anim="drop" data-r="-1">
    <div class="form-title">NO MEIO DA AREIA</div>
    <div class="row big"><span>SAÚDE</span><em data-in="s07" data-anim="type" data-delay="10" data-dur="8">HOSPITAL</em></div>
    <div class="row big"><span>LAZER</span><em data-in="s07" data-anim="type" data-delay="60" data-dur="8">BOLICHE</em></div>
    <div class="row big"><span>TODO DIA</span><em class="red" data-in="gelo" data-anim="type" data-dur="8">GELO</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="stamp" style="left:250px;top:160px;font-size:110px" data-in="raiox" data-anim="stamp" data-r="-4">RAIO-X</div>
  <div class="note center" style="top:480px" data-in="raiox" data-anim="rise" data-delay="80">UM DOS PRIMEIROS DA ÁFRICA</div>
  <div class="note center" style="top:620px" data-in="s08" data-anim="rise" data-delay="160">BOATO: DIAMANTE ENGOLIDO?</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="10" data-dur="6">1912</b></div>
  <div class="bignum" style="top:300px;font-size:140px" data-in="milhao" data-anim="type" data-dur="8">1 MILHÃO</div>
  <div class="note center" style="top:520px" data-in="milhao" data-anim="rise" data-delay="40">DE QUILATES</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">1928 <b data-in="orange" data-anim="type" data-dur="8">RIO ORANGE</b></div>
  <div class="note center" style="top:360px" data-in="orange" data-anim="rise" data-delay="40">JAZIDAS MAIS RICAS NO SUL</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="10" data-dur="6">1956</b></div>
  <div class="stamp" style="left:160px;top:300px;font-size:90px" data-in="areia" data-anim="stamp" data-r="-3">SÓ A AREIA FICOU</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>SALAS CHEIAS</span><span class="red">DE AREIA</span></div>
  <div class="art" style="left:390px;top:340px" data-in="cheias" data-anim="rise">${casa(300)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["kolmanskop", "coleman", "diamante", "raiox", "orange"];
export const hits = ["janela", "areia"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
