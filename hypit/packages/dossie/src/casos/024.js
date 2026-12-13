// Caso 024: o mapa de Piri Reis (1513, Palácio de Topkapi). Batidas = Moments de productions/024-mapa-de-piri-reis.
// Palco 1080 x 960. O mapa é uma recriação simplificada, não o original.

const map = (w = 700, south = "#c8a06a") => `<svg viewBox="0 0 700 520" width="${w}" height="${w * 520 / 700}">
  <path d="M20 30 Q120 10 240 24 Q380 6 520 20 Q640 14 684 40 L676 500 Q560 512 420 498 Q260 514 120 500 Q40 506 24 480 Z" fill="#e3cfa0" stroke="#8a6a3a" stroke-width="6"/>
  <g fill="none" stroke="#8a6a3a" stroke-width="1.5" opacity=".55">${Array.from({ length: 8 }, (_, i) => `<path d="M350 260 L${350 + Math.cos(i * Math.PI / 4) * 330} ${260 + Math.sin(i * Math.PI / 4) * 240}"/>`).join("")}</g>
  <path d="M520 60 Q560 90 548 150 Q600 200 580 280 Q560 340 600 400 L640 400 L660 60 Z" fill="#b88a5a" stroke="#6a4a2a" stroke-width="4"/>
  <path d="M120 120 Q170 100 220 140 Q260 200 240 250 Q220 300 250 340 Q230 380 200 380 Q150 330 130 260 Q100 190 120 120 Z" fill="#b88a5a" stroke="#6a4a2a" stroke-width="4"/>
  <path d="M200 380 Q260 400 330 420 Q420 430 470 460 L460 490 Q330 470 210 430 Z" fill="${south}" stroke="#6a4a2a" stroke-width="4"/>
  <g fill="#c8102e">${[[300, 120], [340, 160], [320, 200]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`).join("")}</g>
  <path d="M640 100 h-40 M640 140 h-30" stroke="#8a6a3a" stroke-width="3"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O MAPA</span><span class="red">DE 1513</span></div>
  <div class="art" style="left:190px;top:270px" data-in="mapa" data-anim="rise" data-r="-2">${map(700)}</div>
  <div class="tab" style="left:120px;top:800px">ISTAMBUL <b data-in="topkapi" data-anim="type" data-dur="12">1929</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper index" style="left:160px;top:60px" data-in="deissmann" data-anim="drop" data-r="-2">
    <div class="avatar"><b>GD</b></div><div class="index-text"><div class="small-label">GUSTAV DEISSMANN</div><div class="tiny">TEÓLOGO ALEMÃO · ACHOU O MAPA</div></div>
  </div>
  <div class="paper index" style="left:160px;top:370px" data-in="autor" data-anim="drop" data-r="1">
    <div class="avatar"><b>PK</b></div><div class="index-text"><div class="small-label">PAUL KAHLE</div><div class="tiny">RECONHECEU O AUTOR</div></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:60px" data-in="piri" data-anim="drop" data-r="-1">
    <div class="form-title">AUTOR</div>
    <div class="row big"><span>NOME</span><em class="red" data-in="piri" data-anim="type" data-delay="10" data-dur="10">PIRI REIS</em></div>
    <div class="row big"><span>CARGO</span><em data-in="otomano" data-anim="type" data-dur="12">ALMIRANTE OTOMANO</em></div>
    <div class="row big"><span>ASSINADO</span><em>GALÍPOLI · 1513</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:190px;top:40px" data-in="pele" data-anim="fade">${map(700)}</div>
  <div class="note center" style="top:600px" data-in="pele" data-anim="rise" data-delay="20">PELE DE GAZELA</div>
  <div class="stamp" style="left:220px;top:720px;font-size:84px" data-in="terco" data-anim="stamp" data-r="-4">SÓ 1/3 SOBROU</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:190px;top:40px" data-in="s05" data-anim="fade">${map(700)}</div>
  <div class="note center" style="top:600px" data-in="africa" data-anim="rise">EUROPA E ÁFRICA</div>
  <div class="note center" style="top:720px" data-in="america" data-anim="rise">AMÉRICA DO SUL</div>
