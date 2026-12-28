// Caso 069: Teatro Amazonas e o ciclo da borracha (Manaus, AM). Batidas = Moments de productions/069-teatro-amazonas.
// Palco 1080 x 960. Desenhos são ilustração própria.

const teatro = (w = 600, noite = false) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="${noite ? "#0f1418" : "#1a2a22"}"/>
  <path d="M0 330 Q80 290 160 330 Q240 300 300 330 Q380 290 460 330 Q530 300 600 330 L600 400 L0 400 Z" fill="#1f4a2c"/>
  <rect x="150" y="190" width="300" height="140" fill="#e2b9a8"/>
  <path d="M150 190 L300 150 L450 190 Z" fill="#d6a594"/>
  <g fill="#f4eadc">${[0,1,2,3,4,5].map(i => `<rect x="${170 + i * 47}" y="215" width="14" height="115"/>`).join("")}</g>
  <path d="M240 150 Q300 40 360 150 Z" fill="#2f7a3a"/>
  <path d="M255 140 Q300 70 345 140" stroke="#f2c230" stroke-width="10" fill="none"/>
  <path d="M270 125 Q300 85 330 125" stroke="#2b56b8" stroke-width="8" fill="none"/>
</svg>`;

const cupula = (w = 360) => `<svg viewBox="0 0 360 300" width="${w}" height="${w * 300 / 360}">
  <rect width="360" height="300" rx="20" fill="#1d1a14"/>
  <path d="M40 250 Q180 0 320 250 Z" fill="#2f7a3a"/>
  <g fill="none" stroke-width="12"><path d="M75 230 Q180 40 285 230" stroke="#f2c230"/><path d="M110 225 Q180 90 250 225" stroke="#2b56b8"/><path d="M145 222 Q180 140 215 222" stroke="#f4eadc"/></g>
  <rect x="30" y="245" width="300" height="16" fill="#e2b9a8"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">CIDADE <b data-in="manaus" data-anim="type" data-dur="6">MANAUS</b></div>
  <div class="art" style="left:240px;top:250px" data-in="s01" data-anim="rise" data-delay="30">${teatro(600)}</div>
  <div class="note center" style="top:700px" data-in="europa" data-anim="rise">MATERIAIS DA EUROPA</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="teatro" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="teatro" data-anim="type" data-delay="6" data-dur="8">TEATRO AMAZONAS</em></div>
    <div class="row big"><span>INÍCIO</span><em data-in="teatro" data-anim="type" data-delay="40" data-dur="6">1884</em></div>
    <div class="row big"><span>OBRA</span><em class="red" data-in="doze" data-anim="type" data-dur="6">12 ANOS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="stamp" style="left:270px;top:200px;font-size:100px" data-in="borracha" data-anim="stamp" data-r="-3">BORRACHA</div>
  <div class="note center" style="top:450px" data-in="s03" data-anim="rise" data-delay="120">O MUNDO QUERIA LÁTEX</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:180px" data-in="rica" data-anim="rise">RIQUEZA DE REPENTE</div>
  <div class="art" style="left:300px;top:320px" data-in="s04" data-anim="rise" data-delay="70">${teatro(480)}</div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:200px;width:800px" data-in="glasgow" data-anim="drop" data-r="1">
    <div class="form-title">DE ONDE VEIO</div>
    <div class="row big"><span>AÇO</span><em data-in="glasgow" data-anim="type" data-delay="6" data-dur="6">GLASGOW</em></div>
    <div class="row big"><span>MÁRMORE</span><em class="red" data-in="marmore" data-anim="type" data-dur="6">CARRARA</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:170px" data-in="lustres" data-anim="type" data-dur="8">198</div>
  <div class="note center" style="top:380px" data-in="lustres" data-anim="rise" data-delay="30">LUSTRES ITALIANOS</div>
  <div class="note center" style="top:500px" data-in="s06" data-anim="rise" data-delay="110">VIDRO DE MURANO · MÓVEIS DA FRANÇA</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:360px;top:90px" data-in="s07" data-anim="pop" data-delay="20">${cupula(360)}</div>
  <div class="bignum" style="top:440px;font-size:140px" data-in="trintaseis" data-anim="type" data-dur="8">~36 MIL</div>
  <div class="note center" style="top:620px" data-in="alsacia" data-anim="rise">PEÇAS DA ALSÁCIA</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:180px" data-in="crispim" data-anim="rise">CORTINA DE CRISPIM DO AMARAL</div>
  <div class="stamp" style="left:170px;top:380px;font-size:64px" data-in="encontro" data-anim="stamp" data-r="-3">ENCONTRO DAS ÁGUAS</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">INAUGURAÇÃO <b data-in="s09" data-anim="type" data-delay="30" data-dur="8">31/12/1896</b></div>
  <div class="art" style="left:240px;top:260px" data-in="auge" data-anim="rise">${teatro(600, true)}</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:180px" data-in="asia" data-anim="rise">BORRACHA PLANTADA NA ÁSIA</div>
  <div class="stamp" style="left:220px;top:380px;font-size:90px" data-in="s10" data-anim="stamp" data-r="-4" data-delay="130">PREÇO CAIU</div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:250px;top:200px;font-size:96px" data-in="ficou" data-anim="stamp" data-r="-3">DE PÉ</div>
  <div class="art" style="left:300px;top:400px" data-in="s11" data-anim="rise" data-delay="60">${teatro(480)}</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>ÓPERA NO MEIO</span><span class="red">DA FLORESTA</span></div>
  <div class="art" style="left:300px;top:340px" data-in="opera" data-anim="rise">${teatro(460, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["teatro", "borracha", "glasgow", "trintaseis", "crispim"];
export const hits = ["lustres", "asia"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
