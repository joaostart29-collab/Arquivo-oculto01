// Caso 012: o ET de Varginha (MG, 1996). Batidas = Moments de productions/012-et-de-varginha.
// Palco 1080 x 960; a legenda vive abaixo. Respeito às três testemunhas e ao morador citado
// pelo inquérito (sem nome, sem caricatura). Versão oficial e relato apresentados lado a lado.

const silhouette = `<svg viewBox="0 0 300 340" width="300" height="340">
  <ellipse cx="150" cy="300" rx="120" ry="24" fill="rgba(0,0,0,.5)"/>
  <path d="M90 300 Q80 200 120 170 Q100 120 130 80 Q150 60 170 80 Q200 120 180 170 Q220 200 210 300 Z" fill="#2a2420"/>
  <circle cx="130" cy="110" r="9" fill="#e3283d"/><circle cx="170" cy="110" r="9" fill="#e3283d"/>
</svg>`;

const person = (name, sub) =>
  `<div class="avatar"><b>?</b></div><div class="index-text"><div class="small-label">${name}</div><div class="tiny">${sub}</div></div>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O ET DE</span><span class="red">VARGINHA</span></div>
  <div class="sil" style="left:390px;top:270px" data-in="criatura" data-anim="fade" data-dur="14">${silhouette}</div>
  <div class="stamp" style="left:180px;top:680px;font-size:76px;text-align:center" data-in="ano26" data-anim="stamp" data-r="-6">INQUÉRITO<br>VEIO A PÚBLICO</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">VARGINHA · MG <b data-in="data" data-anim="type" data-dur="18">20 · 01 · 1996</b></div>
  <div class="pin-label" style="left:330px;top:690px" data-in="s02" data-anim="rise" data-delay="20">JARDIM ANDERE</div>
  <div class="trio" style="left:110px;top:200px">
    <div class="paper mini-id" data-in="katia" data-anim="drop" data-r="-3"><div class="avatar"><b>?</b></div><span>KÁTIA</span></div>
    <div class="paper mini-id" data-in="katia" data-anim="drop" data-delay="8" data-r="2"><div class="avatar"><b>?</b></div><span>LILIANE</span></div>
    <div class="paper mini-id" data-in="katia" data-anim="drop" data-delay="16" data-r="-1"><div class="avatar"><b>?</b></div><span>VALQUÍRIA</span></div>
  </div>
  <div class="note center" style="top:800px" data-in="baldio" data-anim="rise">TERRENO BALDIO</div>
</section>

<section class="sc" id="s03">
  <div class="chip" style="left:120px;top:0px"><span data-in="s03" data-anim="type" data-dur="18">RELATO DAS TRÊS</span></div>
  <div class="sil" style="left:110px;top:200px" data-in="agachado" data-anim="fade">${silhouette}</div>
  <div class="paper form" style="left:450px;top:170px;width:540px" data-in="agachado" data-anim="drop" data-delay="6" data-r="1">
    <div class="form-title">DESCRIÇÃO</div>
    <div class="row"><span>PELE</span><em data-in="brilhante" data-anim="type" data-dur="12">BRILHANTE</em></div>
    <div class="row"><span>OLHOS</span><em class="red" data-in="vermelhos" data-anim="type" data-dur="12">VERMELHOS</em></div>
    <div class="row"><span>CABEÇA</span><em data-in="vermelhos" data-anim="type" data-delay="22" data-dur="12">SALIÊNCIAS</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:250px;top:80px;font-size:110px" data-in="correram" data-anim="stamp" data-r="-7">CORRERAM</div>
  <div class="bubbles" style="left:120px;top:380px">
    ${Array.from({ length: 6 }, (_, i) => `<i style="left:${(i % 3) * 290}px;top:${Math.floor(i / 3) * 170}px" data-in="cidade" data-anim="pop" data-delay="${i * 5}">…</i>`).join("")}
  </div>
</section>

<section class="sc" id="s05">
  <div class="chip" style="left:120px;top:0px"><span data-in="s05" data-anim="type" data-dur="12">BOATOS</span></div>
  <div class="open-q" style="top:150px" data-in="caminhoes" data-anim="slideL"><i></i><span>CAMINHÕES DO EXÉRCITO</span><b>?</b></div>
  <div class="open-q" style="top:320px" data-in="caminhoes" data-anim="slideL" data-delay="20"><i></i><span>BOMBEIROS</span><b>?</b></div>
  <div class="open-q" style="top:490px" data-in="hospitais" data-anim="slideL"><i></i><span>CRIATURA EM HOSPITAL</span><b>?</b></div>
</section>

<section class="sc" id="s06">
  <div class="paper news" style="left:150px;top:60px" data-in="imprensa" data-anim="drop" data-r="-2">
    <div class="form-title">EDIÇÃO ESPECIAL</div><b>VARGINHA</b>
    <div class="bars"><i style="width:90%"></i><i style="width:76%"></i><i style="width:84%"></i></div>
  </div>
  <div class="stamp" style="left:220px;top:640px;font-size:92px" data-in="et" data-anim="stamp" data-r="-6">TERRA DO ET</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:0px">JUSTIÇA MILITAR <b data-in="ano97" data-anim="type" data-dur="10">1997</b></div>
  <div class="folder" style="left:130px;top:200px" data-in="inquerito" data-anim="drop" data-r="-1.5">
    <div class="folder-tab">IPM Nº 18/97</div>
    <div class="folder-body"><b>INQUÉRITO MILITAR</b><span>MILITARES · BOMBEIROS · MORADORES</span></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:40px" data-in="s08" data-anim="drop" data-r="-1">
    <div class="form-title">CONCLUSÃO DO IPM</div>
    <div class="row big"><span>OPERAÇÃO DE CAPTURA</span><em class="red" data-in="operacao" data-anim="type" data-dur="8">NÃO</em></div>
  </div>
  <div class="stamp" style="left:300px;top:560px;font-size:110px" data-in="boato" data-anim="stamp" data-delay="10" data-r="-7">BOATO</div>
</section>

<section class="sc" id="s09">
  <div class="chip" style="left:120px;top:0px"><span data-in="s09" data-anim="type" data-dur="16">VERSÃO OFICIAL</span></div>
  <div class="paper index" style="left:160px;top:110px" data-in="confundiram" data-anim="drop" data-r="-2">${person("MORADOR", "ANDAVA AGACHADO")}</div>
  <div class="rain" style="left:0;top:420px" data-in="s09" data-anim="fade" data-delay="80"></div>
  <div class="note" style="left:150px;top:560px" data-in="granizo" data-anim="rise">CHUVA FORTE E GRANIZO</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:220px;top:110px;font-size:100px" data-in="arquivado" data-anim="stamp" data-r="-6">ARQUIVADO</div>
  <div class="tab" style="left:120px;top:330px">STM <b data-in="stm" data-anim="type" data-dur="14">JANEIRO · 2026</b></div>
  <div class="stack" style="left:300px;top:580px">${Array.from({ length: 5 }, (_, i) => `<div class="page sheet" style="left:${i * 14}px;top:${-i * 14}px" data-in="paginas" data-anim="drop" data-delay="${i * 4}"></div>`).join("")}</div>
  <div class="note center" style="top:880px" data-in="paginas" data-anim="rise" data-delay="24">~600 PÁGINAS</div>
</section>

<section class="sc" id="s11">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="s11" data-anim="slideL"><div class="form-title">AS TRÊS</div><b>“NÓS VIMOS”</b></div>
    <div class="paper side" style="left:560px" data-in="oficial" data-anim="slideR"><div class="form-title">O INQUÉRITO</div><b>ENGANO</b></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="mantem" data-anim="pop">≠</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>TRINTA ANOS</span><span class="red">DE DÚVIDA</span></div>
  <div class="choice" style="left:110px;top:330px" data-in="engano" data-anim="pop"><b>A</b><span>FOI UM ENGANO</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="alguma" data-anim="pop"><b>B</b><span>ESCONDERAM</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["agachado", "inquerito", "operacao", "confundiram", "paginas"];
export const hits = ["arquivado"];

export const css = `
.sil{width:fit-content;filter:drop-shadow(0 0 40px rgba(227,40,61,.25))}
.trio{display:flex;gap:30px}
.mini-id{width:270px;height:370px;padding:30px;display:flex;flex-direction:column;align-items:center;gap:26px}
.mini-id span{font-family:var(--display);font-size:46px;letter-spacing:3px}
.bubbles{width:860px;height:340px}
.bubbles i{position:absolute;width:250px;height:130px;border-radius:60px;background:#ece2ca;color:#1d1a16;font-style:normal;font-size:90px;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 28px rgba(0,0,0,.6)}
.open-q span{font-size:44px}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 20px}
.rain{width:1080px;height:520px;background:repeating-linear-gradient(105deg,rgba(200,215,235,.18) 0 3px,transparent 3px 26px)}
.stack{width:700px;height:420px}
.sheet{position:absolute;width:420px;height:230px;padding:0}
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:62px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.bars{margin-top:20px}
.bars i{display:block;height:18px;background:rgba(29,26,22,.5);margin:18px 0}
`;
