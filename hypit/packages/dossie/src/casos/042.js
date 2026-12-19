// Caso 042: Ilha da Trindade e o tesouro (ES). Batidas = Moments de productions/042-ilha-da-trindade.
// Palco 1080 x 960. Desenhos são ilustração própria.

const ilha = (w = 760, x = true) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#1d3b5a"/>
  <path d="M120 330 L200 180 L260 220 L330 90 L400 200 L470 150 L560 260 L640 330 Z" fill="#5a4a3a"/>
  <path d="M100 330 L660 330 L640 350 L120 350 Z" fill="#3a6a3a"/>
  ${x ? `<g stroke="#c8102e" stroke-width="12" stroke-linecap="round"><line x1="430" y1="250" x2="470" y2="290"/><line x1="470" y1="250" x2="430" y2="290"/></g>` : ""}
</svg>`;

const bau = (w = 300) => `<svg viewBox="0 0 300 220" width="${w}" height="${w * 220 / 300}"><rect x="20" y="80" width="260" height="130" rx="10" fill="#7a4a22"/><path d="M20 90 Q150 10 280 90 Z" fill="#8a5a2a"/><rect x="135" y="100" width="30" height="40" fill="#e8c040"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UMA ILHA DO BRASIL</span><span class="red">E UM TESOURO</span></div>
  <div class="art" style="left:160px;top:330px" data-in="ilha" data-anim="rise">${ilha(760)}</div>
  <div class="tab" style="left:120px;top:780px">DISTÂNCIA <b data-in="s01" data-anim="type" data-delay="10" data-dur="6">+1000 KM</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="trindade" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>ILHA</span><em data-in="trindade" data-anim="type" data-delay="6" data-dur="8">TRINDADE</em></div>
    <div class="row big"><span>ORIGEM</span><em data-in="s02" data-anim="type" data-delay="60" data-dur="8">VULCÂNICA</em></div>
    <div class="row big"><span>DESEMBARQUE</span><em class="red" data-in="lugar" data-anim="type" data-dur="6">DIFÍCIL</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:390px;top:40px" data-in="lima" data-anim="pop">${bau(300)}</div>
  <div class="note center" style="top:340px" data-in="lima" data-anim="rise" data-delay="10">TESOURO DE LIMA, PERU</div>
  <div class="stamp" style="left:300px;top:500px;font-size:96px" data-in="levadas" data-anim="stamp" data-r="-4">1820</div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:140px" data-in="s04" data-anim="rise" data-delay="40">ESCONDIDO POR PIRATAS?</div>
  <div class="art" style="left:260px;top:300px" data-in="trindade2" data-anim="fade">${ilha(560)}</div>
</section>

<section class="sc" id="s05">
  <div class="paper index" style="left:160px;top:100px" data-in="knight" data-anim="drop" data-r="-2">
    <div class="avatar"><b>EK</b></div><div class="index-text"><div class="small-label">EDWARD KNIGHT</div><div class="tiny">JORNALISTA INGLÊS</div></div>
  </div>
  <div class="tab" style="left:120px;top:420px">1889 · VELEIRO <b data-in="alerte" data-anim="type" data-dur="8">ALERTE</b></div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">ANTES <b data-in="aurea" data-anim="type" data-dur="8">NAVIO AUREA</b></div>
  <div class="stamp" style="left:200px;top:340px;font-size:84px" data-in="aurea" data-anim="stamp" data-delay="40" data-r="-4">SEM SUCESSO</div>
</section>

<section class="sc" id="s07">
  <div class="bignum" style="top:160px" data-in="meses" data-anim="type" data-dur="8">3 MESES</div>
  <div class="note center" style="top:420px" data-in="deslizamento" data-anim="rise">CAVANDO UM DESLIZAMENTO</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:140px" data-in="terra" data-anim="rise">MILHARES DE TONELADAS</div>
  <div class="stamp" style="left:260px;top:340px;font-size:110px" data-in="nada" data-anim="stamp" data-r="-4">NADA</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s09" data-anim="type" data-delay="10" data-dur="6">1895</b></div>
  <div class="stamp" style="left:170px;top:300px;font-size:72px" data-in="ocupou" data-anim="stamp" data-r="-4">INGLATERRA OCUPA</div>
  <div class="note center" style="top:560px" data-in="telegrafo" data-anim="rise">CABOS DE TELÉGRAFO</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s10" data-anim="type" data-delay="60" data-dur="6">1896</b></div>
  <div class="note center" style="top:300px" data-in="diplomacia" data-anim="rise">SEM UM TIRO</div>
  <div class="stamp" style="left:200px;top:460px;font-size:84px" data-in="era" data-anim="stamp" data-r="-3">BRASILEIRA</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="marinha" data-anim="drop" data-r="1">
    <div class="form-title">HOJE</div>
    <div class="row big"><span>DESDE 1957</span><em data-in="marinha" data-anim="type" data-delay="6" data-dur="8">MARINHA</em></div>
    <div class="row big"><span>NA ILHA</span><em class="red" data-in="marinha" data-anim="type" data-delay="60" data-dur="8">PESQUISA</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O TESOURO</span><span class="red">NUNCA APARECEU</span></div>
  <div class="art" style="left:260px;top:330px" data-in="apareceu" data-anim="rise">${ilha(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["trindade", "lima", "knight", "nada", "era"];
export const hits = ["nada"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
