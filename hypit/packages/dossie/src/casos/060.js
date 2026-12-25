// Caso 060: Gruta do Janelão (Peruaçu, MG). Batidas = Moments de productions/060-gruta-do-janelao.
// Palco 1080 x 960. Desenhos são ilustração própria.

const gruta = (w = 600, luz = true) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#1d1a17"/>
  <path d="M0 0 L600 0 L600 120 Q450 70 300 90 Q150 70 0 120 Z" fill="#4a3f33"/>
  ${luz ? '<path d="M260 0 L340 0 L420 400 L180 400 Z" fill="#f2e2a6" opacity=".28"/><rect x="262" y="0" width="76" height="40" fill="#f2e2a6"/>' : ""}
  <path d="M120 90 L135 300 L150 90 Z" fill="#b9a586"/>
  <path d="M440 95 L450 210 L462 95 Z" fill="#9c8a6d"/>
  <path d="M0 330 Q300 300 600 330 L600 400 L0 400 Z" fill="#2f5560"/>
  <path d="M60 300 L80 260 L100 300 Z M500 300 L520 250 L545 300 Z" fill="#3f6b3a"/>
</svg>`;

const estalactite = (w = 300) => `<svg viewBox="0 0 300 400" width="${w}" height="${w * 4 / 3}">
  <rect width="300" height="400" rx="20" fill="#2a2f3f"/>
  <rect x="0" y="0" width="300" height="40" fill="#4a3f33"/>
  <path d="M120 40 Q115 200 140 360 Q150 380 160 360 Q185 200 180 40 Z" fill="#cbb994"/>
  <path d="M150 360 L150 380" stroke="#9fd0e0" stroke-width="6"/>
  <circle cx="150" cy="392" r="5" fill="#9fd0e0"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ESTADO <b data-in="minas" data-anim="type" data-dur="8">MINAS GERAIS</b></div>
  <div class="art" style="left:410px;top:270px" data-in="s01" data-anim="rise" data-delay="60">${estalactite(260)}</div>
  <div class="stamp" style="left:160px;top:720px;font-size:80px" data-in="predio" data-anim="stamp" data-r="-3">9 ANDARES</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="janelao" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>GRUTA</span><em data-in="janelao" data-anim="type" data-delay="6" data-dur="8">JANELÃO</em></div>
    <div class="row big"><span>PARQUE</span><em data-in="parque" data-anim="type" data-dur="8">PERUAÇU</em></div>
    <div class="row big"><span>CIDADE</span><em class="red" data-in="januaria" data-anim="type" data-dur="8">JANUÁRIA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:140px" data-in="bailarina" data-anim="rise">"PERNA DA BAILARINA"</div>
  <div class="bignum" style="top:360px" data-in="vinteoito" data-anim="type" data-dur="8">~28 M</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:390px;top:40px" data-in="perna" data-anim="rise">${estalactite(300)}</div>
  <div class="stamp" style="left:130px;top:640px;font-size:70px" data-in="s04" data-anim="stamp" data-r="-3" data-delay="110">MAIOR DO MUNDO</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ESTALACTITE <b data-in="s05" data-anim="type" data-delay="10" data-dur="8">DESCE DO TETO</b></div>
  <div class="note center" style="top:380px" data-in="gota" data-anim="rise">GOTA A GOTA</div>
  <div class="note center" style="top:560px" data-in="gota" data-anim="rise" data-delay="90">MILHARES DE ANOS</div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:120px;font-size:150px" data-in="s06" data-anim="type" data-delay="40" data-dur="8">4,7 KM</div>
  <div class="tab" style="left:200px;top:480px">GALERIAS <b data-in="cem" data-anim="type" data-dur="8">+100 M DE ALTURA</b></div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:240px;top:80px" data-in="claraboias" data-anim="rise">${gruta(600, true)}</div>
  <div class="note center" style="top:600px" data-in="luz" data-anim="rise">A LUZ DO SOL ENTRA</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">RIO <b data-in="rio" data-anim="type" data-dur="8">PERUAÇU</b></div>
  <div class="art" style="left:240px;top:290px" data-in="rio" data-anim="rise" data-delay="30">${gruta(600, false)}</div>
</section>

<section class="sc" id="s09">
  <div class="stamp" style="left:120px;top:200px;font-size:84px" data-in="pinturas" data-anim="stamp" data-r="-3">ARTE RUPESTRE</div>
  <div class="note center" style="top:520px" data-in="pinturas" data-anim="rise" data-delay="50">MILHARES DE ANOS</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">JULHO <b data-in="s10" data-anim="type" data-delay="20" data-dur="6">2025</b></div>
  <div class="stamp" style="left:220px;top:330px;font-size:100px" data-in="unesco" data-anim="stamp" data-r="-4">UNESCO</div>
  <div class="note center" style="top:640px" data-in="unanime" data-anim="rise">VOTAÇÃO UNÂNIME</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="guia" data-anim="drop" data-r="-1">
    <div class="form-title">VISITA</div>
    <div class="row big"><span>COM</span><em class="red" data-in="guia" data-anim="type" data-delay="6" data-dur="8">GUIA</em></div>
    <div class="row big"><span>COM LUZ</span><em data-in="guia" data-anim="type" data-delay="70" data-dur="8">~1,5 KM</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O RESTO DA GRUTA</span><span class="red">NO ESCURO</span></div>
  <div class="art" style="left:390px;top:330px" data-in="escuro" data-anim="rise">${estalactite(220)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["janelao", "bailarina", "claraboias", "rio", "unesco"];
export const hits = ["vinteoito", "cem"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
