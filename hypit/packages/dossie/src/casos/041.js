// Caso 041: Pedra de Roseta (Egito, 1799). Batidas = Moments de productions/041-pedra-de-roseta.
// Palco 1080 x 960. Desenhos são ilustração própria.

const pedra = (w = 560) => `<svg viewBox="0 0 400 480" width="${w}" height="${w * 480 / 400}">
  <path d="M40 60 L150 20 L250 40 L330 10 L370 90 L380 460 L20 460 L30 160 Z" fill="#2e2e34"/>
  ${[0, 1, 2, 3].map(i => `<line x1="80" y1="${90 + i * 22}" x2="${300 - i * 20}" y2="${90 + i * 22}" stroke="#8a8a90" stroke-width="6" stroke-dasharray="10 6"/>`).join("")}
  <line x1="40" y1="190" x2="370" y2="190" stroke="#55555c" stroke-width="2"/>
  ${[0, 1, 2, 3, 4].map(i => `<line x1="60" y1="${215 + i * 20}" x2="350" y2="${215 + i * 20}" stroke="#8a8a90" stroke-width="4" stroke-dasharray="3 3"/>`).join("")}
  <line x1="30" y1="320" x2="375" y2="320" stroke="#55555c" stroke-width="2"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<line x1="50" y1="${345 + i * 18}" x2="360" y2="${345 + i * 18}" stroke="#a8a8ae" stroke-width="3"/>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UMA PEDRA</span><span class="red">TRÊS ESCRITAS</span></div>
  <div class="art" style="left:330px;top:300px" data-in="pedra" data-anim="rise">${pedra(420)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="roseta" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>ACHADA EM</span><em data-in="s02" data-anim="type" data-delay="10" data-dur="6">1799</em></div>
    <div class="row big"><span>CIDADE</span><em data-in="roseta" data-anim="type" data-delay="6" data-dur="8">ROSETA (RASHID)</em></div>
    <div class="row big"><span>ONDE</span><em class="red" data-in="nilo" data-anim="type" data-dur="8">DELTA DO NILO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper index" style="left:160px;top:100px" data-in="bouchard" data-anim="drop" data-r="-2">
    <div class="avatar"><b>PB</b></div><div class="index-text"><div class="small-label">P.-F. BOUCHARD</div><div class="tiny">OFICIAL FRANCÊS</div></div>
  </div>
  <div class="stamp" style="left:160px;top:440px;font-size:72px" data-in="trabalhador" data-anim="stamp" data-r="-4">OU UM EGÍPCIO?</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">DECRETO DE <b data-in="decreto" data-anim="type" data-delay="20" data-dur="8">196 A.C.</b></div>
  <div class="note center" style="top:320px" data-in="ptolomeu" data-anim="rise">PARA O REI PTOLOMEU V</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:120px;top:40px" data-in="s05" data-anim="fade">${pedra(380)}</div>
  <div class="note" style="position:absolute;left:560px;top:110px" data-in="hieroglifos" data-anim="slideR">HIERÓGLIFOS</div>
  <div class="note" style="position:absolute;left:560px;top:270px" data-in="demotico" data-anim="slideR">DEMÓTICO</div>
  <div class="note" style="position:absolute;left:560px;top:400px" data-in="grego" data-anim="slideR">GREGO</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:140px" data-in="ler" data-anim="rise">+1000 ANOS SEM LEITORES</div>
  <div class="stamp" style="left:300px;top:380px;font-size:110px" data-in="ler" data-delay="95" data-anim="stamp" data-r="-4">A CHAVE</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">1801 <b data-in="s07" data-anim="type" data-delay="60" data-dur="8">INGLESES LEVAM</b></div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="museu" data-anim="drop" data-r="1">
    <div class="form-title">MUSEU BRITÂNICO</div>
    <div class="row big"><span>DESDE 1802</span><em class="red" data-in="museu" data-anim="type" data-delay="6" data-dur="8">LONDRES</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="paper index" style="left:160px;top:100px" data-in="young" data-anim="drop" data-r="2">
    <div class="avatar"><b>TY</b></div><div class="index-text"><div class="small-label">THOMAS YOUNG</div><div class="tiny">INGLÊS</div></div>
  </div>
  <div class="note center" style="top:440px" data-in="nomes" data-anim="rise">NOMES DE REIS NUM OVAL</div>
</section>

<section class="sc" id="s09">
  <div class="paper index" style="left:160px;top:100px" data-in="champollion" data-anim="drop" data-r="-2">
    <div class="avatar"><b>JC</b></div><div class="index-text"><div class="small-label">J.-F. CHAMPOLLION</div><div class="tiny">FRANCÊS</div></div>
  </div>
  <div class="stamp" style="left:220px;top:440px;font-size:84px" data-in="sons" data-anim="stamp" data-r="-3">SONS + IDEIAS</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:180px;font-size:130px" data-in="s10" data-anim="type" data-delay="20" data-dur="8">27/09/1822</div>
  <div class="stamp" style="left:220px;top:440px;font-size:96px" data-in="descoberta" data-anim="stamp" data-r="-4">DECIFRADO</div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:160px" data-in="lidos" data-anim="rise">TEMPLOS · TÚMULOS · PAPIROS</div>
  <div class="bignum" style="top:360px;font-size:120px" data-in="egipcios" data-anim="type" data-dur="8">LIDOS</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O EGITO</span><span class="red">QUER DE VOLTA</span></div>
  <div class="art" style="left:400px;top:300px" data-in="volta" data-anim="rise">${pedra(280)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["roseta", "decreto", "ler", "champollion", "descoberta"];
export const hits = ["descoberta"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
