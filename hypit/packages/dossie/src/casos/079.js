// Caso 079: a árvore-sangue-de-dragão de Socotra (Iêmen).
// Batidas = Moments de productions/079-ilha-de-socotra. Palco 1080 x 960. Desenhos são ilustração própria.

let n = 0;
const arvore = (w = 560, caida = false, seiva = false) => {
  const id = `ar${n++}`;
  const tree = `<g${caida ? ' transform="translate(470 330) rotate(-84) translate(-250 -380)"' : ""}>
      <path d="M236 380 L240 236 H260 L264 380 Z" fill="#8a7d6b"/>
      <path d="M250 240 L180 170 M250 240 L320 170 M250 236 L140 150 M250 236 L360 150 M250 232 L250 150 M180 170 L150 130 M320 170 L350 130" stroke="#8a7d6b" stroke-width="16" stroke-linecap="round" fill="none"/>
      <path d="M40 160 Q250 10 460 160 Q250 196 40 160 Z" fill="#35602a"/>
      <path d="M70 150 Q250 40 430 150" stroke="#4f8438" stroke-width="10" fill="none"/>
      ${seiva ? `<path d="M262 300 q-12 24 0 34 q12 -10 0 -34 Z M262 334 v20" fill="#a3121a" stroke="#a3121a" stroke-width="6"/>` : ""}
    </g>`;
  return `<svg viewBox="0 0 500 400" width="${w}" height="${w * 0.8}">
  <defs><clipPath id="${id}"><rect width="500" height="400" rx="18"/></clipPath></defs>
  <g clip-path="url(#${id})">
    <rect width="500" height="400" fill="#d8c596"/><rect y="340" width="500" height="60" fill="#9c8358"/>
    <path d="M0 340 Q120 300 240 330 T500 320 V340 H0 Z" fill="#b39d6e"/>
    ${tree}
  </g>
</svg>`;
};

const ilha = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <rect width="600" height="360" rx="18" fill="#2f5f7a"/>
  <path d="M90 190 Q120 130 220 140 Q330 120 420 150 Q500 160 520 200 Q480 240 380 236 Q280 250 190 236 Q110 234 90 190 Z" fill="#c8b58a" stroke="#efe2c0" stroke-width="4"/>
  <path d="M40 250 q14 -12 30 -2 q-10 14 -30 2 Z M560 110 q12 -8 22 2 q-10 10 -22 -2 Z M500 280 q10 -8 20 0 q-10 8 -20 0 Z" fill="#c8b58a"/>
  <text x="300" y="200" text-anchor="middle" font-family="Georgia,serif" font-size="34" fill="#3b2f1c" font-weight="bold">SOCOTRA</text>
</svg>`;

const vaso = (w = 300) => `<svg viewBox="0 0 300 360" width="${w}" height="${w * 1.2}">
  <path d="M110 30 H190 V70 Q270 120 250 230 Q230 330 150 340 Q70 330 50 230 Q30 120 110 70 Z" fill="#c9a574" stroke="#7a5a34" stroke-width="6"/>
  <path d="M60 180 Q150 210 240 180 M56 230 Q150 262 244 230" stroke="#a3121a" stroke-width="12" fill="none"/>
  <path d="M100 280 l14 -20 l14 20 l14 -20 l14 20 l14 -20 l14 20" stroke="#a3121a" stroke-width="8" fill="none"/>
</svg>`;

const cabra = (w = 500) => `<svg viewBox="0 0 500 360" width="${w}" height="${w * 0.72}">
  <rect width="500" height="360" rx="18" fill="#d8c596"/><rect y="300" width="500" height="60" fill="#9c8358"/>
  <g fill="#5b4a3a">
    <ellipse cx="230" cy="200" rx="110" ry="56"/>
    <rect x="150" y="230" width="18" height="80" rx="6"/><rect x="190" y="236" width="18" height="74" rx="6"/>
    <rect x="262" y="236" width="18" height="74" rx="6"/><rect x="300" y="230" width="18" height="80" rx="6"/>
    <path d="M320 180 L370 130 L400 150 L380 200 Z"/><ellipse cx="392" cy="150" rx="30" ry="22"/>
    <path d="M124 180 q-24 -10 -20 -30" stroke="#5b4a3a" stroke-width="10" fill="none"/>
  </g>
  <path d="M378 130 q-10 -40 -40 -50 M396 128 q0 -40 -22 -58" stroke="#3b2f24" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M400 168 q4 18 -6 30" stroke="#3b2f24" stroke-width="6" fill="none"/>
  <g transform="translate(440 300)"><rect x="-3" y="-40" width="6" height="40" fill="#35602a"/><path d="M0 -40 q-20 -6 -24 -22 M0 -40 q20 -6 24 -22" stroke="#4f8438" stroke-width="7" fill="none"/></g>
