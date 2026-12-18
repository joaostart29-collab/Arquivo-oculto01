// Caso 038: A baleia de 52 hertz (Pacífico Norte). Batidas = Moments de productions/038-baleia-52-hertz.
// Palco 1080 x 960. Desenhos são ilustração própria.

const mar = (w = 760, ondas = true) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#12304a"/>
  <path d="M120 250 Q220 170 400 200 Q480 210 540 180 L600 150 L590 215 L620 260 L540 235 Q420 290 260 285 Q160 285 120 250 Z" fill="#4a6a88"/>
  <circle cx="200" cy="235" r="6" fill="#0c1c2c"/>
  ${ondas ? [1, 2, 3].map(i => `<path d="M${640 + i * 0} ${210 - i * 28} q${30 + i * 18} ${-20} 0 ${-40 - i * 10}" stroke="#e8c040" stroke-width="5" fill="none" transform="translate(${i * 22} ${i * 60}) "/>`).join("") : ""}
</svg>`;

const espectro = (w = 760) => `<svg viewBox="0 0 760 300" width="${w}" height="${w * 300 / 760}">
  <rect width="760" height="300" rx="18" fill="#1b1b22"/>
  <line x1="60" y1="250" x2="720" y2="250" stroke="#888" stroke-width="3"/>
  <rect x="120" y="90" width="200" height="160" fill="#4a6a88"/><text x="130" y="80" fill="#cfe" font-size="26" font-family="monospace">15–25 HZ</text>
  <rect x="520" y="60" width="40" height="190" fill="#c8102e"/><text x="490" y="50" fill="#ff6b6b" font-size="26" font-family="monospace">52 HZ</text>
  <text x="120" y="285" fill="#aaa" font-size="20" font-family="monospace">AZUIS E FIN</text><text x="480" y="285" fill="#aaa" font-size="20" font-family="monospace">ELA</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UMA BALEIA</span><span class="red">QUE CANTA SOZINHA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="baleia" data-anim="rise">${mar(760)}</div>
  <div class="tab" style="left:120px;top:760px">DESDE <b data-in="s01" data-anim="type" data-delay="10" data-dur="6">1989</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="hidrofones" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>OUVIDO POR</span><em data-in="hidrofones" data-anim="type" data-delay="6" data-dur="10">HIDROFONES</em></div>
    <div class="row big"><span>DE QUEM</span><em data-in="hidrofones" data-anim="type" data-delay="30" data-dur="10">MARINHA DOS EUA</em></div>
    <div class="row big"><span>PARA</span><em class="red" data-in="submarinos" data-anim="type" data-dur="10">CAÇAR SUBMARINOS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:120px" data-in="ciencia" data-anim="rise">GRAVAÇÕES LIBERADAS</div>
  <div class="paper index" style="left:160px;top:360px" data-in="watkins" data-anim="drop" data-r="-2">
    <div class="avatar"><b>WW</b></div><div class="index-text"><div class="small-label">WILLIAM WATKINS</div><div class="tiny">BIÓLOGO · WOODS HOLE</div></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:160px;top:120px" data-in="s04" data-anim="fade" data-delay="10">${espectro(760)}</div>
  <div class="bignum" style="top:520px;color:#c8102e" data-in="hertz" data-anim="type" data-dur="8">52 HZ</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:160px" data-in="padrao" data-anim="rise">PADRÃO DE BALEIA</div>
  <div class="stamp" style="left:200px;top:360px;font-size:84px" data-in="alto" data-anim="stamp" data-r="-4">TOM ALTO DEMAIS</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">ONDE <b data-in="woods" data-anim="type" data-dur="8">WOODS HOLE</b></div>
  <div class="bignum" style="top:300px" data-in="woods" data-delay="25" data-anim="type" data-dur="8">12+ ANOS</div>
  <div class="note center" style="top:520px" data-in="doze" data-anim="rise">SEGUINDO O MESMO SOM</div>
</section>

<section class="sc" id="s07">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="agosto" data-anim="drop" data-r="1">
    <div class="form-title">CALENDÁRIO</div>
    <div class="row big"><span>CHEGA</span><em data-in="agosto" data-anim="type" data-delay="6" data-dur="10">AGO – DEZ</em></div>
    <div class="row big"><span>SOME</span><em class="red" data-in="janeiro" data-anim="type" data-dur="10">JAN – FEV</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">ESTUDO <b data-in="s08" data-anim="type" data-delay="10" data-dur="6">2004</b></div>
  <div class="headline small" style="top:260px" data-in="solitaria" data-anim="rise"><span>A BALEIA MAIS</span><span class="red">SOLITÁRIA DO MUNDO</span></div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:160px" data-in="entende" data-anim="rise">NINGUÉM A ENTENDE?</div>
  <div class="stamp" style="left:220px;top:360px;font-size:96px" data-in="entende" data-delay="80" data-anim="stamp" data-r="-4">NÃO PROVADO</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:200px;top:100px;font-size:96px" data-in="viu" data-anim="stamp" data-r="-4">NUNCA VISTA</div>
  <div class="tab" style="left:120px;top:400px">ESPÉCIE <b data-in="desconhecida" data-anim="type" data-dur="8">DESCONHECIDA</b></div>
  <div class="note center" style="top:620px" data-in="hibrido" data-anim="rise">TEORIA: HÍBRIDO</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s11" data-anim="type" data-delay="10" data-dur="6">2010</b></div>
  <div class="note center" style="top:280px" data-in="california" data-anim="rise">SENSORES NA CALIFÓRNIA</div>
  <div class="stamp" style="left:180px;top:460px;font-size:80px" data-in="distantes" data-anim="stamp" data-r="-3">MAIS DE UMA?</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>SOZINHA</span><span class="red">OU NÃO?</span></div>
  <div class="art" style="left:260px;top:330px" data-in="grupo" data-anim="rise">${mar(560, false)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["hidrofones", "hertz", "doze", "solitaria", "california"];
export const hits = ["viu"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
