// Caso 034: Paranapiacaba (Santo André, SP). Batidas = Moments de productions/034-paranapiacaba.
// Palco 1080 x 960. Desenhos são ilustração própria.

const vila = (w = 760, nevoa = 0.55) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect width="760" height="380" rx="18" fill="#3c4a52"/>
  <path d="M0 220 L140 120 L300 200 L460 90 L620 180 L760 110 L760 380 L0 380 Z" fill="#2e4a3a"/>
  ${[60, 210, 360].map(x => `<rect x="${x}" y="250" width="120" height="80" fill="#8a3a2a"/><path d="M${x - 10} 250 L${x + 60} 210 L${x + 130} 250 Z" fill="#4a2a22"/><rect x="${x + 20}" y="272" width="22" height="26" fill="#e8d9a8"/><rect x="${x + 78}" y="272" width="22" height="26" fill="#e8d9a8"/>`).join("")}
  <rect x="560" y="150" width="70" height="180" fill="#6a6a62"/><path d="M552 150 L595 100 L638 150 Z" fill="#3a3a36"/>
  <circle cx="595" cy="190" r="24" fill="#f2ead2"/><path d="M595 190 L595 174 M595 190 L607 196" stroke="#222" stroke-width="4"/>
  <rect y="330" width="760" height="14" fill="#5a4a3a"/>${[40, 120, 200, 280, 360, 440, 520, 600, 680].map(x => `<rect x="${x}" y="326" width="10" height="22" fill="#3a2a1a"/>`).join("")}
  <rect width="760" height="380" rx="18" fill="#e9eef0" opacity="${nevoa}"/>
</svg>`;

const serra = (w = 700) => `<svg viewBox="0 0 700 420" width="${w}" height="${w * 420 / 700}">
  <rect width="700" height="420" rx="18" fill="#1f2c26"/>
  <path d="M0 420 L0 330 L700 60 L700 420 Z" fill="#2e5a3a"/>
  <path d="M40 330 L660 92" stroke="#c9b48a" stroke-width="8"/>
  <path d="M40 318 L660 80" stroke="#8a8a8a" stroke-width="3" stroke-dasharray="14 8"/>
  <g transform="translate(300 205) rotate(-21)"><rect x="-55" y="-34" width="110" height="46" rx="6" fill="#8a2a1e"/><rect x="-42" y="-26" width="22" height="18" fill="#e8d9a8"/><rect x="-10" y="-26" width="22" height="18" fill="#e8d9a8"/><rect x="22" y="-26" width="22" height="18" fill="#e8d9a8"/></g>
  <rect x="630" y="40" width="60" height="60" fill="#4a4a44"/><circle cx="660" cy="70" r="20" fill="none" stroke="#c9b48a" stroke-width="6"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UMA VILA INGLESA</span><span class="red">NA NEBLINA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s01" data-anim="rise" data-delay="10">${vila(760, 0.15)}</div>
  <div class="tab" style="left:120px;top:760px">CLIMA <b data-in="neblina" data-anim="type" data-dur="8">NEBLINA</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="paranapiacaba" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>VILA</span><em data-in="paranapiacaba" data-anim="type" data-delay="6" data-dur="12">PARANAPIACABA</em></div>
    <div class="row big"><span>ONDE</span><em data-in="serra" data-anim="type" data-dur="10">SERRA DO MAR</em></div>
    <div class="row big"><span>CIDADE</span><em class="red" data-in="s02" data-anim="type" data-delay="90" data-dur="10">SANTO ANDRÉ · SP</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper news" style="left:150px;top:100px" data-in="inglesa" data-anim="drop" data-r="-2">
    <div class="form-title">QUEM CONSTRUIU</div><b>SÃO PAULO RAILWAY</b><div class="tiny">EMPRESA INGLESA</div>
  </div>
  <div class="stamp" style="left:150px;top:560px;font-size:62px" data-in="railway" data-anim="stamp" data-r="-4">VILA DOS FERROVIÁRIOS</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">JUNDIAÍ ➜ <b data-in="santos" data-anim="type" data-dur="8">SANTOS</b></div>
  <div class="bignum" style="top:250px" data-in="s04" data-anim="type" data-delay="70" data-dur="8">1867</div>
  <div class="note center" style="top:520px" data-in="cafe" data-anim="rise">CAFÉ DO INTERIOR ATÉ O PORTO</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:190px;top:60px" data-in="s05" data-anim="fade">${serra(700)}</div>
  <div class="stamp" style="left:200px;top:560px;font-size:96px" data-in="ingreme" data-anim="stamp" data-r="-4">ÍNGREME DEMAIS</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:190px;top:40px" data-in="cabos" data-anim="rise">${serra(700)}</div>
  <div class="note center" style="top:500px" data-in="cabos" data-anim="rise" data-delay="20">CABOS DE AÇO</div>
  <div class="stamp" style="left:250px;top:620px;font-size:88px" data-in="funicular" data-anim="stamp" data-r="-4">FUNICULAR</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s07" data-anim="type" data-delay="6" data-dur="8">1901</b></div>
  <div class="bignum" style="top:250px" data-in="nova" data-anim="type" data-dur="10">SERRA NOVA</div>
  <div class="note center" style="top:500px" data-in="locobreque" data-anim="rise">MÁQUINAS: LOCOBREQUES</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:160px;top:40px" data-in="madeira" data-anim="fade">${vila(760, 0.1)}</div>
  <div class="note center" style="top:470px" data-in="madeira" data-anim="rise" data-delay="20">CASAS DE MADEIRA</div>
  <div class="stamp" style="left:170px;top:600px;font-size:72px" data-in="relogio" data-anim="stamp" data-r="-4">TORRE DO RELÓGIO</div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:160px;top:60px" data-in="s09" data-anim="fade">${vila(760, 0.8)}</div>
  <div class="note center" style="top:480px" data-in="frequencia" data-anim="rise">A MARCA DA VILA</div>
  <div class="stamp" style="left:200px;top:600px;font-size:80px" data-in="branco" data-anim="stamp" data-r="-3">TUDO BRANCO</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s10" data-anim="type" data-delay="6" data-dur="8">1981</b></div>
  <div class="stamp" style="left:240px;top:260px;font-size:110px" data-in="incendio" data-anim="stamp" data-r="-5">INCÊNDIO</div>
  <div class="note center" style="top:520px" data-in="cremalheira" data-anim="rise">AGORA: TREM DE CREMALHEIRA</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="condephaat" data-anim="drop" data-r="1">
    <div class="form-title">PATRIMÔNIO</div>
    <div class="row big"><span>1987</span><em data-in="condephaat" data-anim="type" data-delay="10" data-dur="10">CONDEPHAAT</em></div>
    <div class="row big"><span>2002</span><em class="red" data-in="iphan" data-anim="type" data-dur="6">IPHAN</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>PARANAPIACABA</span><span class="red">HOJE</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${vila(760, 0.45)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["paranapiacaba", "inglesa", "cabos", "relogio", "condephaat"];
export const hits = ["incendio"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:96px;letter-spacing:4px;line-height:1;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
