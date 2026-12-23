// Caso 052: Pororoca (Amazônia). Batidas = Moments de productions/052-pororoca.
// Palco 1080 x 960. Desenhos são ilustração própria.

const rio = (w = 600, onda = true) => `<svg viewBox="0 0 600 340" width="${w}" height="${w * 340 / 600}">
  <rect width="600" height="340" rx="18" fill="#1d3a2a"/>
  <rect y="0" width="600" height="110" fill="#2f5d3f"/>
  <rect y="110" width="600" height="230" fill="#8a6a3c"/>
  ${onda ? `<path d="M0 230 Q80 150 160 200 Q240 140 320 195 Q400 140 480 200 Q540 160 600 190 L600 340 L0 340 Z" fill="#b8925a"/>
  <path d="M0 230 Q80 150 160 200 Q240 140 320 195 Q400 140 480 200 Q540 160 600 190" stroke="#f2e6c8" stroke-width="8" fill="none"/>` : ""}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O MAR SOBE</span><span class="red">O RIO</span></div>
  <div class="tab" style="left:120px;top:360px">LOCAL <b data-in="s01" data-anim="type" data-delay="10" data-dur="6">AMAZÔNIA</b></div>
  <div class="art" style="left:240px;top:570px" data-in="rio" data-anim="rise">${rio(600, false)}</div>
</section>

<section class="sc" id="s02">
  <div class="art" style="left:200px;top:100px" data-in="onda" data-anim="rise">${rio(680)}</div>
  <div class="note center" style="top:560px" data-in="s02" data-anim="rise" data-delay="90">CONTRA A CORRENTEZA</div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="pororoca" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="pororoca" data-anim="type" data-delay="6" data-dur="8">POROROCA</em></div>
    <div class="row big"><span>ORIGEM</span><em data-in="s03" data-anim="type" data-delay="60" data-dur="6">TUPI</em></div>
    <div class="row big"><span>SIGNIFICA</span><em class="red" data-in="estrondo" data-anim="type" data-dur="8">ESTRONDO</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="mare" data-anim="drop" data-r="1">
    <div class="form-title">COMO ACONTECE</div>
    <div class="row big"><span>SOBE</span><em data-in="mare" data-anim="type" data-delay="6" data-dur="8">MARÉ ALTA</em></div>
    <div class="row big"><span>DESCE</span><em data-in="mare" data-anim="type" data-delay="50" data-dur="8">ÁGUA DO RIO</em></div>
    <div class="row big"><span>RESULTADO</span><em class="red" data-in="s04" data-anim="type" data-delay="110" data-dur="8">PAREDE DE ÁGUA</em></div>
  </div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:140px" data-in="lua" data-anim="rise">LUA CHEIA · LUA NOVA</div>
  <div class="tab" style="left:120px;top:400px">AUGE <b data-in="s05" data-anim="type" data-delay="120" data-dur="8">MARÇO E ABRIL</b></div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">RIO <b data-in="araguari" data-anim="type" data-dur="8">ARAGUARI · AP</b></div>
  <div class="bignum" style="top:280px" data-in="seis" data-anim="type" data-dur="8">ATÉ 6 M</div>
  <div class="note center" style="top:520px" data-in="seis" data-anim="rise" data-delay="40">A MAIS FAMOSA DO BRASIL</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:260px;top:120px;font-size:100px" data-in="sumiu" data-anim="stamp" data-r="-4">SUMIU</div>
  <div class="note center" style="top:460px" data-in="s07" data-anim="rise" data-delay="80">UM CANAL DESVIOU A ÁGUA</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:160px" data-in="s08" data-anim="rise" data-delay="10">ONDE PASSAVA A ONDA</div>
  <div class="stamp" style="left:190px;top:380px;font-size:90px" data-in="terra" data-anim="stamp" data-r="-3">TERRA FIRME</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">RIO <b data-in="capim" data-anim="type" data-dur="8">CAPIM · PA</b></div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="surfe" data-anim="drop" data-r="-1">
    <div class="form-title">CAMPEONATO</div>
    <div class="row big"><span>ESPORTE</span><em data-in="surfe" data-anim="type" data-delay="6" data-dur="8">SURFE</em></div>
    <div class="row big"><span>DESDE</span><em class="red" data-in="surfe" data-anim="type" data-delay="40" data-dur="6">1999</em></div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:120px" data-in="quatro" data-anim="type" data-dur="8">4 M</div>
  <div class="art" style="left:240px;top:380px" data-in="s10" data-anim="rise" data-delay="80">${rio(600)}</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">DESDE <b data-in="s11" data-anim="type" data-delay="70" data-dur="6">2020</b></div>
  <div class="stamp" style="left:170px;top:340px;font-size:80px" data-in="chuva" data-anim="stamp" data-r="-3">MENOS CHUVA</div>
  <div class="note center" style="top:600px" data-in="chuva" data-anim="rise" data-delay="40">ONDA MAIS BAIXA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>LUA E CLIMA</span><span class="red">NA MESMA ONDA</span></div>
  <div class="art" style="left:290px;top:320px" data-in="s12" data-anim="rise" data-delay="20">${rio(500)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["pororoca", "mare", "araguari", "sumiu", "chuva"];
export const hits = ["seis"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
