// Caso 013: a peste da dança (Estrasburgo, 1518). Batidas = Moments de productions/013-peste-da-danca.
// Palco 1080 x 960; a legenda vive abaixo. Números das crônicas são relatos, mortes não confirmadas.

const dancer = (w = 120, c = "#ece2ca") => `<svg viewBox="0 0 100 160" width="${w}" height="${w * 1.6}">
  <circle cx="50" cy="20" r="14" fill="${c}"/>
  <path d="M50 36 L46 90 M48 50 L18 30 M48 52 L84 70 M46 90 L22 150 M46 90 L74 132 L92 150" stroke="${c}" stroke-width="9" stroke-linecap="round" fill="none"/>
</svg>`;

const crowd = (n, beat, step = 2) => Array.from({ length: n }, (_, i) =>
  `<div class="dz" style="left:${(i % 8) * 108}px;top:${Math.floor(i / 8) * 150}px" data-in="${beat}" data-anim="pop" data-delay="${i * step}">${dancer(70, i % 5 === 0 ? "#c8102e" : "#ece2ca")}</div>`).join("");

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>A PESTE</span><span class="red">DA DANÇA</span></div>
  <div class="dz" style="left:450px;top:290px" data-in="dancar" data-anim="pop">${dancer(170)}</div>
  <div class="tab" style="left:120px;top:640px">ESTRASBURGO <b data-in="estrasburgo" data-anim="type" data-dur="12">JULHO · 1518</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper index" style="left:160px;top:60px" data-in="troffea" data-anim="drop" data-r="-2">
    <div class="avatar"><b>?</b></div><div class="index-text"><div class="small-label">FRAU TROFFEA</div><div class="tiny">SEGUNDO AS CRÔNICAS</div></div>
  </div>
  <div class="dz" style="left:440px;top:360px" data-in="s02" data-anim="fade" data-delay="20">${dancer(150)}</div>
  <div class="stamp" style="left:230px;top:720px;font-size:96px" data-in="desabar" data-anim="stamp" data-r="-6">DIAS SEGUIDOS</div>
</section>

<section class="sc" id="s03">
  <div class="year"><span class="year-num" data-count="1:400" data-from="trinta" data-to="quatrocentas">1</span></div>
  <div class="crowd" style="left:110px;top:330px">${crowd(32, "trinta", 3)}</div>
  <div class="note center" style="top:850px" data-in="quatrocentas" data-anim="rise">SEGUNDO OS RELATOS</div>
</section>

<section class="sc" id="s04">
  <div class="chip" style="left:120px;top:0px"><span data-in="s04" data-anim="type" data-dur="14">ANOS RUINS</span></div>
  <div class="open-q" style="top:180px" data-in="fome" data-anim="slideL"><i></i><span>FOME</span><b>!</b></div>
  <div class="open-q" style="top:350px" data-in="fome" data-anim="slideL" data-delay="14"><i></i><span>VARÍOLA</span><b>!</b></div>
  <div class="open-q" style="top:520px" data-in="sifilis" data-anim="slideL"><i></i><span>SÍFILIS</span><b>!</b></div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:40px" data-in="s05" data-anim="drop" data-r="-1">
    <div class="form-title">PARECER DOS MÉDICOS</div>
    <div class="row big"><span>CAUSA</span><em class="red" data-in="sangue" data-anim="type" data-dur="14">SANGUE QUENTE</em></div>
    <div class="row big"><span>REMÉDIO</span><em data-in="mais" data-anim="type" data-dur="14">DANÇAR MAIS</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="stage-box" style="left:150px;top:200px" data-in="palco" data-anim="rise"><b>PALCO NA PRAÇA</b></div>
  <div class="notes-row" style="left:170px;top:560px">
    ${["♪", "♫", "♪", "♫", "♪"].map((n, i) => `<i data-in="musicos" data-anim="pop" data-delay="${i * 5}">${n}</i>`).join("")}
  </div>
  <div class="note center" style="top:780px" data-in="musicos" data-anim="rise" data-delay="26">MÚSICOS CONTRATADOS</div>
</section>

