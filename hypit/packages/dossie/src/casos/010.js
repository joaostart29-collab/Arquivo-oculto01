// Caso 010: Kaspar Hauser (Nuremberg, 1828). Batidas = Moments de productions/010-kaspar-hauser.
// Palco 1080 x 960; a legenda vive abaixo. Tom sóbrio: a facada é só citada.

const letter = (title, who) => `<div class="paper letter">
  <div class="form-title">${title}</div>
  <div class="bars"><i style="width:92%"></i><i style="width:78%"></i><i style="width:86%"></i><i style="width:60%"></i></div>
  <div class="hand">${who}</div></div>`;

const cellBars = `<svg viewBox="0 0 860 420" width="860" height="420">
  <rect width="860" height="420" fill="#0d0b0a"/>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${40 + i * 96}" y="0" width="22" height="420" fill="#3a3430" stroke="#6a6058" stroke-width="2"/>`).join("")}
</svg>`;

const person = (name, sub) =>
  `<div class="avatar"><b>?</b></div><div class="index-text"><div class="small-label">${name}</div><div class="tiny">${sub}</div></div>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>QUEM ERA</span><span class="red">KASPAR HAUSER?</span></div>
  <div class="paper index" style="left:160px;top:290px" data-in="nuremberg" data-anim="drop" data-r="-2">${person("RAPAZ DESCONHECIDO", "NUREMBERG · 1828")}</div>
  <div class="stamp" style="left:250px;top:640px;font-size:86px;text-align:center" data-in="dna" data-anim="stamp" data-r="-6">DNA:<br>SEM RESPOSTA</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">NUREMBERG · BAVIERA <b data-in="s02" data-anim="type" data-dur="20">26 · 05 · 1828</b></div>
  <div class="paper form" style="left:140px;top:200px" data-in="s02" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DE ENTRADA</div>
    <div class="row"><span>IDADE</span><em data-in="idade" data-anim="type" data-dur="12">~16 ANOS</em></div>
    <div class="row"><span>NOME</span><em class="red">DESCONHECIDO</em></div>
  </div>
  <div class="note" style="left:150px;top:680px" data-in="cavaleiro" data-anim="rise">“QUERO SER CAVALEIRO, COMO MEU PAI”</div>
</section>

<section class="sc" id="s03">
  <div class="lt" style="left:90px;top:60px" data-in="s03" data-anim="slideL" data-r="-4">${letter("CARTA 1 · “DA MÃE”", "a mãe")}</div>
  <div class="lt" style="left:500px;top:120px" data-in="cavalaria" data-anim="slideR" data-r="4">${letter("CARTA 2 · “DO TUTOR”", "quem o criou")}</div>
  <div class="tape-label" style="left:250px;top:610px" data-in="cavalaria" data-anim="rise" data-delay="6">PARA UM CAPITÃO DA CAVALARIA</div>
  <div class="stamp" style="left:220px;top:730px;font-size:92px" data-in="letra" data-anim="stamp" data-r="-6">MESMA LETRA</div>
</section>

<section class="sc" id="s04">
  <div class="page" style="left:200px;top:40px" data-in="s04" data-anim="drop" data-r="-2">
    <div class="page-lines"><i style="width:70%"></i></div>
    <div class="sign" data-in="nome" data-anim="type" data-dur="28">Kaspar Hauser</div>
  </div>
</section>

<section class="sc" id="s05">
  <div class="cell" style="left:110px;top:40px" data-in="s05" data-anim="fade" data-dur="10">${cellBars}</div>
  <div class="chip" style="left:120px;top:0px"><span data-in="s05" data-anim="type" data-dur="16">RELATO DELE</span></div>
  <div class="note" style="left:150px;top:520px" data-in="cela" data-anim="rise">CELA ESCURA · PÃO E ÁGUA</div>
  <div class="note" style="left:150px;top:660px" data-in="alimentava" data-anim="rise">NUNCA VIU QUEM O ALIMENTAVA</div>
</section>

<section class="sc" id="s06">
  <div class="paper form" style="left:140px;top:60px" data-in="s06" data-anim="drop" data-r="1">
    <div class="form-title">PROGRESSO</div>
    <div class="row"><span>LER</span><em data-in="ler" data-anim="type" data-dur="6">✓</em></div>
    <div class="row"><span>ESCREVER</span><em data-in="ler" data-anim="type" data-delay="8" data-dur="6">✓</em></div>
  </div>
  <div class="stamp" style="left:160px;top:560px;font-size:84px;text-align:center" data-in="europa" data-anim="stamp" data-r="-6">ASSUNTO EM<br>TODA A EUROPA</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:0px">ANSBACH <b data-in="ansbach" data-anim="type" data-dur="20">14 · 12 · 1833</b></div>
  <div class="paper report" style="left:130px;top:150px" data-in="s07" data-anim="drop" data-r="-1">
    <div class="form-title">OCORRÊNCIA</div>
    <div class="row"><span>FERIMENTO</span><em class="red" data-in="facada" data-anim="type" data-dur="14">FACADA NO PEITO</em></div>
    <div class="row"><span>AUTOR</span><em>“UM ESTRANHO”</em></div>
  </div>
  <div class="stamp" style="left:230px;top:640px;font-size:96px" data-in="tres" data-anim="stamp" data-r="-7">MORTO EM 17/12</div>
