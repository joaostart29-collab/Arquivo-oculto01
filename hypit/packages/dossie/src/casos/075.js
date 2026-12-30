// Caso 075: Gruta de Maquiné e Peter Lund (Cordisburgo, MG). Batidas = Moments de productions/075-gruta-de-maquine.
// Palco 1080 x 960. Desenhos são ilustração própria.

const gruta = (w = 600, luz = false) => `<svg viewBox="0 0 600 380" width="${w}" height="${w * 380 / 600}">
  <rect width="600" height="380" rx="18" fill="#3d3426"/>
  <path d="M90 380 Q90 120 300 100 Q510 120 510 380 Z" fill="${luz ? "#6b5220" : "#0f0d0a"}"/>
  ${[150, 210, 270, 330, 390, 450].map((x, i) => `<path d="M${x} ${112 + (i % 2) * 6} l14 ${50 + (i % 3) * 22} l14 -${50 + (i % 3) * 22} Z" fill="#8a7a5e"/>`).join("")}
  ${[180, 300, 420].map((x, i) => `<path d="M${x} 380 l16 -${40 + i * 14} l16 ${40 + i * 14} Z" fill="#8a7a5e"/>`).join("")}
  ${luz ? `<circle cx="300" cy="250" r="90" fill="#f2c230" opacity=".25"/>` : ""}
</svg>`;

const preguica = (w = 520) => `<svg viewBox="0 0 520 340" width="${w}" height="${w * 340 / 520}">
  <rect width="520" height="340" rx="18" fill="#1d2430"/>
  <g fill="#c8b98a">
    <ellipse cx="250" cy="200" rx="140" ry="70"/>
    <ellipse cx="390" cy="150" rx="46" ry="38"/>
    <rect x="150" y="230" width="34" height="80" rx="14"/><rect x="300" y="230" width="34" height="80" rx="14"/>
    <path d="M110 200 Q60 240 70 300 L96 300 Q96 250 140 226 Z"/>
  </g>
  <path d="M140 304 l-16 18 M156 304 l-6 22 M310 304 l-10 20 M326 304 l4 22" stroke="#c8b98a" stroke-width="6"/>
  <circle cx="404" cy="142" r="6" fill="#1d2430"/>
</svg>`;

