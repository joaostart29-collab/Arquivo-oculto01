// Caso 047: Fogo de Santelmo. Batidas = Moments de productions/047-fogo-de-santelmo.
// Palco 1080 x 960. Desenhos são ilustração própria.

const mastro = (w = 520) => `<svg viewBox="0 0 400 460" width="${w}" height="${w * 460 / 400}">
  <rect width="400" height="460" rx="18" fill="#141a30"/>
  <circle cx="200" cy="70" r="60" fill="rgba(140,160,255,.25)"/><circle cx="200" cy="70" r="30" fill="rgba(170,190,255,.55)"/>
  <rect x="192" y="70" width="16" height="330" fill="#6a4a2a"/><rect x="110" y="150" width="180" height="10" fill="#6a4a2a"/>
  <path d="M120 165 L280 165 L260 300 L140 300 Z" fill="#d8d0b8"/>
  <path d="M60 400 Q200 360 340 400 L330 430 L70 430 Z" fill="#4a3020"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UM BRILHO AZUL</span><span class="red">NO MASTRO</span></div>
  <div class="art" style="left:280px;top:320px" data-in="mastro" data-anim="rise">${mastro(520)}</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:60px">NOME <b data-in="santelmo" data-anim="type" data-dur="8">FOGO DE SANTELMO</b></div>
  <div class="stamp" style="left:140px;top:340px;font-size:84px" data-in="fogo" data-anim="stamp" data-r="-4">NÃO É FOGO</div>
</section>

<section class="sc" id="s03">
  <div class="paper index" style="left:160px;top:100px" data-in="erasmo" data-anim="drop" data-r="-2">
    <div class="avatar"><b>SE</b></div><div class="index-text"><div class="small-label">SANTO ERASMO</div><div class="tiny">TAMBÉM SÃO ELMO</div></div>
  </div>
  <div class="note center" style="top:440px" data-in="marinheiros" data-anim="rise">PADROEIRO DOS MARINHEIROS</div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:220px;top:180px;font-size:100px" data-in="sinal" data-anim="stamp" data-r="3">BOM SINAL</div>
  <div class="note center" style="top:480px" data-in="s04" data-anim="rise" data-delay="90">O SANTO PROTEGIA</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">VIAGEM DE <b data-in="magalhaes" data-anim="type" data-dur="8">MAGALHÃES</b></div>
  <div class="paper index" style="left:160px;top:280px" data-in="pigafetta" data-anim="drop" data-r="2">
    <div class="avatar"><b>AP</b></div><div class="index-text"><div class="small-label">ANTONIO PIGAFETTA</div><div class="tiny">CRONISTA DA VIAGEM</div></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:140px" data-in="s06" data-anim="rise" data-delay="20">A CIÊNCIA EXPLICA</div>
  <div class="stamp" style="left:180px;top:360px;font-size:84px" data-in="eletricidade" data-anim="stamp" data-r="-3">ELETRICIDADE</div>
</section>

<section class="sc" id="s07">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="s07" data-anim="drop" data-r="-1">
    <div class="form-title">PONTAS QUE BRILHAM</div>
    <div class="row big"><span>NAVIO</span><em data-in="s07" data-anim="type" data-delay="60" data-dur="6">MASTROS</em></div>
    <div class="row big"><span>CIDADE</span><em data-in="s07" data-anim="type" data-delay="90" data-dur="6">TORRES</em></div>
    <div class="row big"><span>CAMPO</span><em class="red" data-in="chifres" data-anim="type" data-dur="8">CHIFRES DE BOI</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="bignum" style="top:140px" data-in="plasma" data-anim="type" data-dur="8">PLASMA</div>
  <div class="note center" style="top:400px" data-in="violeta" data-anim="rise">AZUL E VIOLETA</div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:160px" data-in="s09" data-anim="rise" data-delay="20">PARECIDO COM</div>
  <div class="stamp" style="left:300px;top:360px;font-size:120px" data-in="neon" data-anim="stamp" data-r="-3">NEON</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:100px" data-in="avioes" data-anim="rise">TAMBÉM EM AVIÕES</div>
  <div class="tab" style="left:120px;top:280px">ANO <b data-in="s10" data-anim="type" data-delay="80" data-dur="6">1982</b></div>
  <div class="stamp" style="left:160px;top:500px;font-size:80px" data-in="parabrisa" data-anim="stamp" data-r="-3">BRILHO NO VIDRO</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="vulcao" data-anim="drop" data-r="1">
    <div class="form-title">O VOO</div>
    <div class="row big"><span>MOTORES</span><em class="red" data-in="vulcao" data-anim="type" data-delay="6" data-dur="8">4 PARADOS</em></div>
    <div class="row big"><span>CAUSA</span><em data-in="vulcao" data-anim="type" data-delay="40" data-dur="8">CINZA VULCÂNICA</em></div>
    <div class="row big"><span>FIM</span><em data-in="s11" data-anim="type" data-delay="110" data-dur="8">POUSO SEM MORTES</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UM SANTO</span><span class="red">OU A FÍSICA</span></div>
  <div class="art" style="left:390px;top:300px" data-in="fisica" data-anim="rise">${mastro(300)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["santelmo", "erasmo", "pigafetta", "plasma", "parabrisa"];
export const hits = ["fogo"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
