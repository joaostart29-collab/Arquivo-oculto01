// Caso 046: Linhas de Nazca (Peru). Batidas = Moments de productions/046-linhas-de-nazca.
// Palco 1080 x 960. Desenhos são ilustração própria.

const deserto = (w = 760, fig = true) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#a8744a"/>
  <g stroke="#e8cfa8" stroke-width="6" fill="none" stroke-linecap="round">
    <line x1="20" y1="380" x2="740" y2="60"/><path d="M60 60 L300 400 L420 60"/>
    ${fig ? `<path d="M470 210 q40 -60 90 -20 q30 30 80 -10 M560 190 l0 90 M560 280 l-30 40 M560 280 l30 40 M520 230 q-60 20 -80 -30 M600 230 q60 20 80 -30 M560 190 l-10 -60"/>` : ""}
  </g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>DESENHOS GIGANTES</span><span class="red">NO DESERTO</span></div>
  <div class="tab" style="left:120px;top:360px">PAÍS <b data-in="peru" data-anim="type" data-dur="6">PERU</b></div>
  <div class="art" style="left:160px;top:560px" data-in="cima" data-anim="rise">${deserto(760)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="nazca" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="nazca" data-anim="type" data-delay="6" data-dur="8">NAZCA</em></div>
    <div class="row big"><span>AUTORES</span><em data-in="s02" data-anim="type" data-delay="70" data-dur="8">POVO NAZCA</em></div>
    <div class="row big"><span>IDADE</span><em class="red" data-in="anos" data-anim="type" data-dur="8">~2.000 ANOS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:100px" data-in="s03" data-anim="rise" data-delay="20">RETAS DE QUILÔMETROS</div>
  <div class="art" style="left:160px;top:260px" data-in="beija" data-anim="rise">${deserto(760)}</div>
  <div class="tab" style="left:120px;top:720px">FIGURA <b data-in="beija" data-anim="type" data-delay="10" data-dur="8">BEIJA-FLOR</b></div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">TÉCNICA <b data-in="simples" data-anim="type" data-dur="8">SIMPLES</b></div>
  <div class="paper form" style="left:140px;top:280px;width:800px" data-in="claro" data-anim="drop" data-r="1">
    <div class="row big"><span>TIRAR</span><em data-in="claro" data-anim="type" data-delay="6" data-dur="8">PEDRAS ESCURAS</em></div>
    <div class="row big"><span>REVELAR</span><em class="red" data-in="claro" data-anim="type" data-delay="60" data-dur="8">CHÃO CLARO</em></div>
  </div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:160px" data-in="chuva" data-anim="rise">QUASE SEM CHUVA</div>
  <div class="stamp" style="left:240px;top:380px;font-size:100px" data-in="seculos" data-anim="stamp" data-r="-4">SÉCULOS</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s06" data-anim="type" data-delay="10" data-dur="6">1994</b></div>
  <div class="stamp" style="left:140px;top:340px;font-size:76px" data-in="patrimonio" data-anim="stamp" data-r="-3">PATRIMÔNIO MUNDIAL</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:120px" data-in="s07" data-anim="rise" data-delay="20">PARA QUE SERVIAM?</div>
  <div class="paper form" style="left:140px;top:300px;width:800px" data-in="rituais" data-anim="drop" data-r="-1">
    <div class="form-title">TEORIA</div>
    <div class="row big"><span>LIGADAS A</span><em data-in="rituais" data-anim="type" data-delay="6" data-dur="8">RITUAIS</em></div>
    <div class="row big"><span>E À</span><em class="red" data-in="rituais" data-anim="type" data-delay="50" data-dur="8">BUSCA POR ÁGUA</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:160px" data-in="s08" data-anim="rise" data-delay="20">OUTRA IDEIA</div>
  <div class="stamp" style="left:240px;top:360px;font-size:100px" data-in="caminhos" data-anim="stamp" data-r="-3">CAMINHOS</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="10" data-dur="6">2024</b></div>
  <div class="paper index" style="left:160px;top:260px" data-in="yamagata" data-anim="drop" data-r="-2">
    <div class="avatar"><b>Y</b></div><div class="index-text"><div class="small-label">UNIV. DE YAMAGATA</div><div class="tiny">JAPÃO · COM IA</div></div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:140px" data-in="trezentos" data-anim="type" data-dur="8">303</div>
  <div class="note center" style="top:380px" data-in="trezentos" data-anim="rise" data-delay="30">FIGURAS NOVAS</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="60" data-dur="6">2014</b></div>
  <div class="stamp" style="left:160px;top:320px;font-size:84px" data-in="proibida" data-anim="stamp" data-r="-4">ÁREA PROIBIDA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>AINDA HÁ DESENHOS</span><span class="red">ESCONDIDOS</span></div>
  <div class="art" style="left:260px;top:320px" data-in="escondidos" data-anim="rise">${deserto(560, false)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["nazca", "beija", "claro", "rituais", "trezentos"];
export const hits = ["trezentos"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
