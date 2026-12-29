// Caso 070: Catacumbas de Paris (Franca). Batidas = Moments de productions/070-catacumbas-de-paris.
// Palco 1080 x 960. Desenhos são ilustração própria.

const cranio = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#1d1a14"/>
  <path d="M150 50 C80 50 60 110 70 160 C75 185 95 190 100 205 L100 240 L200 240 L200 205 C205 190 225 185 230 160 C240 110 220 50 150 50 Z" fill="#e8dfc8"/>
  <ellipse cx="118" cy="150" rx="24" ry="28" fill="#1d1a14"/><ellipse cx="182" cy="150" rx="24" ry="28" fill="#1d1a14"/>
  <path d="M150 175 L138 200 L162 200 Z" fill="#1d1a14"/>
  <g stroke="#1d1a14" stroke-width="5"><path d="M122 215 L122 240 M138 215 L138 240 M154 215 L154 240 M170 215 L170 240 M186 215 L186 240"/></g>
</svg>`;

const parede = (w = 600) => {
  let g = "";
  for (let r = 0; r < 4; r++) for (let c = 0; c < 7; c++) {
    const x = 50 + c * 80 + (r % 2) * 40, y = 70 + r * 80;
    if (r % 2 === 0) g += `<g><circle cx="${x}" cy="${y}" r="30" fill="#e8dfc8"/><circle cx="${x - 10}" cy="${y}" r="7" fill="#2a2418"/><circle cx="${x + 10}" cy="${y}" r="7" fill="#2a2418"/></g>`;
    else g += `<rect x="${x - 38}" y="${y - 10}" width="76" height="20" rx="10" fill="#d4c7a6"/>`;
  }
  return `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}"><rect width="600" height="400" rx="18" fill="#2a2418"/>${g}</svg>`;
};

const tunel = (w = 600) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#3a3326"/>
  <path d="M120 400 L120 170 Q300 20 480 170 L480 400 Z" fill="#1a1610"/>
  <path d="M220 400 L220 230 Q300 150 380 230 L380 400 Z" fill="#0b0906"/>
  <path d="M120 400 L220 330 M480 400 L380 330" stroke="#5a4f3a" stroke-width="6"/>
  <circle cx="300" cy="120" r="10" fill="#f2c230"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PROFUNDIDADE <b data-in="vinte" data-anim="type" data-dur="6">20 METROS</b></div>
  <div class="art" style="left:240px;top:230px" data-in="paris" data-anim="rise">${parede(600)}</div>
  <div class="note center" style="top:690px" data-in="seis" data-anim="rise">+ DE 6 MILHÕES DE PESSOAS</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="catacumbas" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="catacumbas" data-anim="type" data-delay="6" data-dur="8">CATACUMBAS</em></div>
    <div class="row big"><span>CIDADE</span><em data-in="catacumbas" data-anim="type" data-delay="30" data-dur="5">PARIS</em></div>
    <div class="row big"><span>ANTES</span><em class="red" data-in="pedreiras" data-anim="type" data-dur="6">PEDREIRAS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="bignum" style="top:120px" data-in="trezentos" data-anim="type" data-dur="8">300 KM</div>
  <div class="note center" style="top:320px" data-in="trezentos" data-anim="rise" data-delay="25">DE TÚNEIS</div>
  <div class="art" style="left:300px;top:440px" data-in="s03" data-anim="rise" data-delay="90">${tunel(480)}</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s04" data-anim="type" data-delay="10" data-dur="6">1774</b></div>
  <div class="note center" style="top:250px" data-in="enfer" data-anim="rise">RUE D'ENFER = RUA DO INFERNO</div>
  <div class="stamp" style="left:260px;top:440px;font-size:110px" data-in="desabou" data-anim="stamp" data-r="-4">DESABOU</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:180px" data-in="cemiterios" data-anim="rise">CEMITÉRIOS LOTADOS</div>
  <div class="paper form" style="left:140px;top:330px;width:800px" data-in="inocentes" data-anim="drop" data-r="1">
    <div class="form-title">O MAIOR DELES</div>
    <div class="row big"><span>NOME</span><em data-in="inocentes" data-anim="type" data-delay="6" data-dur="6">INOCENTES</em></div>
    <div class="row big"><span>QUEIXA</span><em class="red" data-in="inocentes" data-anim="type" data-delay="40" data-dur="5">O CHEIRO</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="abril" data-anim="type" data-dur="8">ABRIL DE 1786</b></div>
  <div class="art" style="left:390px;top:220px" data-in="s06" data-anim="pop" data-delay="40">${cranio(300)}</div>
  <div class="stamp" style="left:250px;top:580px;font-size:96px" data-in="ossuario" data-anim="stamp" data-r="-3">OSSUÁRIO</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:300px;top:180px;font-size:110px" data-in="noite" data-anim="stamp" data-r="-3">À NOITE</div>
  <div class="note center" style="top:430px" data-in="noite" data-anim="rise" data-delay="30">EM CARROÇAS</div>
  <div class="note center" style="top:560px" data-in="s07" data-anim="rise" data-delay="110">A MAIOR PARTE ATÉ 1814</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">INSPETOR <b data-in="thury" data-anim="type" data-dur="10">HÉRICART DE THURY</b></div>
  <div class="art" style="left:240px;top:230px" data-in="paredes" data-anim="rise">${parede(600)}</div>
  <div class="note center" style="top:690px" data-in="paredes" data-anim="rise" data-delay="30">PAREDES DE OSSOS</div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:170px;width:800px" data-in="placa" data-anim="drop" data-r="-1">
    <div class="form-title">A PLACA NA ENTRADA</div>
    <div class="row big"><em data-in="placa" data-anim="type" data-delay="6" data-dur="16">ARRÊTE! C'EST ICI L'EMPIRE DE LA MORT</em></div>
  </div>
  <div class="note center" style="top:560px" data-in="placa" data-anim="rise" data-delay="45">PARE! AQUI É O IMPÉRIO DA MORTE</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="10" data-dur="6">1793</b></div>
  <div class="paper form" style="left:140px;top:220px;width:800px" data-in="aspairt" data-anim="drop" data-r="1">
    <div class="form-title">PERDIDO NOS TÚNEIS</div>
    <div class="row big"><span>NOME</span><em data-in="aspairt" data-anim="type" data-delay="6" data-dur="10">PHILIBERT ASPAIRT</em></div>
    <div class="row big"><span>ACHADO</span><em class="red" data-in="tumulo" data-anim="type" data-delay="40" data-dur="8">11 ANOS DEPOIS</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="bignum" style="top:130px" data-in="s11" data-anim="type" data-delay="20" data-dur="8">1,5 KM</div>
  <div class="note center" style="top:330px" data-in="s11" data-anim="rise" data-delay="50">ABERTO AO PÚBLICO</div>
  <div class="stamp" style="left:250px;top:480px;font-size:110px" data-in="proibido" data-anim="stamp" data-r="-4">PROIBIDO</div>
  <div class="note center" style="top:690px" data-in="proibido" data-anim="rise" data-delay="20">O RESTO, DESDE 1955</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>6 MILHÕES</span><span class="red">DEBAIXO DE PARIS</span></div>
  <div class="art" style="left:390px;top:350px" data-in="passeio" data-anim="rise">${cranio(300)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["catacumbas", "enfer", "ossuario", "thury", "aspairt"];
export const hits = ["desabou", "proibido"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
