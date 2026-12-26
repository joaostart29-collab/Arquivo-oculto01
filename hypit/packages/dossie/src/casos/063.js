// Caso 063: Poço Encantado (Itaetê, BA). Batidas = Moments de productions/063-poco-encantado.
// Palco 1080 x 960. Desenhos são ilustração própria.

const poco = (w = 600, luz = true) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#17140f"/>
  <path d="M0 0 L600 0 L600 90 Q450 140 300 120 Q150 140 0 90 Z" fill="#3d342a"/>
  ${luz ? '<path d="M380 0 L420 0 L300 330 L240 330 Z" fill="#f6efc4" opacity=".45"/>' : ""}
  <ellipse cx="300" cy="320" rx="260" ry="60" fill="${luz ? "#1f8fd6" : "#1a2630"}"/>
  ${luz ? '<ellipse cx="270" cy="320" rx="70" ry="18" fill="#7fd0ff"/>' : ""}
  <path d="M0 300 L60 260 L120 300 Z M480 300 L540 250 L600 300 Z" fill="#2a241d"/>
</svg>`;

const peixe = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#1a2630"/>
  <path d="M70 150 Q130 95 200 140 L245 110 L235 150 L245 190 L200 160 Q130 205 70 150 Z" fill="#efe6df"/>
  <path d="M85 150 Q60 135 50 125 M85 152 Q60 165 50 175" stroke="#efe6df" stroke-width="4" fill="none"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">ESTADO <b data-in="bahia" data-anim="type" data-dur="8">BAHIA</b></div>
  <div class="art" style="left:240px;top:300px" data-in="azul" data-anim="rise">${poco(600, true)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="poco" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="poco" data-anim="type" data-delay="6" data-dur="8">POÇO ENCANTADO</em></div>
    <div class="row big"><span>CIDADE</span><em data-in="itaete" data-anim="type" data-dur="6">ITAETÊ</em></div>
    <div class="row big"><span>REGIÃO</span><em class="red" data-in="chapada" data-anim="type" data-dur="8">CHAPADA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:140px" data-in="s03" data-anim="rise" data-delay="10">LAGO NO FUNDO DA GRUTA</div>
  <div class="bignum" style="top:330px" data-in="sessentaum" data-anim="type" data-dur="8">~61 M</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:240px;top:80px" data-in="penumbra" data-anim="rise">${poco(600, false)}</div>
  <div class="note center" style="top:600px" data-in="penumbra" data-anim="rise" data-delay="60">QUASE O ANO TODO NO ESCURO</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">SÓ DE <b data-in="abril" data-anim="type" data-dur="8">ABRIL A SETEMBRO</b></div>
  <div class="art" style="left:240px;top:310px" data-in="raio" data-anim="rise">${poco(600, true)}</div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:160px;font-size:140px" data-in="dez" data-anim="type" data-dur="8">10H · 13H30</div>
  <div class="stamp" style="left:160px;top:460px;font-size:80px" data-in="s06" data-anim="stamp" data-r="-3" data-delay="120">NUBLADO, NADA</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:240px;top:80px" data-in="forte" data-anim="rise">${poco(600, true)}</div>
  <div class="note center" style="top:600px" data-in="forte" data-anim="rise" data-delay="50">O FUNDO APARECE</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:390px;top:80px" data-in="bagre" data-anim="pop">${peixe(300)}</div>
  <div class="note center" style="top:460px" data-in="bagre" data-anim="rise" data-delay="40">BAGRE CEGO</div>
  <div class="note center" style="top:600px" data-in="bagre" data-anim="rise" data-delay="100">ADAPTADO AO ESCURO</div>
</section>

<section class="sc" id="s09">
  <div class="stamp" style="left:180px;top:220px;font-size:96px" data-in="banho" data-anim="stamp" data-r="-4">BANHO PROIBIDO</div>
  <div class="note center" style="top:520px" data-in="s09" data-anim="rise" data-delay="100">NINGUÉM CHEGA À MARGEM</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="10" data-dur="6">2007</b></div>
  <div class="stamp" style="left:260px;top:330px;font-size:110px" data-in="fechada" data-anim="stamp" data-r="-3">FECHADA</div>
  <div class="note center" style="top:620px" data-in="fechada" data-anim="rise" data-delay="60">DEPOIS, REABERTA</div>
</section>

<section class="sc" id="s11">
  <div class="note center" style="top:260px" data-in="so" data-anim="rise">A VIAGEM É PELO RAIO DE LUZ</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A COR APARECE</span><span class="red">POUCAS HORAS POR DIA</span></div>
  <div class="art" style="left:300px;top:340px" data-in="horas" data-anim="rise">${poco(460, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["poco", "chapada", "abril", "bagre", "fechada"];
export const hits = ["sessentaum", "forte"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
