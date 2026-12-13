// Caso 023: cratera de gás de Darvaza (Karakum, Turcomenistão). Batidas = Moments de productions/023-cratera-de-darvaza.
// Palco 1080 x 960. Desenhos são ilustração própria.

const flames = (n = 9, w = 600) => Array.from({ length: n }, (_, i) => {
  const x = 40 + i * (w - 80) / (n - 1), h = 60 + ((i * 37) % 50);
  return `<path class="fl" d="M${x - 22} 190 Q${x - 18} ${190 - h * .6} ${x} ${190 - h} Q${x + 18} ${190 - h * .6} ${x + 22} 190 Z" fill="${i % 2 ? "#f6a23c" : "#e2562a"}"/>`;
}).join("");

const crater = (w = 760, fire = true) => `<svg viewBox="0 0 760 360" width="${w}" height="${w * 360 / 760}">
  <rect x="0" y="0" width="760" height="360" rx="18" fill="#c9a874"/>
  <ellipse cx="380" cy="220" rx="320" ry="110" fill="#2a1a12" stroke="#6a4a2a" stroke-width="10"/>
  <ellipse cx="380" cy="230" rx="270" ry="80" fill="${fire ? "#7a2a10" : "#1a120c"}"/>
  ${fire ? `<g transform="translate(80,40)" data-flick>${flames(9, 600)}</g>` : ""}
</svg>`;

const rig = `<svg viewBox="0 0 400 420" width="360" height="378">
  <path d="M200 20 L120 340 M200 20 L280 340 M140 260 H260 M155 200 H245 M170 140 H230" stroke="#ece2ca" stroke-width="10" fill="none" stroke-linecap="round"/>
  <rect x="80" y="340" width="240" height="30" fill="#6a5a4a"/>
  <path d="M40 380 Q200 420 360 380" stroke="#c9a874" stroke-width="14" fill="none"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O BURACO</span><span class="red">QUE NÃO APAGA</span></div>
  <div class="art" style="left:160px;top:300px" data-in="pegando" data-anim="rise">${crater(760)}</div>
  <div class="tab" style="left:120px;top:700px">TURCOMENISTÃO <b data-in="turcomenistao" data-anim="type" data-dur="12">+50 ANOS</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="darvaza" data-anim="drop" data-r="-1">
    <div class="form-title">CRATERA DE DARVAZA</div>
    <div class="row big"><span>ONDE</span><em>DESERTO DE KARAKUM</em></div>
    <div class="row big"><span>LARGURA</span><em data-in="setenta" data-anim="type" data-dur="8">~70 M</em></div>
    <div class="row"><span>APELIDO</span><em class="red" data-in="setenta" data-anim="type" data-delay="30" data-dur="14">PORTÃO DO INFERNO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:0px">VERSÃO MAIS CONTADA <b data-in="s03" data-anim="type" data-delay="20" data-dur="10">1971</b></div>
  <div class="art" style="left:360px;top:260px" data-in="s03" data-anim="rise" data-delay="30">${rig}</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:360px;top:40px" data-in="s04" data-anim="fade" data-r="18">${rig}</div>
  <div class="note center" style="top:470px" data-in="caverna" data-anim="rise">SONDA ACERTA CAVERNA DE GÁS</div>
  <div class="stamp" style="left:250px;top:600px;font-size:110px" data-in="desabou" data-anim="stamp" data-r="-5">DESABOU</div>
</section>

<section class="sc" id="s05">
  <div class="open-q" style="top:180px" data-in="s05" data-anim="slideL" data-delay="20"><i></i><span>1971</span><b>?</b></div>
  <div class="open-q" style="top:350px" data-in="sessenta" data-anim="slideL"><i></i><span>ANOS 60</span><b>?</b></div>
  <div class="note center" style="top:560px" data-in="confirmou" data-anim="rise">DATA NÃO CONFIRMADA</div>
</section>

<section class="sc" id="s06">
  <div class="paper form" style="left:140px;top:60px" data-in="metano" data-anim="drop" data-r="-1">
    <div class="form-title">O PLANO</div>
    <div class="row big"><span>PROBLEMA</span><em data-in="metano" data-anim="type" data-delay="10" data-dur="8">METANO</em></div>
    <div class="row big"><span>SOLUÇÃO</span><em class="red" data-in="fogo" data-anim="type" data-dur="8">FOGO</em></div>
    <div class="row big"><span>PRAZO</span><em data-in="fogo" data-anim="type" data-delay="30" data-dur="10">SEMANAS</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:160px;top:60px" data-in="s07" data-anim="fade">${crater(760)}</div>
  <div class="stamp" style="left:200px;top:500px;font-size:100px" data-in="continuou" data-anim="stamp" data-r="-5">DÉCADAS ACESO</div>
  <div class="note center" style="top:700px" data-in="deserto" data-anim="rise">DIA E NOITE</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:0px">EXPEDIÇÃO <b data-in="s08" data-anim="type" data-delay="20" data-dur="10">2014</b></div>
  <div class="paper index" style="left:160px;top:260px" data-in="kourounis" data-anim="drop" data-r="-2">
    <div class="avatar"><b>GK</b></div><div class="index-text"><div class="small-label">GEORGE KOUROUNIS</div><div class="tiny">EXPLORADOR · DESCEU AO FUNDO</div></div>
  </div>
  <div class="note center" style="top:640px" data-in="roupa" data-anim="rise">ROUPA CONTRA CALOR</div>
</section>

<section class="sc" id="s09">
  <div class="paper news" style="left:150px;top:60px" data-in="s09" data-anim="drop" data-r="-2">
    <div class="form-title">AMOSTRAS DO FUNDO</div><b data-in="bacterias" data-anim="type" data-dur="12">BACTÉRIAS</b>
    <div class="tiny">VIVENDO NO CALOR</div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:0px">ORDEM DO PRESIDENTE <b data-in="s10" data-anim="type" data-delay="20" data-dur="10">2022</b></div>
  <div class="stamp" style="left:300px;top:300px;font-size:120px" data-in="apagar" data-anim="stamp" data-r="-5">APAGAR</div>
  <div class="note center" style="top:600px" data-in="dinheiro" data-anim="rise">GÁS QUEIMADO = DINHEIRO PERDIDO</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:160px;top:60px" data-in="s11" data-anim="fade">${crater(760, false)}</div>
  <div class="note center" style="top:480px" data-in="s11" data-anim="rise" data-delay="40">POÇOS PUXAM O GÁS EM VOLTA</div>
  <div class="tab" style="left:120px;top:620px">EM 2025 <b data-in="chamas" data-anim="type" data-dur="12">FOCOS PEQUENOS</b></div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O PORTÃO</span><span class="red">ESTÁ SE APAGANDO</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${crater(760)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["darvaza", "sovieticos", "metano", "kourounis", "apagar"];
export const hits = ["desabou"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;

export const tick = (root, frame) => {
  for (const g of root.querySelectorAll("[data-flick]")) {
    g.querySelectorAll(".fl").forEach((p, i) => {
      const s = 0.85 + 0.15 * Math.sin(frame * 0.4 + i * 1.7);
      p.setAttribute("transform", `translate(0 ${190 * (1 - s)}) scale(1 ${s.toFixed(3)})`);
    });
  }
};
