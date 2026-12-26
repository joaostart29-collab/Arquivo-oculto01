// Caso 062: Cachoeira de Sangue (Antártida). Batidas = Moments de productions/062-cachoeira-de-sangue.
// Palco 1080 x 960. Desenhos são ilustração própria.

const geleira = (w = 600) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#9fb4c8"/>
  <path d="M0 80 L600 60 L600 220 L0 240 Z" fill="#e8f1f7"/>
  <path d="M0 240 L600 220 L600 260 L0 280 Z" fill="#c5d6e3"/>
  <path d="M300 240 Q290 300 270 340 Q320 360 360 340 Q330 300 320 238 Z" fill="#a8342a"/>
  <path d="M0 330 Q300 300 600 330 L600 400 L0 400 Z" fill="#d8e4ec"/>
  <ellipse cx="315" cy="350" rx="70" ry="14" fill="#b8442e"/>
</svg>`;

const prego = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#2a2f3f"/>
  <rect x="70" y="130" width="160" height="40" rx="6" fill="#9a4a2a" transform="rotate(-20 150 150)"/>
  <rect x="60" y="110" width="22" height="80" rx="4" fill="#7a3a20" transform="rotate(-20 150 150)"/>
  <circle cx="190" cy="140" r="10" fill="#c26a3a"/><circle cx="130" cy="165" r="8" fill="#c26a3a"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">CONTINENTE <b data-in="antartida" data-anim="type" data-dur="8">ANTÁRTIDA</b></div>
  <div class="art" style="left:240px;top:250px" data-in="vermelha" data-anim="rise">${geleira(600)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="blood" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em class="red" data-in="blood" data-anim="type" data-delay="6" data-dur="8">CACHOEIRA DE SANGUE</em></div>
    <div class="row big"><span>GELEIRA</span><em data-in="taylor" data-anim="type" data-dur="6">TAYLOR</em></div>
  </div>
  <div class="note center" style="top:600px" data-in="taylor" data-anim="rise" data-delay="40">VALES SECOS</div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">GEÓLOGO <b data-in="griffith" data-anim="type" data-dur="8">GRIFFITH TAYLOR</b></div>
  <div class="bignum" style="top:320px" data-in="griffith" data-anim="rise" data-delay="60">1911</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:180px" data-in="algas" data-anim="rise">"ALGAS VERMELHAS"</div>
  <div class="stamp" style="left:270px;top:400px;font-size:110px" data-in="errada" data-anim="stamp" data-r="-4" data-delay="12">ERRADO</div>
</section>

<section class="sc" id="s05">
  <div class="bignum" style="top:150px" data-in="quatrocentos" data-anim="type" data-dur="8">400 M</div>
  <div class="note center" style="top:420px" data-in="quatrocentos" data-anim="rise" data-delay="40">DE GELO POR CIMA</div>
  <div class="note center" style="top:560px" data-in="s05" data-anim="rise" data-delay="150">ÁGUA MUITO SALGADA</div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:120px;font-size:140px" data-in="dobro" data-anim="type" data-dur="8">2X O SAL</div>
  <div class="tab" style="left:330px;top:400px">A <b data-in="s06" data-anim="type" data-delay="90" data-dur="6">-7 °C</b></div>
  <div class="stamp" style="left:220px;top:600px;font-size:90px" data-in="congela" data-anim="stamp" data-r="-3">NÃO CONGELA</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:300px;top:200px;font-size:120px" data-in="ferro" data-anim="stamp" data-r="-3">FERRO</div>
  <div class="note center" style="top:520px" data-in="s07" data-anim="rise" data-delay="90">LONGE DO AR, SEM VERMELHO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">ENCONTRA O <b data-in="oxigenio" data-anim="type" data-dur="8">OXIGÊNIO</b></div>
  <div class="art" style="left:390px;top:260px" data-in="enferruja" data-anim="pop">${prego(300)}</div>
  <div class="note center" style="top:640px" data-in="enferruja" data-anim="rise" data-delay="40">FERRUGEM</div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="hopkins" data-anim="drop" data-r="-1">
    <div class="form-title">ESTUDO DE 2023</div>
    <div class="row big"><span>QUEM</span><em data-in="hopkins" data-anim="type" data-delay="6" data-dur="8">JOHNS HOPKINS</em></div>
    <div class="row big"><span>ACHOU</span><em class="red" data-in="nano" data-anim="type" data-dur="8">NANOESFERAS</em></div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:220px;top:200px;font-size:100px" data-in="microbios" data-anim="stamp" data-r="-4">VIDA</div>
  <div class="note center" style="top:480px" data-in="microbios" data-anim="rise" data-delay="60">SEM LUZ · QUASE SEM OXIGÊNIO</div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:300px" data-in="vida" data-anim="rise">VIDA FORA DA TERRA?</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>PARECE SANGUE</span><span class="red">É FERRUGEM</span></div>
  <div class="art" style="left:300px;top:330px" data-in="ferrugem" data-anim="rise">${geleira(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["blood", "griffith", "ferro", "oxigenio", "microbios"];
export const hits = ["vermelha", "errada"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
