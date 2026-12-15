// Caso 029: raio globular e o espectro registrado na China (2012, publicado em 2014). Batidas = Moments de productions/029-raio-globular.
// Palco 1080 x 960. Desenhos são ilustração própria.

let nb = 0;
const ball = (w = 360, id = "bg029_" + (nb++)) => `<svg viewBox="0 0 360 360" width="${w}" height="${w}">
  <defs><radialGradient id="${id}" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fffbe0"/><stop offset=".45" stop-color="#f6d35a"/><stop offset="1" stop-color="#f6a23c" stop-opacity="0"/></radialGradient></defs>
  <circle cx="180" cy="180" r="170" fill="url(#${id})" data-pulse/>
</svg>`;

const room = (w = 760) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect x="0" y="0" width="760" height="420" rx="18" fill="#2a2420"/>
  <rect x="80" y="60" width="200" height="160" fill="#1a2430" stroke="#ece2ca" stroke-width="6"/>
  <path d="M180 60 V220 M80 140 H280" stroke="#ece2ca" stroke-width="5"/>
  <path d="M150 70 L130 120 L160 120 L140 170" stroke="#f6d35a" stroke-width="5" fill="none"/>
  <rect x="0" y="340" width="760" height="80" fill="#3a3028"/>
  <rect x="480" y="250" width="220" height="90" rx="10" fill="#5a3a2a"/>
</svg>`;

let ns = 0;
const spectrum = (w = 760, id = "sp029_" + (ns++)) => `<svg viewBox="0 0 760 300" width="${w}" height="${w * 300 / 760}">
  <defs><linearGradient id="${id}" x1="0" x2="1"><stop offset="0" stop-color="#6a3aa8"/><stop offset=".25" stop-color="#2c6ad8"/><stop offset=".45" stop-color="#2aa84a"/><stop offset=".65" stop-color="#f6d35a"/><stop offset=".85" stop-color="#e2562a"/><stop offset="1" stop-color="#a81a1a"/></linearGradient></defs>
  <rect x="0" y="0" width="760" height="300" rx="18" fill="#0e1418"/>
  <rect x="30" y="60" width="700" height="120" fill="url(#${id})" opacity=".35"/>
  ${[[120, "SI"], [300, "FE"], [520, "CA"]].map(([x, t]) => `<rect x="${x}" y="60" width="12" height="120" fill="#ece2ca"/><text x="${x - 10}" y="240" fill="#ece2ca" font-size="34" font-family="monospace">${t}</text>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UMA BOLA DE LUZ</span><span class="red">DENTRO DE CASA</span></div>
  <div class="art" style="left:160px;top:300px" data-in="s01" data-anim="fade" data-delay="6">${room(760)}</div>
  <div class="art" style="left:560px;top:380px" data-in="bola" data-anim="pop">${ball(200)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">RAIO GLOBULAR</div>
    <div class="row big"><span>FORMA</span><em data-in="raio" data-anim="type" data-delay="10" data-dur="8">ESFERA</em></div>
    <div class="row big"><span>TAMANHO</span><em data-in="laranja" data-anim="type" data-dur="10">LARANJA OU MAIS</em></div>
    <div class="row big"><span>DURAÇÃO</span><em class="red" data-in="segundos" data-anim="type" data-dur="8">SEGUNDOS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:360px;top:60px" data-in="s03" data-anim="pop" data-delay="6">${ball(360)}</div>
  <div class="stamp" style="left:220px;top:520px;font-size:100px" data-in="desconfiada" data-anim="stamp" data-r="-5">DÚVIDA</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:0px">JULHO DE <b data-in="s04" data-anim="type" data-delay="10" data-dur="8">2012</b></div>
  <div class="paper form" style="left:140px;top:220px" data-in="s04" data-anim="drop" data-delay="30" data-r="1">
    <div class="form-title">ONDE</div>
    <div class="row big"><span>PAÍS</span><em>CHINA</em></div>
    <div class="row big"><span>LOCAL</span><em data-in="qinghai" data-anim="type" data-dur="12">PLANALTO DE QINGHAI</em></div>
  </div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:360px;top:60px" data-in="apareceu" data-anim="pop">${ball(360)}</div>
  <div class="tab" style="left:120px;top:500px">DISTÂNCIA DAS CÂMERAS <b data-in="apareceu" data-anim="type" data-delay="30" data-dur="10">~900 M</b></div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:60px" data-in="s06" data-anim="rise" data-delay="10">FILMADO</div>
  <div class="art" style="left:160px;top:200px" data-in="espectro" data-anim="rise">${spectrum(760)}</div>
  <div class="stamp" style="left:160px;top:580px;font-size:84px" data-in="espectro" data-anim="stamp" data-delay="30" data-r="-4">1º ESPECTRO</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:160px;top:60px" data-in="s07" data-anim="fade">${spectrum(760)}</div>
  <div class="note center" style="top:440px" data-in="digital" data-anim="rise">IMPRESSÃO DIGITAL DA LUZ</div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:60px" data-in="s08" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">ELEMENTOS</div>
    <div class="row big"><span>SI</span><em data-in="silicio" data-anim="type" data-dur="8">SILÍCIO</em></div>
    <div class="row big"><span>FE</span><em data-in="silicio" data-anim="type" data-delay="20" data-dur="8">FERRO</em></div>
    <div class="row big"><span>CA</span><em data-in="silicio" data-anim="type" data-delay="40" data-dur="8">CÁLCIO</em></div>
  </div>
  <div class="stamp" style="left:200px;top:600px;font-size:100px" data-in="solo" data-anim="stamp" data-r="-5">DO SOLO</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:0px">PUBLICADO EM <b data-in="s09" data-anim="type" data-delay="10" data-dur="8">2014</b></div>
  <div class="paper news" style="left:150px;top:220px" data-in="review" data-anim="drop" data-r="1">
    <div class="form-title">PHYSICAL REVIEW LETTERS</div><b style="font-size:90px">CEN E COLEGAS</b>
  </div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:0px">IDEIA DE <b data-in="s10" data-anim="type" data-delay="10" data-dur="8">2000</b></div>
  <div class="paper index" style="left:160px;top:200px" data-in="abrahamson" data-anim="drop" data-r="-2">
    <div class="avatar"><b>JA</b></div><div class="index-text"><div class="small-label">ABRAHAMSON E DINNISS</div><div class="tiny">NOVA ZELÂNDIA</div></div>
  </div>
  <div class="note center" style="top:540px" data-in="atinge" data-anim="rise">RAIO NO CHÃO → SILÍCIO EM VAPOR</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:360px;top:40px" data-in="s11" data-anim="pop" data-delay="6">${ball(360)}</div>
  <div class="note center" style="top:440px" data-in="queima" data-anim="rise">O VAPOR QUEIMA NO AR</div>
  <div class="stamp" style="left:180px;top:580px;font-size:90px" data-in="duvida" data-anim="stamp" data-r="-4">AINDA HÁ DÚVIDA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>SEM EXPLICAÇÃO</span><span class="red">FECHADA</span></div>
  <div class="art" style="left:360px;top:300px" data-in="s12" data-anim="pop">${ball(360)}</div>
  <div class="cta" data-in="viu" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["raio", "qinghai", "espectro", "silicio", "abrahamson"];
export const hits = ["solo"];

export const css = `
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;

export const tick = (root, frame) => {
  for (const c of root.querySelectorAll("[data-pulse]")) {
    const s = 0.9 + 0.1 * Math.sin(frame * 0.35);
    c.setAttribute("r", (170 * s).toFixed(1));
  }
};
