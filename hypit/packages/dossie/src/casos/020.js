// Caso 020: pedras que andam (Racetrack Playa, Vale da Morte, EUA). Batidas = Moments de productions/020-pedras-que-andam.
// Palco 1080 x 960. Desenhos são ilustração própria.

const playa = (w = 860, trail = "") => `<svg viewBox="0 0 860 420" width="${w}" height="${w * 420 / 860}">
  <rect x="0" y="0" width="860" height="420" rx="18" fill="#cbb38a" stroke="#8a7350" stroke-width="6"/>
  <g fill="none" stroke="#8a7350" stroke-width="3" opacity=".7">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => { const x = 40 + c * 95 + (r % 2) * 47, y = 40 + r * 66; return `<path d="M${x} ${y} l40 -20 l40 20 l0 40 l-40 20 l-40 -20 z"/>`; }).join("")).join("")}</g>
  <path ${trail} d="M110 330 C260 300 360 220 520 200 C620 188 660 150 690 120" fill="none" stroke="#5a4a32" stroke-width="12" stroke-linecap="round"/>
  <ellipse cx="710" cy="110" rx="48" ry="34" fill="#4a4038" stroke="#1d1a16" stroke-width="6"/>
</svg>`;

const push = `<svg viewBox="0 0 860 300" width="860" height="300">
  <rect x="0" y="200" width="860" height="40" fill="#8a7350" opacity=".6"/>
  <path d="M40 190 l200 -10 l10 22 l-210 6 z M270 186 l180 -6 l8 24 l-190 4 z" fill="rgba(200,230,255,.55)" stroke="#e6f2ff" stroke-width="4"/>
  <ellipse cx="560" cy="170" rx="70" ry="46" fill="#4a4038" stroke="#1d1a16" stroke-width="6"/>
  <path d="M60 110 H300 M260 90 l40 20 l-40 20" fill="none" stroke="#e0a83c" stroke-width="8" stroke-linecap="round"/>
  <text x="60" y="80" fill="#e0a83c" font-size="40" font-family="sans-serif" letter-spacing="3">VENTO</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>AS PEDRAS</span><span class="red">QUE ANDAM</span></div>
  <div class="art" style="left:110px;top:290px" data-in="andam" data-anim="rise">${playa(860, 'data-in="andam" data-anim="draw" data-delay="10" data-dur="40"')}</div>
  <div class="tab" style="left:120px;top:760px">PESO <b data-in="s01" data-anim="type" data-delay="60" data-dur="12">ATÉ 320 KG</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="racetrack" data-anim="drop" data-r="-1">
    <div class="form-title">RACETRACK PLAYA</div>
    <div class="row big"><span>ONDE</span><em>VALE DA MORTE · EUA</em></div>
    <div class="row big"><span>TIPO</span><em data-in="racetrack" data-anim="type" data-delay="20" data-dur="10">LAGO SECO</em></div>
    <div class="row big"><span>PISTA</span><em class="red" data-in="rastros" data-anim="type" data-dur="10">RASTROS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:0px">GARIMPEIRO <b data-in="s03" data-anim="type" data-delay="20" data-dur="12">1915</b></div>
  <div class="paper news" style="left:150px;top:300px" data-in="geologos" data-anim="drop" data-r="-2">
    <div class="form-title">1948</div><b>1º ESTUDO</b>
    <div class="tiny">DOIS GEÓLOGOS</div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:110px;top:60px" data-in="s04" data-anim="fade">${playa(860)}</div>
  <div class="open-q" style="top:560px" data-in="andando" data-anim="slideL"><i></i><span>ALGUÉM VIU?</span><b>?</b></div>
</section>

<section class="sc" id="s05">
  <div class="chip" style="left:120px;top:0px"><span data-in="s05" data-anim="type" data-dur="12">TEORIAS</span></div>
  <div class="open-q" style="top:180px" data-in="furacao" data-anim="slideL"><i></i><span>VENTO DE FURACÃO</span><b>?</b></div>
  <div class="open-q" style="top:350px" data-in="furacao" data-anim="slideL" data-delay="30"><i></i><span>REDEMOINHOS</span><b>?</b></div>
  <div class="open-q" style="top:520px" data-in="algas" data-anim="slideL"><i></i><span>ALGAS</span><b>?</b></div>
</section>

<section class="sc" id="s06">
  <div class="paper index" style="left:160px;top:60px" data-in="norris" data-anim="drop" data-r="-2">
    <div class="avatar"><b>RN</b></div><div class="index-text"><div class="small-label">RICHARD NORRIS</div><div class="tiny">LIDEROU O ESTUDO DE 2014</div></div>
  </div>
  <div class="note center" style="top:460px" data-in="gps" data-anim="rise">GPS DENTRO DAS PEDRAS</div>
  <div class="note center" style="top:580px" data-in="gps" data-anim="rise" data-delay="30">CÂMERAS NO LAGO</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:0px">20 DE DEZEMBRO <b data-in="s07" data-anim="type" data-delay="20" data-dur="12">2013</b></div>
  <div class="bignum" style="top:300px" data-in="sessenta" data-anim="pop">+60 PEDRAS</div>
  <div class="stamp" style="left:220px;top:560px;font-size:96px" data-in="sessenta" data-anim="stamp" data-delay="30" data-r="-5">EM MOVIMENTO</div>
</section>

<section class="sc" id="s08">
  <div class="headline small"><span>O SEGREDO</span><span class="red" data-in="gelo" data-anim="pop">ERA O GELO</span></div>
  <div class="paper form" style="left:140px;top:360px" data-in="gelo" data-anim="drop" data-delay="20" data-r="-1">
    <div class="form-title">PLACA DE GELO</div>
    <div class="row big"><span>FORMA</span><em>DE NOITE</em></div>
    <div class="row big"><span>ESPESSURA</span><em class="red" data-in="fina" data-anim="type" data-dur="10">3 A 6 MM</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:110px;top:120px" data-in="quebra" data-anim="fade">${push}</div>
  <div class="note center" style="top:520px" data-in="empurram" data-anim="rise">O GELO EMPURRA A PEDRA</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:150px;top:140px;font-size:96px" data-in="s10" data-anim="stamp" data-r="-5">NADA DE FURACÃO</div>
  <div class="note center" style="top:480px" data-in="metros" data-anim="rise">2 A 6 METROS POR MINUTO</div>
</section>

<section class="sc" id="s11">
  <div class="open-q" style="top:200px" data-in="raro" data-anim="slideL"><i></i><span>CADA VEZ MAIS RARO</span><b>?</b></div>
  <div class="note center" style="top:440px" data-in="frias" data-anim="rise">MENOS NOITES GELADAS</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>MISTÉRIO</span><span class="red">RESOLVIDO</span></div>
  <div class="art" style="left:200px;top:320px" data-in="s12" data-anim="rise">${playa(680)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["racetrack", "geologos", "norris", "sessenta", "gelo"];
export const hits = [];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:66px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
