// Caso 078: Paricutín, o vulcão que nasceu numa plantação de milho (Michoacán, México, 1943).
// Batidas = Moments de productions/078-vulcao-paricutin. Palco 1080 x 960. Desenhos são ilustração própria.

const milharal = (w = 600, racha = false) => `<svg viewBox="0 0 600 360" width="${w}" height="${w * 0.6}">
  <defs><clipPath id="mh${racha ? 1 : 0}"><rect width="600" height="360" rx="18"/></clipPath></defs>
  <g clip-path="url(#mh${racha ? 1 : 0})">
    <rect width="600" height="170" fill="#8fb3c9"/><rect y="170" width="600" height="190" fill="#7a5a34"/>
    ${[40, 110, 180, 250, 320, 390, 460, 530].map((x, i) => `<g transform="translate(${x} ${200 + (i % 2) * 14})"><rect x="-3" y="-40" width="6" height="80" fill="#5f7d2c"/><path d="M0 -10 q-26 -10 -34 -30 M0 0 q26 -10 34 -30 M0 -26 q-18 -14 -20 -34" stroke="#6f9134" stroke-width="7" fill="none"/></g>`).join("")}
    ${racha ? `<path d="M180 340 L250 300 L290 320 L340 280 L420 330" stroke="#1a1008" stroke-width="14" fill="none"/>
      ${[0, 1, 2].map((i) => `<circle cx="${290 + i * 18}" cy="${250 - i * 60}" r="${40 + i * 18}" fill="#bdb6ad" opacity="${0.75 - i * 0.18}"/>`).join("")}` : ""}
  </g>
</svg>`;

const vulcao = (w = 600, alto = 1) => `<svg viewBox="0 0 600 380" width="${w}" height="${w * 380 / 600}">
  <defs><clipPath id="vc${Math.round(alto * 10)}"><rect width="600" height="380" rx="18"/></clipPath></defs>
  <g clip-path="url(#vc${Math.round(alto * 10)})">
    <rect width="600" height="380" fill="#6f7f8f"/>
    <circle cx="300" cy="${330 - 250 * alto}" r="${50 + 40 * alto}" fill="#4a4744" opacity=".85"/>
    <circle cx="350" cy="${300 - 260 * alto}" r="${40 + 30 * alto}" fill="#5c5854" opacity=".8"/>
    <path d="M${300 - 270 * alto} 380 L${300 - 40 * alto} ${380 - 280 * alto} H${300 + 40 * alto} L${300 + 270 * alto} 380 Z" fill="#2b2522"/>
    <path d="M${300 - 40 * alto} ${380 - 280 * alto} H${300 + 40 * alto} L${300 + 20 * alto} ${380 - 260 * alto} H${300 - 20 * alto} Z" fill="#e0662a"/>
    <rect y="350" width="600" height="30" fill="#3b3330"/>
  </g>
</svg>`;

