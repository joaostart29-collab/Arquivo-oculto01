// Caso 074: Salar de Uyuni (Bolívia). Batidas = Moments de productions/074-salar-de-uyuni.
// Palco 1080 x 960. Desenhos são ilustração própria.

const hexes = (w, h, cor = "#e9e4d8", linha = "#bdb4a2") => {
  let g = "";
  for (let r = 0; r < h / 40 + 1; r++) for (let c = 0; c < w / 60 + 1; c++) {
    const x = c * 60 + (r % 2) * 30, y = r * 40;
    g += `<path d="M${x} ${y - 22} l26 14 v26 l-26 14 l-26 -14 v-26 Z" fill="none" stroke="${linha}" stroke-width="3"/>`;
  }
  return `<rect width="${w}" height="${h}" fill="${cor}"/>${g}`;
};

const salar = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <defs><clipPath id="sl"><rect width="600" height="360" rx="18"/></clipPath></defs>
  <g clip-path="url(#sl)">
    <rect width="600" height="150" fill="#7fb2d9"/>
    <path d="M0 150 L80 110 L150 140 L230 96 L320 140 L420 104 L520 140 L600 120 L600 150 Z" fill="#8a7b6c"/>
    <g transform="translate(0 150)">${hexes(600, 210)}</g>
  </g>
</svg>`;

const espelho = (w = 600) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 2 / 3}">
  <defs><clipPath id="es"><rect width="600" height="400" rx="18"/></clipPath></defs>
  <g clip-path="url(#es)">
    <rect width="600" height="200" fill="#5d9ad0"/>
    <rect y="200" width="600" height="200" fill="#6ea6d6"/>
    ${[[120, 70], [360, 110], [500, 50]].map(([x, y]) => `<g><ellipse cx="${x}" cy="${y}" rx="60" ry="22" fill="#f3f5f8"/><ellipse cx="${x}" cy="${400 - y}" rx="60" ry="22" fill="#f3f5f8" opacity=".75"/></g>`).join("")}
    <rect y="198" width="600" height="4" fill="#d8e6f2"/>
    <g transform="translate(290 150)"><rect x="-6" y="0" width="12" height="48" rx="5" fill="#2c2a28"/><circle cx="0" cy="-10" r="11" fill="#2c2a28"/></g>
    <g transform="translate(290 250)" opacity=".6"><rect x="-6" y="-48" width="12" height="48" rx="5" fill="#2c2a28"/><circle cx="0" cy="10" r="11" fill="#2c2a28"/></g>
  </g>
</svg>`;

const satelite = (w = 420) => `<svg viewBox="0 0 420 300" width="${w}" height="${w * 300 / 420}">
  <rect x="160" y="110" width="100" height="80" rx="8" fill="#c9ccd2"/>
  <rect x="20" y="125" width="130" height="50" fill="#2b56b8" stroke="#9fb4e6" stroke-width="4"/>
  <rect x="270" y="125" width="130" height="50" fill="#2b56b8" stroke="#9fb4e6" stroke-width="4"/>
  <path d="M210 190 L210 290" stroke="#f2c230" stroke-width="6" stroke-dasharray="14 10"/>
</svg>`;

const lago = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <rect width="600" height="360" rx="18" fill="#1d2430"/>
  <path d="M0 300 L0 120 L600 120 L600 300 Z" fill="#2f6b8f" opacity=".85"/>
  <path d="M0 120 L600 120" stroke="#9fd0ee" stroke-width="5" stroke-dasharray="18 12"/>
  <rect x="0" y="300" width="600" height="60" fill="#e9e4d8"/>
  <path d="M560 128 L560 292" stroke="#f2c230" stroke-width="5"/><path d="M548 140 L560 122 L572 140 M548 280 L560 298 L572 280" stroke="#f2c230" stroke-width="5" fill="none"/>