</section>

<section class="sc" id="s08">
  <div class="chip" style="left:120px;top:0px"><span data-in="s08" data-anim="type" data-dur="12">TEORIA</span></div>
  <div class="crown" style="left:390px;top:140px" data-in="principe" data-anim="pop">♛</div>
  <div class="paper id-card" style="left:150px;top:420px" data-in="baden" data-anim="drop" data-r="-2"><div class="small-label">CASA DE</div><b>BADEN</b></div>
  <div class="note" style="left:170px;top:780px" data-in="baden" data-anim="rise" data-delay="18">TROCADO NO BERÇO?</div>
</section>

<section class="sc" id="s09">
  <div class="year"><span class="year-num">1996</span></div>
  <div class="paper form" style="left:140px;top:380px" data-in="ano96" data-anim="drop" data-r="1">
    <div class="form-title">EXAME DE SANGUE</div>
    <div class="row big"><span>BADEN</span><em class="red">NÃO BATE</em></div>
  </div>
  <div class="stamp" style="left:160px;top:780px;font-size:72px" data-in="duvidou" data-anim="stamp" data-r="-6">AMOSTRA CONTESTADA</div>
</section>

<section class="sc" id="s10">
  <div class="chip" style="left:120px;top:0px"><span data-in="ano24" data-anim="type" data-dur="10">2024</span></div>
  <div class="dna" style="left:120px;top:130px" data-in="s10" data-anim="fade"><div class="helix">${Array.from({ length: 14 }, (_, i) => `<i style="top:${i * 28}px"></i>`).join("")}</div></div>
  <div class="note" style="left:470px;top:200px" data-in="s10" data-anim="rise" data-delay="20">FIOS DE CABELO</div>
  <div class="note" style="left:470px;top:300px" data-in="s10" data-anim="rise" data-delay="40">UM POR UM</div>
  <div class="stamp" style="left:200px;top:640px;font-size:76px;text-align:center" data-in="nenhum" data-anim="stamp" data-r="-6">NENHUM PARENTESCO<br>COM BADEN</div>
</section>

<section class="sc" id="s11">
  <div class="paper id-card" style="left:150px;top:30px" data-r="-2"><div class="small-label">TEORIA</div><b>PRÍNCIPE</b><i class="strike big" data-in="caiu" data-anim="grow" data-dur="8"></i></div>
  <div class="open-q" style="top:390px" data-in="veio" data-anim="slideL"><i></i><span>ORIGEM</span><b>?</b></div>
  <div class="open-q" style="top:540px" data-in="veio" data-anim="slideL" data-delay="20"><i></i><span>QUEM ESCREVEU AS CARTAS</span><b>?</b></div>
  <div class="open-q" style="top:690px" data-in="veio" data-anim="slideL" data-delay="40"><i></i><span>QUEM O ATACOU</span><b>?</b></div>
</section>

<section class="sc" id="s12">
  <div class="tomb" style="left:250px;top:20px" data-in="s12" data-anim="rise">
    <div class="tiny">HIC JACET</div><div class="tname">KASPAR HAUSER</div>
    <div class="epi" data-in="enigma" data-anim="type" data-dur="22">ENIGMA DO SEU TEMPO</div>
  </div>
  <div class="choice" style="left:110px;top:400px" data-in="vitima" data-anim="pop"><b>A</b><span>VÍTIMA</span></div>
  <div class="choice" style="left:110px;top:560px" data-in="vitima" data-anim="pop" data-delay="16"><b>B</b><span>INVENTOU TUDO</span></div>
  <div class="cta" style="top:770px" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["letra", "nome", "facada", "ano96", "nenhum"];
export const hits = ["nenhum"];

export const css = `
.lt{width:fit-content}
.letter{width:480px;padding:30px 36px 34px}
.letter .form-title{font-size:34px}
.hand{font-family:var(--serif);font-style:italic;font-size:44px;color:#2d2b29;margin-top:26px;text-align:right}
.sign{font-family:var(--serif);font-style:italic;font-size:96px;color:#1d1a16;margin-top:120px;white-space:nowrap;min-height:110px}
.cell{width:fit-content}
.crown{font-size:220px;color:#d9b24c;text-shadow:0 10px 40px rgba(0,0,0,.8)}
.id-card{position:relative}
.strike.big{left:30px;top:150px;width:700px;height:14px;background:#d61f33}
.open-q span{font-size:44px}
.tomb{width:580px;height:380px;background:linear-gradient(#5a5550,#3a3632);border-radius:240px 240px 10px 10px;text-align:center;padding-top:80px;box-sizing:border-box;box-shadow:0 30px 60px rgba(0,0,0,.7);color:#e9dfc8}
.tomb .tname{font-family:var(--display);font-size:62px;letter-spacing:4px;margin-top:14px}
.tomb .epi{font-family:var(--mono);font-size:32px;letter-spacing:3px;margin-top:22px;color:#f0c9a0;white-space:nowrap;min-height:40px}
`;
