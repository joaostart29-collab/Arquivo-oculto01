// Caso 053: Luzes de Marfa (Texas). Batidas = Moments de productions/053-luzes-de-marfa.
// Palco 1080 x 960. Desenhos são ilustração própria.

const noite = (w = 600, luzes = true) => `<svg viewBox="0 0 600 320" width="${w}" height="${w * 320 / 600}">
  <rect width="600" height="320" rx="18" fill="#0b1020"/>
  <path d="M0 230 L90 200 L170 215 L260 185 L360 210 L450 190 L600 215 L600 320 L0 320 Z" fill="#1c1a24"/>
  ${luzes ? `<circle cx="180" cy="190" r="9" fill="#ffd36e"/><circle cx="330" cy="180" r="7" fill="#fff1c4"/><circle cx="420" cy="196" r="10" fill="#ff9a5a"/>
  <circle cx="180" cy="190" r="22" fill="#ffd36e" opacity=".18"/><circle cx="420" cy="196" r="24" fill="#ff9a5a" opacity=".18"/>` : ""}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>OLHANDO PARA</span><span class="red">UM CAMPO VAZIO</span></div>
  <div class="tab" style="left:120px;top:360px">ESTADO <b data-in="texas" data-anim="type" data-dur="6">TEXAS · EUA</b></div>
  <div class="art" style="left:240px;top:570px" data-in="s01" data-anim="rise" data-delay="60">${noite(600, false)}</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:60px">CIDADE <b data-in="marfa" data-anim="type" data-dur="6">MARFA</b></div>
  <div class="art" style="left:200px;top:260px" data-in="luzes" data-anim="rise">${noite(680)}</div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="20" data-dur="6">1883</b></div>
  <div class="paper index" style="left:160px;top:280px" data-in="ellison" data-anim="drop" data-r="-2">
    <div class="avatar"><b>E</b></div><div class="index-text"><div class="small-label">ROBERT ELLISON</div><div class="tiny">VAQUEIRO · ACHOU QUE ERAM FOGUEIRAS</div></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:150px;top:160px;font-size:76px" data-in="s04" data-anim="stamp" data-r="-3" data-delay="40">SEM RELATO ESCRITO</div>
  <div class="note center" style="top:480px" data-in="familia" data-anim="rise">CONTADO PELA FAMÍLIA</div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:100px;width:800px" data-in="flat" data-anim="drop" data-r="-1">
    <div class="form-title">ONDE</div>
    <div class="row big"><span>PLANÍCIE</span><em data-in="flat" data-anim="type" data-delay="6" data-dur="8">MITCHELL FLAT</em></div>
    <div class="row big"><span>ESTRADA</span><em data-in="flat" data-anim="type" data-delay="50" data-dur="8">US 67</em></div>
    <div class="row big"><span>EXTRA</span><em class="red" data-in="mirante" data-anim="type" data-dur="8">MIRANTE</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:120px" data-in="s06" data-anim="rise" data-delay="10">TEORIAS</div>
  <div class="paper form" style="left:140px;top:280px;width:800px" data-in="s06" data-anim="drop" data-r="1" data-delay="30">
    <div class="row big"><span>1</span><em data-in="s06" data-anim="type" data-delay="40" data-dur="8">GÁS DO PÂNTANO</em></div>
    <div class="row big"><span>2</span><em data-in="s06" data-anim="type" data-delay="80" data-dur="8">ROCHAS ELÉTRICAS</em></div>
    <div class="row big"><span>3</span><em class="red" data-in="ovni" data-anim="type" data-dur="6">ÓVNIS</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="10" data-dur="6">2004</b></div>
  <div class="paper index" style="left:160px;top:280px" data-in="texas2" data-anim="drop" data-r="-2">
    <div class="avatar"><b>UT</b></div><div class="index-text"><div class="small-label">UNIV. DO TEXAS EM DALLAS</div><div class="tiny">ESTUDANTES DE FÍSICA · 4 NOITES</div></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:160px;width:800px" data-in="s08" data-anim="drop" data-r="1" data-delay="10">
    <div class="form-title">EQUIPAMENTO</div>
    <div class="row big"><span>1</span><em data-in="s08" data-anim="type" data-delay="20" data-dur="8">CONTADOR DE TRÁFEGO</em></div>
    <div class="row big"><span>2</span><em data-in="carro" data-anim="type" data-dur="8">RÁDIOS · CARRO</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:140px" data-in="s09" data-anim="rise" data-delay="10">CONCLUSÃO</div>
  <div class="stamp" style="left:150px;top:340px;font-size:84px" data-in="farois" data-anim="stamp" data-r="-3">FARÓIS DE CARROS</div>
</section>

<section class="sc" id="s10">
  <div class="art" style="left:200px;top:100px" data-in="piscaram" data-anim="rise">${noite(680)}</div>
  <div class="note center" style="top:560px" data-in="piscaram" data-anim="rise" data-delay="60">O TESTE DEU CERTO</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s11" data-anim="type" data-delay="10" data-dur="6">2011</b></div>
  <div class="stamp" style="left:150px;top:300px;font-size:76px" data-in="espectrometro" data-anim="stamp" data-r="-3">MESMO RESULTADO</div>
  <div class="note center" style="top:600px" data-in="s11" data-anim="rise" data-delay="190">NEM TODOS CONCORDAM</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>SÓ FARÓIS</span><span class="red">OU ALGO MAIS?</span></div>
  <div class="art" style="left:290px;top:320px" data-in="s12" data-anim="rise" data-delay="20">${noite(500)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["marfa", "ellison", "flat", "farois", "espectrometro"];
export const hits = ["farois"];

export const css = `
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
