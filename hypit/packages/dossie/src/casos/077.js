// Caso 077: Rio Tinto (Huelva, Espanha), o rio vermelho que serve de laboratório para Marte.
// Batidas = Moments de productions/077-rio-tinto. Palco 1080 x 960. Desenhos são ilustração própria.

const rio = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <defs><clipPath id="rt"><rect width="600" height="360" rx="18"/></clipPath></defs>
  <g clip-path="url(#rt)">
    <rect width="600" height="360" fill="#c58a3c"/>
    <path d="M0 0 H600 V90 Q450 60 300 110 Q150 150 0 100 Z" fill="#9a6a2e"/>
    <path d="M-20 300 Q140 210 300 240 Q470 270 620 170 L620 250 Q470 340 300 320 Q140 300 -20 380 Z" fill="#8e1c12"/>
    <path d="M40 300 Q170 240 300 262 M330 290 Q470 290 580 220" stroke="#c2402a" stroke-width="6" fill="none" opacity=".7"/>
    <path d="M0 360 L60 330 L140 360 Z M480 360 L560 320 L600 340 V360 Z" fill="#7b5524"/>
  </g>
</svg>`;

const limao = (w = 220) => `<svg viewBox="0 0 220 220" width="${w}" height="${w}">
  <circle cx="110" cy="110" r="96" fill="#f2d93b"/><circle cx="110" cy="110" r="78" fill="#fbf0a0"/>
  ${Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `<path d="M110 110 L${110 + 74 * Math.cos(a)} ${110 + 74 * Math.sin(a)}" stroke="#f2d93b" stroke-width="6"/>`; }).join("")}
</svg>`;

const mina = (w = 560) => `<svg viewBox="0 0 560 340" width="${w}" height="${w * 340 / 560}">
  <rect width="560" height="340" rx="18" fill="#5a3d24"/>
  <path d="M160 340 V160 Q280 60 400 160 V340 Z" fill="#140e09"/>
  <path d="M150 340 V156 M410 340 V156 M140 160 Q280 40 420 160" stroke="#a0763f" stroke-width="18" fill="none"/>
  <path d="M200 340 L230 250 M360 340 L330 250" stroke="#6b6157" stroke-width="8"/>
</svg>`;

const subsolo = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <defs><clipPath id="ss"><rect width="600" height="360" rx="18"/></clipPath></defs>
  <g clip-path="url(#ss)">
    <rect width="600" height="70" fill="#8e1c12"/><rect y="70" width="600" height="100" fill="#7a5a36"/>
    <rect y="170" width="600" height="190" fill="#4e3b2a"/>
    ${[[90, 230], [180, 280], [270, 220], [360, 300], [450, 240], [520, 310], [140, 330], [320, 250]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="16" ry="8" transform="rotate(${i * 37} ${x} ${y})" fill="#d9b541"/>`).join("")}
    ${[[60, 200], [230, 320], [410, 210], [560, 260]].map(([x, y]) => `<path d="M${x} ${y} l20 -14 l22 10 l-6 20 l-24 4 Z" fill="#b8a07a"/>`).join("")}
  </g>
</svg>`;

const rover = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <defs><clipPath id="mr"><rect width="600" height="360" rx="18"/></clipPath></defs>
  <g clip-path="url(#mr)">
    <rect width="600" height="360" fill="#e0a476"/><rect y="230" width="600" height="130" fill="#b5653a"/>
    <path d="M0 230 Q150 200 300 226 T600 214 V230 Z" fill="#c97a4a"/>
    <g transform="translate(300 200)">
      <rect x="-120" y="-40" width="240" height="20" fill="#2f3b4c"/><rect x="-70" y="-20" width="140" height="44" rx="6" fill="#d9d6cf"/>
      <rect x="-6" y="-110" width="12" height="70" fill="#9aa1aa"/><rect x="-26" y="-130" width="52" height="24" rx="5" fill="#d9d6cf"/>
      ${[-80, 0, 80].map((x) => `<circle cx="${x}" cy="44" r="22" fill="#2b2622" stroke="#8a8278" stroke-width="5"/>`).join("")}
      <path d="M-80 44 H80" stroke="#8a8278" stroke-width="6"/>
    </g>
  </g>
</svg>`;

const cristais = (w = 480) => `<svg viewBox="0 0 480 260" width="${w}" height="${w * 260 / 480}">
  ${[[80, 220, 60, 150], [160, 230, 50, 190], [240, 225, 70, 120], [330, 230, 55, 170], [400, 220, 45, 110]].map(([x, b, l, h]) => `<path d="M${x - l / 2} ${b} L${x - l / 2} ${b - h + 30} L${x} ${b - h} L${x + l / 2} ${b - h + 30} L${x + l / 2} ${b} Z" fill="#c9a23a" stroke="#f1d77a" stroke-width="4"/>`).join("")}
  <rect x="20" y="220" width="440" height="30" rx="10" fill="#6b4a2a"/>
</svg>`;

