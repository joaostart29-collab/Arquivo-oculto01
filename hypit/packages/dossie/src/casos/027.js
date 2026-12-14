// Caso 027: o sinal BLC1 vindo da direção de Proxima Centauri (2019). Batidas = Moments de productions/027-sinal-blc1.
// Palco 1080 x 960. Desenhos são ilustração própria.

const dish = (w = 560) => `<svg viewBox="0 0 560 420" width="${w}" height="${w * 420 / 560}">
  <path d="M60 140 Q280 330 500 140 Z" fill="#ece2ca" stroke="#6a6a70" stroke-width="6"/>
  <path d="M280 235 L280 70 M200 180 L280 70 L360 180" stroke="#ece2ca" stroke-width="6" fill="none"/>
  <circle cx="280" cy="66" r="12" fill="#c8102e"/>
  <rect x="250" y="240" width="60" height="120" fill="#8a8a90"/>
  <rect x="170" y="360" width="220" height="40" rx="6" fill="#5a5a60"/>
</svg>`;

const plot = (w = 760, line = true, ghost = false) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect x="0" y="0" width="760" height="420" rx="18" fill="#0e1418"/>
  ${Array.from({ length: 140 }, (_, i) => { const x = 20 + (i * 53) % 720, y = 20 + (i * 97) % 380; return `<rect x="${x}" y="${y}" width="6" height="6" fill="#2a3a44"/>`; }).join("")}
  ${line ? `<path d="M330 30 L350 390" stroke="#f6d35a" stroke-width="10"/>` : ""}
  ${ghost ? `<path d="M180 30 L196 390 M520 30 L540 390" stroke="#f6d35a" stroke-width="6" opacity=".45"/>` : ""}
  <text x="20" y="410" fill="#6a7a84" font-size="22" font-family="monospace">FREQUÊNCIA →</text>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UM SINAL DA</span><span class="red">ESTRELA VIZINHA</span></div>
  <div class="art" style="left:260px;top:290px" data-in="s01" data-anim="rise" data-delay="10">${dish(560)}</div>
  <div class="tab" style="left:120px;top:720px">AUSTRÁLIA <b data-in="australia" data-anim="type" data-dur="10">2019</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">ALVO</div>
    <div class="row big"><span>ESTRELA</span><em data-in="proxima" data-anim="type" data-dur="12">PROXIMA CENTAURI</em></div>
    <div class="row big"><span>DISTÂNCIA</span><em data-in="proxima" data-anim="type" data-delay="30" data-dur="10">~4,2 ANOS-LUZ</em></div>
    <div class="row"><span>PLANETA</span><em class="red" data-in="planeta" data-anim="type" data-dur="12">PODE TER ÁGUA LÍQUIDA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:0px">BREAKTHROUGH <b data-in="s03" data-anim="type" data-delay="10" data-dur="10">LISTEN</b></div>
  <div class="note center" style="top:180px" data-in="listen" data-anim="rise">BUSCA DE TECNOLOGIA FORA DA TERRA</div>
  <div class="art" style="left:260px;top:300px" data-in="parkes" data-anim="rise">${dish(560)}</div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:0px">ACHADO EM <b data-in="s04" data-anim="type" data-delay="10" data-dur="10">2020</b></div>
  <div class="paper index" style="left:160px;top:220px" data-in="smith" data-anim="drop" data-r="-2">
    <div class="avatar"><b>SS</b></div><div class="index-text"><div class="small-label">SHANE SMITH</div><div class="tiny">ESTUDANTE · REVISOU OS DADOS</div></div>
  </div>
  <div class="bignum" style="top:560px" data-in="smith" data-anim="type" data-delay="40" data-dur="12">982 MHZ</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:160px;top:40px" data-in="s05" data-anim="fade" data-delay="6">${plot(760)}</div>
  <div class="note center" style="top:520px" data-in="estreito" data-anim="rise">SINAL MUITO ESTREITO</div>
  <div class="stamp" style="left:150px;top:640px;font-size:80px" data-in="apontava" data-anim="stamp" data-r="-4">SÓ NA PROXIMA</div>
</section>

<section class="sc" id="s06">
  <div class="paper news" style="left:150px;top:60px" data-in="s06" data-anim="drop" data-delay="6" data-r="-2">
    <div class="form-title">CANDIDATO Nº 1</div><b data-in="blc1" data-anim="type" data-dur="10">BLC1</b>
  </div>
  <div class="stamp" style="left:240px;top:540px;font-size:100px" data-in="vazou" data-anim="stamp" data-r="-5">VAZOU</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:0px">NOVAS ESCUTAS <b data-in="s07" data-anim="type" data-delay="10" data-dur="10">39 HORAS</b></div>
  <div class="art" style="left:160px;top:200px" data-in="horas" data-anim="fade">${plot(760, false)}</div>
  <div class="stamp" style="left:180px;top:640px;font-size:90px" data-in="voltou" data-anim="stamp" data-r="-4">NÃO VOLTOU</div>
</section>

<section class="sc" id="s08">
  <div class="open-q" style="top:180px" data-in="s08" data-anim="slideL" data-delay="10"><i></i><span>ESPAÇO</span><b>?</b></div>
  <div class="open-q" style="top:350px" data-in="terra" data-anim="slideL"><i></i><span>AQUI NA TERRA</span><b>?</b></div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:0px">PUBLICADO EM <b data-in="s09" data-anim="type" data-delay="10" data-dur="10">2021</b></div>
  <div class="paper news" style="left:150px;top:220px" data-in="dois" data-anim="drop" data-r="1">
    <div class="form-title">NATURE ASTRONOMY</div><b style="font-size:110px">2 ARTIGOS</b>
  </div>
</section>

<section class="sc" id="s10">
  <div class="art" style="left:160px;top:40px" data-in="s10" data-anim="fade" data-delay="6">${plot(760, true, true)}</div>
  <div class="note center" style="top:520px" data-in="interferencia" data-anim="rise">APARELHOS HUMANOS</div>
  <div class="stamp" style="left:220px;top:640px;font-size:96px" data-in="misturaram" data-anim="stamp" data-r="-4">SINAL FALSO</div>
</section>

<section class="sc" id="s11">
  <div class="open-q" style="top:200px" data-in="s11" data-anim="slideL" data-delay="10"><i></i><span>SÓ NA HORA CERTA</span><b>?</b></div>
  <div class="note center" style="top:420px" data-in="mirava" data-anim="rise">PRA EQUIPE: COINCIDÊNCIA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O CASO MAIS</span><span class="red">PERTO DE REAL</span></div>
  <div class="art" style="left:260px;top:320px" data-in="s12" data-anim="rise">${dish(560)}</div>
  <div class="cta" data-in="resposta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["proxima", "smith", "blc1", "voltou", "interferencia"];
export const hits = ["vazou"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#f6d35a}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
