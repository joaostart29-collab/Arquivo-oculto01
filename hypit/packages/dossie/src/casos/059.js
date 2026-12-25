// Caso 059: Sino Tsar (Kremlin, Moscou). Batidas = Moments de productions/059-sino-tsar.
// Palco 1080 x 960. Desenhos são ilustração própria.

const sino = (w = 420, quebrado = true) => `<svg viewBox="0 0 400 400" width="${w}" height="${w}">
  <rect width="400" height="400" rx="20" fill="#2a2f3f"/>
  <rect x="60" y="340" width="280" height="30" fill="#6b6255"/>
  <path d="M180 60 L220 60 L220 80 L180 80 Z" fill="#8a7a4a"/>
  <path d="M200 75 Q120 80 115 180 Q110 270 70 330 L330 330 Q290 270 285 180 Q280 80 200 75 Z" fill="#a8925a"/>
  <path d="M90 300 L310 300" stroke="#7a6a3e" stroke-width="8"/>
  <path d="M120 200 L280 200" stroke="#7a6a3e" stroke-width="5"/>
  ${quebrado ? '<path d="M250 330 L270 270 L300 255 L330 330 Z" fill="#2a2f3f"/><path d="M300 360 L325 300 L355 290 L375 360 Z" fill="#a8925a"/>' : ""}
</svg>`;

const fogo = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#2a1f1f"/>
  <path d="M150 50 Q200 120 190 170 Q230 150 220 110 Q270 170 240 230 Q210 270 150 270 Q90 270 60 230 Q30 170 80 120 Q80 160 110 170 Q90 110 150 50 Z" fill="#e0662a"/>
  <path d="M150 140 Q185 190 170 230 Q160 255 150 255 Q120 255 115 225 Q110 195 150 140 Z" fill="#f2c94c"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">LOCAL <b data-in="kremlin" data-anim="type" data-dur="8">KREMLIN · MOSCOU</b></div>
  <div class="art" style="left:360px;top:250px" data-in="s01" data-anim="rise" data-delay="40">${sino(360, false)}</div>
  <div class="stamp" style="left:220px;top:700px;font-size:84px" data-in="nunca" data-anim="stamp" data-r="-4">NUNCA TOCOU</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="tsar" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="tsar" data-anim="type" data-delay="6" data-dur="8">SINO TSAR</em></div>
    <div class="row big"><span>PESO</span><em class="red" data-in="peso" data-anim="type" data-dur="6">~202 T</em></div>
    <div class="row big"><span>ALTURA</span><em data-in="peso" data-anim="type" data-delay="60" data-dur="6">6,14 M</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ENCOMENDA <b data-in="anna" data-anim="type" data-dur="8">ANNA IVANOVNA</b></div>
  <div class="bignum" style="top:320px" data-in="anna" data-anim="rise" data-delay="50">1730</div>
</section>

<section class="sc" id="s04">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="ivan" data-anim="drop" data-r="-1">
    <div class="form-title">FUNDIDORES</div>
    <div class="row big"><span>PAI</span><em data-in="ivan" data-anim="type" data-delay="6" data-dur="8">IVAN MOTORIN</em></div>
    <div class="row big"><span>FILHO</span><em class="red" data-in="mikhail" data-anim="type" data-dur="6">MIKHAIL</em></div>
  </div>
  <div class="note center" style="top:620px" data-in="s04" data-anim="rise" data-delay="150">FUNDIDO NUM POÇO</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">1735 <b data-in="s05" data-anim="type" data-delay="10" data-dur="8">IVAN MORRE</b></div>
  <div class="stamp" style="left:240px;top:380px;font-size:96px" data-in="novembro" data-anim="stamp" data-r="-3">PRONTO</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:330px;top:100px" data-in="s06" data-anim="rise" data-delay="20">${sino(420, false)}</div>
  <div class="note center" style="top:600px" data-in="madeira" data-anim="rise">CERCADO DE MADEIRA</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">MAIO <b data-in="incendio" data-anim="type" data-dur="6">1737</b></div>
  <div class="art" style="left:390px;top:260px" data-in="fogo" data-anim="pop">${fogo(300)}</div>
  <div class="stamp" style="left:250px;top:640px;font-size:90px" data-in="fogo" data-anim="stamp" data-r="-4" data-delay="20">INCÊNDIO</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:180px" data-in="agua" data-anim="rise">ÁGUA FRIA NO METAL QUENTE</div>
  <div class="stamp" style="left:270px;top:420px;font-size:110px" data-in="rachou" data-anim="stamp" data-r="-5">RACHOU</div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:330px;top:60px" data-in="pedaco" data-anim="rise">${sino(400, true)}</div>
  <div class="bignum" style="top:500px;font-size:140px" data-in="pedaco" data-anim="type" data-delay="30" data-dur="8">11,5 T</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:150px" data-in="cem" data-anim="type" data-dur="8">~100 ANOS</div>
  <div class="tab" style="left:200px;top:480px">1836 <b data-in="montferrand" data-anim="type" data-dur="8">MONTFERRAND</b></div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:330px;top:80px" data-in="pedestal" data-anim="rise">${sino(420, true)}</div>
  <div class="note center" style="top:600px" data-in="pedestal" data-anim="rise" data-delay="60">NO PEDESTAL ATÉ HOJE</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>200 TONELADAS</span><span class="red">NENHUM SOM</span></div>
  <div class="art" style="left:400px;top:330px" data-in="silencio" data-anim="rise">${sino(280, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["tsar", "ivan", "incendio", "agua", "montferrand"];
export const hits = ["nunca", "rachou"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
