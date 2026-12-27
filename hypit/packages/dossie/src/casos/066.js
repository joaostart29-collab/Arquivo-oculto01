// Caso 066: Monte Roraima (RR, fronteira com Venezuela e Guiana). Batidas = Moments de productions/066-monte-roraima.
// Palco 1080 x 960. Desenhos são ilustração própria.

const tepui = (w = 600, nuvem = true) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#16201c"/>
  <rect y="320" width="600" height="80" fill="#1f3a2a"/>
  <path d="M110 320 L140 120 L460 110 L500 320 Z" fill="#4b4a3f"/>
  <path d="M140 120 L460 110 L455 135 L145 145 Z" fill="#6f6a58"/>
  <path d="M190 150 L200 310 M300 140 L295 315 M400 140 L410 310" stroke="#3a392f" stroke-width="6"/>
  ${nuvem ? '<g fill="#dfe3e0" opacity=".75"><ellipse cx="120" cy="230" rx="110" ry="28"/><ellipse cx="480" cy="250" rx="120" ry="30"/></g>' : ""}
</svg>`;

const livro = (w = 300) => `<svg viewBox="0 0 300 360" width="${w}" height="${w * 360 / 300}">
  <rect width="300" height="360" rx="18" fill="#1d1a14"/>
  <rect x="60" y="40" width="180" height="280" rx="6" fill="#6e2a1f"/>
  <rect x="75" y="60" width="150" height="4" fill="#d9b86a"/>
  <text x="150" y="160" text-anchor="middle" font-family="Oswald, sans-serif" font-size="30" fill="#e8dfc8">O MUNDO</text>
  <text x="150" y="200" text-anchor="middle" font-family="Oswald, sans-serif" font-size="30" fill="#e8dfc8">PERDIDO</text>
  <text x="150" y="280" text-anchor="middle" font-family="Oswald, sans-serif" font-size="22" fill="#d9b86a">1912</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">NORTE DO <b data-in="brasil" data-anim="type" data-dur="6">BRASIL</b></div>
  <div class="art" style="left:240px;top:250px" data-in="plano" data-anim="rise">${tepui(600)}</div>
  <div class="note center" style="top:700px" data-in="plano" data-anim="rise" data-delay="60">UMA MESA ACIMA DAS NUVENS</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="roraima" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="roraima" data-anim="type" data-delay="6" data-dur="8">MONTE RORAIMA</em></div>
    <div class="row big"><span>ALTITUDE</span><em data-in="altura" data-anim="type" data-dur="8">~2.810 M</em></div>
    <div class="row big"><span>FRONTEIRA</span><em class="red" data-in="fronteira" data-anim="type" data-dur="8">BR · VE · GY</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="stamp" style="left:320px;top:150px;font-size:110px" data-in="tepui" data-anim="stamp" data-r="-3">TEPUI</div>
  <div class="art" style="left:300px;top:380px" data-in="vertical" data-anim="rise">${tepui(480, false)}</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:160px;font-size:140px" data-in="bilhoes" data-anim="type" data-dur="8">~2 BILHÕES</div>
  <div class="note center" style="top:360px" data-in="bilhoes" data-anim="rise" data-delay="50">DE ANOS</div>
  <div class="note center" style="top:540px" data-in="plantas" data-anim="rise">PLANTAS QUE SÓ EXISTEM ALI</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:200px" data-in="pemon" data-anim="rise">PEMON · MACUXI</div>
  <div class="stamp" style="left:150px;top:400px;font-size:72px" data-in="casa" data-anim="stamp" data-r="-3">CASA DE MAKUNAIMA</div>
</section>

<section class="sc" id="s06">
  <div class="paper form" style="left:140px;top:200px;width:800px" data-in="s06" data-anim="drop" data-r="1" data-delay="20">
    <div class="form-title">O NOME</div>
    <div class="row big"><span>ROROI</span><em data-in="roroi" data-anim="type" data-dur="8">AZUL-ESVERDEADO</em></div>
    <div class="row big"><span>MA</span><em class="red" data-in="ma" data-anim="type" data-dur="6">GRANDE</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="10" data-dur="6">1838</b></div>
  <div class="note center" style="top:230px" data-in="schomburgk" data-anim="rise">ROBERT SCHOMBURGK</div>
  <div class="stamp" style="left:220px;top:420px;font-size:80px" data-in="prumo" data-anim="stamp" data-r="-3">RETAS NO PRUMO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s08" data-anim="type" data-delay="10" data-dur="6">1884</b></div>
  <div class="note center" style="top:230px" data-in="thurn" data-anim="rise">IM THURN E PERKINS</div>
  <div class="stamp" style="left:230px;top:420px;font-size:90px" data-in="topo" data-anim="stamp" data-r="-3">NO TOPO</div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:140px" data-in="doyle" data-anim="rise">ARTHUR CONAN DOYLE</div>
  <div class="art" style="left:390px;top:300px" data-in="mundo" data-anim="pop">${livro(300)}</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:220px" data-in="s10" data-anim="rise" data-delay="20">O NOME NÃO APARECE NO LIVRO</div>
  <div class="stamp" style="left:160px;top:420px;font-size:72px" data-in="inspiracao" data-anim="stamp" data-r="-3">INSPIRAÇÃO PROVÁVEL</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:240px;top:80px" data-in="parque" data-anim="rise">${tepui(600)}</div>
  <div class="note center" style="top:540px" data-in="parque" data-anim="rise" data-delay="40">PARQUE NACIONAL · 1989</div>
  <div class="note center" style="top:660px" data-in="s11" data-anim="rise" data-delay="160">TERRA INGARIKÓ</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A SUBIDA COMEÇA</span><span class="red">NA VENEZUELA</span></div>
  <div class="art" style="left:300px;top:340px" data-in="venezuela" data-anim="rise">${tepui(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["roraima", "tepui", "pemon", "thurn", "mundo"];
export const hits = ["bilhoes", "inspiracao"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
