// Caso 067: Pavlopetri, a cidade debaixo do mar (Lacônia, Grécia). Batidas = Moments de productions/067-pavlopetri.
// Palco 1080 x 960. Desenhos são ilustração própria.

const fundo = (w = 600, scan = false) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#0f2a36"/>
  <rect width="600" height="70" fill="#2f6f86" opacity=".5"/>
  <path d="M0 330 Q150 300 300 325 T600 320 L600 400 L0 400 Z" fill="#b9a27a"/>
  <g fill="none" stroke="#8c7a5a" stroke-width="10">
    <rect x="80" y="240" width="110" height="70"/><rect x="230" y="225" width="90" height="85"/><rect x="360" y="245" width="140" height="65"/>
  </g>
  <path d="M190 300 L230 300 M320 300 L360 300" stroke="#8c7a5a" stroke-width="6" stroke-dasharray="8 6"/>
  ${scan ? '<path d="M0 200 L600 200" stroke="#7fe0ff" stroke-width="4" opacity=".8"/><rect y="200" width="600" height="130" fill="#7fe0ff" opacity=".12"/>' : ""}
</svg>`;

const vaso = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#1d1a14"/>
  <path d="M115 60 L185 60 L175 90 Q230 130 215 200 Q200 250 150 250 Q100 250 85 200 Q70 130 125 90 Z" fill="#a8582f"/>
  <path d="M95 160 L205 160 M100 185 L200 185" stroke="#2a1a10" stroke-width="6"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="grecia" data-anim="type" data-dur="6">GRÉCIA</b></div>
  <div class="art" style="left:240px;top:250px" data-in="ruas" data-anim="rise">${fundo(600)}</div>
  <div class="note center" style="top:700px" data-in="ruas" data-anim="rise" data-delay="60">A ~4 METROS DE PROFUNDIDADE</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="pavlopetri" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="pavlopetri" data-anim="type" data-delay="6" data-dur="8">PAVLOPETRI</em></div>
    <div class="row big"><span>BAÍA</span><em data-in="pavlopetri" data-anim="type" data-delay="30" data-dur="6">VATIKA</em></div>
    <div class="row big"><span>EM FRENTE</span><em class="red" data-in="elafonisos" data-anim="type" data-dur="8">ELAFONISOS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="10" data-dur="6">1967</b></div>
  <div class="note center" style="top:260px" data-in="flemming" data-anim="rise">NICHOLAS FLEMMING</div>
  <div class="stamp" style="left:200px;top:440px;font-size:70px" data-in="flemming" data-anim="stamp" data-r="-3" data-delay="70">PAREDES NO FUNDO</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s04" data-anim="type" data-delay="10" data-dur="6">1968</b></div>
  <div class="note center" style="top:260px" data-in="cambridge" data-anim="rise">EQUIPE DE CAMBRIDGE</div>
  <div class="stamp" style="left:150px;top:440px;font-size:58px" data-in="snorkel" data-anim="stamp" data-r="-3">SNORKEL E FITA MÉTRICA</div>
</section>

<section class="sc" id="s05">
  <div class="bignum" style="top:150px" data-in="quinze" data-anim="type" data-dur="8">15+</div>
  <div class="note center" style="top:360px" data-in="quinze" data-anim="rise" data-delay="30">CONSTRUÇÕES</div>
  <div class="art" style="left:300px;top:470px" data-in="s05" data-anim="rise" data-delay="70">${fundo(480)}</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s06" data-anim="type" data-delay="10" data-dur="6">2009</b></div>
  <div class="paper form" style="left:140px;top:250px;width:800px" data-in="henderson" data-anim="drop" data-r="1">
    <div class="form-title">ARQUEÓLOGO</div>
    <div class="row big"><span>NOME</span><em data-in="henderson" data-anim="type" data-delay="6" data-dur="8">JON HENDERSON</em></div>
    <div class="row big"><span>AUTORIZAÇÃO</span><em class="red" data-in="henderson" data-anim="type" data-delay="60" data-dur="6">1ª EM 40 ANOS</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:160px" data-in="nottingham" data-anim="rise">UNIVERSIDADE DE NOTTINGHAM</div>
  <div class="art" style="left:240px;top:280px" data-in="scanner" data-anim="rise">${fundo(600, true)}</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:390px;top:90px" data-in="ceramica" data-anim="pop">${vaso(300)}</div>
  <div class="bignum" style="top:450px;font-size:140px" data-in="cincomil" data-anim="type" data-dur="8">~5.000</div>
  <div class="note center" style="top:620px" data-in="cincomil" data-anim="rise" data-delay="40">ANOS</div>
</section>

<section class="sc" id="s09">
  <div class="stamp" style="left:140px;top:280px;font-size:64px" data-in="antiga" data-anim="stamp" data-r="-3">A SUBMERSA MAIS ANTIGA</div>
  <div class="note center" style="top:500px" data-in="antiga" data-anim="rise" data-delay="40">QUE SE CONHECE</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:180px" data-in="s10" data-anim="rise" data-delay="10">TEORIA MAIS ACEITA</div>
  <div class="bignum" style="top:300px;font-size:130px" data-in="s10" data-anim="type" data-delay="70" data-dur="8">~1000 A.C.</div>
  <div class="stamp" style="left:250px;top:540px;font-size:90px" data-in="terremoto" data-anim="stamp" data-r="-4">TERREMOTO</div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:250px;top:230px;font-size:100px" data-in="protegido" data-anim="stamp" data-r="-3">PROTEGIDA</div>
  <div class="note center" style="top:480px" data-in="s11" data-anim="rise" data-delay="60">NÃO MEXER EM NADA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A POUCOS METROS DA PRAIA</span><span class="red">3 MIL ANOS ESQUECIDA</span></div>
  <div class="art" style="left:300px;top:340px" data-in="praia" data-anim="rise">${fundo(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["pavlopetri", "flemming", "snorkel", "henderson", "ceramica"];
export const hits = ["cincomil", "terremoto"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
