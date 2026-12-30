// Caso 073: Moais da Ilha de Páscoa (Rapa Nui, Chile). Batidas = Moments de productions/073-moais-da-ilha-de-pascoa.
// Palco 1080 x 960. Desenhos são ilustração própria.

const moai = (w = 220, cor = "#7d7468", topo = false) => `<svg viewBox="0 0 200 360" width="${w}" height="${w * 1.8}">
  ${topo ? `<rect x="52" y="0" width="96" height="34" rx="14" fill="#a8452f"/>` : ""}
  <path d="M60 34 Q100 22 140 34 L150 120 Q152 170 140 210 L146 330 L54 330 L60 210 Q48 170 50 120 Z" fill="${cor}"/>
  <rect x="56" y="96" width="88" height="22" rx="6" fill="#4d463d"/>
  <path d="M96 116 L88 196 Q100 206 112 196 L104 116 Z" fill="#5f574c"/>
  <rect x="78" y="222" width="44" height="12" rx="5" fill="#4d463d"/>
  <rect x="38" y="110" width="14" height="80" rx="6" fill="#6a6156"/>
  <rect x="148" y="110" width="14" height="80" rx="6" fill="#6a6156"/>
  <rect x="30" y="330" width="140" height="26" rx="4" fill="#3b352d"/>
</svg>`;

const ilha = (w = 520) => `<svg viewBox="0 0 520 380" width="${w}" height="${w * 380 / 520}">
  <rect width="520" height="380" rx="18" fill="#12324a"/>
  ${[0, 1, 2, 3].map((i) => `<path d="M${20 + i * 40} ${60 + i * 80} q30 -12 60 0 t60 0" stroke="#2f6b8f" stroke-width="4" fill="none" opacity=".6"/>`).join("")}
  <path d="M150 300 L260 90 L400 280 Q300 330 150 300 Z" fill="#6d8f4e" stroke="#c8b98a" stroke-width="6"/>
  <circle cx="262" cy="118" r="16" fill="#4f6b38"/><circle cx="380" cy="268" r="14" fill="#4f6b38"/><circle cx="170" cy="292" r="14" fill="#4f6b38"/>
</svg>`;

const cratera = (w = 600) => `<svg viewBox="0 0 600 340" width="${w}" height="${w * 340 / 600}">
  <rect width="600" height="340" rx="18" fill="#1d2430"/>
  <path d="M0 300 Q120 90 300 110 Q480 90 600 300 Z" fill="#6b5d48"/>
  <path d="M80 300 Q200 170 300 180 Q400 170 520 300 Z" fill="#4a4033"/>
  ${[0, 1, 2, 3].map((i) => `<g transform="translate(${150 + i * 85} ${200 + (i % 2) * 18}) rotate(${-70 + i * 8})"><rect width="26" height="80" rx="10" fill="#857a69"/><rect x="2" y="18" width="22" height="7" fill="#4d463d"/></g>`).join("")}
</svg>`;

const cordas = (w = 600) => `<svg viewBox="0 0 600 420" width="${w}" height="${w * 0.7}">
  <rect width="600" height="420" rx="18" fill="#1d2430"/>
  <rect x="0" y="360" width="600" height="60" fill="#4a4033"/>
  <g transform="translate(250 80) rotate(-6 50 140)"><path d="M20 10 Q50 0 80 10 L88 150 Q90 200 84 280 L16 280 Q10 200 12 150 Z" fill="#7d7468"/><rect x="16" y="60" width="68" height="14" fill="#4d463d"/></g>
  <path d="M300 120 L80 330" stroke="#d9c38a" stroke-width="6"/><path d="M300 120 L520 330" stroke="#d9c38a" stroke-width="6"/><path d="M300 200 L300 360" stroke="#d9c38a" stroke-width="6" opacity=".7"/>
  ${[70, 110, 490, 530].map((x) => `<g transform="translate(${x} 300)"><circle cx="0" cy="0" r="14" fill="#c8b98a"/><rect x="-10" y="14" width="20" height="46" rx="8" fill="#c8b98a"/></g>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">OCEANO <b data-in="pacifico" data-anim="type" data-dur="8">PACÍFICO</b></div>
  <div class="art" style="left:430px;top:190px" data-in="s01" data-anim="rise" data-delay="20">${moai(220)}</div>
  <div class="note center" style="top:620px" data-in="novecentas" data-anim="rise">QUASE 900 ESTÁTUAS DE PEDRA</div>
  <div class="note center" style="top:730px" data-in="dez" data-anim="rise">A MAIS ALTA DE PÉ: QUASE 10 METROS</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="moais" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>ESTÁTUAS</span><em data-in="moais" data-anim="type" data-delay="6" data-dur="6">MOAIS</em></div>
    <div class="row big"><span>ILHA</span><em data-in="rapanui" data-anim="type" data-dur="10">PÁSCOA · RAPA NUI</em></div>
    <div class="row big"><span>PAÍS</span><em data-in="chile" data-anim="type" data-dur="6">CHILE</em></div>
    <div class="row big"><span>DISTÂNCIA</span><em class="red" data-in="chile" data-anim="type" data-delay="50" data-dur="8">+3.500 KM</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">NAVEGADOR <b data-in="roggeveen" data-anim="type" data-dur="10">JACOB ROGGEVEEN</b></div>
  <div class="art" style="left:280px;top:220px" data-in="roggeveen" data-anim="rise" data-delay="30">${ilha(520)}</div>
  <div class="stamp" style="left:200px;top:680px;font-size:80px" data-in="domingo" data-anim="stamp" data-r="-3">PÁSCOA DE 1722</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">PEDREIRA <b data-in="raraku" data-anim="type" data-dur="10">RANO RARAKU</b></div>
  <div class="art" style="left:240px;top:220px" data-in="pedreira" data-anim="rise">${cratera(600)}</div>
  <div class="note center" style="top:660px" data-in="cinza" data-anim="rise">CINZA VULCÂNICA ENDURECIDA</div>
