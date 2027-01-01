// Caso 081: o Poço Superprofundo de Kola (Península de Kola, Rússia, 1970-anos 1990).
// Batidas = Moments de productions/081-poco-de-kola. Palco 1080 x 960. Desenhos são ilustração própria.

const crosta = (w = 700) => `<svg viewBox="0 0 700 500" width="${w}" height="${w * 500 / 700}">
  <rect width="700" height="500" rx="18" fill="#1d1a18"/>
  <rect x="40" y="40" width="620" height="420" fill="#7a5a34"/>
  <rect x="40" y="180" width="620" height="140" fill="#6a4a2a"/>
  <rect x="40" y="320" width="620" height="140" fill="#5a3a20"/>
  <rect x="40" y="30" width="620" height="14" fill="#5f7d2c"/>
  <rect x="344" y="40" width="12" height="140" fill="#e0662a"/>
  <path d="M370 178 H440" stroke="#ece2ca" stroke-width="4"/><text x="450" y="188" font-family="Arial Black,Arial" font-size="30" fill="#ece2ca">12 KM</text>
  <path d="M600 44 V456" stroke="#ece2ca" stroke-width="4" stroke-dasharray="10 8"/>
  <text x="590" y="476" text-anchor="end" font-family="Arial Black,Arial" font-size="26" fill="#ece2ca">CROSTA: ~35 KM</text>
</svg>`;

const barra = (rotulo, km, cor) => `<svg viewBox="0 0 820 130" width="820" height="130">
  <text x="0" y="40" font-family="Arial Black,Arial" font-size="36" fill="#ece2ca">${rotulo}</text>
  <rect x="0" y="62" width="${Math.round(800 * km / 12.3)}" height="58" rx="8" fill="${cor}"/>
</svg>`;

const tampa = (w = 520) => `<svg viewBox="0 0 520 312" width="${w}" height="${w * 0.6}">
  <rect width="520" height="312" rx="18" fill="#6f6a60"/>
  <ellipse cx="260" cy="176" rx="200" ry="96" fill="#4a3a2a"/>
  <ellipse cx="260" cy="160" rx="180" ry="84" fill="#8a4b24"/>
  <ellipse cx="260" cy="160" rx="180" ry="84" fill="none" stroke="#5e3016" stroke-width="10"/>
  <path d="M130 140 q40 -20 60 6 M300 110 q50 10 60 40 M220 200 q40 14 90 -4" stroke="#b5662e" stroke-width="12" fill="none" opacity=".8"/>
  <text x="260" y="176" text-anchor="middle" font-family="Arial Black,Arial" font-size="42" fill="#5e3016">12262</text>
</svg>`;

