// Caso 051: Petra (Jordânia). Batidas = Moments de productions/051-petra.
// Palco 1080 x 960. Desenhos são ilustração própria.

const fachada = (w = 600) => `<svg viewBox="0 0 500 520" width="${w}" height="${w * 520 / 500}">
  <rect width="500" height="520" rx="18" fill="#b9624a"/>
  <g fill="#d98a6c" stroke="#7a3624" stroke-width="4">
    <rect x="70" y="300" width="360" height="200"/><polygon points="60,300 250,230 440,300"/>
    <rect x="110" y="80" width="80" height="150"/><rect x="310" y="80" width="80" height="150"/>
    <rect x="215" y="70" width="70" height="160"/><path d="M215 70 Q250 30 285 70"/>
  </g>
  <g fill="#7a3624"><rect x="110" y="330" width="22" height="170"/><rect x="180" y="330" width="22" height="170"/>
  <rect x="298" y="330" width="22" height="170"/><rect x="368" y="330" width="22" height="170"/><rect x="225" y="380" width="50" height="120"/></g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UMA CIDADE</span><span class="red">FEITA NA PEDRA</span></div>
  <div class="tab" style="left:120px;top:360px">PAÍS <b data-in="jordania" data-anim="type" data-dur="6">JORDÂNIA</b></div>
  <div class="art" style="left:390px;top:540px" data-in="pedra" data-anim="rise">${fachada(300)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="petra" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="petra" data-anim="type" data-delay="6" data-dur="6">PETRA</em></div>
    <div class="row big"><span>POVO</span><em data-in="nabateus" data-anim="type" data-dur="8">NABATEUS</em></div>
    <div class="row big"><span>OFÍCIO</span><em class="red" data-in="nabateus" data-anim="type" data-delay="60" data-dur="8">CARAVANAS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:120px" data-in="siq" data-anim="rise">O SIQ</div>
  <div class="bignum" style="top:300px" data-in="quilometro" data-anim="type" data-dur="8">1,2 KM</div>
  <div class="note center" style="top:540px" data-in="quilometro" data-anim="rise" data-delay="40">DE DESFILADEIRO</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:120px;top:120px" data-in="khazneh" data-anim="rise">${fachada(380)}</div>
  <div class="tab" style="left:560px;top:200px">ALTURA <b data-in="quarenta" data-anim="type" data-dur="6">~40 M</b></div>
  <div class="note" style="left:560px;top:380px;width:420px" data-in="s04" data-anim="rise" data-delay="150">ARENITO ROSADO</div>
</section>

<section class="sc" id="s05">
  <div class="stamp" style="left:240px;top:120px;font-size:100px" data-in="lenda" data-anim="stamp" data-r="-3">LENDA</div>
  <div class="paper form" style="left:140px;top:420px;width:800px" data-in="s05" data-anim="drop" data-r="1" data-delay="60">
    <div class="row big"><span>URNA</span><em data-in="s05" data-anim="type" data-delay="80" data-dur="8">"TESOURO"</em></div>
    <div class="row big"><span>VERDADE</span><em class="red" data-in="macica" data-anim="type" data-dur="8">PEDRA MACIÇA</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:120px" data-in="s06" data-anim="rise" data-delay="20">PARA QUE SERVIA?</div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="tumulo" data-anim="drop" data-r="-1">
    <div class="form-title">TEORIA</div>
    <div class="row big"><span>TÚMULO DE</span><em data-in="tumulo" data-anim="type" data-delay="6" data-dur="8">UM REI</em></div>
    <div class="row big"><span>TALVEZ</span><em class="red" data-in="tumulo" data-anim="type" data-delay="20" data-dur="8">ARETAS IV</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:260px;top:100px;font-size:100px" data-in="agua" data-anim="stamp" data-r="-3">ÁGUA</div>
  <div class="paper form" style="left:140px;top:400px;width:800px" data-in="s07" data-anim="drop" data-r="1" data-delay="50">
    <div class="row big"><span>OBRA</span><em data-in="s07" data-anim="type" data-delay="60" data-dur="8">CANAIS · CISTERNAS</em></div>
    <div class="row big"><span>OBRA</span><em class="red" data-in="represas" data-anim="type" data-dur="8">REPRESAS</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="bignum" style="top:160px" data-in="trinta" data-anim="type" data-dur="8">~30 MIL</div>
  <div class="note center" style="top:420px" data-in="trinta" data-anim="rise" data-delay="30">MORADORES NO DESERTO</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="10" data-dur="6">363</b></div>
  <div class="stamp" style="left:180px;top:340px;font-size:96px" data-in="terremoto" data-anim="stamp" data-r="-4">TERREMOTO</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:160px" data-in="s10" data-anim="rise" data-delay="20">A CIDADE ESVAZIOU</div>
  <div class="stamp" style="left:190px;top:380px;font-size:90px" data-in="esquecida" data-anim="stamp" data-r="-3">ESQUECIDA</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="10" data-dur="6">1812</b></div>
  <div class="paper index" style="left:160px;top:280px" data-in="burckhardt" data-anim="drop" data-r="-2">
    <div class="avatar"><b>B</b></div><div class="index-text"><div class="small-label">J. L. BURCKHARDT</div><div class="tiny">SUÍÇO · DISFARÇADO</div></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="tab" style="left:120px;top:60px">UNESCO <b data-in="unesco" data-anim="type" data-dur="6">1985</b></div>
  <div class="headline small" style="top:320px"><span>O QUE TINHA</span><span class="red">NO TESOURO?</span></div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["petra", "siq", "khazneh", "agua", "terremoto"];
export const hits = ["quilometro"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