</section>

<section class="sc" id="s05">
  <div class="bignum" style="top:110px" data-in="tilburg" data-anim="type" data-delay="40" data-dur="6">887</div>
  <div class="note center" style="top:320px" data-in="tilburg" data-anim="rise">LEVANTAMENTO DE JO ANNE VAN TILBURG</div>
  <div class="stamp" style="left:160px;top:480px;font-size:84px" data-in="metade" data-anim="stamp" data-r="-3">QUASE METADE</div>
  <div class="note center" style="top:690px" data-in="metade" data-anim="rise" data-delay="40">NUNCA SAIU DA PEDREIRA</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">MOAI <b data-in="gigante" data-anim="type" data-dur="8">GIGANTE</b></div>
  <div class="bignum" style="top:230px" data-in="vinte" data-anim="type" data-dur="6">~21 M</div>
  <div class="note center" style="top:450px" data-in="gigante" data-anim="rise" data-delay="30">INACABADO</div>
  <div class="note center" style="top:570px" data-in="vinte" data-anim="rise" data-delay="60">NUNCA FOI SOLTO DA ROCHA</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:160px" data-in="toneladas" data-anim="rise">TONELADAS DE PEDRA</div>
  <div class="note center" style="top:270px" data-in="toneladas" data-anim="rise" data-delay="30">ATÉ A BEIRA DO MAR?</div>
  <div class="stamp" style="left:120px;top:470px;font-size:92px" data-in="andaram" data-anim="stamp" data-r="-3">ELES ANDARAM</div>
  <div class="note center" style="top:720px" data-in="andaram" data-anim="rise" data-delay="40">DIZ A TRADIÇÃO DE RAPA NUI</div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:130px;width:800px" data-in="hunt" data-anim="drop" data-r="1">
    <div class="form-title">TESTE DE 2012</div>
    <div class="row big"><span>QUEM</span><em data-in="hunt" data-anim="type" data-delay="6" data-dur="8">TERRY HUNT</em></div>
    <div class="row big"><span>E</span><em data-in="hunt" data-anim="type" data-delay="45" data-dur="8">CARL LIPO</em></div>
    <div class="row big"><span>RÉPLICA</span><em class="red" data-in="replica" data-anim="type" data-dur="8">5 TONELADAS</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:240px;top:120px" data-in="tres" data-anim="rise">${cordas(600)}</div>
  <div class="note center" style="top:580px" data-in="tres" data-anim="rise" data-delay="20">3 CORDAS</div>
  <div class="note center" style="top:690px" data-in="dezoito" data-anim="rise">18 PESSOAS</div>
  <div class="stamp" style="left:250px;top:790px;font-size:64px" data-in="andando" data-anim="stamp" data-r="-2">ANDANDO</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:110px" data-in="cem" data-anim="type" data-dur="6">100 M</div>
  <div class="note center" style="top:320px" data-in="quarenta" data-anim="rise">EM 40 MINUTOS</div>
  <div class="paper form" style="left:190px;top:470px;width:700px" data-in="estudo" data-anim="drop" data-r="-1">
    <div class="row big"><span>ANO</span><em class="red" data-in="estudo" data-anim="type" data-delay="10" data-dur="10">2025 · ESTUDO</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:160px" data-in="s11" data-anim="rise" data-delay="10">VAN TILBURG NÃO SE CONVENCEU</div>
  <div class="stamp" style="left:150px;top:330px;font-size:62px" data-in="exibicao" data-anim="stamp" data-r="-3">"NÚMERO DE EXIBIÇÃO"</div>
  <div class="note center" style="top:600px" data-in="discussao" data-anim="rise">A DISCUSSÃO CONTINUA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>QUASE 900 ESTÁTUAS</span><span class="red">COMO CHEGARAM LÁ?</span></div>
  <div class="art" style="left:330px;top:330px" data-in="chegaram" data-anim="rise">${moai(120, "#7d7468", true)}</div>
  <div class="art" style="left:520px;top:360px" data-in="chegaram" data-anim="rise" data-delay="20">${moai(110)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["moais", "raraku", "tilburg", "hunt", "dezoito"];
export const hits = ["andaram", "exibicao"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
