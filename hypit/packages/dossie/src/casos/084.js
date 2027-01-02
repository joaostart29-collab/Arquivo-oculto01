// Caso 084: a caverna de Lascaux (Montignac, França, 1940).
// Batidas = Moments de productions/084-lascaux. Palco 1080 x 960.
// Desenhos são ilustração própria, no estilo de pintura rupestre; não reproduzem as figuras reais da caverna.

const parede = (w = 720, algas = false) => `<svg viewBox="0 0 720 420" width="${w}" height="${w * 420 / 720}">
  <rect width="720" height="420" rx="18" fill="#d9c29a"/>
  <path d="M0 60 Q180 30 360 70 T720 50 V0 H0 Z M0 380 Q200 350 380 390 T720 370 V420 H0 Z" fill="#b89c6e"/>
  <g fill="#3b2418">
    <path d="M90 230 q30 -50 110 -40 q40 -30 70 -10 l10 20 q-20 10 -30 4 q-10 40 -40 50 l6 60 h-12 l-10 -50 q-40 6 -70 -4 l-10 54 h-12 l4 -60 q-20 -10 -16 -24 Z"/>
    <path d="M260 180 l-14 -30 M274 178 l-4 -32" stroke="#3b2418" stroke-width="6"/>
  </g>
  <g fill="#8a2a12">
    <path d="M400 210 q60 -60 180 -40 q30 -10 50 10 q-10 20 -30 20 q-10 50 -60 60 l4 56 h-12 l-10 -50 q-50 6 -90 -10 l-12 56 h-12 l4 -62 q-20 -12 -12 -40 Z"/>
    <path d="M606 178 q20 -40 50 -40 M596 172 q0 -36 24 -50" stroke="#8a2a12" stroke-width="8" fill="none"/>
  </g>
  <g fill="#3b2418" opacity=".85">${[60, 330, 650].map((x) => `<path d="M${x} 110 q20 -30 50 -20 q10 10 0 20 l-4 20 h-6 l-2 -16 q-20 4 -34 -4 l-4 20 h-6 Z"/>`).join("")}</g>
  ${algas ? [[120, 150], [220, 280], [470, 130], [560, 300], [330, 240], [650, 220], [60, 320]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="${22 + (i % 3) * 10}" fill="#3f7a2a" opacity=".75"/>`).join("") : ""}
</svg>`;

const buraco = (w = 560, cachorro = false) => `<svg viewBox="0 0 560 380" width="${w}" height="${w * 380 / 560}">
  <rect width="560" height="380" rx="18" fill="#6f8f3a"/>
  <rect y="230" width="560" height="150" fill="#6b5030"/>
  <ellipse cx="280" cy="250" rx="90" ry="30" fill="#140d08"/>
  <g transform="translate(350 110) rotate(70)"><rect x="-14" y="-10" width="28" height="200" fill="#5a3e24"/></g>
  <path d="M370 224 q30 -40 70 -30 M380 236 q40 -10 80 14 M366 244 q20 20 60 34" stroke="#5a3e24" stroke-width="10" fill="none" stroke-linecap="round"/>
  ${cachorro ? `<g fill="#2a1a10"><ellipse cx="160" cy="200" rx="56" ry="26"/><circle cx="212" cy="180" r="20"/><path d="M222 170 l16 -14 l2 20 Z M112 196 l-30 -20"/><rect x="120" y="212" width="10" height="34"/><rect x="186" y="212" width="10" height="34"/></g>` : ""}
</svg>`;

const franca = (w = 520) => `<svg viewBox="0 0 520 500" width="${w}" height="${w * 500 / 520}">
  <rect width="520" height="500" rx="18" fill="#2f5f7a"/>
  <path d="M250 40 L380 90 L440 180 L400 300 L430 420 L300 460 L200 430 L110 450 L120 330 L70 230 L130 160 L170 80 Z" fill="#c8b58a" stroke="#efe2c0" stroke-width="5"/>
  <circle cx="200" cy="330" r="16" fill="#b3261e" stroke="#ece2ca" stroke-width="5"/>
  <text x="240" y="340" font-family="Arial Black,Arial" font-size="26" fill="#3b2f1c">MONTIGNAC</text>