<section class="sc" id="s07">
  <div class="stamp" style="left:200px;top:110px;font-size:110px" data-in="s07" data-anim="stamp" data-r="-7">PIOROU</div>
  <div class="paper form" style="left:140px;top:330px" data-in="exaustao" data-anim="drop" data-r="1">
    <div class="form-title">MORTES</div>
    <div class="row"><span>RELATOS POSTERIORES</span><em class="red">SIM</em></div>
    <div class="row"><span>REGISTROS DA CIDADE</span><em data-in="cidade" data-anim="type" data-dur="10">NENHUMA</em></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="paper news" style="left:150px;top:60px" data-in="s08" data-anim="drop" data-r="-2">
    <div class="form-title">DECRETO DO CONSELHO</div><b>PROIBIDO</b>
    <div class="tiny">DANÇA EM PÚBLICO</div>
  </div>
  <div class="stamp" style="left:240px;top:600px;font-size:88px" data-in="proibiu" data-anim="stamp" data-delay="8" data-r="-6">SEM MÚSICA</div>
  <div class="note center" style="top:820px" data-in="religiosa" data-anim="rise">DE MÉDICA A RELIGIOSA</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:0px">SAVERNE <b data-in="s09" data-anim="type" data-dur="12">SETEMBRO</b></div>
  <div class="shrine" style="left:390px;top:170px" data-in="santuario" data-anim="rise">${`<svg viewBox="0 0 300 320" width="300" height="320"><path d="M30 320 V140 L150 40 L270 140 V320 Z" fill="#2a2420" stroke="#ece2ca" stroke-width="6"/><path d="M150 0 V60 M125 22 H175" stroke="#e0a83c" stroke-width="10"/><rect x="115" y="210" width="70" height="110" fill="#0b0b0b"/></svg>`}</div>
  <div class="note center" style="top:560px" data-in="santuario" data-anim="rise" data-delay="10">SANTUÁRIO DE SÃO VITO</div>
  <div class="stamp" style="left:250px;top:700px;font-size:96px" data-in="parou" data-anim="stamp" data-r="-6">A DANÇA PAROU</div>
</section>

<section class="sc" id="s10">
  <div class="paper index" style="left:160px;top:60px" data-in="waller" data-anim="drop" data-r="-2">
    <div class="avatar"><b>JW</b></div><div class="index-text"><div class="small-label">JOHN WALLER</div><div class="tiny">HISTORIADOR DA MEDICINA</div></div>
  </div>
  <div class="paper form" style="left:140px;top:400px" data-in="massa" data-anim="drop" data-r="1">
    <div class="form-title">TEORIA MAIS ACEITA</div>
    <div class="row big"><span>DOENÇA PSICOGÊNICA</span><em class="red">EM MASSA</em></div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="fungo" data-anim="slideL"><div class="form-title">TEORIA</div><b>FUNGO</b><div class="tiny">DO CENTEIO</div></div>
    <div class="paper side" style="left:560px" data-in="s11" data-anim="slideR" data-delay="90"><div class="form-title">WALLER</div><b>NÃO BATE</b><div class="tiny">CORTA A CIRCULAÇÃO</div></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="fungo" data-anim="pop" data-delay="30">≠</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>CINCO SÉCULOS</span><span class="red">SEM RESPOSTA</span></div>
  <div class="choice" style="left:110px;top:330px" data-in="mente" data-anim="pop"><b>A</b><span>FOI A MENTE</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="outra" data-anim="pop"><b>B</b><span>OUTRA COISA</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["troffea", "quatrocentas", "sangue", "cidade", "massa"];
export const hits = ["proibiu"];

export const css = `
.dz{position:absolute;filter:drop-shadow(0 10px 18px rgba(0,0,0,.6))}
.crowd{width:870px;height:620px}
.stage-box{width:780px;height:300px;border:8px solid #ece2ca;border-bottom-width:40px;display:flex;align-items:center;justify-content:center;background:#2a2420}
.stage-box b{font-family:var(--display);font-weight:inherit;font-size:72px;letter-spacing:4px;color:#ece2ca}
.notes-row{display:flex;gap:70px}
.notes-row i{font-style:normal;font-size:130px;color:#e0a83c}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.shrine{width:fit-content}
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:400px;text-align:center;padding-top:60px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:76px;letter-spacing:3px;margin-top:30px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
`;
