// Caso 011: as luzes de Hessdalen (Noruega). Batidas = Moments de productions/011-luzes-de-hessdalen.
// Palco 1080 x 960; a legenda vive abaixo. Fenômeno físico sem explicação fechada: teorias como teorias.

const valley = (lights = "") => `<svg viewBox="0 0 860 460" width="860" height="460">
  <rect width="860" height="460" fill="#0b0f16"/>
  ${Array.from({ length: 40 }, (_, i) => `<circle cx="${(i * 97) % 860}" cy="${(i * 53) % 200}" r="${1 + (i % 3)}" fill="#c8d4e6" opacity=".55"/>`).join("")}
  <path d="M0 260 L140 170 L260 240 L380 150 L520 250 L640 160 L760 230 L860 180 L860 460 L0 460 Z" fill="#141a22"/>
  <path d="M0 330 Q430 250 860 330 L860 460 L0 460 Z" fill="#0f1319"/>
  <path d="M60 440 Q430 330 800 440" stroke="#4a4a42" stroke-width="10" fill="none"/>
  ${lights}
</svg>`;

const orb = (x, y, c, beat, delay = 0) =>
  `<div class="orb" style="left:${x}px;top:${y}px;--c:${c}" data-in="${beat}" data-anim="pop" data-delay="${delay}"></div>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>LUZES QUE</span><span class="red">NINGUÉM EXPLICA</span></div>
  <div class="vl" style="left:110px;top:250px" data-in="s01" data-anim="fade" data-dur="10">${valley()}</div>
  ${orb(330, 380, "#fff6d8", "flutuam")}${orb(560, 330, "#ffd76a", "flutuam", 10)}${orb(720, 420, "#fff6d8", "flutuam", 20)}
  <div class="stamp" style="left:250px;top:760px;font-size:88px" data-in="radar" data-anim="stamp" data-r="-6">NO RADAR</div>
</section>

<section class="sc" id="s02">
  <div class="tab" style="left:120px;top:0px">HOLTÅLEN · NORUEGA <b data-in="hessdalen" data-anim="type" data-dur="18">HESSDALEN</b></div>
  <div class="vl" style="left:110px;top:190px" data-in="s02" data-anim="fade">${valley()}</div>
  <div class="ruler" style="left:170px;top:700px" data-in="doze" data-anim="grow" data-dur="14"></div>
  <div class="note center" style="top:760px" data-in="doze" data-anim="rise" data-delay="8">12 KM DE VALE</div>
</section>

<section class="sc" id="s03">
  <div class="year"><span class="year-num" data-count="1930:1981" data-from="anos30" data-to="ano81">1930</span></div>
  <div class="note center" style="top:380px" data-in="anos30" data-anim="rise">RELATOS DESDE OS ANOS 30</div>
  <div class="stamp" style="left:240px;top:560px;font-size:92px;text-align:center" data-in="noite" data-anim="stamp" data-r="-6">QUASE TODA<br>NOITE</div>
</section>

<section class="sc" id="s04">
  <div class="paper form" style="left:140px;top:40px" data-in="s04" data-anim="drop" data-r="-1">
    <div class="form-title">REGISTRO DOS MORADORES</div>
    <div class="row big"><span>POR SEMANA</span><em class="red" data-in="quinze" data-anim="type" data-dur="12">15 A 20</em></div>
    <div class="row"><span>COR</span><em data-in="amarelas" data-anim="type" data-dur="14">BRANCA / AMARELA</em></div>
    <div class="row"><span>PARADA NO AR</span><em data-in="hora" data-anim="type" data-dur="10">+1 HORA</em></div>
  </div>
  ${orb(330, 820, "#fff6d8", "amarelas")}${orb(640, 840, "#ffd76a", "amarelas", 8)}
</section>

<section class="sc" id="s05">
  <div class="chip" style="left:120px;top:0px"><span data-in="inverno" data-anim="type" data-dur="12">INVERNO</span></div>
  <div class="clock" style="left:300px;top:130px" data-in="s05" data-anim="fade">
    <div class="arc" data-in="nove" data-anim="fade" data-dur="12"></div><b>21h → 1h</b>
  </div>
  <div class="note center" style="top:700px" data-in="nove" data-anim="rise" data-delay="14">HORÁRIO MAIS COMUM</div>
</section>

<section class="sc" id="s06">
  <div class="tab" style="left:120px;top:0px">JAN · FEV <b data-in="ano84" data-anim="type" data-dur="10">1984</b></div>
  <div class="folder" style="left:130px;top:200px" data-in="projeto" data-anim="drop" data-r="-1.5">
    <div class="folder-tab">PROJETO HESSDALEN</div>
    <div class="folder-body"><b>+1 MÊS EM CAMPO</b><span>NO FRIO DO INVERNO</span></div>
  </div>
  <div class="note" style="left:160px;top:680px" data-in="cameras" data-anim="rise">CÂMERAS</div>
  <div class="note" style="left:540px;top:680px" data-in="cameras" data-anim="rise" data-delay="10">RADAR</div>
</section>

<section class="sc" id="s07">
  <div class="radar" style="left:290px;top:40px" data-in="s07" data-anim="fade">
    <div class="sweep"></div><i style="left:300px;top:120px"></i><i style="left:150px;top:300px"></i>
  </div>
  <div class="note" style="left:150px;top:600px" data-in="fotografaram" data-anim="rise" data-delay="14">FOTOS + ECOS NO RADAR</div>
  <div class="stamp" style="left:240px;top:720px;font-size:80px" data-in="ilusao" data-anim="stamp" data-r="-6">NÃO É ILUSÃO</div>
</section>

<section class="sc" id="s08">
  <div class="year"><span class="year-num">1998</span></div>
  <div class="paper form" style="left:140px;top:380px" data-in="estacao" data-anim="drop" data-r="1">
    <div class="form-title">ESTAÇÃO AUTOMÁTICA</div>
    <div class="row"><span>NORUEGA</span><em>ØSTFOLD</em></div>
    <div class="row"><span>PARCEIRO</span><em class="red" data-in="italia" data-anim="type" data-dur="12">ITÁLIA</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="bars-chart" style="left:170px;top:60px">
    <i style="height:420px" data-in="s09" data-anim="fade"></i><i style="height:60px" data-in="raras" data-anim="fade"></i>
  </div>
  <div class="tiny-lbl" style="left:170px;top:500px">ANOS 80</div><div class="tiny-lbl" style="left:560px;top:500px">HOJE</div>
  <div class="note center" style="top:640px" data-in="dez" data-anim="rise">10 A 20 POR ANO</div>
</section>

<section class="sc" id="s10">
  <div class="chip" style="left:120px;top:0px"><span data-in="s10" data-anim="type" data-dur="12">TEORIAS</span></div>
  <div class="open-q" style="top:150px" data-in="poeira" data-anim="slideL"><i></i><span>POEIRA VIRANDO PLASMA</span><b>?</b></div>
  <div class="open-q" style="top:330px" data-in="quartzo" data-anim="slideL"><i></i><span>QUARTZO DAS ROCHAS</span><b>?</b></div>
  <div class="note" style="left:150px;top:520px" data-in="quartzo" data-anim="rise" data-delay="30">PRESSÃO GERA ELETRICIDADE</div>
</section>

<section class="sc" id="s11">
  <div class="open-q" style="top:60px" data-in="radonio" data-anim="slideL"><i></i><span>RADÔNIO DO SOLO</span><b>?</b></div>
  <div class="stamp" style="left:200px;top:420px;font-size:96px;text-align:center" data-in="fechou" data-anim="stamp" data-r="-6">CASO<br>EM ABERTO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>UMA CÂMERA</span><span class="red">TODA NOITE</span></div>
  ${orb(900, 90, "#fff6d8", "camera")}
  <div class="choice" style="left:110px;top:330px" data-in="natural" data-anim="pop"><b>A</b><span>NATURAL</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="natural" data-anim="pop" data-delay="14"><b>B</b><span>ALGO A MAIS</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["radar", "quinze", "projeto", "estacao", "poeira"];
export const hits = ["fechou"];

export const css = `
.vl{width:fit-content;box-shadow:0 30px 60px rgba(0,0,0,.7)}
.orb{width:70px;height:70px;border-radius:50%;background:radial-gradient(circle,var(--c) 0 30%,rgba(255,230,160,.35) 55%,transparent 72%);box-shadow:0 0 60px 20px rgba(255,220,140,.35)}
.ruler{width:740px;height:12px;background:#e9dfc8;transform-origin:left center}
.clock{width:480px;height:480px;border-radius:50%;border:10px solid rgba(233,223,200,.5);display:flex;align-items:center;justify-content:center}
.clock b{font-family:var(--display);font-size:84px;letter-spacing:3px;font-weight:inherit}
.clock .arc{position:absolute;left:-10px;top:-10px;width:480px;height:480px;border-radius:50%;border:10px solid transparent;border-top-color:#c8102e;border-right-color:#c8102e;transform-origin:center}
.radar{width:500px;height:500px;border-radius:50%;background:radial-gradient(circle,#0f2a1a 0 60%,#08140d);border:6px solid #2f7a4a;overflow:hidden}
.radar .sweep{position:absolute;inset:0;background:conic-gradient(rgba(80,220,120,.45),transparent 25%)}
.radar i{position:absolute;width:26px;height:26px;border-radius:50%;background:#9cffb8;box-shadow:0 0 20px #9cffb8}
.bars-chart{display:flex;gap:180px;align-items:flex-end;height:420px}
.bars-chart i{display:block;width:200px;background:#c8102e;transform-origin:bottom center}
.tiny-lbl{position:absolute;font-family:var(--mono);font-size:38px;letter-spacing:3px;width:220px;text-align:center}
.open-q span{font-size:44px}
`;
