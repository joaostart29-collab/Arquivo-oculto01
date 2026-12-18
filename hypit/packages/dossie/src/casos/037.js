// Caso 037: Pororoca (Amapá e Pará). Batidas = Moments de productions/037-pororoca.
// Palco 1080 x 960. Desenhos são ilustração própria.

const rio = (w = 760, onda = true) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#2f5a3a"/>
  <path d="M0 150 Q380 120 760 160 L760 300 Q380 330 0 290 Z" fill="#7a6a4a"/>
  ${onda ? `<path d="M120 300 Q150 190 200 150 Q230 140 240 160 L250 300 Z" fill="#d8e0d0"/><path d="M200 150 Q240 135 250 175" stroke="#fff" stroke-width="8" fill="none"/>` : ""}
  ${[[400, 230], [520, 210], [640, 245]].map(([x, y]) => `<path d="M${x} ${y} l20 0" stroke="#a89870" stroke-width="5"/>`).join("")}
  <text x="560" y="90" fill="#cfe" font-size="40" font-family="monospace">← MAR</text>
</svg>`;

const lua = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}"><circle cx="150" cy="150" r="120" fill="#ece2ca"/><circle cx="110" cy="120" r="18" fill="#d8cdb0"/><circle cx="185" cy="185" r="26" fill="#d8cdb0"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O RIO QUE CORRE</span><span class="red">AO CONTRÁRIO</span></div>
  <div class="art" style="left:160px;top:330px" data-in="onda" data-anim="rise">${rio(760)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="pororoca" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="pororoca" data-anim="type" data-delay="6" data-dur="10">POROROCA</em></div>
    <div class="row big"><span>ORIGEM</span><em data-in="s02" data-anim="type" data-delay="40" data-dur="6">TUPI</em></div>
    <div class="row big"><span>SENTIDO</span><em class="red" data-in="estrondo" data-anim="type" data-dur="10">GRANDE ESTRONDO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:140px" data-in="mare" data-anim="rise">MARÉ DO OCEANO →</div>
  <div class="bignum" style="top:300px;font-size:120px" data-in="s03" data-anim="type" data-delay="60" data-dur="8">VS</div>
  <div class="note center" style="top:520px" data-in="correnteza" data-anim="rise">← CORRENTEZA DO RIO</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:390px;top:60px" data-in="lua" data-anim="pop">${lua(300)}</div>
  <div class="note center" style="top:420px" data-in="lua" data-anim="rise" data-delay="20">LUA CHEIA E LUA NOVA</div>
  <div class="stamp" style="left:200px;top:560px;font-size:84px" data-in="marco" data-anim="stamp" data-r="-3">MARÇO E ABRIL</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ALTURA <b data-in="s05" data-anim="type" data-delay="20" data-dur="8">ATÉ 4 M</b></div>
  <div class="bignum" style="top:300px" data-in="km" data-anim="type" data-dur="10">+30 KM</div>
  <div class="note center" style="top:520px" data-in="km" data-anim="rise" data-delay="30">RIO ACIMA</div>
</section>

<section class="sc" id="s06">
  <div class="paper index" style="left:160px;top:120px" data-in="araguari" data-anim="drop" data-r="-2">
    <div class="avatar"><b>SL</b></div><div class="index-text"><div class="small-label">SERGINHO LAUS</div><div class="tiny">SURFISTA · RIO ARAGUARI, AP</div></div>
  </div>
  <div class="bignum" style="top:440px;color:#c8102e" data-in="s06" data-anim="type" data-delay="150" data-dur="8">10,1 KM</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:220px;top:120px;font-size:96px" data-in="guinness" data-anim="stamp" data-r="-4">RECORDE</div>
  <div class="tab" style="left:120px;top:440px">DEPOIS <b data-in="mesma" data-anim="type" data-dur="8">QUASE 12 KM</b></div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:140px" data-in="bufalos" data-anim="rise">BÚFALOS SOLTOS</div>
  <div class="stamp" style="left:180px;top:340px;font-size:80px" data-in="drenando" data-anim="stamp" data-r="-4">RIO DRENADO</div>
</section>

<section class="sc" id="s09">
  <div class="bignum" style="top:120px;font-size:120px" data-in="hidreletricas" data-anim="type" data-dur="8">3 USINAS</div>
  <div class="stamp" style="left:220px;top:400px;font-size:84px" data-in="assoreada" data-anim="stamp" data-r="-3">ASSOREADA</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">POR VOLTA DE <b data-in="s10" data-anim="type" data-delay="10" data-dur="8">2015</b></div>
  <div class="art" style="left:260px;top:240px" data-in="sumiu" data-anim="fade">${rio(560, false)}</div>
  <div class="stamp" style="left:300px;top:590px;font-size:96px" data-in="sumiu" data-anim="stamp" data-delay="10" data-r="-4">SUMIU</div>
  <div class="note center" style="top:790px" data-in="oceano" data-anim="rise">VIROU AFLUENTE DO AMAZONAS</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="capim" data-anim="drop" data-r="1">
    <div class="form-title">ONDE AINDA TEM</div>
    <div class="row big"><span>RIO</span><em data-in="capim" data-anim="type" data-delay="6" data-dur="10">CAPIM</em></div>
    <div class="row big"><span>ESTADO</span><em data-in="capim" data-anim="type" data-delay="20" data-dur="4">PARÁ</em></div>
    <div class="row big"><span>EVENTO</span><em class="red" data-in="surfe" data-anim="type" data-dur="10">CAMPEONATO</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>PATRIMÔNIO</span><span class="red">DO PARÁ · 2019</span></div>
  <div class="art" style="left:260px;top:330px" data-in="patrimonio" data-anim="rise">${rio(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["pororoca", "mare", "araguari", "bufalos", "capim"];
export const hits = ["sumiu"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
