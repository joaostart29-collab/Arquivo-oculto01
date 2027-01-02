// Caso 082: o Grande Buraco Azul (Lighthouse Reef, Belize).
// Batidas = Moments de productions/082-grande-buraco-azul. Palco 1080 x 960. Desenhos são ilustração própria.

let n = 0;
const buraco = (w = 560) => {
  const id = `ba${n++}`;
  return `<svg viewBox="0 0 560 560" width="${w}" height="${w}">
  <defs><radialGradient id="${id}" cx="50%" cy="50%" r="50%">
    <stop offset="0" stop-color="#0a1f4a"/><stop offset=".78" stop-color="#123a78"/><stop offset="1" stop-color="#1f6fa8"/></radialGradient></defs>
  <rect width="560" height="560" rx="20" fill="#1c7fa6"/>
  <circle cx="280" cy="280" r="236" fill="#5fd0d6"/>
  <circle cx="280" cy="280" r="214" fill="#9be3dc"/>
  <circle cx="280" cy="280" r="196" fill="url(#${id})"/>
  <path d="M84 250 q20 -30 40 -8 M450 210 q18 -26 34 2 M130 420 q24 -14 40 8" stroke="#e9f6ee" stroke-width="6" fill="none" opacity=".7"/>
</svg>`;
};

// corte lateral: mar raso, buraco fundo; fase 0 = caverna seca, 1 = teto caído, 2 = mar alto
const corte = (w = 720, fase = 2, tortas = false) => `<svg viewBox="0 0 720 460" width="${w}" height="${w * 460 / 720}">
  <rect width="720" height="460" rx="18" fill="${fase === 2 ? "#1c5f8a" : "#cfe3ea"}"/>
  <path d="M0 150 H250 ${fase === 0 ? "Q360 150 470 150" : "L270 160 L290 420 H430 L450 160 L470 150"} H720 V460 H0 Z" fill="#c9b88f"/>
  ${fase === 0 ? `<path d="M270 190 Q360 170 450 190 L430 420 H290 Z" fill="#2a2420"/>
    ${[300, 330, 360, 390, 420].map((x) => `<path d="M${x} ${186 - Math.abs(x - 360) / 6} l8 44 l8 -44 Z" fill="#d9c9a4"/>`).join("")}` : ""}
  ${fase === 1 ? `<path d="M300 380 l30 -30 l40 24 l30 -20 l20 36 Z" fill="#8f7d5a"/>` : ""}
  ${fase === 2 ? `<path d="M270 160 L290 420 H430 L450 160 Z" fill="#0a1f4a"/>
    <rect x="291" y="300" width="138" height="120" fill="#06122c"/>
    ${[320, 380].map((x) => `<path d="M${x} 210 l8 44 l8 -44 Z" fill="#d9c9a4" ${tortas ? `transform="rotate(14 ${x + 8} 210)"` : ""}/>`).join("")}` : ""}
  <path d="M0 150 H720" stroke="${fase === 2 ? "#9be3dc" : "#7a6a4a"}" stroke-width="4" stroke-dasharray="${fase === 2 ? "0" : "12 10"}"/>
  <text x="24" y="${fase === 2 ? 60 : 130}" font-family="Arial Black,Arial" font-size="28" fill="${fase === 2 ? "#ece2ca" : "#3b2f1c"}">${fase === 2 ? "NÍVEL DO MAR HOJE" : "TERRA FIRME"}</text>
</svg>`;

const estalactites = (w = 620, tortas = false) => `<svg viewBox="0 0 620 360" width="${w}" height="${w * 360 / 620}">
  <rect width="620" height="360" rx="18" fill="#0f2f55"/>
  <path d="M0 0 H620 V70 Q310 110 0 70 Z" fill="#8f7d5a"/>
  ${[90, 190, 300, 410, 520].map((x, i) => `<path d="M${x - 22} 80 L${x} ${220 + (i % 2) * 50} L${x + 22} 80 Z" fill="#d9c9a4" ${tortas ? `transform="rotate(${[12, 18, 10, 20, 14][i]} ${x} 80)"` : ""}/>`).join("")}
  ${[60, 240, 470].map((x) => `<circle cx="${x}" cy="${300 - (x % 3) * 10}" r="8" fill="#9be3dc" opacity=".6"/>`).join("")}
</svg>`;

const cilindro = (w = 260, marcas = false) => `<svg viewBox="0 0 260 620" width="${w}" height="${w * 620 / 260}">
  <rect x="50" y="10" width="160" height="600" rx="24" fill="#6b5a44" stroke="#ece2ca" stroke-width="5"/>
  ${Array.from({ length: 34 }, (_, i) => `<rect x="52" y="${22 + i * 17}" width="156" height="${marcas && i % 3 === 0 ? 7 : 3}" fill="${marcas && i % 3 === 0 ? "#e8d28a" : "#4d3f2e"}"/>`).join("")}
  <text x="130" y="600" text-anchor="middle" font-family="Arial Black,Arial" font-size="26" fill="#ece2ca">30 M</text>
