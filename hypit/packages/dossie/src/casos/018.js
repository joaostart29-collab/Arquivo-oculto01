// Caso 018: o manuscrito Voynich (Beinecke, Yale). Batidas = Moments de productions/018-manuscrito-voynich.
// Palco 1080 x 960. Desenhos e "escrita" são ilustração própria, não reprodução do manuscrito.

const squiggles = (lines = 8, w = 420) => Array.from({ length: lines }, (_, i) =>
  `<path d="M20 ${30 + i * 34} ${Array.from({ length: 9 }, (_, j) => `q ${12} ${-14 - ((i + j) % 3) * 4} ${24} 0 t ${18} 0`).join(" ")}" fill="none" stroke="#5a3a1a" stroke-width="3.5" stroke-linecap="round"/>`).join("");

const page = (w = 460) => `<svg viewBox="0 0 460 560" width="${w}" height="${w * 560 / 460}">
  <rect x="6" y="6" width="448" height="548" rx="8" fill="#e8d9b0" stroke="#8a6a3a" stroke-width="6"/>
  <g transform="translate(10,20)">${squiggles(5)}</g>
  <g transform="translate(150,210)">
    <path d="M80 300 V120" stroke="#4a7a3a" stroke-width="8"/>
    <ellipse cx="40" cy="170" rx="44" ry="18" fill="#6a9a4a" transform="rotate(-30 40 170)"/>
    <ellipse cx="124" cy="150" rx="44" ry="18" fill="#6a9a4a" transform="rotate(30 124 150)"/>
    <circle cx="80" cy="100" r="34" fill="#c86a8a"/>
    <path d="M80 300 q-30 20 -50 10 M80 300 q30 20 50 10" stroke="#7a5a3a" stroke-width="6" fill="none"/>
  </g>
</svg>`;