</svg>`;

const nuvem = (w = 520) => `<svg viewBox="0 0 520 260" width="${w}" height="${w / 2}">
  <g fill="#cfc6b0" opacity=".9">${[[120, 150, 70], [210, 110, 90], [320, 130, 80], [410, 160, 60], [260, 180, 80]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <text x="260" y="170" text-anchor="middle" font-family="Arial Black,Arial" font-size="60" fill="#3b2f1c">CO₂</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s01" data-anim="type" data-delay="10" data-dur="8">1940</b></div>
  <div class="art" style="left:260px;top:250px" data-in="buraco" data-anim="rise">${buraco(560)}</div>
  <div class="bignum" style="top:680px;font-size:140px" data-in="dezessete" data-anim="type" data-dur="8">17 MIL ANOS</div>
</section>

<section class="sc" id="s02">
  <div class="art" style="left:330px;top:30px" data-in="lascaux" data-anim="drop" data-r="-1">${franca(420)}</div>
  <div class="paper form" style="left:190px;top:520px;width:700px" data-in="lascaux" data-anim="drop" data-delay="20" data-r="1">
    <div class="row big"><span>CAVERNA</span><em data-in="lascaux" data-anim="type" data-delay="30" data-dur="6">LASCAUX</em></div>
    <div class="row big"><span>PERTO DE</span><em class="red" data-in="montignac" data-anim="type" data-dur="6">MONTIGNAC</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="s03" data-anim="type" data-delay="10" data-dur="8">12/09/1940</b></div>
  <div class="note center" style="top:220px" data-in="marcel" data-anim="rise">MARCEL RAVIDAT</div>
  <div class="art" style="left:260px;top:340px" data-in="arvore" data-anim="rise">${buraco(560)}</div>
  <div class="note center sm" style="top:780px" data-in="arvore" data-anim="rise" data-delay="30">BURACO DE UMA ÁRVORE ARRANCADA</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:260px;top:80px" data-in="s04" data-anim="rise" data-delay="10">${buraco(560, true)}</div>
  <div class="stamp" style="left:330px;top:520px;font-size:130px" data-in="robot" data-anim="stamp" data-r="-3">ROBOT</div>
  <div class="note center sm" style="top:760px" data-in="robot" data-anim="rise" data-delay="50">NEM TODO RELATO CONFIRMA</div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="amigos" data-anim="drop" data-r="-1">
    <div class="form-title">OS QUATRO DESCOBRIDORES</div>
    <div class="row big"><em>MARCEL RAVIDAT</em></div>
    <div class="row big"><em data-in="amigos" data-anim="type" data-delay="20" data-dur="6">JACQUES MARSAL</em></div>
    <div class="row big"><em data-in="amigos" data-anim="type" data-delay="50" data-dur="6">GEORGES AGNEL</em></div>
    <div class="row big"><em data-in="simon" data-anim="type" data-dur="6">SIMON COENCAS</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:180px;top:40px" data-in="cavalos" data-anim="rise">${parede(720)}</div>
  <div class="note center" style="top:520px" data-in="seiscentas" data-anim="rise">~600 PINTURAS</div>
  <div class="note center" style="top:640px" data-in="seiscentas" data-anim="rise" data-delay="40">~1.500 GRAVURAS</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:190px;top:70px;font-size:76px" data-in="salao" data-anim="stamp" data-r="-2">SALÃO DOS TOUROS</div>
  <div class="art" style="left:240px;top:250px" data-in="salao" data-anim="rise" data-delay="20">${parede(600)}</div>
  <div class="tab" style="left:120px;top:660px">ABERTA AO PÚBLICO <b data-in="abriu" data-anim="type" data-dur="8">1948</b></div>
</section>

<section class="sc" id="s08">
  <div class="bignum" style="top:100px" data-in="visitas" data-anim="type" data-dur="8">1.800/DIA</div>
  <div class="note center sm" style="top:330px" data-in="visitas" data-anim="rise" data-delay="30">VISITANTES NO AUGE</div>
  <div class="art" style="left:280px;top:440px" data-in="ar" data-anim="rise">${nuvem(520)}</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="10" data-dur="8">1960</b></div>
  <div class="art" style="left:180px;top:250px" data-in="verde" data-anim="rise">${parede(720, true)}</div>
  <div class="stamp" style="left:250px;top:700px;font-size:90px" data-in="algas" data-anim="stamp" data-r="-3">DOENÇA VERDE</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ABRIL DE <b data-in="s10" data-anim="type" data-delay="20" data-dur="8">1963</b></div>
  <div class="note center" style="top:250px" data-in="malraux" data-anim="rise">MINISTRO ANDRÉ MALRAUX</div>
  <div class="stamp" style="left:300px;top:420px;font-size:150px" data-in="fechar" data-anim="stamp" data-r="-4">FECHADA</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="marsal" data-anim="drop" data-r="1">
    <div class="form-title">DEPOIS DO FECHAMENTO</div>
    <div class="row big"><span>GUARDIÃO</span><em data-in="marsal" data-anim="type" data-delay="20" data-dur="8">JACQUES MARSAL</em></div>
    <div class="row big"><span>CÓPIA</span><em class="red" data-in="copia" data-anim="type" data-dur="6">LASCAUX II</em></div>
    <div class="row big"><span>ABERTA EM</span><em data-in="copia" data-anim="type" data-delay="40" data-dur="6">1983</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>ORIGINAL FECHADA</span><span class="red">SÓ PESQUISADORES</span></div>
  <div class="art" style="left:300px;top:330px" data-in="s12" data-anim="rise" data-delay="10">${parede(480)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["dezessete", "arvore", "seiscentas", "visitas", "algas"];
export const hits = ["robot", "fechar"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