const igreja = (w = 600) => `<svg viewBox="0 0 600 380" width="${w}" height="${w * 380 / 600}">
  <rect width="600" height="380" rx="18" fill="#8fa1b0"/>
  <g fill="#cbbfa9" stroke="#8c806c" stroke-width="4">
    <rect x="170" y="90" width="80" height="210"/><path d="M170 90 L210 40 L250 90 Z"/>
    <rect x="350" y="150" width="80" height="150"/>
    <rect x="250" y="170" width="100" height="130"/><path d="M280 300 V230 Q300 205 320 230 V300 Z" fill="#3b3330"/>
  </g>
  <path d="M0 270 Q60 240 120 268 T240 262 T360 272 T480 258 T600 268 V380 H0 Z" fill="#1d1a18"/>
  <path d="M30 300 l30 -12 l22 14 M200 320 l40 -14 l26 12 M420 310 l34 -10 l20 12" stroke="#3a3430" stroke-width="6" fill="none"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="s01" data-anim="type" data-delay="8" data-dur="10">20 FEV 1943</b></div>
  <div class="note center" style="top:240px" data-in="mexico" data-anim="rise">MÉXICO</div>
  <div class="art" style="left:240px;top:340px" data-in="milho" data-anim="rise">${milharal(600, true)}</div>
  <div class="note center" style="top:730px" data-in="milho" data-anim="rise" data-delay="40">O CHÃO INCHOU E RACHOU</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:130px;width:800px" data-in="pulido" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>QUEM</span><em data-in="pulido" data-anim="type" data-delay="6" data-dur="10">DIONISIO PULIDO</em></div>
    <div class="row big"><span>ESTADO</span><em data-in="michoacan" data-anim="type" data-dur="8">MICHOACÁN</em></div>
    <div class="row big"><span>VILA</span><em class="red" data-in="vila" data-anim="type" data-dur="8">PARICUTÍN</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:240px;top:80px" data-in="fumaca" data-anim="rise">${milharal(600, true)}</div>
  <div class="tab" style="left:120px;top:460px" data-in="horas" data-anim="fade">EM <b>24 HORAS</b></div>
  <div class="bignum" style="top:600px" data-in="cinquenta" data-anim="type" data-dur="8">50 M</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:240px;top:90px" data-in="vulcao" data-anim="rise">${vulcao(600, 0.55)}</div>
  <div class="stamp" style="left:200px;top:520px;font-size:110px" data-in="nome" data-anim="stamp" data-r="-3">PARICUTÍN</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:120px" data-in="ano" data-anim="rise">EM UM ANO</div>
  <div class="bignum" style="top:260px" data-in="altura" data-anim="type" data-dur="8">336 M</div>
  <div class="note center" style="top:520px" data-in="altura" data-anim="rise" data-delay="50">QUASE UM PRÉDIO DE 100 ANDARES</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="s06" data-anim="type" data-delay="8" data-dur="8">JUN 1943</b></div>
  <div class="note center" style="top:240px" data-in="lava" data-anim="rise">A LAVA CHEGA À VILA</div>
  <div class="note center" style="top:370px" data-in="sanjuan" data-anim="rise">1944: A CIDADE COBERTA</div>
  <div class="stamp" style="left:60px;top:510px;font-size:58px" data-in="sanjuan" data-anim="stamp" data-delay="30" data-r="-2">SAN JUAN PARANGARICUTIRO</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:240px;top:90px" data-in="torres" data-anim="rise">${igreja(600)}</div>
  <div class="note center" style="top:580px" data-in="torres" data-anim="rise" data-delay="30">SOBRARAM AS TORRES DA IGREJA</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:200px" data-in="s08" data-anim="rise" data-delay="10">NINGUÉM MORREU PELA LAVA</div>
  <div class="note center" style="top:360px" data-in="cientistas" data-anim="rise">CIENTISTAS DO MÉXICO E DOS EUA</div>
  <div class="stamp" style="left:190px;top:520px;font-size:96px" data-in="anos" data-anim="stamp" data-r="-3">ANOS DE ESTUDO</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ERUPÇÃO <b data-in="s09" data-anim="type" data-delay="8" data-dur="10">1943 A 1952</b></div>
  <div class="bignum" style="top:220px" data-in="nove" data-anim="type" data-dur="8">9 ANOS</div>
  <div class="note center" style="top:470px" data-in="final" data-anim="rise">CONE FINAL: 424 METROS</div>
  <div class="note center sm" style="top:590px" data-in="final" data-anim="rise" data-delay="40">ACIMA DA ANTIGA PLANTAÇÃO</div>
</section>

<section class="sc" id="s10">
  <div class="art" style="left:240px;top:90px" data-in="acompanhado" data-anim="rise">${vulcao(600, 1)}</div>
  <div class="note center" style="top:580px" data-in="acompanhado" data-anim="rise" data-delay="30">DO PRIMEIRO DIA AO FIM</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:160px;width:800px" data-in="dionisio" data-anim="drop" data-r="1">
    <div class="form-title">DIONISIO PULIDO</div>
    <div class="row big"><span>VIU</span><em data-in="dionisio" data-anim="type" data-delay="30" data-dur="8">O PRIMEIRO DIA</em></div>
    <div class="row big"><span>PLANTAÇÃO</span><em class="red" data-in="debaixo" data-anim="type" data-dur="8">SOB O VULCÃO</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UM VULCÃO</span><span class="red">NASCEU NUM MILHARAL</span></div>
  <div class="art" style="left:290px;top:330px" data-in="campo" data-anim="rise">${vulcao(500, 0.8)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["pulido", "cinquenta", "altura", "torres", "final"];
export const hits = ["nome", "sanjuan"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