const onda = (w = 600) => `<svg viewBox="0 0 600 150" width="${w}" height="${w * 0.25}">
  <rect width="600" height="150" rx="14" fill="#2c3a44"/>
  ${[0, 1, 2].map((k) => `<g transform="translate(${20 + k * 190} 0)"><path d="M0 75 ${[10, 50, 20, 60, 14, 44, 24, 56, 16, 40].map((h, i) => `L${8 + i * 16} ${75 - h} L${16 + i * 16} ${75 + h}`).join(" ")} L170 75" stroke="#e0662a" stroke-width="5" fill="none"/></g>`).join("")}
  <path d="M40 136 H560 M540 124 L560 136 L540 148" stroke="#ece2ca" stroke-width="5" fill="none"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="note center" style="top:120px" data-in="s01" data-anim="rise" data-delay="8">O BURACO MAIS FUNDO JÁ FEITO</div>
  <div class="bignum" style="top:250px" data-in="doze" data-anim="type" data-dur="8">12 KM</div>
  <div class="note center" style="top:520px" data-in="boca" data-anim="rise">BOCA DE 23 CENTÍMETROS</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="kola" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO LOCAL</div>
    <div class="row big"><span>PENÍNSULA</span><em data-in="kola" data-anim="type" data-delay="6" data-dur="6">KOLA</em></div>
    <div class="row big"><span>PAÍS</span><em data-in="russia" data-anim="type" data-dur="6">RÚSSIA</em></div>
    <div class="row big"><span>PERTO DE</span><em class="red" data-in="russia" data-anim="type" data-delay="40" data-dur="8">NORUEGA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">INÍCIO <b data-in="s03" data-anim="type" data-delay="20" data-dur="8">1970</b></div>
  <div class="stamp" style="left:340px;top:270px;font-size:150px" data-in="uniao" data-anim="stamp" data-r="-3">URSS</div>
  <div class="note center" style="top:560px" data-in="ciencia" data-anim="rise">OBJETIVO: CIÊNCIA</div>
  <div class="note center sm" style="top:680px" data-in="ciencia" data-anim="rise" data-delay="40">VER A CROSTA LÁ EMBAIXO</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s04" data-anim="type" data-delay="20" data-dur="8">1989</b></div>
  <div class="bignum" style="top:280px" data-in="recorde" data-anim="type" data-dur="10">12.262 M</div>
  <div class="note center" style="top:540px" data-in="recorde" data-anim="rise" data-delay="50">A BROCA CHEGOU AQUI</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:130px;top:120px" data-in="s05" data-anim="rise" data-delay="6">${barra("POÇO DE KOLA · 12,3 KM", 12.26, "#b3261e")}</div>
  <div class="art" style="left:130px;top:340px" data-in="everest" data-anim="rise">${barra("ALTURA DO EVEREST · 8,8 KM", 8.85, "#cfc6b0")}</div>
  <div class="art" style="left:130px;top:560px" data-in="oceano" data-anim="rise">${barra("FUNDO DO OCEANO · 11 KM", 10.93, "#3f6f8f")}</div>
</section>

<section class="sc" id="s06">
  <div class="paper form" style="left:140px;top:170px;width:800px" data-in="s06" data-anim="drop" data-delay="20" data-r="1">
    <div class="form-title">TEMPERATURA NO FUNDO</div>
    <div class="row big"><span>ESPERADA</span><em data-in="cem" data-anim="type" data-dur="6">100 °C</em></div>
    <div class="row big"><span>MEDIDA</span><em class="red" data-in="cento" data-anim="type" data-dur="6">~180 °C</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:160px" data-in="s07" data-anim="rise" data-delay="10">CALOR DEMAIS PARA SEGUIR</div>
  <div class="note center sm" style="top:300px" data-in="s07" data-anim="rise" data-delay="60">DEPOIS DO FIM DA UNIÃO SOVIÉTICA</div>
  <div class="stamp" style="left:160px;top:440px;font-size:100px" data-in="dinheiro" data-anim="stamp" data-r="-3">SEM DINHEIRO</div>
  <div class="note center sm" style="top:690px" data-in="dinheiro" data-anim="rise" data-delay="40">OBRA PARADA NOS ANOS 90</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:190px;top:50px" data-in="s08" data-anim="rise" data-delay="10">${crosta(700)}</div>
  <div class="stamp" style="left:210px;top:610px;font-size:100px" data-in="terco" data-anim="stamp" data-r="-3">SÓ UM TERÇO</div>
  <div class="note center sm" style="top:790px" data-in="trinta" data-anim="rise">CROSTA ALI: CERCA DE 35 KM</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="20" data-dur="8">1989</b></div>
  <div class="note center" style="top:250px" data-in="tv" data-anim="rise">TV EVANGÉLICA DOS EUA</div>
  <div class="stamp" style="left:300px;top:430px;font-size:130px" data-in="gritos" data-anim="stamp" data-r="-3">GRITOS?</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:320px;top:160px;font-size:150px" data-in="falsa" data-anim="stamp" data-r="-4">FALSO</div>
  <div class="note center" style="top:440px" data-in="loop" data-anim="rise">SOM REPETIDO EM LOOPING</div>
  <div class="art" style="left:240px;top:570px" data-in="loop" data-anim="rise" data-delay="20">${onda(600)}</div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:100px" data-in="s11" data-anim="rise" data-delay="10">HOJE: ABANDONADO</div>
  <div class="art" style="left:280px;top:240px" data-in="tampa" data-anim="rise">${tampa(520)}</div>
  <div class="note center" style="top:620px" data-in="tampa" data-anim="rise" data-delay="40">TAMPA DE METAL SOLDADA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>12 KM PARA BAIXO</span><span class="red">SÓ UM TERÇO DO CAMINHO</span></div>
  <div class="art" style="left:320px;top:330px" data-in="s12" data-anim="rise" data-delay="10">${crosta(440)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["doze", "recorde", "cento", "terco", "loop"];
export const hits = ["uniao", "falsa"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
