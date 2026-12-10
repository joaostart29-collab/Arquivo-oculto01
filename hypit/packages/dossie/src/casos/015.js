// Caso 015: as fotos da Ilha da Trindade (1958). Batidas = Moments de productions/015-foto-da-ilha-da-trindade.
// Palco 1080 x 960; a legenda vive abaixo. O objeto é um desenho, não a foto original:
// relato e ceticismo aparecem lado a lado.

const island = (ufo = "") => `<svg viewBox="0 0 860 460" width="860" height="460">
  <rect width="860" height="460" fill="#1b232d"/>
  <path d="M0 360 L120 300 L210 200 L300 120 L360 170 L430 90 L520 210 L640 240 L760 320 L860 350 L860 460 L0 460 Z" fill="#2a2420"/>
  <path d="M0 380 Q430 350 860 380 L860 460 L0 460 Z" fill="#14202c"/>
  ${ufo}
</svg>`;
const ufo = (x, y) => `<g transform="translate(${x} ${y})"><ellipse rx="70" ry="16" fill="#cfd6df"/><ellipse rx="96" ry="6" fill="none" stroke="#e9dfc8" stroke-width="5"/><ellipse cy="-10" rx="30" ry="12" fill="#aeb6c0"/></g>`;

const photo = (x, y, n, beat, delay, r) =>
  `<div class="paper polaroid" style="left:${x}px;top:${y}px" data-in="${beat}" data-anim="drop" data-delay="${delay}" data-r="${r}">${island(ufo(260 + n * 90, 70 + n * 12)).replace('width="860" height="460"', 'width="300" height="160"')}<span>FOTO ${n + 1}</span></div>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>AS FOTOS DA</span><span class="red">ILHA DA TRINDADE</span></div>
  <div class="isl" style="left:110px;top:270px" data-in="marinha" data-anim="fade">${island()}</div>
  <div class="isl" style="left:110px;top:270px" data-in="objeto" data-anim="fade">${island(ufo(560, 60))}</div>
  <div class="tab" style="left:120px;top:780px">MARINHA DO BRASIL <b data-in="s01" data-anim="type" data-dur="10">1958</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper index" style="left:160px;top:40px" data-in="saldanha" data-anim="drop" data-r="-2">
    <div class="avatar"><b>⚓</b></div><div class="index-text"><div class="small-label">NE ALMIRANTE SALDANHA</div><div class="tiny">NAVIO-ESCOLA</div></div>
  </div>
  <div class="route" style="left:150px;top:360px" data-in="trindade" data-anim="draw" data-dur="30"></div>
  <div class="pin-label" style="left:150px;top:420px" data-in="trindade" data-anim="rise">ESPÍRITO SANTO</div>
  <div class="pin-label" style="left:640px;top:420px" data-in="trindade" data-anim="rise" data-delay="20">TRINDADE</div>
  <div class="note center" style="top:640px" data-in="trindade" data-anim="rise" data-delay="34">+ DE 1.000 KM DA COSTA</div>
</section>

<section class="sc" id="s03">
  <div class="folder" style="left:130px;top:160px" data-in="igy" data-anim="drop" data-r="-1.5">
    <div class="folder-tab">1957 · 1958</div>
    <div class="folder-body"><b>ANO GEOFÍSICO<br>INTERNACIONAL</b><span>CIÊNCIA DE VÁRIOS PAÍSES</span></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:0px">A BORDO <b data-in="data" data-anim="type" data-dur="18">16 · 01 · 1958</b></div>
  <div class="paper index" style="left:160px;top:200px" data-in="barauna" data-anim="drop" data-r="-2">
    <div class="avatar"><b>AB</b></div><div class="index-text"><div class="small-label">ALMIRO BARAÚNA</div><div class="tiny">FOTÓGRAFO CIVIL</div></div>
  </div>
  <div class="note center" style="top:620px" data-in="barauna" data-anim="rise" data-delay="30">NO CONVÉS, COM A CÂMERA</div>
</section>

<section class="sc" id="s05">
  <div class="stamp" style="left:300px;top:20px;font-size:96px" data-in="gritou" data-anim="stamp" data-r="-6">OLHA LÁ!</div>
  ${photo(120, 230, 0, "quatro", 0, -4)}${photo(560, 230, 1, "quatro", 8, 3)}${photo(120, 560, 2, "quatro", 16, 2)}${photo(560, 560, 3, "pico", 0, -3)}
</section>

<section class="sc" id="s06">
  <div class="big-ufo" style="left:190px;top:200px" data-in="disco" data-anim="pop"><svg viewBox="-200 -80 400 160" width="700" height="280">${ufo(0, 0).replace('translate(0 0)', 'scale(2)')}</svg></div>
  <div class="note center" style="top:600px" data-in="anel" data-anim="rise">DISCO ACHATADO, COM ANEL</div>
  <div class="note center sm" style="top:720px" data-in="anel" data-anim="rise" data-delay="16">ILUSTRAÇÃO, NÃO É A FOTO ORIGINAL</div>
</section>

<section class="sc" id="s07">
  <div class="chip" style="left:120px;top:0px"><span data-in="revelado" data-anim="type" data-dur="14">REVELADO A BORDO</span></div>
  <div class="paper news" style="left:150px;top:220px" data-in="imprensa" data-anim="drop" data-r="-2">
    <div class="form-title">FEVEREIRO DE 1958</div><b>DISCO VOADOR</b>
    <div class="bars"><i style="width:90%"></i><i style="width:76%"></i><i style="width:84%"></i></div>
  </div>
</section>

<section class="sc" id="s08">
  <div class="folder" style="left:130px;top:60px" data-in="documento" data-anim="drop" data-r="-1.5">
    <div class="folder-tab">ESTADO-MAIOR DA ARMADA</div>
    <div class="folder-body"><b>4 FOTOS + AMPLIAÇÕES</b><span>ANEXADAS AO COMUNICADO</span></div>
  </div>
  <div class="paper form" style="left:140px;top:520px" data-in="adido" data-anim="drop" data-r="1">
    <div class="form-title">ADIDO NAVAL DOS EUA</div>
    <div class="row big"><span>PEDIU INFORMAÇÕES</span><em class="red">SIM</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="chip" style="left:120px;top:0px"><span data-in="s09" data-anim="type" data-dur="14">JORNAIS DA ÉPOCA</span></div>
  <div class="crew" style="left:150px;top:200px">${Array.from({ length: 6 }, (_, i) => `<div class="avatar" style="left:${(i % 3) * 270}px;top:${Math.floor(i / 3) * 200}px" data-in="tripulacao" data-anim="pop" data-delay="${i * 5}"><b>?</b></div>`).join("")}</div>
  <div class="stamp" style="left:300px;top:660px;font-size:96px" data-in="trunfo" data-anim="stamp" data-r="-6">TESTEMUNHAS?</div>
</section>

<section class="sc" id="s10">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="s10" data-anim="slideL"><div class="form-title">DEFENSORES</div><b>ÓVNI</b></div>
    <div class="paper side" style="left:560px" data-in="contradicoes" data-anim="slideR"><div class="form-title">CÉTICOS</div><b>MONTAGEM</b></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="montagem" data-anim="pop">≠</div>
</section>

<section class="sc" id="s11">
  <div class="year"><span class="year-num" data-count="1958:2026" data-from="s11" data-to="famosas">1958</span></div>
  <div class="stamp" style="left:220px;top:480px;font-size:86px;text-align:center" data-in="famosas" data-anim="stamp" data-r="-6">AINDA SEM<br>VEREDITO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>QUASE 70 ANOS</span><span class="red">DE DÚVIDA</span></div>
  <div class="choice" style="left:110px;top:330px" data-in="ovni" data-anim="pop"><b>A</b><span>ÓVNI DE VERDADE</span></div>
  <div class="choice" style="left:110px;top:500px" data-in="montagem2" data-anim="pop"><b>B</b><span>MONTAGEM</span></div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["saldanha", "barauna", "quatro", "documento", "contradicoes"];
export const hits = ["objeto"];

export const css = `
.isl,.big-ufo{width:fit-content}
.polaroid{width:380px;padding:22px 22px 14px;text-align:center}
.polaroid span{display:block;font-family:var(--display);font-size:34px;letter-spacing:3px;margin-top:10px}
.route{width:780px;height:0;border-top:8px dashed #e0a83c}
.crew{width:800px;height:400px}
.crew .avatar{position:absolute;width:150px;height:150px}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:110px;letter-spacing:6px;margin:10px 0 20px}
.bars i{display:block;height:18px;background:rgba(29,26,22,.5);margin:18px 0}
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:70px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
`;
