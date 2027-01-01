// Caso 080: Hercule Florence e a palavra "photographie" (Vila de São Carlos, hoje Campinas, 1833-1834).
// Batidas = Moments de productions/080-hercule-florence. Palco 1080 x 960. Desenhos são ilustração própria, sem retratos.

const caderno = (w = 600, palavra = "photographie") => `<svg viewBox="0 0 600 330" width="${w}" height="${w * 0.55}">
  <rect width="600" height="330" rx="14" fill="#efe4c8"/>
  ${[70, 120, 170, 220, 270].map((y) => `<line x1="30" y1="${y}" x2="570" y2="${y}" stroke="#b9c7d6" stroke-width="3"/>`).join("")}
  <line x1="80" y1="20" x2="80" y2="310" stroke="#c0504a" stroke-width="3"/>
  <path d="M100 58 q20 -14 40 0 t40 0 t40 0 M260 58 q16 -12 32 0 t32 0 M110 260 q20 -14 40 0 t40 0 t40 0 t40 0 M330 260 q16 -12 32 0 t32 0 t32 0" stroke="#5a4a36" stroke-width="4" fill="none"/>
  <text x="330" y="180" text-anchor="middle" font-family="Georgia,serif" font-style="italic" font-size="70" fill="#2a2018">${palavra}</text>
</svg>`;

const esboco = (w = 560) => `<svg viewBox="0 0 560 336" width="${w}" height="${w * 0.6}">
  <rect width="560" height="336" rx="10" fill="#e9dcbc" stroke="#8c7654" stroke-width="8"/>
  <path d="M20 220 Q140 190 280 214 T540 206 V316 H20 Z" fill="#c9b48a"/>
  <path d="M20 240 Q160 220 300 236 T540 230" stroke="#8a7452" stroke-width="4" fill="none"/>
  <path d="M60 200 Q110 110 170 190 M150 190 Q220 90 300 196 M360 200 Q420 120 500 198" stroke="#6b5638" stroke-width="5" fill="none"/>
  <path d="M220 250 H340 L320 272 H240 Z" fill="#6b5638"/><line x1="280" y1="250" x2="280" y2="200" stroke="#6b5638" stroke-width="5"/>
</svg>`;

const vila = (w = 560) => `<svg viewBox="0 0 560 280" width="${w}" height="${w * 0.5}">
  <rect width="560" height="280" rx="16" fill="#9bb6c6"/><rect y="220" width="560" height="60" fill="#8a7452"/>
  ${[[60, 150], [170, 140], [300, 130], [420, 150]].map(([x, y]) => `<g><rect x="${x}" y="${y}" width="100" height="${220 - y}" fill="#efe4c8" stroke="#8c7654" stroke-width="4"/><path d="M${x - 10} ${y} L${x + 50} ${y - 40} L${x + 110} ${y} Z" fill="#b5553a"/><rect x="${x + 38}" y="${y + 30}" width="24" height="${190 - y}" fill="#6b4a2a"/></g>`).join("")}
  <rect x="246" y="60" width="40" height="70" fill="#efe4c8" stroke="#8c7654" stroke-width="4"/><path d="M240 60 L266 26 L292 60 Z" fill="#b5553a"/>
</svg>`;