</section>

<section class="sc" id="s06">
  <div class="chip" style="left:120px;top:0px"><span data-in="s06" data-anim="type" data-dur="14">FONTES DO MAPA</span></div>
  <div class="paper index" style="left:160px;top:240px" data-in="colombo" data-anim="drop" data-r="-2">
    <div class="avatar"><b>CC</b></div><div class="index-text"><div class="small-label">CRISTÓVÃO COLOMBO</div><div class="tiny">MAPA PERDIDO · NUNCA ACHADO</div></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="paper news" style="left:150px;top:60px" data-in="copia" data-anim="drop" data-r="-2">
    <div class="form-title">DENTRO DO PIRI REIS</div><b>CÓPIA</b>
    <div class="tiny">PARCIAL DE UM MAPA DE COLOMBO</div>
  </div>
  <div class="stamp" style="left:170px;top:600px;font-size:80px" data-in="perdeu" data-anim="stamp" data-r="-5">ORIGINAL PERDIDO</div>
</section>

<section class="sc" id="s08">
  <div class="chip" style="left:120px;top:0px"><span data-in="s08" data-anim="type" data-dur="10">TEORIA</span></div>
  <div class="paper index" style="left:160px;top:180px" data-in="hapgood" data-anim="drop" data-r="-2">
    <div class="avatar"><b>CH</b></div><div class="index-text"><div class="small-label">CHARLES HAPGOOD</div><div class="tiny">AMERICANO · ANOS 60</div></div>
  </div>
  <div class="open-q" style="top:540px" data-in="antartida" data-anim="slideL"><i></i><span>ANTÁRTIDA SEM GELO</span><b>?</b></div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:190px;top:40px" data-in="s09" data-anim="fade">${map(700, "#e9eef2")}</div>
  <div class="note center" style="top:620px" data-in="gelo" data-anim="rise">ANTES DO GELO?</div>
</section>

<section class="sc" id="s10">
  <div class="art" style="left:190px;top:40px" data-in="s10" data-anim="fade">${map(700)}</div>
  <div class="stamp" style="left:220px;top:580px;font-size:96px" data-in="compram" data-anim="stamp" data-r="-5">SEM BASE</div>
  <div class="note center" style="top:780px" data-in="sulamerica" data-anim="rise">COSTA SUL-AMERICANA ENTORTADA</div>
</section>

<section class="sc" id="s11">
  <div class="paper index" style="left:160px;top:60px" data-in="mcintosh" data-anim="drop" data-r="-2">
    <div class="avatar"><b>GM</b></div><div class="index-text"><div class="small-label">GREGORY McINTOSH</div><div class="tiny">HISTORIADOR · LIVRO SOBRE O MAPA</div></div>
  </div>
  <div class="split">
    <div class="paper side" style="left:60px;top:300px" data-in="motivo" data-anim="slideL"><div class="form-title">ANTÁRTIDA</div><b>NÃO</b><div class="tiny">SEGUNDO OS ESTUDIOSOS</div></div>
    <div class="paper side" style="left:560px;top:300px" data-in="motivo" data-anim="slideR" data-delay="15"><div class="form-title">AMÉRICA DO SUL</div><b>SIM</b><div class="tiny">COSTA ADAPTADA</div></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>AMÉRICA DO SUL</span><span class="red">OU ANTÁRTIDA?</span></div>
  <div class="art" style="left:260px;top:310px" data-in="s12" data-anim="rise" data-r="-2">${map(560)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["piri", "terco", "colombo", "hapgood", "mcintosh"];
export const hits = [];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:340px;text-align:center;padding-top:50px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:80px;letter-spacing:3px;margin-top:30px;white-space:nowrap}
.side .form-title{font-size:38px}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
