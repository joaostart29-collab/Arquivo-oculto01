// Caso 068: Kawah Ijen e o fogo azul (Java, Indonésia). Batidas = Moments de productions/068-kawah-ijen.
// Palco 1080 x 960. Desenhos são ilustração própria.

const cratera = (w = 600, fogo = true, lago = false) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#0b0d14"/>
  <path d="M0 160 L120 60 L220 140 L380 140 L480 60 L600 160 L600 400 L0 400 Z" fill="#2a2620"/>
  ${lago ? '<ellipse cx="300" cy="320" rx="230" ry="50" fill="#3fb7a6"/>' : ""}
  ${fogo ? '<path d="M200 300 Q215 230 240 270 Q250 200 275 260 Q290 220 300 300 Z" fill="#2e7bff"/><path d="M220 300 Q235 260 250 285 Q262 245 280 300 Z" fill="#8fd0ff"/><path d="M300 300 Q330 330 380 320 Q420 340 470 330" stroke="#2e7bff" stroke-width="10" fill="none" opacity=".8"/>' : ""}
  <path d="M260 170 Q240 120 270 80 M330 170 Q350 120 320 80" stroke="#c9c39a" stroke-width="14" fill="none" opacity=".35" stroke-linecap="round"/>
</svg>`;

const cesta = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#1d1a14"/>
  <path d="M40 90 L260 90" stroke="#8a6b3f" stroke-width="10"/>
  <path d="M50 120 L110 120 L100 210 L60 210 Z M190 120 L250 120 L240 210 L200 210 Z" fill="#6e5530"/>
  <path d="M55 120 Q80 95 105 120 Z M195 120 Q220 95 245 120 Z" fill="#f2d33a"/>
  <path d="M80 90 L80 120 M220 90 L220 120" stroke="#8a6b3f" stroke-width="6"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="indonesia" data-anim="type" data-dur="8">INDONÉSIA</b></div>
  <div class="art" style="left:240px;top:250px" data-in="azul" data-anim="rise">${cratera(600)}</div>
  <div class="note center" style="top:700px" data-in="azul" data-anim="rise" data-delay="50">SÓ DE NOITE</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="ijen" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>VULCÃO</span><em data-in="ijen" data-anim="type" data-delay="6" data-dur="8">KAWAH IJEN</em></div>
    <div class="row big"><span>ILHA</span><em data-in="java" data-anim="type" data-dur="6">JAVA</em></div>
    <div class="row big"><span>LAVA?</span><em class="red" data-in="java" data-anim="type" data-delay="25" data-dur="4">NÃO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:180px" data-in="gas" data-anim="rise">GÁS COM ENXOFRE</div>
  <div class="stamp" style="left:160px;top:380px;font-size:76px" data-in="pega" data-anim="stamp" data-r="-3">PEGA FOGO NO AR</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:170px" data-in="seiscentos" data-anim="type" data-dur="8">600 °C</div>
  <div class="art" style="left:300px;top:420px" data-in="s04" data-anim="rise" data-delay="80">${cratera(480)}</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:240px;top:80px" data-in="derrete" data-anim="rise">${cratera(600)}</div>
  <div class="note center" style="top:600px" data-in="s05" data-anim="rise" data-delay="110">UM RIO DE FOGO AZUL</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:240px;top:80px" data-in="lago" data-anim="rise">${cratera(600, false, true)}</div>
  <div class="note center" style="top:600px" data-in="lago" data-anim="rise" data-delay="50">~1 KM DE LARGURA</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:240px;top:180px;font-size:96px" data-in="acido" data-anim="stamp" data-r="-3">LAGO DE ÁCIDO</div>
  <div class="bignum" style="top:400px;font-size:150px" data-in="s07" data-anim="type" data-delay="90" data-dur="6">pH 0,5</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:200px" data-in="s08" data-anim="rise" data-delay="20">HÁ MAIS DE 40 ANOS</div>
  <div class="stamp" style="left:160px;top:400px;font-size:70px" data-in="mineiros" data-anim="stamp" data-r="-3">ENXOFRE NA MÃO</div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:390px;top:90px" data-in="s09" data-anim="pop" data-delay="10">${cesta(300)}</div>
  <div class="bignum" style="top:440px;font-size:140px" data-in="setenta" data-anim="type" data-dur="8">70-90 KG</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:150px;font-size:140px" data-in="trezentos" data-anim="type" data-dur="8">↑ 300 M</div>
  <div class="bignum" style="top:420px;font-size:140px" data-in="tres" data-anim="type" data-dur="8">↓ 3 KM</div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:190px;top:220px;font-size:96px" data-in="venenosos" data-anim="stamp" data-r="-3">GÁS VENENOSO</div>
  <div class="note center" style="top:480px" data-in="mascara" data-anim="rise">MÁSCARA DE GÁS</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>FOGO DE OUTRO PLANETA</span><span class="red">TRABALHO NO LIMITE</span></div>
  <div class="art" style="left:300px;top:340px" data-in="aguenta" data-anim="rise">${cratera(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["ijen", "gas", "lago", "mineiros", "setenta"];
export const hits = ["seiscentos", "acido"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
