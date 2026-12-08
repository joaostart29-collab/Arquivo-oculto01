// Caso 009: os irmãos Naves (Araguari, MG, 1937). Batidas = Moments de productions/009-irmaos-naves.
// Palco 1080 x 960 (canvas y = 300); a legenda vive abaixo. Tom sóbrio: nada de detalhe da tortura.

const bills = `<svg viewBox="0 0 300 190" width="300" height="190">
  ${[0, 1, 2]
    .map(
      (i) => `<g transform="translate(${i * 18} ${i * 16}) rotate(${-6 + i * 5} 140 80)">
    <rect x="10" y="10" width="250" height="120" rx="6" fill="#8fa77e" stroke="#3d5236" stroke-width="4"/>
    <circle cx="135" cy="70" r="34" fill="none" stroke="#3d5236" stroke-width="4"/>
    <text x="135" y="84" text-anchor="middle" font-size="40" fill="#2d3d28" style="font-family:var(--display)">$</text></g>`,
    )
    .join("")}
</svg>`;

const cellBars = `<svg viewBox="0 0 860 420" width="860" height="420">
  <rect width="860" height="420" fill="#141110"/>
  ${Array.from({ length: 9 }, (_, i) => `<rect x="${40 + i * 96}" y="0" width="22" height="420" fill="#4a4440" stroke="#8a8078" stroke-width="2"/>`).join("")}
  <rect x="0" y="60" width="860" height="20" fill="#4a4440"/><rect x="0" y="340" width="860" height="20" fill="#4a4440"/>
</svg>`;