</svg>`;

const ciclone = (w = 600) => `<svg viewBox="0 0 600 300" width="${w}" height="${w * 0.5}">
  <rect width="600" height="300" rx="18" fill="#2f4a5e"/>
  ${[170, 430].map((x) => `<g transform="translate(${x} 150)" fill="none" stroke="#dfe8ee" stroke-linecap="round">
    <circle r="16" fill="#dfe8ee" stroke="none"/>
    <path d="M0 -30 Q70 -40 90 20" stroke-width="16"/><path d="M0 30 Q-70 40 -90 -20" stroke-width="16"/>
    <path d="M30 0 Q40 70 -20 90" stroke-width="10" opacity=".7"/><path d="M-30 0 Q-40 -70 20 -90" stroke-width="10" opacity=".7"/>
  </g>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="iemen" data-anim="type" data-dur="8">IÊMEN</b></div>
  <div class="art" style="left:260px;top:250px" data-in="s01" data-anim="rise" data-delay="20">${arvore(560, false, true)}</div>
  <div class="note center" style="top:740px" data-in="seiva" data-anim="rise">CORTADA, SOLTA SEIVA VERMELHA</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="arvore" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DA ESPÉCIE</div>
    <div class="row big"><span>NOME</span><em data-in="arvore" data-anim="type" data-delay="6" data-dur="10">SANGUE-DE-DRAGÃO</em></div>
    <div class="row big"><span>ESPÉCIE</span><em data-in="cinnabari" data-anim="type" data-dur="8">D. CINNABARI</em></div>
    <div class="row big"><span>ONDE</span><em class="red" data-in="socotra" data-anim="type" data-dur="8">SÓ EM SOCOTRA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:240px;top:90px" data-in="s03" data-anim="rise" data-delay="10">${ilha(600)}</div>
  <div class="note center" style="top:520px" data-in="arquipelago" data-anim="rise">MAR DA ARÁBIA</div>
  <div class="note center sm" style="top:640px" data-in="arquipelago" data-anim="rise" data-delay="60">ISOLADA HÁ MILHÕES DE ANOS</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:200px" data-in="trezentas" data-anim="type" data-dur="8">+300</div>
  <div class="note center" style="top:450px" data-in="trezentas" data-anim="rise" data-delay="20">ESPÉCIES DE PLANTAS</div>
  <div class="note center sm" style="top:570px" data-in="trezentas" data-anim="rise" data-delay="50">QUE SÓ EXISTEM NESSA ILHA</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:240px;top:70px" data-in="s05" data-anim="rise" data-delay="10">${arvore(600)}</div>
  <div class="note center" style="top:620px" data-in="guarda" data-anim="rise">COPA EM GUARDA-CHUVA</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:110px" data-in="s06" data-anim="rise" data-delay="10">A RESINA VERMELHA</div>
  <div class="stamp" style="left:90px;top:330px;font-size:90px" data-in="remedio" data-anim="stamp" data-r="-4">REMÉDIO</div>
  <div class="art" style="left:640px;top:230px" data-in="ceramica" data-anim="rise">${vaso(300)}</div>
  <div class="note center" style="top:660px" data-in="ceramica" data-anim="rise" data-delay="30">TINTA PARA CERÂMICA E ESMALTE</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="4" data-dur="8">2008</b></div>
  <div class="stamp" style="left:270px;top:290px;font-size:130px" data-in="unesco" data-anim="stamp" data-r="-3">UNESCO</div>
  <div class="note center" style="top:560px" data-in="unesco" data-anim="rise" data-delay="40">PATRIMÔNIO DA HUMANIDADE</div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:180px;width:800px" data-in="iucn" data-anim="drop" data-r="1">
    <div class="form-title">RISCO DE EXTINÇÃO</div>
    <div class="row big"><span>AVALIAÇÃO</span><em data-in="iucn" data-anim="type" data-delay="6" data-dur="6">UICN</em></div>
    <div class="row big"><span>SITUAÇÃO</span><em class="red" data-in="vulneravel" data-anim="type" data-dur="8">VULNERÁVEL</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:290px;top:110px" data-in="cabras" data-anim="rise">${cabra(500)}</div>
  <div class="note center" style="top:560px" data-in="cabras" data-anim="rise" data-delay="30">COMEM AS MUDAS NOVAS</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="s10" data-anim="type" data-delay="6" data-dur="8">NOV 2015</b></div>
  <div class="art" style="left:240px;top:250px" data-in="ciclones" data-anim="rise">${ciclone(600)}</div>
  <div class="note center" style="top:610px" data-in="chapala" data-anim="rise">CHAPALA E MEGH</div>
  <div class="note center sm" style="top:730px" data-in="chapala" data-anim="rise" data-delay="40">UMA SEMANA DE DIFERENÇA</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:260px;top:80px" data-in="s11" data-anim="rise" data-delay="10">${arvore(560, true)}</div>
  <div class="note center" style="top:570px" data-in="s11" data-anim="rise" data-delay="40">PLANALTO DE DIKSUM</div>
  <div class="stamp" style="left:190px;top:690px;font-size:76px" data-in="milhares" data-anim="stamp" data-r="-2">MILHARES CAÍRAM</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UMA ÁRVORE QUE</span><span class="red">SANGRA VERMELHO</span></div>
  <div class="art" style="left:330px;top:330px" data-in="s12" data-anim="rise" data-delay="10">${arvore(420, false, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["cinnabari", "trezentas", "guarda", "vulneravel", "chapala"];
export const hits = ["socotra", "unesco"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
