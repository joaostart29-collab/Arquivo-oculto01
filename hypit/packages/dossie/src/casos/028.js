// Caso 028: a lenda do navio Ourang Medan (anos 1940). Batidas = Moments de productions/028-ourang-medan.
// Palco 1080 x 960. Desenhos são ilustração própria.

const ship = (w = 760, fire = false) => `<svg viewBox="0 0 760 300" width="${w}" height="${w * 300 / 760}">
  <rect x="0" y="0" width="760" height="300" rx="18" fill="#141c24"/>
  <path d="M0 230 Q95 215 190 230 T380 230 T570 230 T760 230 V300 H0 Z" fill="#22384a"/>
  <path d="M110 200 L650 200 L610 250 L150 250 Z" fill="#3a3a40" stroke="#ece2ca" stroke-width="4"/>
  <rect x="420" y="130" width="140" height="70" fill="#ece2ca"/>
  <rect x="470" y="85" width="34" height="45" fill="#3a3a40"/>
  <path d="M220 200 V110 M220 110 L170 200 M220 110 L270 200" stroke="#ece2ca" stroke-width="5" fill="none"/>
  ${fire ? `<path d="M240 200 Q260 120 290 170 Q310 90 340 160 Q360 110 380 200 Z" fill="#e2562a"/><path d="M270 200 Q290 150 310 180 Q330 140 350 200 Z" fill="#f6a23c"/>` : ""}
</svg>`;

const radio = `<svg viewBox="0 0 420 300" width="420" height="300">
  <rect x="20" y="70" width="380" height="200" rx="16" fill="#3a3a40" stroke="#ece2ca" stroke-width="5"/>
  <circle cx="120" cy="170" r="55" fill="#1c1c20" stroke="#ece2ca" stroke-width="4"/>
  <rect x="210" y="120" width="160" height="40" rx="6" fill="#0e1418"/><path d="M220 140 H360" stroke="#f6d35a" stroke-width="4" stroke-dasharray="6 6"/>
  <circle cx="240" cy="220" r="16" fill="#ece2ca"/><circle cx="320" cy="220" r="16" fill="#ece2ca"/>
  <path d="M330 70 L380 10" stroke="#ece2ca" stroke-width="6"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O NAVIO QUE</span><span class="red">MANDOU UM SOS</span></div>
  <div class="art" style="left:330px;top:300px" data-in="s01" data-anim="rise" data-delay="10">${radio}</div>
  <div class="tab" style="left:120px;top:680px">VERSÃO MAIS CONTADA <b data-in="radio" data-anim="type" data-dur="8">1947</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">FICHA DO NAVIO</div>
    <div class="row big"><span>NOME</span><em data-in="ourang" data-anim="type" data-dur="10">OURANG MEDAN</em></div>
    <div class="row big"><span>TIPO</span><em data-in="ourang" data-anim="type" data-delay="24" data-dur="10">CARGUEIRO</em></div>
    <div class="row big"><span>ONDE</span><em data-in="malaca" data-anim="type" data-dur="10">MALACA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper news" style="left:150px;top:60px" data-in="s03" data-anim="drop" data-delay="6" data-r="-2">
    <div class="form-title">MENSAGEM CAPTADA</div><b data-in="sos" data-anim="type" data-dur="8">SOS</b>
    <div class="tiny">CAPITÃO E OFICIAIS MORTOS</div>
  </div>
  <div class="stamp" style="left:200px;top:560px;font-size:100px" data-in="frase" data-anim="stamp" data-delay="10" data-r="-5">"EU MORRO"</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:160px;top:40px" data-in="s04" data-anim="rise" data-delay="6">${ship(760)}</div>
  <div class="tab" style="left:120px;top:400px">RESGATE <b data-in="silver" data-anim="type" data-dur="10">SILVER STAR</b></div>
  <div class="stamp" style="left:150px;top:620px;font-size:90px" data-in="ninguem" data-anim="stamp" data-r="-4">NINGUÉM VIVO</div>
</section>

<section class="sc" id="s05">
  <div class="art" style="left:160px;top:40px" data-in="s05" data-anim="fade" data-delay="6">${ship(760)}</div>
  <div class="art" style="left:160px;top:40px" data-in="incendio" data-anim="fade">${ship(760, true)}</div>
  <div class="note center" style="top:420px" data-in="incendio" data-anim="rise" data-delay="10">INCÊNDIO NO PORÃO</div>
  <div class="stamp" style="left:220px;top:580px;font-size:100px" data-in="explodiu" data-anim="stamp" data-r="-5">AFUNDOU</div>
</section>

<section class="sc" id="s06">
  <div class="open-q" style="top:100px" data-in="s06" data-anim="slideL" data-delay="10"><i></i><span>CARGA QUÍMICA</span><b>?</b></div>
  <div class="open-q" style="top:270px" data-in="monoxido" data-anim="slideL"><i></i><span>MONÓXIDO</span><b>?</b></div>
  <div class="open-q" style="top:440px" data-in="monoxido" data-anim="slideL" data-delay="40"><i></i><span>SOBRENATURAL</span><b>?</b></div>
</section>

<section class="sc" id="s07">
  <div class="paper index" style="left:160px;top:60px" data-in="s07" data-anim="drop" data-delay="6" data-r="-2">
    <div class="avatar"><b>BD</b></div><div class="index-text"><div class="small-label">BRIAN DUNNING</div><div class="tiny">PESQUISADOR · SKEPTOID</div></div>
  </div>
  <div class="stamp" style="left:170px;top:440px;font-size:84px" data-in="registro" data-anim="stamp" data-r="-4">SEM REGISTRO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:0px">VERSÕES</div>
  <div class="open-q" style="top:140px" data-in="datas" data-anim="slideL"><i></i><span>1940</span><b>?</b></div>
  <div class="open-q" style="top:300px" data-in="datas" data-anim="slideL" data-delay="30"><i></i><span>1947</span><b>?</b></div>
  <div class="open-q" style="top:460px" data-in="datas" data-anim="slideL" data-delay="60"><i></i><span>1948</span><b>?</b></div>
  <div class="note center" style="top:660px" data-in="pacifico" data-anim="rise">MALACA OU PACÍFICO?</div>
</section>

<section class="sc" id="s09">
  <div class="paper news" style="left:150px;top:100px" data-in="s09" data-anim="drop" data-delay="6" data-r="1">
    <div class="form-title">JORNAIS DA ITÁLIA</div><b data-in="italia" data-anim="type" data-dur="8">1940</b>
    <div class="tiny">UMA DAS VERSÕES MAIS ANTIGAS</div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:0px">O RESGATE DO <b data-in="s10" data-anim="type" data-delay="10" data-dur="10">SILVER STAR</b></div>
  <div class="stamp" style="left:220px;top:320px;font-size:110px" data-in="resgate" data-anim="stamp" data-r="-5">SEM PROVA</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:160px;top:40px;opacity:.5" data-in="s11" data-anim="fade">${ship(760)}</div>
  <div class="stamp" style="left:130px;top:420px;font-size:84px" data-in="existiu" data-anim="stamp" data-r="-4">NUNCA EXISTIU?</div>
  <div class="note center" style="top:640px" data-in="lenda" data-anim="rise">LENDA DE MARINHEIRO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>NAVIO REAL</span><span class="red">OU LENDA?</span></div>
  <div class="art" style="left:160px;top:330px" data-in="s12" data-anim="rise">${ship(760)}</div>
  <div class="cta" data-in="historia" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["ourang", "sos", "silver", "dunning", "italia"];
export const hits = ["explodiu"];

export const css = `
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