const person = (name, sub, extra = "") =>
  `<div class="avatar"><b>?</b></div><div class="index-text"><div class="small-label">${name}</div><div class="tiny">${sub}</div>${extra}</div>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>DOIS IRMÃOS</span><span class="red">CONFESSARAM</span></div>
  <div class="paper conf" style="left:200px;top:270px" data-in="confessaram" data-anim="drop" data-r="-2">
    <div class="form-title">CONFISSÃO</div>
    <div class="bars"><i style="width:90%"></i><i style="width:80%"></i><i style="width:86%"></i></div>
    <div class="sig"><span>SEBASTIÃO</span><span>JOAQUIM</span></div>
  </div>
  <div class="chip" style="left:120px;top:860px"><span data-in="quinze" data-anim="type" data-dur="14">15 ANOS DEPOIS</span></div>
  <div class="stamp" style="left:250px;top:630px;font-size:86px;text-align:center" data-in="vivo" data-anim="stamp" data-r="-7">O “MORTO”<br>ESTAVA VIVO</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">ARAGUARI · MG <b data-in="data" data-anim="type" data-dur="24">NOVEMBRO · 1937</b></div>
  <div class="folder" style="left:130px;top:200px" data-in="s02" data-anim="drop" data-r="-1.5">
    <div class="folder-tab">DESAPARECIDO</div>
    <div class="folder-body"><b>BENEDITO P. CAETANO</b><span>SUMIU SEM AVISAR NINGUÉM</span></div>
  </div>
  <div class="stamp" style="left:560px;top:470px;font-size:100px" data-in="sumiu" data-anim="stamp" data-r="-8">SUMIU</div>
  <div class="bills" style="left:170px;top:520px" data-in="dinheiro" data-anim="slideL">${bills}</div>
  <div class="note" style="left:200px;top:780px" data-in="dinheiro" data-anim="rise" data-delay="6">LEVAVA MUITO DINHEIRO</div>
</section>

<section class="sc" id="s03">
  <svg class="links" viewBox="0 0 1080 960" width="1080" height="960" style="left:0;top:0">
    <path d="M540 300 L540 380 L300 380 L300 470" data-in="sebastiao" data-anim="draw" data-dur="12"/>
    <path d="M540 380 L780 380 L780 470" data-in="joaquim" data-anim="draw" data-dur="12"/>
  </svg>
  <div class="paper person" style="left:290px;top:30px" data-in="s03" data-anim="drop" data-r="-1">${person("BENEDITO", "PRIMO E SÓCIO")}</div>
  <div class="note sm" style="left:340px;top:310px" data-in="primo" data-anim="rise">PRIMO E SÓCIO DE</div>
  <div class="paper person sm" style="left:60px;top:480px" data-in="sebastiao" data-anim="drop" data-r="-2">${person("SEBASTIÃO", "NAVES")}</div>
  <div class="paper person sm" style="left:560px;top:500px" data-in="joaquim" data-anim="drop" data-r="2">${person("JOAQUIM", "NAVES")}</div>
</section>

<section class="sc" id="s04">
  <div class="open-q" style="top:40px" data-in="corpo" data-anim="slideL"><i></i><span>CORPO</span><b>✗</b></div>
  <div class="open-q" style="top:210px" data-in="testemunha" data-anim="slideL"><i></i><span>TESTEMUNHA</span><b>✗</b></div>
  <div class="open-q" style="top:380px" data-in="prova" data-anim="slideL"><i></i><span>PROVA</span><b>✗</b></div>
  <div class="stamp" style="left:190px;top:620px;font-size:104px" data-in="assassinato" data-anim="stamp" data-r="-7">ASSASSINATO</div>
</section>

<section class="sc" id="s05">
  <div class="paper index" style="left:160px;top:40px" data-in="tenente" data-anim="drop" data-r="-2">
    ${person("TENENTE", "INVESTIGAÇÃO", "")}
  </div>
  <div class="name-line" style="left:110px;top:360px"><span data-in="tenente" data-anim="type" data-delay="10" data-dur="30">FRANCISCO VIEIRA DOS SANTOS</span></div>
  <div class="note" style="left:150px;top:520px" data-in="culpados" data-anim="rise">PARA ELE, OS CULPADOS ERAM</div>
  <div class="stamp" style="left:170px;top:660px;font-size:80px" data-in="culpados" data-anim="stamp" data-delay="12" data-r="-6">OS IRMÃOS NAVES</div>
</section>

<section class="sc" id="s06">
  <div class="cell" style="left:110px;top:30px" data-in="presos" data-anim="fade" data-dur="6" data-out="confessar" data-outmode="dim">${cellBars}</div>
  <div class="note" style="left:150px;top:200px" data-in="presos" data-anim="rise" data-delay="4" data-out="confessar" data-outmode="dim">PRESOS</div>
  <div class="note" style="left:560px;top:200px" data-in="torturados" data-anim="rise" data-out="confessar" data-outmode="dim">TORTURADOS</div>
  <div class="paper conf" style="left:260px;top:300px" data-in="confessar" data-anim="drop" data-r="2">
    <div class="form-title">CONFISSÃO</div>
    <div class="bars"><i style="width:90%"></i><i style="width:76%"></i><i style="width:84%"></i></div>
    <div class="sig"><span>ASSINADO</span><span>ASSINADO</span></div>
  </div>
  <div class="stamp" style="left:200px;top:680px;font-size:76px;text-align:center" data-in="nunca" data-anim="stamp" data-r="-5">CRIME QUE<br>NUNCA ACONTECEU</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:0px">1º JÚRI <b data-in="absolvidos" data-anim="type" data-dur="16">ABSOLVIDOS</b></div>
  <div class="votes" style="left:110px;top:230px">
    ${Array.from({ length: 7 }, (_, i) => `<i class="${i === 6 ? "no" : ""}" data-in="seis" data-anim="pop" data-delay="${i * 3}">${i === 6 ? "✗" : "✓"}</i>`).join("")}
  </div>
  <div class="vote-label" style="left:0;right:0;top:390px" data-in="seis" data-anim="rise" data-delay="18">6 VOTOS A 1</div>
  <div class="stamp" style="left:250px;top:540px;font-size:110px" data-in="anulou" data-anim="stamp" data-r="-8">ANULADO</div>
  <div class="note center" style="top:760px" data-in="absolvicao" data-anim="rise">2º JÚRI: ABSOLVIDOS DE NOVO</div>
</section>

<section class="sc" id="s08">
  <div class="chip" style="left:120px;top:0px"><span data-in="estadonovo" data-anim="type" data-dur="16">ESTADO NOVO</span></div>
  <div class="note" style="left:120px;top:110px" data-in="estadonovo" data-anim="rise" data-delay="20">O JÚRI NÃO TINHA A PALAVRA FINAL</div>
  <div class="paper form" style="left:140px;top:260px" data-r="-1" data-in="condenou" data-anim="drop">
    <div class="form-title">APELAÇÃO · 1939</div>
    <div class="row big"><span>PENA</span><em class="red" data-in="pena" data-anim="type" data-dur="22">25 ANOS E 6 MESES</em></div>
  </div>
  <div class="stamp" style="left:250px;top:620px;font-size:110px" data-in="condenou" data-anim="stamp" data-delay="8" data-r="-7">CONDENADOS</div>
</section>

<section class="sc" id="s09">
  <div class="year"><span class="year-num" data-count="1939:1946" data-from="s09" data-to="ano46">1939</span></div>
  <div class="note center" style="top:370px" data-in="dezesseis" data-anim="rise">PENA REDUZIDA PARA 16 ANOS</div>
  <div class="stamp" style="left:250px;top:470px;font-size:84px;text-align:center" data-in="condicional" data-anim="stamp" data-r="-6">LIBERDADE<br>CONDICIONAL</div>
  <div class="note center" style="top:790px" data-in="oito" data-anim="rise">MAIS DE 8 ANOS PRESOS</div>
</section>

<section class="sc" id="s10">
  <div class="chip" style="left:120px;top:0px"><span data-in="ano52" data-anim="type" data-dur="10">1952</span></div>
  <div class="paper index" style="left:160px;top:120px" data-in="ano52" data-anim="drop" data-r="-2">${person("BENEDITO", "O PRIMO “MORTO”")}</div>
  <div class="stamp" style="left:500px;top:300px;font-size:150px" data-in="vivo2" data-anim="stamp" data-r="-10">VIVO</div>
  <div class="pin-label" style="left:170px;top:520px" data-in="novaponte" data-anim="rise">NOVA PONTE · MG · FAZENDA DO PAI</div>
  <div class="note" style="left:130px;top:700px" data-in="fugido" data-anim="rise">TINHA FUGIDO COM O DINHEIRO</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:110px;top:30px" data-r="1.2">
    <div class="form-title">TRIBUNAL DE JUSTIÇA · MG</div>
    <div class="row"><span>REVISÃO</span><em data-in="ano53" data-anim="type" data-dur="18">14 · 10 · 1953</em></div>
    <div class="row"><span>INDENIZAÇÃO</span><em class="red" data-in="ano60" data-anim="type" data-dur="14">SÓ EM 1960</em></div>
  </div>
  <div class="stamp" style="left:230px;top:560px;font-size:120px" data-in="inocencia" data-anim="stamp" data-r="-7">INOCENTES</div>
  </section>

<section class="sc" id="s12">
  <div class="headline small"><span>UMA CONFISSÃO</span><span class="red">BASTA PARA CONDENAR?</span></div>
  <div class="note sm center" style="top:250px" data-in="erros" data-anim="rise">UM DOS MAIORES ERROS DA JUSTIÇA DO BRASIL</div>
  <div class="choice" style="left:110px;top:370px" data-in="confissao" data-anim="pop"><b>A</b><span>BASTA</span></div>
  <div class="choice" style="left:110px;top:540px" data-in="confissao" data-anim="pop" data-delay="12"><b>B</b><span>NÃO BASTA</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "REVIRAVOLTA";
export const clues = ["absolvidos", "anulou", "condenou", "vivo2", "inocencia"];
export const hits = ["vivo2"];

export const css = `
.conf{width:680px;padding:34px 46px 40px}
.sig{display:flex;justify-content:space-between;margin-top:40px;font-family:var(--serif);font-style:italic;font-size:46px;color:#2d2b29}
.sig span{border-top:3px solid #2d2b29;padding-top:6px;width:44%;text-align:center}
.bills,.cell{width:fit-content}
.links{position:absolute}
.links path{fill:none;stroke:#c8102e;stroke-width:6;stroke-dasharray:3000}
.person{width:500px;height:240px;display:flex;gap:30px;align-items:center;padding:24px 34px}
.person.sm{width:460px}
.person.sm .small-label{font-size:42px}
.person .small-label{font-family:var(--display);font-size:50px;letter-spacing:4px;opacity:1}
.person .avatar{width:150px;height:180px}
.person .avatar b{font-size:110px}
.open-q b{font-size:96px}
.name-line{font-family:var(--mono);font-size:52px;letter-spacing:3px;color:#e9dfc8;background:rgba(10,10,10,.8);padding:14px 26px;white-space:nowrap;min-height:66px}
.votes{display:flex;gap:22px}
.votes i{display:flex;align-items:center;justify-content:center;width:100px;height:120px;background:#ece2ca;color:#1d1a16;font-style:normal;font-size:70px;box-shadow:0 14px 28px rgba(0,0,0,.6)}
.votes i.no{background:#c8102e;color:#fff}
.vote-label{text-align:center;font-size:88px;letter-spacing:6px}
`;
