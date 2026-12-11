// Caso 017: o sino elétrico de Oxford (Clarendon Laboratory, desde 1840).
// Batidas = Moments de productions/017-sino-de-oxford. Palco 1080 x 960.
// A bolinha entre os sinos balança pelo tick (data-swing).

const device = (w = 520) => `<svg viewBox="0 0 520 440" width="${w}" height="${w * 440 / 520}">
  <rect x="40" y="400" width="440" height="30" rx="6" fill="#2a2420" stroke="#ece2ca" stroke-width="4"/>
  <rect x="70" y="60" width="90" height="250" rx="10" fill="#5a4a3a" stroke="#ece2ca" stroke-width="4"/>
  <rect x="360" y="60" width="90" height="250" rx="10" fill="#5a4a3a" stroke="#ece2ca" stroke-width="4"/>
  <g stroke="#ece2ca" stroke-width="3" opacity=".5">${Array.from({ length: 9 }, (_, i) => `<path d="M76 ${86 + i * 24} H154 M366 ${86 + i * 24} H444"/>`).join("")}</g>
  <path d="M115 310 V340 M405 310 V340" stroke="#ece2ca" stroke-width="6"/>
  <path d="M75 400 Q75 340 115 336 Q155 340 155 400 Z" fill="#e0a83c" stroke="#8a6420" stroke-width="4"/>
  <path d="M365 400 Q365 340 405 336 Q445 340 445 400 Z" fill="#e0a83c" stroke="#8a6420" stroke-width="4"/>
  <path d="M260 40 V350" stroke="#ece2ca" stroke-width="3"/>
</svg>`;