</svg>`;

const bateria = (w = 240) => `<svg viewBox="0 0 240 120" width="${w}" height="${w / 2}">
  <rect x="6" y="10" width="200" height="100" rx="14" fill="none" stroke="#ece2ca" stroke-width="8"/>
  <rect x="210" y="40" width="20" height="40" rx="5" fill="#ece2ca"/>
  <rect x="22" y="26" width="120" height="68" rx="6" fill="#2f9e44"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="bolivia" data-anim="type" data-dur="6">BOLÍVIA</b></div>
  <div class="art" style="left:240px;top:220px" data-in="sal" data-anim="rise">${salar(600)}</div>
  <div class="stamp" style="left:150px;top:660px;font-size:76px" data-in="calibrar" data-anim="stamp" data-r="-3">CALIBRA SATÉLITES</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="uyuni" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="uyuni" data-anim="type" data-delay="6" data-dur="10">SALAR DE UYUNI</em></div>
    <div class="row big"><span>POSTO</span><em data-in="uyuni" data-anim="type" data-delay="50" data-dur="10">MAIOR DO MUNDO</em></div>
    <div class="row big"><span>ÁREA</span><em class="red" data-in="dezmil" data-anim="type" data-dur="8">+10 MIL KM²</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="bignum" style="top:160px" data-in="altitude" data-anim="type" data-dur="8">3.656 M</div>
  <div class="note center" style="top:380px" data-in="altitude" data-anim="rise" data-delay="40">DE ALTITUDE</div>
  <div class="note center" style="top:500px" data-in="altiplano" data-anim="rise">ALTIPLANO DOS ANDES</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">HÁ ~15 MIL ANOS <b data-in="tauca" data-anim="type" data-dur="8">LAGO TAUCA</b></div>
  <div class="art" style="left:240px;top:220px" data-in="quinze" data-anim="rise">${lago(600)}</div>
  <div class="note center" style="top:660px" data-in="cento" data-anim="rise">140 METROS ACIMA DO CHÃO DE HOJE</div>
</section>

<section class="sc" id="s05">
  <div class="stamp" style="left:240px;top:150px;font-size:96px" data-in="evaporou" data-anim="stamp" data-r="-3">EVAPOROU</div>
  <div class="note center" style="top:380px" data-in="sobrou" data-anim="rise">SOBROU O SAL</div>
  <div class="bignum" style="top:480px;font-size:130px" data-in="dez" data-anim="type" data-dur="8">~10 BILHÕES</div>
  <div class="note center" style="top:660px" data-in="dez" data-anim="rise" data-delay="40">DE TONELADAS (ESTIMATIVA)</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:160px" data-in="s06" data-anim="rise" data-delay="10">TIRADO POR ANO</div>
  <div class="bignum" style="top:290px" data-in="anual" data-anim="type" data-dur="8">&lt;25 MIL T</div>
  <div class="note center" style="top:520px" data-in="anual" data-anim="rise" data-delay="70">QUASE NADA PERTO DO TOTAL</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">EMBAIXO DA CROSTA <b data-in="salmoura" data-anim="type" data-dur="8">SALMOURA</b></div>
  <div class="art" style="left:420px;top:250px" data-in="litio" data-anim="pop">${bateria(240)}</div>
  <div class="note center" style="top:480px" data-in="litio" data-anim="rise" data-delay="30">RICA EM LÍTIO</div>
  <div class="note center" style="top:600px" data-in="maiores" data-anim="rise">UMA DAS MAIORES RESERVAS DO MUNDO</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:240px;top:140px" data-in="plano" data-anim="rise">${salar(600)}</div>
  <div class="stamp" style="left:170px;top:560px;font-size:66px" data-in="metro" data-anim="stamp" data-r="-3">VARIA MENOS DE 1 M</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">AGÊNCIA <b data-in="nasa" data-anim="type" data-dur="5">NASA</b></div>
  <div class="art" style="left:330px;top:200px" data-in="icesat" data-anim="pop">${satelite(420)}</div>
  <div class="note center" style="top:540px" data-in="icesat" data-anim="rise" data-delay="30">SATÉLITE ICESAT</div>
  <div class="note center" style="top:660px" data-in="gps" data-anim="rise">MEDIDO COM GPS NO CARRO</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ESTAÇÃO <b data-in="chuva" data-anim="type" data-dur="6">CHUVA</b></div>
  <div class="art" style="left:240px;top:250px" data-in="espelho" data-anim="rise">${espelho(600)}</div>
  <div class="note center" style="top:700px" data-in="espelho" data-anim="rise" data-delay="40">ESPELHO DO CÉU</div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:160px" data-in="satelites" data-anim="rise">ESTUDO COM SATÉLITES</div>
  <div class="stamp" style="left:150px;top:320px;font-size:84px" data-in="satelites" data-anim="stamp" data-delay="60" data-r="-3">NÃO É PERFEITO</div>
  <div class="note center" style="top:570px" data-in="centimetros" data-anim="rise">ÁGUA: MENOS DE 3 CM</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>DE LAGO ANTIGO</span><span class="red">A RÉGUA DE SATÉLITE</span></div>
  <div class="art" style="left:290px;top:330px" data-in="chao" data-anim="rise">${espelho(500)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["uyuni", "tauca", "litio", "icesat", "espelho"];
export const hits = ["calibrar", "metro"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