const camara = (w = 600) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <rect width="600" height="360" rx="16" fill="#2c3a44"/>
  <circle cx="90" cy="90" r="46" fill="#f2c14e"/>
  ${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="${90 + 56 * Math.cos(i * Math.PI / 4)}" y1="${90 + 56 * Math.sin(i * Math.PI / 4)}" x2="${90 + 74 * Math.cos(i * Math.PI / 4)}" y2="${90 + 74 * Math.sin(i * Math.PI / 4)}" stroke="#f2c14e" stroke-width="8" stroke-linecap="round"/>`).join("")}
  <path d="M130 130 L300 196 M130 170 L300 204" stroke="#f2c14e" stroke-width="4" stroke-dasharray="10 8"/>
  <rect x="300" y="110" width="250" height="180" rx="8" fill="#6b4a2a" stroke="#3b2a18" stroke-width="6"/>
  <circle cx="300" cy="200" r="12" fill="#111"/>
  <rect x="500" y="130" width="34" height="140" fill="#efe4c8"/>
  <path d="M506 240 l10 -40 l10 40 Z" fill="#35602a" transform="rotate(180 516 220)"/>
</svg>`;

const pilha = (w = 500) => `<svg viewBox="0 0 500 300" width="${w}" height="${w * 0.6}">
  ${[0, 1, 2, 3].map((i) => `<g transform="translate(${70 + (i % 2) * 14} ${200 - i * 52}) rotate(${i % 2 ? 2 : -2})"><rect width="340" height="52" rx="6" fill="${["#6b4a2a", "#8c5a3a", "#5a4a36", "#7a3e2e"][i]}"/><rect x="8" y="8" width="324" height="36" rx="4" fill="#efe4c8"/><line x1="40" y1="26" x2="300" y2="26" stroke="#8c7654" stroke-width="3"/></g>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s01" data-anim="type" data-delay="6" data-dur="8">1834</b></div>
  <div class="note center" style="top:240px" data-in="sp" data-anim="rise">INTERIOR DE SÃO PAULO</div>
  <div class="art" style="left:240px;top:350px" data-in="photographie" data-anim="rise">${caderno(600)}</div>
  <div class="note center sm" style="top:730px" data-in="photographie" data-anim="rise" data-delay="40">UMA PALAVRA NUM CADERNO</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="florence" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="florence" data-anim="type" data-delay="6" data-dur="10">HERCULE FLORENCE</em></div>
    <div class="row big"><span>CIDADE</span><em data-in="nice" data-anim="type" data-dur="8">NICE, FRANÇA</em></div>
    <div class="row big"><span>NASCEU</span><em class="red" data-in="nice" data-anim="type" data-delay="30" data-dur="6">1804</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">EXPEDIÇÃO <b data-in="s03" data-anim="type" data-delay="20" data-dur="10">1825 A 1829</b></div>
  <div class="art" style="left:260px;top:240px" data-in="desenhista" data-anim="rise">${esboco(560)}</div>
  <div class="stamp" style="left:220px;top:630px;font-size:100px" data-in="langsdorff" data-anim="stamp" data-r="-3">LANGSDORFF</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:150px" data-in="vila" data-anim="rise">VILA DE SÃO CARLOS</div>
  <div class="art" style="left:260px;top:280px" data-in="vila" data-anim="rise" data-delay="20">${vila(560)}</div>
  <div class="stamp" style="left:170px;top:620px;font-size:84px" data-in="campinas" data-anim="stamp" data-r="-2">HOJE, CAMPINAS</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">DESDE <b data-in="s05" data-anim="type" data-delay="20" data-dur="8">1833</b></div>
  <div class="art" style="left:240px;top:240px" data-in="camara" data-anim="rise">${camara(600)}</div>
  <div class="note center" style="top:660px" data-in="camara" data-anim="rise" data-delay="30">CÂMARA ESCURA</div>
  <div class="note center sm" style="top:780px" data-in="luz" data-anim="rise">PRODUTOS QUE REAGEM À LUZ</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:120px" data-in="s06" data-anim="rise" data-delay="10">FIXAR IMAGENS COM A LUZ</div>
  <div class="art" style="left:240px;top:250px" data-in="s06" data-anim="rise" data-delay="50">${caderno(600)}</div>
  <div class="stamp" style="left:200px;top:640px;font-size:110px" data-in="palavra" data-anim="stamp" data-r="-3">FOTOGRAFIA</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:150px" data-in="s07" data-anim="rise" data-delay="10">NÃO CHEGOU À EUROPA</div>
  <div class="bignum" style="top:300px" data-in="sozinho" data-anim="type" data-dur="8">SOZINHO</div>
  <div class="note center sm" style="top:570px" data-in="sozinho" data-anim="rise" data-delay="40">LONGE DOS GRANDES CENTROS</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">PARIS <b data-in="s08" data-anim="type" data-delay="20" data-dur="8">1839</b></div>
  <div class="paper form" style="left:140px;top:250px;width:800px" data-in="daguerre" data-anim="drop" data-r="1">
    <div class="form-title">O ANÚNCIO</div>
    <div class="row big"><span>QUEM</span><em data-in="daguerre" data-anim="type" data-delay="6" data-dur="8">DAGUERRE</em></div>
    <div class="row big"><span>INVENÇÃO</span><em class="red" data-in="daguerreotipo" data-anim="type" data-dur="8">DAGUERREÓTIPO</em></div>
  </div>
  <div class="note center sm" style="top:700px" data-in="daguerreotipo" data-anim="rise" data-delay="60">O ANO QUE FOI PARA OS LIVROS</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">CAMPINAS <b data-in="morte" data-anim="type" data-dur="8">1879</b></div>
  <div class="art" style="left:290px;top:250px" data-in="morte" data-anim="rise" data-delay="40">${pilha(500)}</div>
  <div class="note center" style="top:600px" data-in="morte" data-anim="rise" data-delay="60">OS CADERNOS FICARAM NA FAMÍLIA</div>
  <div class="note center sm" style="top:720px" data-in="morte" data-anim="rise" data-delay="110">UM BISNETO GUARDAVA TUDO</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="20" data-dur="8">1972</b></div>
  <div class="paper form" style="left:140px;top:260px;width:800px" data-in="kossoy" data-anim="drop" data-r="-1">
    <div class="form-title">A PESQUISA</div>
    <div class="row big"><span>QUEM</span><em data-in="kossoy" data-anim="type" data-delay="6" data-dur="8">BORIS KOSSOY</em></div>
    <div class="row big"><span>ESTUDOU</span><em class="red" data-in="kossoy" data-anim="type" data-delay="40" data-dur="8">AS ANOTAÇÕES</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="20" data-dur="8">1976</b></div>
  <div class="note center" style="top:240px" data-in="rochester" data-anim="rise">ROCHESTER, ESTADOS UNIDOS</div>
  <div class="art" style="left:320px;top:360px" data-in="rochester" data-anim="rise" data-delay="30">${camara(440)}</div>
  <div class="stamp" style="left:220px;top:650px;font-size:110px" data-in="confirmou" data-anim="stamp" data-r="-4">CONFIRMADO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A FOTOGRAFIA TAMBÉM</span><span class="red">NASCEU EM CAMPINAS</span></div>
  <div class="art" style="left:310px;top:350px" data-in="s12" data-anim="rise" data-delay="10">${caderno(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["florence", "langsdorff", "camara", "daguerreotipo", "kossoy"];
export const hits = ["photographie", "confirmou"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
