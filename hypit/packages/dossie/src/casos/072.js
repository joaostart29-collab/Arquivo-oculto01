// Caso 072: Escadaria Selaron (Rio de Janeiro, RJ). Batidas = Moments de productions/072-escadaria-selaron.
// Palco 1080 x 960. Desenhos são ilustração própria.

const CORES = ["#d62828", "#f2c230", "#2f9e44", "#1f5fa8", "#f4eadc", "#e76f51", "#2b56b8"];
const escada = (w = 600, gasta = false) => {
  let g = "";
  for (let i = 0; i < 8; i++) {
    const y = 330 - i * 38, x = 60 + i * 30, len = 480 - i * 60;
    for (let k = 0; k < len / 30; k++) {
      const c = gasta ? (k % 2 ? "#5a5248" : "#6a6157") : CORES[(i * 3 + k) % CORES.length];
      g += `<rect x="${x + k * 30}" y="${y}" width="28" height="18" fill="${c}"/>`;
    }
    g += `<rect x="${x}" y="${y + 18}" width="${len}" height="18" fill="${gasta ? "#3e3830" : "#c33"}" opacity=".85"/>`;
  }
  return `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}"><rect width="600" height="400" rx="18" fill="#1d2430"/>${g}</svg>`;
};

const azulejos = (w = 480, cores = CORES) => `<svg viewBox="0 0 480 160" width="${w}" height="${w / 3}">
  ${cores.slice(0, 4).map((c, i) => `<g transform="translate(${i * 120 + 6} 6)"><rect width="108" height="108" rx="6" fill="${c}"/><circle cx="54" cy="54" r="26" fill="none" stroke="#1d1a14" stroke-width="6" opacity=".5"/><path d="M0 0 L108 108 M108 0 L0 108" stroke="#1d1a14" stroke-width="3" opacity=".3"/></g>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">CIDADE <b data-in="rio" data-anim="type" data-dur="8">RIO DE JANEIRO</b></div>
  <div class="art" style="left:240px;top:220px" data-in="s01" data-anim="rise" data-delay="20">${escada(600)}</div>
  <div class="note center" style="top:660px" data-in="doismil" data-anim="rise">+ DE 2 MIL AZULEJOS</div>
  <div class="note center" style="top:770px" data-in="sessenta" data-anim="rise">+ DE 60 PAÍSES</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="escadaria" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LUGAR</span><em data-in="escadaria" data-anim="type" data-delay="6" data-dur="10">ESCADARIA SELARÓN</em></div>
    <div class="row big"><span>LIGA</span><em data-in="lapa" data-anim="type" data-dur="10">LAPA · SANTA TERESA</em></div>
    <div class="row big"><span>DEGRAUS</span><em class="red" data-in="lapa" data-anim="type" data-delay="60" data-dur="5">215</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ARTISTA <b data-in="jorge" data-anim="type" data-dur="10">JORGE SELARÓN</b></div>
  <div class="note center" style="top:280px" data-in="jorge" data-anim="rise" data-delay="40">CHILENO · NASCIDO EM 1947</div>
  <div class="art" style="left:300px;top:450px" data-in="s03" data-anim="pop" data-delay="90">${azulejos(480)}</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:110px" data-in="cinquenta" data-anim="type" data-dur="6">+50</div>
  <div class="note center" style="top:320px" data-in="cinquenta" data-anim="rise" data-delay="25">PAÍSES ANTES DO RIO</div>
  <div class="stamp" style="left:220px;top:480px;font-size:90px" data-in="ficou" data-anim="stamp" data-r="-3">FICOU EM 1983</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s05" data-anim="type" data-delay="10" data-dur="6">1990</b></div>
  <div class="art" style="left:240px;top:230px" data-in="estragada" data-anim="rise">${escada(600, true)}</div>
  <div class="note center" style="top:690px" data-in="estragada" data-anim="rise" data-delay="40">NA FRENTE DA CASA DELE</div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:180px" data-in="cacos" data-anim="rise">CACOS DE OBRA E DO LIXO</div>
  <div class="art" style="left:300px;top:380px" data-in="bandeira" data-anim="pop">${azulejos(480, ["#2f9e44", "#f2c230", "#1f5fa8", "#2f9e44"])}</div>
  <div class="note center" style="top:600px" data-in="bandeira" data-anim="rise" data-delay="30">VERDE · AMARELO · AZUL</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:200px;top:200px;font-size:100px" data-in="homenagem" data-anim="stamp" data-r="-3">HOMENAGEM</div>
  <div class="note center" style="top:440px" data-in="homenagem" data-anim="rise" data-delay="30">AO POVO BRASILEIRO</div>
  <div class="note center" style="top:570px" data-in="quadros" data-anim="rise">PAGO COM OS QUADROS DELE</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:180px" data-in="turistas" data-anim="rise">AZULEJOS DO MUNDO INTEIRO</div>
  <div class="art" style="left:300px;top:340px" data-in="turistas" data-anim="pop" data-delay="40">${azulejos(480, ["#e76f51", "#2b56b8", "#f4eadc", "#d62828"])}</div>
  <div class="art" style="left:300px;top:520px" data-in="s08" data-anim="pop" data-delay="140">${azulejos(480, ["#1f5fa8", "#f2c230", "#e76f51", "#2f9e44"])}</div>
</section>

<section class="sc" id="s09">
  <div class="bignum" style="top:110px" data-in="trezentos" data-anim="type" data-dur="6">~300</div>
  <div class="note center" style="top:320px" data-in="trezentos" data-anim="rise" data-delay="30">PINTADOS POR ELE</div>
  <div class="note center" style="top:470px" data-in="gravida" data-anim="rise">MULHER AFRICANA GRÁVIDA</div>
  <div class="note center" style="top:590px" data-in="gravida" data-anim="rise" data-delay="45">ELE NUNCA EXPLICOU O MOTIVO</div>
</section>

<section class="sc" id="s10">
  <div class="paper form" style="left:140px;top:150px;width:800px" data-in="u2" data-anim="drop" data-r="1">
    <div class="form-title">FICOU FAMOSA</div>
    <div class="row big"><span>CLIPE</span><em data-in="u2" data-anim="type" data-delay="6" data-dur="4">U2</em></div>
    <div class="row big"><span>CLIPE</span><em data-in="u2" data-anim="type" data-delay="40" data-dur="8">SNOOP DOGG</em></div>
    <div class="row big"><span>2005</span><em class="red" data-in="cidadao" data-anim="type" data-dur="10">CIDADÃO HONORÁRIO</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:180px;top:200px;font-size:96px" data-in="pronta" data-anim="stamp" data-r="-3">NUNCA PRONTA</div>
  <div class="note center" style="top:450px" data-in="pronta" data-anim="rise" data-delay="60">ELE TROCOU AZULEJOS ATÉ 2013</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>DE ESCADA VELHA</span><span class="red">A CARTÃO-POSTAL</span></div>
  <div class="art" style="left:300px;top:340px" data-in="velha" data-anim="rise">${escada(460)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["escadaria", "jorge", "cacos", "trezentos", "u2"];
export const hits = ["homenagem", "pronta"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