const ball = `<div class="ball" data-swing="1"><i></i></div>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O SINO</span><span class="red">QUE NÃO PARA</span></div>
  <div class="dev" style="left:280px;top:300px" data-in="sino" data-anim="rise">${device(520)}${ball}</div>
  <div class="tab" style="left:120px;top:760px">OXFORD <b data-in="bateria" data-anim="type" data-dur="12">DESDE 1840</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper index" style="left:160px;top:60px" data-in="clarendon" data-anim="drop" data-r="-2">
    <div class="avatar"><b>OX</b></div><div class="index-text"><div class="small-label">LABORATÓRIO CLARENDON</div><div class="tiny">UNIVERSIDADE DE OXFORD</div></div>
  </div>
  <div class="paper label-card" style="left:260px;top:420px" data-in="montado" data-anim="drop" data-r="3"><i>Set up in 1840</i></div>
  <div class="note center" style="top:720px" data-in="montado" data-anim="rise" data-delay="14">ETIQUETA ESCRITA À MÃO</div>
</section>

<section class="sc" id="s03">
  <div class="dev" style="left:280px;top:120px" data-in="s03" data-anim="fade">${device(520)}${ball}</div>
  <div class="note" style="left:40px;top:180px" data-in="pilha" data-anim="slideL">PILHA<br>SECA</div>
  <div class="note" style="left:830px;top:180px" data-in="pilha" data-anim="slideR">PILHA<br>SECA</div>
  <div class="note center" style="top:620px" data-in="dois" data-anim="rise">2 SINOS DE LATÃO</div>
</section>

<section class="sc" id="s04">
  <div class="dev" style="left:280px;top:120px" data-in="s04" data-anim="fade">${device(520)}${ball}</div>
  <div class="sign" style="left:200px;top:160px" data-in="opostas" data-anim="pop">+</div>
  <div class="sign" style="left:800px;top:160px" data-in="opostas" data-anim="pop" data-delay="8">−</div>
  <div class="note center" style="top:620px" data-in="outro" data-anim="rise">VAI · PEGA CARGA · VOLTA</div>
</section>

<section class="sc" id="s05">
  <div class="chip" style="left:120px;top:0px"><span data-in="s05" data-anim="type" data-dur="12">TOQUES ESTIMADOS</span></div>
  <div class="bignum" style="top:200px" data-in="dez" data-anim="pop">10 BILHÕES</div>
  <div class="stamp" style="left:80px;top:560px;font-size:72px" data-in="ouve" data-anim="stamp" data-r="-5">QUASE NINGUÉM OUVE</div>
</section>

<section class="sc" id="s06">
  <div class="dev" style="left:280px;top:130px" data-in="s06" data-anim="fade">${device(520)}${ball}</div>
  <div class="glass g1" style="left:230px;top:80px" data-in="duas" data-anim="fade"></div>
  <div class="glass g2" style="left:200px;top:50px" data-in="duas" data-anim="fade" data-delay="10"></div>
  <div class="note center" style="top:700px" data-in="fraco" data-anim="rise">SOM FRACO DEMAIS PARA O OUVIDO</div>
</section>

<section class="sc" id="s07">
  <div class="headline small"><span>O QUE TEM</span><span class="red">DENTRO?</span></div>
  <div class="open-q" style="top:400px" data-in="exatamente" data-anim="slideL"><i></i><span>COMPOSIÇÃO</span><b>?</b></div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:60px" data-in="s08" data-anim="drop" data-r="-1">
    <div class="form-title">O QUE SE SABE</div>
    <div class="row big"><span>SELADAS COM</span><em data-in="seladas" data-anim="type" data-dur="10">ENXOFRE</em></div>
    <div class="row big"><span>TIPO</span><em class="red" data-in="zamboni" data-anim="type" data-dur="10">ZAMBONI</em></div>
    <div class="row"><span>CERTEZA</span><em>PROVÁVEL</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="abrir" data-anim="slideL"><div class="form-title">ABRIR</div><b>FIM</b><div class="tiny">DO EXPERIMENTO</div></div>
    <div class="paper side" style="left:560px" data-in="esperam" data-anim="slideR"><div class="form-title">ESPERAR</div><b>PARAR</b><div class="tiny">SOZINHO</div></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="abrir" data-anim="pop" data-delay="20">≠</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:120px;top:160px;font-size:86px" data-in="moto" data-anim="stamp" data-r="-6">NÃO É MOTO-PERPÉTUO</div>
  <div class="note center" style="top:560px" data-in="gasta" data-anim="rise">CADA TOQUE GASTA UM POUCO</div>
</section>

<section class="sc" id="s11">
  <div class="dev" style="left:280px;top:120px" data-in="s11" data-anim="fade">${device(520)}${ball}</div>
  <div class="note center" style="top:600px" data-in="igualar" data-anim="rise">CARGAS IGUAIS</div>
  <div class="stamp" style="left:250px;top:700px;font-size:84px" data-in="para" data-anim="stamp" data-r="-5">DATA DESCONHECIDA</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>1840</span><span class="red">→ 2040?</span></div>
  <div class="choice" style="left:110px;top:330px" data-in="duzentos" data-anim="pop"><b>A</b><span>CHEGA AOS 200</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="duzentos" data-anim="pop" data-delay="12"><b>B</b><span>PARA ANTES</span></div>
  <div class="cta" data-in="comenta" data-anim="pop" data-delay="30"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["clarendon", "pilha", "opostas", "dez", "zamboni"];
export const hits = ["moto"];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:66px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.dev{position:absolute;width:520px;height:440px;filter:drop-shadow(0 16px 22px rgba(0,0,0,.6))}
.ball{position:absolute;left:260px;top:330px;width:0;height:0}
.ball i{position:absolute;left:-16px;top:-16px;width:32px;height:32px;border-radius:50%;background:#ece2ca;box-shadow:0 0 18px #ece2ca}
.label-card{width:560px;padding:50px 40px;text-align:center}
.label-card i{font-family:var(--serif);font-size:76px;color:#2a2420}
.sign{position:absolute;font-family:var(--display);font-size:150px;color:#e0a83c;line-height:1}
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.glass{position:absolute;border:5px solid rgba(200,230,255,.55);background:rgba(200,230,255,.06);border-radius:12px}
.glass.g1{width:620px;height:500px}.glass.g2{width:680px;height:560px}
`;

export const tick = (root, frame) => {
  for (const el of root.querySelectorAll("[data-swing] i")) {
    el.style.transform = `translateX(${Math.sin(frame * 0.5) * 92}px)`;
  }
};
