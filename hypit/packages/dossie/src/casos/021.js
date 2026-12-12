// Caso 021: pegadas do diabo (Devon, Inglaterra, 1855). Batidas = Moments de productions/021-pegadas-do-diabo.
// Palco 1080 x 960. Desenhos são ilustração própria.

const hoof = (s = 70) => `<svg viewBox="0 0 60 80" width="${s}" height="${s * 80 / 60}"><path d="M10 70 C2 40 10 10 30 8 C50 10 58 40 50 70 L40 70 C44 46 40 26 30 24 C20 26 16 46 20 70 Z" fill="#1d1a16" opacity=".85"/></svg>`;
const track = (n = 7, s = 70, gap = 120) => `<div style="position:relative;width:${n * gap}px;height:${s * 1.6}px">${Array.from({ length: n }, (_, i) => `<div style="position:absolute;left:${i * gap}px;top:${(i % 2) * 24}px;transform:rotate(90deg)" data-in="pegadas" data-anim="pop" data-delay="${i * 4}">${hoof(s)}</div>`).join("")}</div>`;
const snow = (w = 860, h = 360) => `<div style="position:absolute;inset:0;width:${w}px;height:${h}px;background:#e9eef2;border-radius:16px;box-shadow:inset 0 0 40px rgba(120,140,160,.5)"></div>`;

const roof = `<svg viewBox="0 0 760 420" width="760" height="420">
  <rect x="100" y="200" width="560" height="220" fill="#4a3a30"/>
  <path d="M60 210 L380 40 L700 210 Z" fill="#e9eef2" stroke="#8a9aa8" stroke-width="6"/>
  <g fill="#1d1a16">${[[150,180],[230,138],[310,96],[390,60],[470,100],[550,142],[630,184]].map(([x,y]) => `<ellipse cx="${x}" cy="${y}" rx="12" ry="16"/>`).join("")}</g>
</svg>`;

