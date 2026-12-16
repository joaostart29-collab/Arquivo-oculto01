// Caso 031: Explosão de Halifax (1917). Batidas = Moments de productions/031-explosao-de-halifax.
// Palco 1080 x 960. Desenhos são ilustração própria.

const porto = (w = 760, fogo = false, boom = false) => `<svg viewBox="0 0 760 380" width="${w}" height="${w * 380 / 760}">
  <rect x="0" y="0" width="760" height="380" rx="18" fill="#1c2a3a"/>
  <rect x="0" y="250" width="760" height="130" fill="#14324a"/>
  <path d="M0 250 H220 V200 H260 V170 H300 V250 H760" fill="none" stroke="#6a7a8a" stroke-width="4"/>
  ${[60, 110, 160].map(x => `<rect x="${x}" y="${200 - (x % 3) * 10}" width="34" height="${50 + (x % 3) * 10}" fill="#3a4a5a"/>`).join("")}
  <path d="M420 240 H600 L580 268 H440 Z" fill="#2a2a2a"/><rect x="470" y="200" width="18" height="40" fill="#2a2a2a"/><rect x="520" y="210" width="40" height="30" fill="#2a2a2a"/>
  ${fogo ? `<path d="M470 240 q20 -60 40 -20 q15 -50 35 -5 q20 -40 30 25 Z" fill="#e8742a"/><path d="M490 240 q10 -30 25 -10 q10 -25 25 10 Z" fill="#f5c542"/>` : ""}
  ${boom ? `<circle cx="510" cy="200" r="150" fill="#f5c542" opacity=".85"/><circle cx="510" cy="200" r="95" fill="#fff4c8"/>` : ""}
</svg>`;

const navios = (w = 760) => `<svg viewBox="0 0 760 300" width="${w}" height="${w * 300 / 760}">
  <rect width="760" height="300" rx="18" fill="#14324a"/>
  <g transform="translate(60 150)"><path d="M0 0 H240 L215 40 H25 Z" fill="#c8102e"/><rect x="70" y="-40" width="20" height="40" fill="#ece2ca"/><text x="40" y="80" fill="#ece2ca" font-size="28" font-family="monospace">MONT-BLANC</text></g>
  <g transform="translate(460 150)"><path d="M0 0 H240 L215 40 H25 Z" fill="#6a7a8a"/><rect x="150" y="-40" width="20" height="40" fill="#ece2ca"/><text x="90" y="80" fill="#ece2ca" font-size="28" font-family="monospace">IMO</text></g>
  <path d="M330 170 L420 170" stroke="#f5c542" stroke-width="8" stroke-dasharray="14 10"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>A MAIOR EXPLOSÃO</span><span class="red">ANTES DA BOMBA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s01" data-anim="rise" data-delay="10">${porto(760)}</div>
  <div class="tab" style="left:120px;top:760px">ONDE <b data-in="canada" data-anim="type" data-dur="8">CANADÁ</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="s02" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>CIDADE</span><em data-in="halifax" data-anim="type" data-dur="8">HALIFAX</em></div>
    <div class="row big"><span>DATA</span><em data-in="halifax" data-anim="type" data-delay="20" data-dur="10">06/12/1917</em></div>
    <div class="row big"><span>LOCAL</span><em data-in="halifax" data-anim="type" data-delay="40" data-dur="8">O PORTO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="art" style="left:160px;top:80px" data-in="montblanc" data-anim="rise">${navios(760)}</div>
  <div class="note center" style="top:470px" data-in="imo" data-anim="rise">CONFUSÃO DE SINAIS</div>
  <div class="stamp" style="left:250px;top:600px;font-size:110px" data-in="batida" data-anim="stamp" data-r="-5">COLISÃO</div>
</section>

<section class="sc" id="s04">
  <div class="paper form" style="left:140px;top:60px;width:800px" data-in="s04" data-anim="drop" data-r="1">
    <div class="form-title">CARGA DO MONT-BLANC</div>
    <div class="row big"><span>PESO</span><em class="red" data-in="explosivos" data-anim="type" data-dur="10">+2 MIL T</em></div>
    <div class="row big"><span>TIPO</span><em data-in="explosivos" data-anim="type" data-delay="20" data-dur="10">TNT · ÁC. PÍCRICO</em></div>
    <div class="row big"><span>DESTINO</span><em data-in="guerra" data-anim="type" data-dur="8">A GUERRA</em></div>
  </div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:160px;top:40px" data-in="fogo" data-anim="fade">${porto(760, true)}</div>
  <div class="stamp" style="left:130px;top:470px;font-size:84px" data-in="abandonaram" data-anim="stamp" data-r="-4">NAVIO ABANDONADO</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:160px;top:40px" data-in="s06" data-anim="fade">${porto(760, true)}</div>
  <div class="note center" style="top:470px" data-in="deriva" data-anim="rise">À DERIVA ATÉ O PÍER</div>
  <div class="note center" style="top:580px" data-in="incendio" data-anim="rise">A CIDADE PAROU PARA OLHAR</div>
</section>

<section class="sc" id="s07">
  <div class="paper index" style="left:160px;top:160px" data-in="coleman" data-anim="drop" data-r="-2">
    <div class="avatar"><b>VC</b></div><div class="index-text"><div class="small-label">VINCE COLEMAN</div><div class="tiny">TELEGRAFISTA</div></div>
  </div>
  <div class="stamp" style="left:160px;top:520px;font-size:90px" data-in="trens" data-anim="stamp" data-r="-4">PAREM OS TRENS</div>
</section>

<section class="sc" id="s08">
  <div class="art" style="left:160px;top:40px" data-in="explodiu" data-anim="pop">${porto(760, false, true)}</div>
  <div class="tab" style="left:120px;top:460px">HORA <b data-in="s08" data-anim="type" data-dur="6">9H04</b></div>
  <div class="bignum" style="top:600px" data-in="explodiu" data-anim="type" data-delay="30" data-dur="12">2,9 QUILOTONS</div>
</section>

<section class="sc" id="s09">
  <div class="bignum" style="top:140px" data-in="mortes" data-anim="type" data-dur="10">~2 MIL</div>
  <div class="note center" style="top:420px" data-in="mortes" data-anim="rise" data-delay="20">VIDAS PERDIDAS · MILHARES DE FERIDOS</div>
  <div class="note center" style="top:540px" data-in="mortos" data-anim="rise">ENTRE ELAS, VINCE COLEMAN</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ÂNCORA DO MONT-BLANC</div>
  <div class="bignum" style="top:240px" data-in="ancora" data-anim="type" data-dur="10">~3 KM</div>
  <div class="note center" style="top:500px" data-in="s10" data-anim="rise" data-delay="80">HOJE É MONUMENTO</div>
</section>

<section class="sc" id="s11">
  <div class="paper news" style="left:150px;top:100px" data-in="s11" data-anim="drop" data-delay="8" data-r="-2">
    <div class="form-title">AJUDA DE</div><b>BOSTON</b>
    <div class="tiny" data-in="arvore" data-anim="type" data-dur="12">TODO ANO, UMA ÁRVORE DE NATAL DE PRESENTE</div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UMA MANOBRA</span><span class="red">ERRADA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${navios(760)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["halifax", "montblanc", "explosivos", "coleman", "ancora"];
export const hits = ["explodiu"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
