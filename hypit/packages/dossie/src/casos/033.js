// Caso 033: Fordlândia (Pará). Batidas = Moments de productions/033-fordlandia.
// Palco 1080 x 960. Desenhos são ilustração própria.

const cidade = (w = 760, doente = false) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect width="760" height="380" rx="18" fill="#2f4a3a"/>
  <rect y="300" width="760" height="80" fill="#3a6a8a"/>
  ${[0, 60, 640, 700].map(x => `<circle cx="${x + 30}" cy="170" r="55" fill="${doente ? '#7a6a2a' : '#3a7a3a'}"/>`).join("")}
  ${[150, 300, 450].map(x => `<rect x="${x}" y="200" width="110" height="80" fill="#ece2ca"/><path d="M${x - 8} 200 L${x + 55} 160 L${x + 118} 200 Z" fill="#6b3a24"/><rect x="${x + 40}" y="235" width="28" height="45" fill="#4a5a6a"/>`).join("")}
  <rect x="585" y="90" width="12" height="190" fill="#8a8a8a"/><rect x="615" y="90" width="12" height="190" fill="#8a8a8a"/><rect x="565" y="60" width="80" height="50" fill="#b0b0a8"/>
  <rect y="280" width="760" height="20" fill="#7a5a3a"/>
</svg>`;

const folha = (w = 560) => `<svg viewBox="0 0 560 360" width="${w}" height="${w * 360 / 560}">
  <rect width="560" height="360" rx="18" fill="#1c2a1c"/>
  <path d="M80 300 Q280 -40 480 60 Q420 300 80 300 Z" fill="#3a7a3a"/><path d="M80 300 Q300 180 480 60" stroke="#2a5a2a" stroke-width="6" fill="none"/>
  ${[[220, 170], [300, 120], [350, 200], [260, 240], [400, 140], [180, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${18 + (x % 3) * 6}" fill="#7a6a2a"/><circle cx="${x}" cy="${y}" r="7" fill="#2a2010"/>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>CIDADE AMERICANA</span><span class="red">NA FLORESTA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s01" data-anim="rise" data-delay="10">${cidade(760)}</div>
  <div class="tab" style="left:120px;top:760px">ONDE <b data-in="amazonia" data-anim="type" data-dur="8">AMAZÔNIA</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="ford" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>DONO</span><em data-in="ford" data-anim="type" data-delay="6" data-dur="10">HENRY FORD</em></div>
    <div class="row big"><span>RIO</span><em data-in="tapajos" data-anim="type" data-dur="8">TAPAJÓS · PA</em></div>
    <div class="row big"><span>NOME</span><em class="red" data-in="fordlandia" data-anim="type" data-dur="10">FORDLÂNDIA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper news" style="left:150px;top:100px" data-in="borracha" data-anim="drop" data-r="-2">
    <div class="form-title">O PLANO</div><b>BORRACHA</b><div class="tiny">PARA OS PNEUS DA FORD</div>
  </div>
  <div class="stamp" style="left:150px;top:560px;font-size:62px" data-in="britanicos" data-anim="stamp" data-r="-4">SEM DEPENDER DA ÁSIA</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">CHEGARAM <b data-in="navios" data-anim="type" data-dur="8">2 NAVIOS</b></div>
  <div class="note center" style="top:300px" data-in="s04" data-anim="rise" data-delay="60">MÁQUINAS E MATERIAL DOS EUA</div>
  <div class="stamp" style="left:240px;top:460px;font-size:100px" data-in="obra" data-anim="stamp" data-r="-5">OBRA ABERTA</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:160px;top:40px" data-in="casas" data-anim="fade">${cidade(760)}</div>
  <div class="note center" style="top:470px" data-in="s05" data-anim="rise" data-delay="60">HOSPITAL · ESCOLA</div>
  <div class="note center" style="top:580px" data-in="fabrica" data-anim="rise">REGRAS DE FÁBRICA</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:40px">EM <b data-in="s06" data-anim="type" data-delay="6" data-dur="8">1930</b></div>
  <div class="stamp" style="left:240px;top:260px;font-size:110px" data-in="revolta" data-anim="stamp" data-r="-5">REVOLTA</div>
  <div class="note center" style="top:520px" data-in="exercito" data-anim="rise">GERENTES NA MATA, EXÉRCITO NA CIDADE</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:120px" data-in="s07" data-anim="rise" data-delay="20">O INIMIGO ERA PEQUENO</div>
  <div class="stamp" style="left:170px;top:320px;font-size:96px" data-in="juntas" data-anim="stamp" data-r="-4">JUNTAS DEMAIS</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:260px;top:40px" data-in="fungo" data-anim="rise">${folha(560)}</div>
  <div class="note center" style="top:450px" data-in="fungo" data-anim="rise" data-delay="20">MAL-DAS-FOLHAS</div>
  <div class="stamp" style="left:170px;top:580px;font-size:72px" data-in="plantacao" data-anim="stamp" data-r="-4">PLANTAÇÃO PERDIDA</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">EM <b data-in="s09" data-anim="type" data-delay="6" data-dur="8">1934</b></div>
  <div class="bignum" style="top:240px" data-in="belterra" data-anim="type" data-dur="10">BELTERRA</div>
  <div class="note center" style="top:480px" data-in="s09" data-anim="rise" data-delay="120">TAMBÉM NÃO DEU CERTO</div>
</section>

<section class="sc" id="s10">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="s10" data-anim="drop" data-r="1">
    <div class="form-title">FIM DO NEGÓCIO</div>
    <div class="row big"><span>ANO</span><em data-in="s10" data-anim="type" data-delay="10" data-dur="8">1945</em></div>
    <div class="row big"><span>PARA</span><em data-in="brasileiro" data-anim="type" data-dur="8">O BRASIL</em></div>
    <div class="row big"><span>PREÇO</span><em class="red" data-in="brasileiro" data-anim="type" data-delay="30" data-dur="10">~US$ 250 MIL</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="paper index" style="left:160px;top:140px" data-in="grandin" data-anim="drop" data-r="-2">
    <div class="avatar"><b>HF</b></div><div class="index-text"><div class="small-label">HENRY FORD</div><div class="tiny">SEGUNDO O HISTORIADOR GREG GRANDIN</div></div>
  </div>
  <div class="stamp" style="left:160px;top:480px;font-size:90px" data-in="nome" data-anim="stamp" data-r="-4">NUNCA FOI LÁ</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>FORDLÂNDIA</span><span class="red">HOJE</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${cidade(760, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["fordlandia", "borracha", "revolta", "fungo", "grandin"];
export const hits = ["plantacao"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