const pipe = `<svg viewBox="0 0 820 260" width="820" height="260">
  <rect x="0" y="150" width="820" height="90" fill="#e9eef2" rx="10"/>
  <rect x="300" y="110" width="220" height="90" rx="14" fill="#6a6a6a" stroke="#2a2a2a" stroke-width="6"/>
  <ellipse cx="300" cy="155" rx="20" ry="45" fill="#1a1a1a"/><ellipse cx="520" cy="155" rx="20" ry="45" fill="#3a3a3a"/>
  <g fill="#1d1a16">${[60,140,220,600,680,760].map(x => `<ellipse cx="${x}" cy="195" rx="14" ry="18"/>`).join("")}</g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>PEGADAS</span><span class="red">NA NEVE</span></div>
  <div style="position:absolute;left:110px;top:300px;width:860px;height:300px">${snow(860, 300)}<div style="position:absolute;left:60px;top:90px">${track(7, 70, 115)}</div></div>
  <div class="tab" style="left:120px;top:660px">DEVON · INGLATERRA <b data-in="devon" data-anim="type" data-dur="12">1855</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-r="-1">
    <div class="form-title">AS MARCAS</div>
    <div class="row big"><span>FORMATO</span><em class="red" data-in="casco" data-anim="type" data-dur="8">CASCO</em></div>
    <div class="row big"><span>ONDE</span><em data-in="cidades" data-anim="type" data-dur="12">VÁRIAS CIDADES</em></div>
    <div class="row big"><span>QUANDO</span><em data-in="cidades" data-anim="type" data-delay="20" data-dur="10">UMA NOITE</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:40px" data-in="s03" data-anim="drop" data-r="1">
    <div class="form-title">CIDADES COM PEGADAS</div>
    <div class="row big"><span>EXMOUTH</span><em data-in="topsham" data-anim="type" data-dur="10">TOPSHAM</em></div>
    <div class="row big" data-in="topsham" data-anim="fade" data-delay="15"><span>LYMPSTONE</span><em>DAWLISH</em></div>
    <div class="row big" data-in="topsham" data-anim="fade" data-delay="30"><span>TEIGNMOUTH</span></div>
  </div>
  <div class="note center" style="top:640px" data-in="exe" data-anim="rise">ESTUÁRIO DO RIO EXE</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:160px;top:60px" data-in="telhados" data-anim="rise">${roof}</div>
  <div class="note center" style="top:540px" data-in="telhados" data-anim="rise" data-delay="20">PELOS TELHADOS</div>
  <div class="note center" style="top:660px" data-in="muros" data-anim="rise">POR CIMA DE MUROS ALTOS</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:130px;top:120px" data-in="cano" data-anim="fade">${pipe}</div>
  <div class="note center" style="top:460px" data-in="cano" data-anim="rise" data-delay="20">CANO DE 10 CM</div>
  <div class="stamp" style="left:240px;top:600px;font-size:84px" data-in="cano" data-anim="stamp" data-delay="60" data-r="-5">SEGUNDO RELATOS</div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:200px" data-in="km" data-anim="pop">ATÉ 160 KM</div>
  <div class="note center" style="top:480px" data-in="km" data-anim="rise" data-delay="40">NUMA NOITE SÓ</div>
</section>

<section class="sc" id="s07">
  <div class="paper news" style="left:150px;top:60px" data-in="times" data-anim="drop" data-r="-2">
    <div class="form-title">THE TIMES</div><b>16 FEV</b>
    <div class="tiny">LONDRES · 1855</div>
  </div>
  <div class="stamp" style="left:120px;top:620px;font-size:84px" data-in="diabo" data-anim="stamp" data-r="-5">PEGADAS DO DIABO</div>
</section>

<section class="sc" id="s08">
  <div class="paper index" style="left:160px;top:60px" data-in="iln" data-anim="drop" data-r="-2">
    <div class="avatar"><b>ILN</b></div><div class="index-text"><div class="small-label">ILLUSTRATED LONDON NEWS</div><div class="tiny">MARÇO DE 1855</div></div>
  </div>
  <div class="open-q" style="top:460px" data-in="roedores" data-anim="slideL"><i></i><span>ROEDORES</span><b>?</b></div>
</section>

<section class="sc" id="s09">
  <div class="chip" style="left:120px;top:0px"><span data-in="s09" data-anim="type" data-dur="12">TEORIAS</span></div>
  <div class="open-q" style="top:180px" data-in="lontras" data-anim="slideL"><i></i><span>LONTRAS</span><b>?</b></div>
  <div class="open-q" style="top:350px" data-in="lontras" data-anim="slideL" data-delay="30"><i></i><span>CANGURU FUGIDO</span><b>?</b></div>
  <div class="open-q" style="top:520px" data-in="balao" data-anim="slideL"><i></i><span>BALÃO COM CORDA</span><b>?</b></div>
</section>

<section class="sc" id="s10">
  <div class="paper index" style="left:160px;top:60px" data-in="dash" data-anim="drop" data-r="-2">
    <div class="avatar"><b>MD</b></div><div class="index-text"><div class="small-label">MIKE DASH</div><div class="tiny">PESQUISADOR · 1994</div></div>
  </div>
  <div class="stamp" style="left:170px;top:520px;font-size:88px" data-in="so" data-anim="stamp" data-r="-5">SEM CAUSA ÚNICA</div>
</section>

<section class="sc" id="s11">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="bichos" data-anim="slideL"><div class="form-title">PARTE</div><b>BICHOS</b><div class="tiny">RATOS DO MATO</div></div>
    <div class="paper side" style="left:560px" data-in="explica" data-anim="slideR"><div class="form-title">O RESTO</div><b>ABERTO</b><div class="tiny">SEM EXPLICAÇÃO</div></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="explica" data-anim="pop" data-delay="10">≠</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>170 ANOS</span><span class="red">SEM DONO</span></div>
  <div style="position:absolute;left:110px;top:300px;width:860px;height:260px" data-in="s12" data-anim="fade">${snow(860, 260)}<div style="position:absolute;left:60px;top:70px">${track(7, 70, 115).replace(/data-in="pegadas"/g, 'data-in="s12"')}</div></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["devon", "topsham", "cano", "iln", "dash"];
export const hits = ["diabo"];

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
