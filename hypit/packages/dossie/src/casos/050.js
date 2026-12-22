// Caso 050: Gruta do Lago Azul (Bonito, MS). Batidas = Moments de productions/050-gruta-do-lago-azul.
// Palco 1080 x 960. Desenhos são ilustração própria.

const gruta = (w = 760, luz = true) => `<svg viewBox="0 0 760 440" width="${w}" height="${w * 440 / 760}">
  <rect width="760" height="440" rx="18" fill="#2b2118"/>
  <path d="M0 0 H760 V120 Q600 60 520 140 Q420 40 300 130 Q180 50 0 150 Z" fill="#1a130d"/>
  ${luz ? `<path d="M470 0 L560 0 L470 330 L320 330 Z" fill="#fff4c2" opacity=".22"/>` : ""}
  <path d="M60 330 Q380 290 700 330 L700 440 L60 440 Z" fill="#1f7fd0"/>
  <path d="M120 340 Q380 316 640 340" stroke="#8fd3ff" stroke-width="5" fill="none"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UM LAGO DENTRO</span><span class="red">DA CAVERNA</span></div>
  <div class="tab" style="left:120px;top:360px">LOCAL <b data-in="sul" data-anim="type" data-dur="6">BONITO · MS</b></div>
  <div class="art" style="left:260px;top:570px" data-in="caverna" data-anim="rise">${gruta(560)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="azul" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="azul" data-anim="type" data-delay="6" data-dur="8">GRUTA DO LAGO AZUL</em></div>
    <div class="row big"><span>COR</span><em class="red" data-in="tom" data-anim="type" data-dur="8">AZUL FORTE</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:100px" data-in="s03" data-anim="rise" data-delay="20">NÃO É TINTA</div>
  <div class="art" style="left:160px;top:260px" data-in="sol" data-anim="rise">${gruta(760)}</div>
  <div class="tab" style="left:120px;top:740px">ÉPOCA <b data-in="s03" data-anim="type" data-delay="60" data-dur="8">SET A FEV</b></div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:220px;top:160px;font-size:100px" data-in="limpa" data-anim="stamp" data-r="-3">ÁGUA LIMPA</div>
  <div class="note center" style="top:480px" data-in="s04" data-anim="rise" data-delay="80">A LUZ DESCE FUNDO</div>
</section>

<section class="sc" id="s05">
  <div class="bignum" style="top:120px" data-in="noventa" data-anim="type" data-dur="8">~90 M</div>
  <div class="note center" style="top:380px" data-in="noventa" data-anim="rise" data-delay="40">DE PROFUNDIDADE</div>
  <div class="tab" style="left:120px;top:560px">IGUAL A <b data-in="s05" data-anim="type" data-delay="150" data-dur="8">30 ANDARES</b></div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s06" data-anim="type" data-delay="10" data-dur="6">1978</b></div>
  <div class="stamp" style="left:140px;top:340px;font-size:76px" data-in="tombou" data-anim="stamp" data-r="-3">TOMBADA PELO IPHAN</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:120px" data-in="fundo" data-anim="rise">LÁ EMBAIXO</div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="s07" data-anim="drop" data-r="-1" data-delay="70">
    <div class="form-title">EXPEDIÇÃO</div>
    <div class="row big"><span>ANO</span><em data-in="s07" data-anim="type" data-delay="80" data-dur="6">1992</em></div>
    <div class="row big"><span>EQUIPE</span><em class="red" data-in="s07" data-anim="type" data-delay="130" data-dur="8">FRANÇA + BRASIL</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="stamp" style="left:150px;top:100px;font-size:74px" data-in="ossos" data-anim="stamp" data-r="-3">ERA DO GELO</div>
  <div class="paper form" style="left:140px;top:400px;width:800px" data-in="ossos" data-anim="drop" data-r="1" data-delay="40">
    <div class="row big"><span>ACHADO</span><em data-in="ossos" data-anim="type" data-delay="60" data-dur="8">PREGUIÇA-GIGANTE</em></div>
    <div class="row big"><span>ACHADO</span><em class="red" data-in="tigre" data-anim="type" data-dur="8">DENTES-DE-SABRE</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:80px">ALTURA <b data-in="preguica" data-anim="type" data-delay="20" data-dur="8">+ DE 3 M</b></div>
  <div class="bignum" style="top:340px" data-in="doze" data-anim="type" data-dur="8">12 MIL</div>
  <div class="note center" style="top:580px" data-in="doze" data-anim="rise" data-delay="30">ANOS OU MAIS</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:140px" data-in="s10" data-anim="rise" data-delay="20">COMO CHEGARAM LÁ?</div>
  <div class="stamp" style="left:200px;top:340px;font-size:90px" data-in="parar" data-anim="stamp" data-r="-4">SEM RESPOSTA</div>
  <div class="tab" style="left:120px;top:640px">ESTUDO <b data-in="s10" data-anim="type" data-delay="130" data-dur="8">MUSEU NACIONAL</b></div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:130px;top:140px;font-size:66px" data-in="autorizacao" data-anim="stamp" data-r="-3">MERGULHO RESTRITO</div>
  <div class="note center" style="top:480px" data-in="s11" data-anim="rise" data-delay="120">TURISTA SÓ OLHA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>AINDA TEM COISA</span><span class="red">LÁ EMBAIXO</span></div>
  <div class="art" style="left:260px;top:320px" data-in="s12" data-anim="rise" data-delay="20">${gruta(560, false)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["azul", "sol", "noventa", "ossos", "parar"];
export const hits = ["noventa"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