</svg>`;

const barras = (w = 760) => `<svg viewBox="0 0 760 330" width="${w}" height="${w * 330 / 760}">
  <text x="0" y="40" font-family="Arial Black,Arial" font-size="32" fill="#ece2ca">MÉDIA ANTIGA: 4 A 16 POR SÉCULO</text>
  <rect x="0" y="62" width="${Math.round(740 * 16 / 100 * 1.25)}" height="60" rx="8" fill="#cfc6b0"/>
  <text x="0" y="210" font-family="Arial Black,Arial" font-size="32" fill="#ece2ca">ÚLTIMOS 20 ANOS: 9</text>
  <rect x="0" y="232" width="${Math.round(740 * 45 / 100 * 1.25)}" height="60" rx="8" fill="#b3261e"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="art" style="left:330px;top:40px" data-in="s01" data-anim="pop" data-delay="6">${buraco(420)}</div>
  <div class="note center" style="top:520px" data-in="largura" data-anim="rise">~300 METROS DE LARGURA</div>
  <div class="bignum" style="top:630px" data-in="fundo" data-anim="type" data-dur="8">124 M</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="nome" data-anim="drop" data-r="-1">
    <div class="form-title">GRANDE BURACO AZUL</div>
    <div class="row big"><span>ATOL</span><em data-in="atol" data-anim="type" data-dur="8">LIGHTHOUSE REEF</em></div>
    <div class="row big"><span>PAÍS</span><em data-in="atol" data-anim="type" data-delay="40" data-dur="6">BELIZE</em></div>
    <div class="row big"><span>DA COSTA</span><em class="red" data-in="setenta" data-anim="type" data-dur="6">~70 KM</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:70px" data-in="s03" data-anim="rise" data-delay="10">ÚLTIMA ERA DO GELO</div>
  <div class="stamp" style="left:250px;top:190px;font-size:90px" data-in="baixo" data-anim="stamp" data-r="-3">MAR BAIXO</div>
  <div class="art" style="left:180px;top:380px" data-in="terra" data-anim="rise">${corte(720, 0)}</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:180px;top:60px" data-in="desabou" data-anim="drop" data-out="subiu">${corte(720, 1)}</div>
  <div class="art" style="left:180px;top:60px" data-in="subiu" data-anim="fade">${corte(720, 2)}</div>
  <div class="note center" style="top:600px" data-in="desabou" data-anim="rise" data-delay="10">O TETO CAIU</div>
  <div class="note center" style="top:720px" data-in="subiu" data-anim="rise" data-delay="10">O MAR SUBIU E ENCHEU</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s05" data-anim="type" data-delay="20" data-dur="8">1971</b></div>
  <div class="note center" style="top:260px" data-in="cousteau" data-anim="rise">JACQUES COUSTEAU</div>
  <div class="stamp" style="left:270px;top:420px;font-size:130px" data-in="calypso" data-anim="stamp" data-r="-3">CALYPSO</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:230px;top:60px" data-in="estalac" data-anim="rise">${estalactites(620)}</div>
  <div class="note center" style="top:520px" data-in="estalac" data-anim="rise" data-delay="30">ESTALACTITES DEBAIXO D'ÁGUA</div>
  <div class="stamp" style="left:190px;top:650px;font-size:60px" data-in="fora" data-anim="stamp" data-r="-3">SÓ SE FORMAM NO SECO</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:260px;top:120px;font-size:120px" data-in="seca" data-anim="stamp" data-r="-3">JÁ FOI SECA</div>
  <div class="note center sm" style="top:400px" data-in="s07" data-anim="rise" data-delay="80">A PEDRA MAIS ANTIGA</div>
  <div class="bignum" style="top:500px" data-in="anos" data-anim="type" data-dur="10">153 MIL ANOS</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:230px;top:60px" data-in="tortas" data-anim="rise">${estalactites(620, true)}</div>
  <div class="note center" style="top:520px" data-in="tortas" data-anim="rise" data-delay="20">ESTALACTITES TORTAS</div>
  <div class="note center sm" style="top:650px" data-in="mexeu" data-anim="rise">SINAL DE QUE O TERRENO SE MEXEU</div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="noventa" data-anim="drop" data-r="1">
    <div class="form-title">A PARTIR DE ~90 METROS</div>
    <div class="row big"><span>CAMADA</span><em data-in="gas" data-anim="type" data-dur="8">GÁS SULFÍDRICO</em></div>
    <div class="row big"><span>OXIGÊNIO</span><em class="red" data-in="vida" data-anim="type" data-dur="6">NENHUM</em></div>
    <div class="row big"><span>VIDA</span><em class="red" data-in="vida" data-anim="type" data-delay="14" data-dur="6">NENHUMA</em></div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ESTUDO <b data-in="s10" data-anim="type" data-delay="20" data-dur="8">2025</b></div>
  <div class="note center sm" style="top:200px" data-in="frankfurt" data-anim="rise">UNIVERSIDADE DE FRANKFURT</div>
  <div class="art" style="left:410px;top:300px" data-in="lama" data-anim="drop">${cilindro(190)}</div>
</section>

<section class="sc" id="s11">
  <div class="note center sm" style="top:60px" data-in="camada" data-anim="rise" data-delay="30">CADA CAMADA = UMA TEMPESTADE</div>
  <div class="art" style="left:180px;top:180px" data-in="camada" data-anim="rise">${cilindro(210, true)}</div>
  <div class="bignum" style="top:420px;left:380px" data-in="tempest" data-anim="type" data-dur="8">574</div>
  <div class="note sm" style="left:520px;top:640px;width:480px" data-in="tempest" data-anim="rise" data-delay="40">EM 5.700 ANOS</div>
</section>

<section class="sc" id="s12">
  <div class="art" style="left:160px;top:60px" data-in="s12" data-anim="rise" data-delay="10">${barras(760)}</div>
  <div class="stamp" style="left:250px;top:430px;font-size:86px" data-in="nove" data-anim="stamp" data-r="-3">9 EM 20 ANOS</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["fundo", "estalac", "anos", "tortas", "tempest"];
export const hits = ["calypso", "nove"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
