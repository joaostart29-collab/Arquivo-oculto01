// Caso 055: Surtsey (Islândia). Batidas = Moments de productions/055-surtsey.
// Palco 1080 x 960. Desenhos são ilustração própria.

const ilha = (w = 600, fumaca = true) => `<svg viewBox="0 0 600 380" width="${w}" height="${w * 380 / 600}">
  <rect width="600" height="380" rx="18" fill="#2b3a4a"/>
  ${fumaca ? `<g fill="#8f99a3" opacity=".85">
    <circle cx="300" cy="120" r="70"/><circle cx="250" cy="90" r="50"/><circle cx="350" cy="80" r="56"/><circle cx="300" cy="40" r="44"/>
  </g>` : ""}
  <path d="M120 270 Q220 170 300 175 Q390 170 480 270 Z" fill="#1c1a1a"/>
  <path d="M265 190 L300 160 L335 190 Z" fill="#c2452d"/>
  <rect y="265" width="600" height="115" rx="0" fill="#1f5a7a"/>
  <path d="M0 280 Q60 270 120 280 T240 280 T360 280 T480 280 T600 280" stroke="#8fc3d8" stroke-width="6" fill="none"/>
</svg>`;

const broto = (w = 260) => `<svg viewBox="0 0 260 260" width="${w}" height="${w}">
  <rect width="260" height="260" rx="20" fill="#1c1a1a"/>
  <path d="M130 220 L130 120" stroke="#6fae5b" stroke-width="10"/>
  <ellipse cx="96" cy="120" rx="38" ry="18" fill="#7cc26a" transform="rotate(-25 96 120)"/>
  <ellipse cx="164" cy="104" rx="38" ry="18" fill="#7cc26a" transform="rotate(25 164 104)"/>
  <circle cx="130" cy="92" r="14" fill="#e7e3f5"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="s01" data-anim="type" data-delay="10" data-dur="8">14/11/1963</b></div>
  <div class="note center" style="top:250px" data-in="islandia" data-anim="rise">SUL DA ISLÂNDIA</div>
  <div class="stamp" style="left:220px;top:470px;font-size:96px" data-in="islandia" data-anim="stamp" data-r="-4" data-delay="60">FUMAÇA NO MAR</div>
</section>

<section class="sc" id="s02">
  <div class="art" style="left:240px;top:90px" data-in="vulcao" data-anim="rise">${ilha(600)}</div>
  <div class="note center" style="top:600px" data-in="vulcao" data-anim="rise" data-delay="40">UM VULCÃO SUBMARINO</div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="ilha" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>O QUÊ</span><em data-in="ilha" data-anim="type" data-delay="6" data-dur="8">ILHA NOVA</em></div>
    <div class="row big"><span>NOME</span><em class="red" data-in="surtsey" data-anim="type" data-dur="8">SURTSEY</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">ERUPÇÃO <b data-in="anos" data-anim="type" data-dur="8">1963 A 1967</b></div>
  <div class="bignum" style="top:300px" data-in="anos" data-anim="type" data-delay="40" data-dur="8">3,5 ANOS</div>
</section>

<section class="sc" id="s05">
  <div class="bignum" style="top:140px" data-in="area" data-anim="type" data-dur="8">2,7 KM²</div>
  <div class="stamp" style="left:250px;top:470px;font-size:90px" data-in="s05" data-anim="stamp" data-r="-3" data-delay="120">SEM VIDA</div>
</section>

<section class="sc" id="s06">
  <div class="stamp" style="left:120px;top:150px;font-size:80px" data-in="sozinha" data-anim="stamp" data-r="-3">ACESSO PROIBIDO</div>
  <div class="note center" style="top:480px" data-in="pesquisadores" data-anim="rise">SÓ PESQUISADORES</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:240px;top:90px" data-in="s07" data-anim="rise" data-delay="20">${ilha(600, false)}</div>
  <div class="note center" style="top:600px" data-in="zero" data-anim="rise">VIDA A PARTIR DO ZERO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">1964 <b data-in="algas" data-anim="type" data-dur="6">ALGAS</b></div>
  <div class="art" style="left:410px;top:230px" data-in="planta" data-anim="rise">${broto(260)}</div>
  <div class="note center" style="top:560px" data-in="planta" data-anim="rise" data-delay="40">1965: A PRIMEIRA PLANTA</div>
</section>

<section class="sc" id="s09">
  <div class="bignum" style="top:150px" data-in="vinte" data-anim="type" data-dur="8">20 ESPÉCIES</div>
  <div class="note center" style="top:440px" data-in="s09" data-anim="rise" data-delay="110">SÓ 10 FICARAM</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">1998 <b data-in="arbusto" data-anim="type" data-dur="8">1º ARBUSTO</b></div>
  <div class="stamp" style="left:150px;top:380px;font-size:64px" data-in="unesco" data-anim="stamp" data-r="-3">PATRIMÔNIO MUNDIAL</div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:150px" data-in="s11" data-anim="rise" data-delay="20">O MAR LEVA DE VOLTA</div>
  <div class="bignum" style="top:330px" data-in="metade" data-anim="type" data-dur="8">METADE</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UMA ILHA</span><span class="red">QUE NASCEU EM 1963</span></div>
  <div class="art" style="left:390px;top:330px" data-in="s12" data-anim="rise" data-delay="20">${broto(260)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["vulcao", "surtsey", "sozinha", "planta", "unesco"];
export const hits = ["area", "metade"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