const sonda = (w = 420) => `<svg viewBox="0 0 420 360" width="${w}" height="${w * 360 / 420}">
  <path d="M130 300 L210 20 L290 300" stroke="#cfc6b6" stroke-width="12" fill="none"/>
  <path d="M155 210 H265 M175 130 H245" stroke="#cfc6b6" stroke-width="8"/>
  <rect x="200" y="40" width="20" height="300" fill="#8a8f96"/><path d="M196 340 L210 360 L224 340 Z" fill="#8a8f96"/>
  <rect x="60" y="300" width="300" height="20" rx="8" fill="#8e1c12"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="note center" style="top:80px" data-in="espanha" data-anim="rise">SUL DA ESPANHA</div>
  <div class="art" style="left:240px;top:200px" data-in="vermelho" data-anim="rise">${rio(600)}</div>
  <div class="note center" style="top:620px" data-in="limao" data-anim="rise">ÁCIDO COMO SUCO DE LIMÃO</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:130px;width:800px" data-in="tinto" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO RIO</div>
    <div class="row big"><span>NOME</span><em data-in="tinto" data-anim="type" data-delay="6" data-dur="8">RIO TINTO</em></div>
    <div class="row big"><span>LUGAR</span><em data-in="huelva" data-anim="type" data-dur="10">HUELVA · ANDALUZIA</em></div>
    <div class="row big"><span>EXTENSÃO</span><em class="red" data-in="km" data-anim="type" data-dur="8">CERCA DE 92 KM</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">PH MÉDIO <b data-in="s03" data-anim="type" data-delay="8" data-dur="6">2,3</b></div>
  <div class="stamp" style="left:330px;top:230px;font-size:120px" data-in="ferro" data-anim="stamp" data-r="-3">FERRO</div>
  <div class="note center" style="top:520px" data-in="dissolvido" data-anim="rise">DISSOLVIDO NA ÁGUA ÁCIDA</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:260px;top:90px" data-in="minas" data-anim="rise">${mina(560)}</div>
  <div class="note center" style="top:500px" data-in="minas" data-anim="rise" data-delay="30">MINAS COM MILHARES DE ANOS</div>
  <div class="note center" style="top:630px" data-in="romanos" data-anim="rise">ROMANOS: COBRE E PRATA</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s05" data-anim="type" data-delay="8" data-dur="6">1873</b></div>
  <div class="note center" style="top:240px" data-in="britanico" data-anim="rise">GRUPO BRITÂNICO COMPRA AS MINAS</div>
  <div class="stamp" style="left:90px;top:420px;font-size:92px" data-in="company" data-anim="stamp" data-r="-3">RIO TINTO COMPANY</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:200px" data-in="mineracao" data-anim="rise">A CULPA FICOU COM A MINERAÇÃO</div>
  <div class="stamp" style="left:150px;top:400px;font-size:100px" data-in="hipotese" data-anim="stamp" data-r="-3">OUTRA HIPÓTESE</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:240px;top:90px" data-in="embaixo" data-anim="rise">${subsolo(600)}</div>
  <div class="note center" style="top:520px" data-in="bacterias" data-anim="rise">BACTÉRIAS QUE VIVEM</div>
  <div class="note center" style="top:630px" data-in="bacterias" data-anim="rise" data-delay="30">DE FERRO E ENXOFRE</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s08" data-anim="type" data-delay="8" data-dur="6">2004</b></div>
  <div class="art" style="left:240px;top:220px" data-in="opportunity" data-anim="rise">${rover(600)}</div>
  <div class="stamp" style="left:260px;top:640px;font-size:100px" data-in="jarosita" data-anim="stamp" data-r="-3">JAROSITA</div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:300px;top:90px" data-in="rio" data-anim="rise">${cristais(480)}</div>
  <div class="note center" style="top:420px" data-in="rio" data-anim="rise" data-delay="30">TAMBÉM NO RIO TINTO</div>
  <div class="note center" style="top:560px" data-in="laboratorio" data-anim="rise">LABORATÓRIO PARA ESTUDAR MARTE</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANOS <b data-in="s10" data-anim="type" data-delay="8" data-dur="10">2003 A 2006</b></div>
  <div class="stamp" style="left:160px;top:240px;font-size:96px" data-in="marte" data-anim="stamp" data-r="-3">PROJETO MARTE</div>
  <div class="bignum" style="top:440px" data-in="metros" data-anim="type" data-dur="8">150 M</div>
  <div class="note center" style="top:660px" data-in="metros" data-anim="rise" data-delay="40">DE PERFURAÇÃO PERTO DA NASCENTE</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:330px;top:70px" data-in="sondas" data-anim="rise">${sonda(420)}</div>
  <div class="note center" style="top:500px" data-in="sondas" data-anim="rise" data-delay="30">VIDA DEBAIXO DO CHÃO</div>
  <div class="note center" style="top:630px" data-in="microbios" data-anim="rise">MICRÓBIOS NA ÁGUA ÁCIDA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UM RIO VERMELHO</span><span class="red">QUE AJUDA A ESTUDAR MARTE</span></div>
  <div class="art" style="left:290px;top:330px" data-in="planeta" data-anim="rise">${rio(500)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["tinto", "ferro", "romanos", "bacterias", "jarosita"];
export const hits = ["hipotese", "marte"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