const ossos = (w = 520) => `<svg viewBox="0 0 520 220" width="${w}" height="${w * 220 / 520}">
  ${[[40, 60, 0], [200, 30, 20], [330, 90, -15], [90, 150, 10], [260, 150, -5]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="16" y="10" width="120" height="16" rx="8" fill="#e8dcc0"/><circle cx="14" cy="8" r="12" fill="#e8dcc0"/><circle cx="14" cy="28" r="12" fill="#e8dcc0"/><circle cx="138" cy="8" r="12" fill="#e8dcc0"/><circle cx="138" cy="28" r="12" fill="#e8dcc0"/></g>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s01" data-anim="type" data-delay="8" data-dur="6">1825</b></div>
  <div class="note center" style="top:200px" data-in="minas" data-anim="rise">UM FAZENDEIRO DE MINAS GERAIS</div>
  <div class="note center" style="top:310px" data-in="salitre" data-anim="rise">PROCURAVA SALITRE PARA PÓLVORA</div>
  <div class="art" style="left:240px;top:430px" data-in="gruta" data-anim="rise">${gruta(600)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="joaquim" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>QUEM</span><em data-in="joaquim" data-anim="type" data-delay="6" data-dur="10">JOAQUIM MAQUINÉ</em></div>
    <div class="row big"><span>LUGAR</span><em data-in="maquine" data-anim="type" data-dur="10">GRUTA DE MAQUINÉ</em></div>
    <div class="row big"><span>CIDADE</span><em class="red" data-in="cordisburgo" data-anim="type" data-dur="10">CORDISBURGO · MG</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="8" data-dur="6">1834</b></div>
  <div class="note center" style="top:260px" data-in="dinamarques" data-anim="rise">NATURALISTA DINAMARQUÊS</div>
  <div class="stamp" style="left:170px;top:430px;font-size:96px" data-in="dinamarques" data-anim="stamp" data-delay="50" data-r="-3">PETER W. LUND</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:160px" data-in="botanico" data-anim="rise">BOTÂNICO E ZOÓLOGO</div>
  <div class="art" style="left:280px;top:300px" data-in="fosseis" data-anim="rise">${ossos(520)}</div>
  <div class="note center" style="top:620px" data-in="fosseis" data-anim="rise" data-delay="40">FÓSSEIS DE ANIMAIS EXTINTOS</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ACHADO <b data-in="preguica" data-anim="type" data-dur="10">PREGUIÇA-GIGANTE</b></div>
  <div class="art" style="left:280px;top:250px" data-in="preguica" data-anim="rise" data-delay="20">${preguica(520)}</div>
  <div class="note center" style="top:660px" data-in="nothro" data-anim="rise">NOTHROTHERIUM MAQUINENSE</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">NOVA CASA <b data-in="lagoasanta" data-anim="type" data-dur="8">LAGOA SANTA</b></div>
  <div class="bignum" style="top:230px" data-in="vinte" data-anim="type" data-dur="8">+20 MIL</div>
  <div class="note center" style="top:450px" data-in="vinte" data-anim="rise" data-delay="40">OSSOS DE ESPÉCIES EXTINTAS</div>
  <div class="note center" style="top:570px" data-in="oito" data-anim="rise">EM 8 ANOS</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="8" data-dur="6">1843</b></div>
  <div class="stamp" style="left:160px;top:250px;font-size:96px" data-in="humanos" data-anim="stamp" data-r="-3">OSSOS HUMANOS</div>
  <div class="note center" style="top:500px" data-in="animais" data-anim="rise">MISTURADOS COM OS DE ANIMAIS EXTINTOS</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:160px" data-in="s08" data-anim="rise" data-delay="10">GENTE NO TEMPO DOS</div>
  <div class="stamp" style="left:200px;top:290px;font-size:92px" data-in="gigantes" data-anim="stamp" data-r="-3">BICHOS GIGANTES</div>
  <div class="note center" style="top:560px" data-in="homem" data-anim="rise">O HOMEM DE LAGOA SANTA</div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:130px;width:800px" data-in="pai" data-anim="drop" data-r="1">
    <div class="form-title">PETER WILHELM LUND</div>
    <div class="row big"><span>MORTE</span><em data-in="morte" data-anim="type" data-dur="8">1880 · LAGOA SANTA</em></div>
    <div class="row big"><span>IDADE</span><em class="red" data-in="morte" data-anim="type" data-delay="50" data-dur="6">78 ANOS</em></div>
  </div>
  <div class="note center" style="top:560px" data-in="pai" data-anim="rise" data-delay="20">PAI DA PALEONTOLOGIA BRASILEIRA</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:180px" data-in="dinamarca" data-anim="rise">COLEÇÃO DOADA À DINAMARCA</div>
  <div class="art" style="left:280px;top:330px" data-in="dinamarca" data-anim="rise" data-delay="30">${ossos(520)}</div>
  <div class="stamp" style="left:220px;top:620px;font-size:80px" data-in="copenhague" data-anim="stamp" data-r="-3">COPENHAGUE</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:240px;top:120px" data-in="turistas" data-anim="rise">${gruta(600, true)}</div>
  <div class="note center" style="top:560px" data-in="turistas" data-anim="rise" data-delay="30">7 SALÕES ILUMINADOS</div>
  <div class="note center" style="top:680px" data-in="rosa" data-anim="rise">TERRA DE GUIMARÃES ROSA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>ATRÁS DE PÓLVORA</span><span class="red">ACHOU A PALEONTOLOGIA</span></div>
  <div class="art" style="left:290px;top:330px" data-in="paleo" data-anim="rise">${gruta(500, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["joaquim", "dinamarques", "preguica", "humanos", "pai"];
export const hits = ["gigantes", "copenhague"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
