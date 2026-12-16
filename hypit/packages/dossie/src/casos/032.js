// Caso 032: Chuva de peixes de Yoro (Honduras). Batidas = Moments de productions/032-chuva-de-peixes.
// Palco 1080 x 960. Desenhos são ilustração própria.

const peixe = (x, y, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 0 q30 -22 60 0 q-30 22 -60 0 Z" fill="#9fb4c8"/><path d="M58 0 l20 -14 v28 Z" fill="#9fb4c8"/><circle cx="14" cy="-3" r="3" fill="#1c2a3a"/></g>`;

const rua = (w = 760, chuva = true, n = 7) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect width="760" height="380" rx="18" fill="#2a3440"/>
  <rect y="280" width="760" height="100" fill="#4a4a44"/>
  ${[40, 200, 520].map(x => `<rect x="${x}" y="130" width="140" height="150" fill="#c9a874"/><rect x="${x + 50}" y="200" width="40" height="80" fill="#6b3a24"/><path d="M${x - 10} 130 L${x + 70} 80 L${x + 150} 130 Z" fill="#8a3a2a"/>`).join("")}
  ${chuva ? Array.from({ length: 40 }, (_, i) => `<path d="M${(i * 37) % 760} ${(i * 53) % 260} l-8 24" stroke="#9fb4c8" stroke-width="3" opacity=".7"/>`).join("") : ""}
  ${Array.from({ length: n }, (_, i) => peixe(60 + i * 95, 320 + (i % 2) * 22, 0.9, (i * 37) % 40 - 20)).join("")}
</svg>`;

const caverna = (w = 760) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect width="760" height="380" rx="18" fill="#8a6a44"/>
  <rect width="760" height="90" fill="#4a5a3a"/>
  <path d="M0 230 q120 -50 240 0 t240 0 t280 0 V330 q-140 40 -280 0 t-240 0 t-240 0 Z" fill="#1c3a5a"/>
  ${peixe(160, 280, 1, 0)}${peixe(420, 270, 1.1, 10)}${peixe(600, 290, 0.9, -8)}
  <path d="M380 230 V100" stroke="#9fb4c8" stroke-width="6" stroke-dasharray="12 10"/><path d="M365 115 l15 -25 l15 25" fill="#9fb4c8"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>CHOVE</span><span class="red">PEIXE?</span></div>
  <div class="art" style="left:160px;top:300px" data-in="s01" data-anim="rise" data-delay="10">${rua(760)}</div>
  <div class="tab" style="left:120px;top:720px">ONDE <b data-in="honduras" data-anim="type" data-dur="8">HONDURAS</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:100px;width:800px" data-in="s02" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>CIDADE</span><em data-in="yoro" data-anim="type" data-dur="6">YORO</em></div>
    <div class="row big"><span>NOME</span></div><div class="row big"><em class="red" data-in="lluvia" data-anim="type" data-dur="12">LLUVIA DE PECES</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:20px">QUANDO <b data-in="maio" data-anim="type" data-dur="10">MAIO-JUNHO</b></div>
  <div class="art" style="left:160px;top:200px" data-in="s03" data-anim="fade" data-delay="20">${rua(760, false, 9)}</div>
  <div class="note center" style="top:640px" data-in="recolher" data-anim="rise">OS MORADORES RECOLHEM</div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:200px;top:120px;font-size:100px" data-in="mar" data-anim="stamp" data-r="-5">LONGE DO MAR</div>
  <div class="note center" style="top:420px" data-in="s04" data-anim="rise" data-delay="120">NO CHÃO, NÃO NOS RIOS</div>
</section>

<section class="sc" id="s05">
  <div class="paper index" style="left:160px;top:160px" data-in="subirana" data-anim="drop" data-r="-2">
    <div class="avatar"><b>PS</b></div><div class="index-text"><div class="small-label">PADRE SUBIRANA</div><div class="tiny">MISSIONÁRIO ESPANHOL · SÉCULO 19</div></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:120px" data-in="fome" data-anim="rise">FOME · REZA · COMIDA</div>
  <div class="stamp" style="left:240px;top:320px;font-size:100px" data-in="cair" data-anim="stamp" data-r="-4">A LENDA</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:40px">DESDE <b data-in="s07" data-anim="type" data-delay="10" data-dur="8">1998</b></div>
  <div class="paper news" style="left:150px;top:220px" data-in="festival" data-anim="drop" data-r="-2">
    <div class="form-title">YORO CELEBRA</div><b>FESTIVAL</b><div class="tiny">DESFILE E FESTA</div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:100px;width:800px" data-in="s08" data-anim="drop" data-r="1">
    <div class="form-title">TEORIA 1</div>
    <div class="row big"><em class="red" data-in="tromba" data-anim="type" data-dur="10">TROMBA D'ÁGUA</em></div>
    <div class="row big"><span>SUGA PEIXES DE UM RIO</span></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="stamp" style="left:160px;top:140px;font-size:90px" data-in="s09" data-anim="stamp" data-delay="20" data-r="-4">NINGUÉM VIU</div>
  <div class="note center" style="top:420px" data-in="perto" data-anim="rise">SOLTARIA BEM MAIS PERTO</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:40px">RELATOS DOS ANOS <b>70</b></div>
  <div class="bignum" style="top:260px" data-in="cegos" data-anim="type" data-dur="10">PEIXES CEGOS</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:160px;top:40px" data-in="subterraneos" data-anim="rise">${caverna(760)}</div>
  <div class="note center" style="top:470px" data-in="s11" data-anim="rise" data-delay="140">RIOS SUBTERRÂNEOS</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>RIO, TROMBA</span><span class="red">OU MILAGRE?</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${rua(760)}</div>
  <div class="cta" data-in="milagre" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["yoro", "maio", "mar", "subirana", "cegos"];
export const hits = ["cair"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:140px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