const plant = `<svg viewBox="0 0 200 260" width="180" height="234"><path d="M100 250 V80" stroke="#4a7a3a" stroke-width="8"/><ellipse cx="60" cy="150" rx="46" ry="18" fill="#6a9a4a" transform="rotate(-30 60 150)"/><ellipse cx="140" cy="120" rx="46" ry="18" fill="#6a9a4a" transform="rotate(30 140 120)"/><circle cx="100" cy="64" r="40" fill="#c86a8a"/><circle cx="100" cy="64" r="14" fill="#e0a83c"/></svg>`;
const stars = `<svg viewBox="0 0 220 220" width="200" height="200"><circle cx="110" cy="110" r="96" fill="none" stroke="#e0a83c" stroke-width="6"/><circle cx="110" cy="110" r="40" fill="none" stroke="#e0a83c" stroke-width="5"/>${Array.from({ length: 12 }, (_, i) => { const a = i * Math.PI / 6; return `<path d="M${110 + Math.cos(a) * 44} ${110 + Math.sin(a) * 44} L${110 + Math.cos(a) * 92} ${110 + Math.sin(a) * 92}" stroke="#e0a83c" stroke-width="3"/>`; }).join("")}</svg>`;
const baths = `<svg viewBox="0 0 220 200" width="200" height="182"><path d="M20 120 h70 v50 h-70 z M130 120 h70 v50 h-70 z" fill="#5a8ab8" stroke="#ece2ca" stroke-width="5"/><path d="M90 145 h40" stroke="#ece2ca" stroke-width="10"/><path d="M110 140 V60 h60 V20" fill="none" stroke="#ece2ca" stroke-width="10"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O LIVRO</span><span class="red">ILEGÍVEL</span></div>
  <div class="pg" style="left:310px;top:270px" data-in="seiscentos" data-anim="rise" data-r="-3">${page(420)}</div>
  <div class="tab" style="left:120px;top:810px">IDADE <b data-in="ler" data-anim="type" data-dur="12">~600 ANOS</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="voynich" data-anim="drop" data-r="-1">
    <div class="form-title">MANUSCRITO VOYNICH</div>
    <div class="row big"><span>PÁGINAS</span><em data-in="paginas" data-anim="type" data-dur="10">~240</em></div>
    <div class="row big"><span>ALFABETO</span><em class="red" data-in="paginas" data-anim="type" data-delay="20" data-dur="12">DESCONHECIDO</em></div>
  </div>
  <div class="note center" style="top:720px" data-in="paginas" data-anim="rise" data-delay="40">ILUSTRAÇÕES: RECRIAÇÃO, NÃO O ORIGINAL</div>
</section>

<section class="sc" id="s03">
  <div class="paper index" style="left:160px;top:60px" data-in="wilfrid" data-anim="drop" data-r="-2">
    <div class="avatar"><b>WV</b></div><div class="index-text"><div class="small-label">WILFRID VOYNICH</div><div class="tiny">LIVREIRO POLONÊS</div></div>
  </div>
  <div class="tab" style="left:120px;top:460px">COMPRA <b data-in="wilfrid" data-anim="type" data-delay="30" data-dur="12">1912</b></div>
</section>

<section class="sc" id="s04">
  <div class="trio" style="left:80px;top:120px">
    <div data-in="plantas" data-anim="pop">${plant}<span>PLANTAS</span></div>
    <div data-in="estrelas" data-anim="pop">${stars}<span>ESTRELAS</span></div>
    <div data-in="banheiras" data-anim="pop">${baths}<span>BANHEIRAS</span></div>
  </div>
  <div class="note center" style="top:640px" data-in="plantas" data-anim="rise" data-delay="20">PLANTAS NÃO IDENTIFICADAS</div>
</section>

<section class="sc" id="s05">
  <div class="paper index" style="left:160px;top:60px" data-in="bacon" data-anim="drop" data-r="-2">
    <div class="avatar"><b>RB</b></div><div class="index-text"><div class="small-label">ROGER BACON</div><div class="tiny">FRADE INGLÊS · SÉCULO XIII</div></div>
  </div>
  <div class="open-q" style="top:460px" data-in="bacon" data-anim="slideL" data-delay="20"><i></i><span>O AUTOR</span><b>?</b></div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:0px">ARIZONA <b data-in="arizona" data-anim="type" data-dur="12">2009</b></div>
  <div class="paper form" style="left:140px;top:240px" data-in="arizona" data-anim="drop" data-delay="10" data-r="1">
    <div class="form-title">DATAÇÃO POR CARBONO</div>
    <div class="row big"><span>AMOSTRAS</span><em data-in="pergaminho" data-anim="type" data-dur="8">4</em></div>
    <div class="row big"><span>MATERIAL</span><em>PERGAMINHO</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="paper form" style="left:140px;top:60px" data-in="entre" data-anim="drop" data-r="-1">
    <div class="form-title">RESULTADO</div>
    <div class="row big"><span>DE</span><em class="red">1404</em></div>
    <div class="row big"><span>ATÉ</span><em class="red">1438</em></div>
  </div>
  <div class="stamp" style="left:160px;top:560px;font-size:84px" data-in="s07" data-anim="stamp" data-delay="195" data-r="-6">BACON DESCARTADO</div>
</section>

<section class="sc" id="s08">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="couro" data-anim="slideL"><div class="form-title">DATADO</div><b>COURO</b><div class="tiny">PERGAMINHO</div></div>
    <div class="paper side" style="left:560px" data-in="couro" data-anim="slideR" data-delay="20"><div class="form-title">NÃO DATADO</div><b>TINTA</b><div class="tiny">SEM CARBONO</div></div>
  </div>
  <div class="note center" style="top:640px" data-in="bezerro" data-anim="rise">PELE DE BEZERRO, SEM USO ANTERIOR</div>
</section>

<section class="sc" id="s09">
  <div class="paper index" style="left:160px;top:40px" data-in="friedman" data-anim="drop" data-r="-2">
    <div class="avatar"><b>WF</b></div><div class="index-text"><div class="small-label">WILLIAM FRIEDMAN</div><div class="tiny">CRIPTÓGRAFO AMERICANO</div></div>
  </div>
  <div class="paper index" style="left:160px;top:300px" data-in="elizebeth" data-anim="drop" data-r="2">
    <div class="avatar"><b>EF</b></div><div class="index-text"><div class="small-label">ELIZEBETH FRIEDMAN</div><div class="tiny">CRIPTÓGRAFA</div></div>
  </div>
  <div class="stamp" style="left:220px;top:640px;font-size:88px" data-in="elizebeth" data-anim="stamp" data-delay="40" data-r="-6">NÃO DECIFRADO</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:0px">YALE · BEINECKE <b data-in="s10" data-anim="type" data-dur="12">1969</b></div>
  <div class="pg" style="left:330px;top:180px" data-in="yale" data-anim="rise" data-r="2">${page(380)}</div>
  <div class="note center" style="top:700px" data-in="online" data-anim="rise">PÁGINAS DISPONÍVEIS ONLINE</div>
</section>

<section class="sc" id="s11">
  <div class="chip" style="left:120px;top:0px"><span data-in="s11" data-anim="type" data-dur="12">TEORIAS</span></div>
  <div class="open-q" style="top:180px" data-in="lingua" data-anim="slideL"><i></i><span>LÍNGUA PERDIDA</span><b>?</b></div>
  <div class="open-q" style="top:350px" data-in="codigo" data-anim="slideL"><i></i><span>CÓDIGO</span><b>?</b></div>
  <div class="open-q" style="top:520px" data-in="farsa" data-anim="slideL"><i></i><span>FARSA</span><b>?</b></div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>NENHUMA</span><span class="red">TRADUÇÃO ACEITA</span></div>
  <div class="choice" style="left:110px;top:330px" data-in="segredo" data-anim="pop"><b>A</b><span>SEGREDO</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="trote" data-anim="pop"><b>B</b><span>TROTE ANTIGO</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["voynich", "plantas", "arizona", "entre", "friedman"];
export const hits = [];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:66px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.pg{position:absolute;filter:drop-shadow(0 18px 26px rgba(0,0,0,.6))}
.trio{width:920px;display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
.trio>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:360px;gap:20px}
.trio span{font-family:var(--display);font-size:46px;letter-spacing:3px;color:#ece2ca}
`;
