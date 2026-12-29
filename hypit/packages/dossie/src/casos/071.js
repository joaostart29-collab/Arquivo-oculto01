// Caso 071: Lago Hillier, o lago cor-de-rosa (Middle Island, Australia). Batidas = Moments de productions/071-lago-hillier.
// Palco 1080 x 960. Desenhos são ilustração própria.

const lago = (w = 600, cor = "#f28bb4") => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#1f5fa8"/>
  <path d="M0 300 Q150 270 300 300 T600 300" stroke="#4d8fd6" stroke-width="6" fill="none" opacity=".6"/>
  <path d="M60 60 Q300 10 540 70 Q580 180 520 250 Q300 300 90 250 Q30 160 60 60 Z" fill="#2f6b34"/>
  <path d="M120 230 Q300 270 500 225 L520 250 Q300 300 90 250 Z" fill="#e9dcb2"/>
  <ellipse cx="300" cy="160" rx="170" ry="70" fill="${cor}"/>
  <ellipse cx="300" cy="160" rx="170" ry="70" fill="none" stroke="#f4eadc" stroke-width="8"/>
</svg>`;

const micro = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#1d1a14"/>
  <circle cx="150" cy="150" r="110" fill="#f6c7da" stroke="#f4eadc" stroke-width="8"/>
  <g fill="#d6336c"><rect x="90" y="110" width="60" height="18" rx="9"/><rect x="160" y="160" width="60" height="18" rx="9" transform="rotate(30 190 169)"/><rect x="110" y="190" width="50" height="16" rx="8"/></g>
  <g fill="#3fa34d"><circle cx="190" cy="105" r="16"/><circle cx="95" cy="165" r="13"/></g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="australia" data-anim="type" data-dur="8">AUSTRÁLIA</b></div>
  <div class="art" style="left:240px;top:230px" data-in="rosa" data-anim="rise">${lago(600)}</div>
  <div class="note center" style="top:690px" data-in="rosa" data-anim="rise" data-delay="40">COLADO NO MAR AZUL</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="hillier" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LAGO</span><em data-in="hillier" data-anim="type" data-delay="6" data-dur="8">HILLIER</em></div>
    <div class="row big"><span>ILHA</span><em data-in="middle" data-anim="type" data-dur="8">MIDDLE ISLAND</em></div>
    <div class="row big"><span>ARQUIPÉLAGO</span><em class="red" data-in="middle" data-anim="type" data-delay="45" data-dur="8">RECHERCHE</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="bignum" style="top:130px" data-in="seiscentos" data-anim="type" data-dur="8">600 M</div>
  <div class="note center" style="top:330px" data-in="seiscentos" data-anim="rise" data-delay="25">DE COMPRIMENTO</div>
  <div class="art" style="left:300px;top:450px" data-in="areia" data-anim="rise">${lago(480)}</div>
</section>

<section class="sc" id="s04">
  <div class="paper form" style="left:140px;top:200px;width:800px" data-in="flinders" data-anim="drop" data-r="1">
    <div class="form-title">PRIMEIRO REGISTRO</div>
    <div class="row big"><span>QUEM</span><em data-in="flinders" data-anim="type" data-delay="6" data-dur="10">MATTHEW FLINDERS</em></div>
    <div class="row big"><span>QUANDO</span><em class="red" data-in="flinders" data-anim="type" data-delay="60" data-dur="8">JANEIRO DE 1802</em></div>
  </div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">O NOME <b data-in="william" data-anim="type" data-dur="10">WILLIAM HILLIER</b></div>
  <div class="note center" style="top:300px" data-in="william" data-anim="rise" data-delay="40">MARINHEIRO DO NAVIO</div>
  <div class="note center" style="top:430px" data-in="william" data-anim="rise" data-delay="70">MORREU NA VIAGEM</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:160px" data-in="salgada" data-anim="rise">MAIS SALGADA QUE O MAR</div>
  <div class="tab" style="left:120px;top:340px">SUSPEITA <b data-in="alga" data-anim="type" data-dur="6">UMA ALGA</b></div>
  <div class="note center" style="top:520px" data-in="alga" data-anim="rise" data-delay="30">DUNALIELLA SALINA</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="10" data-dur="6">2015</b></div>
  <div class="note center" style="top:260px" data-in="amostras" data-anim="rise">AMOSTRAS DO LAGO</div>
  <div class="stamp" style="left:380px;top:430px;font-size:130px" data-in="amostras" data-anim="stamp" data-delay="60" data-r="-4">DNA</div>
</section>

<section class="sc" id="s08">
  <div class="bignum" style="top:110px" data-in="bacteria" data-anim="type" data-dur="6">1/3</div>
  <div class="note center" style="top:320px" data-in="bacteria" data-anim="rise" data-delay="30">SALINIBACTER RUBER</div>
  <div class="art" style="left:390px;top:440px" data-in="pigmento" data-anim="pop">${micro(300)}</div>
</section>

<section class="sc" id="s09">
  <div class="stamp" style="left:330px;top:150px;font-size:100px" data-in="mistura" data-anim="stamp" data-r="-3">MISTURA</div>
  <div class="note center" style="top:330px" data-in="mistura" data-anim="rise" data-delay="20">DE MICRÓBIOS QUE AGUENTAM SAL</div>
  <div class="art" style="left:300px;top:480px" data-in="s09" data-anim="rise" data-delay="90">${lago(480)}</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="10" data-dur="6">2025</b></div>
  <div class="art" style="left:240px;top:230px" data-in="perdeu" data-anim="rise">${lago(600, "#c9a6b4")}</div>
  <div class="stamp" style="left:330px;top:690px;font-size:100px" data-in="chuva" data-anim="stamp" data-r="-4">CHUVA</div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:170px;top:180px;font-size:100px" data-in="temporaria" data-anim="stamp" data-r="-3">TEMPORÁRIO?</div>
  <div class="note center" style="top:430px" data-in="evaporar" data-anim="rise">A ÁGUA EVAPORA</div>
  <div class="note center" style="top:550px" data-in="evaporar" data-anim="rise" data-delay="40">O SAL SOBE</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UM LAGO QUE</span><span class="red">DEPENDE DO SAL</span></div>
  <div class="art" style="left:300px;top:340px" data-in="depende" data-anim="rise">${lago(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["hillier", "flinders", "alga", "bacteria", "perdeu"];
export const hits = ["amostras", "chuva"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
