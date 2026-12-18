// Caso 039: Os faroleiros das Ilhas Flannan (Escócia, 1900). Batidas = Moments de productions/039-ilhas-flannan.
// Palco 1080 x 960. Desenhos são ilustração própria.

const farol = (w = 760, aceso = true) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#1a2430"/>
  <path d="M0 330 Q200 250 420 270 Q600 285 760 330 L760 420 L0 420 Z" fill="#3a4a3a"/>
  <rect y="360" width="760" height="60" fill="#14202c" opacity=".7"/>
  <rect x="345" y="120" width="70" height="170" fill="#ece2ca"/><rect x="335" y="90" width="90" height="34" fill="#2a2a2a"/>
  <path d="M330 90 L380 55 L430 90 Z" fill="#2a2a2a"/>
  <rect x="350" y="96" width="60" height="24" fill="${aceso ? "#f4d060" : "#3a3a3a"}"/>
  ${aceso ? `<path d="M410 100 L760 40 L760 170 Z" fill="#f4d060" opacity=".25"/>` : ""}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>3 FAROLEIROS</span><span class="red">NENHUM NA ILHA</span></div>
  <div class="art" style="left:160px;top:330px" data-in="farol" data-anim="rise">${farol(760)}</div>
  <div class="tab" style="left:120px;top:760px">DATA <b data-in="s01" data-anim="type" data-delay="10" data-dur="8">DEZ/1900</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="flannan" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>ILHA</span><em data-in="flannan" data-anim="type" data-dur="8">EILEAN MÒR</em></div>
    <div class="row big"><span>GRUPO</span><em data-in="flannan" data-anim="type" data-delay="10" data-dur="8">ILHAS FLANNAN</em></div>
    <div class="row big"><span>ONDE</span><em data-in="hebridas" data-anim="type" data-dur="8">ESCÓCIA</em></div>
    <div class="row big"><span>FAROL</span><em class="red" data-in="hebridas" data-anim="type" data-delay="40" data-dur="6">ACESO EM 1899</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="paper index" style="left:140px;top:55px" data-in="ducat" data-anim="drop" data-r="-2">
    <div class="avatar"><b>JD</b></div><div class="index-text"><div class="small-label">JAMES DUCAT</div><div class="tiny">FAROLEIRO-CHEFE</div></div>
  </div>
  <div class="paper index" style="left:200px;top:335px" data-in="marshall" data-anim="drop" data-r="1">
    <div class="avatar"><b>TM</b></div><div class="index-text"><div class="small-label">THOMAS MARSHALL</div><div class="tiny">FAROLEIRO</div></div>
  </div>
  <div class="paper index" style="left:160px;top:620px" data-in="macarthur" data-anim="drop" data-r="-1">
    <div class="avatar"><b>DM</b></div><div class="index-text"><div class="small-label">DONALD MACARTHUR</div><div class="tiny">FAROLEIRO</div></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="tab" style="left:120px;top:60px">15/12 <b data-in="archtor" data-anim="type" data-dur="8">NAVIO ARCHTOR</b></div>
  <div class="art" style="left:260px;top:250px" data-in="apagado" data-anim="fade">${farol(560, false)}</div>
  <div class="stamp" style="left:300px;top:610px;font-size:96px" data-in="apagado" data-anim="stamp" data-delay="10" data-r="-4">APAGADO</div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="hesperus" data-anim="drop" data-r="1">
    <div class="form-title">BARCO HESPERUS</div>
    <div class="row big"><span>DIA 20</span><em data-in="tempo" data-anim="type" data-dur="8">MAU TEMPO</em></div>
    <div class="row big"><span>DIA 26</span><em class="red" data-in="tempo" data-anim="type" data-delay="60" data-dur="8">CHEGOU</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="note center" style="top:160px" data-in="apito" data-anim="rise">APITO E SINALIZADOR</div>
  <div class="stamp" style="left:160px;top:380px;font-size:80px" data-in="cais" data-anim="stamp" data-r="-4">NINGUÉM NO CAIS</div>
</section>

<section class="sc" id="s07">
  <div class="paper index" style="left:160px;top:100px" data-in="moore" data-anim="drop" data-r="2">
    <div class="avatar"><b>JM</b></div><div class="index-text"><div class="small-label">JOSEPH MOORE</div><div class="tiny">FAROLEIRO SUBSTITUTO</div></div>
  </div>
  <div class="bignum" style="top:420px" data-in="vazio" data-anim="type" data-dur="8">VAZIO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:60px">INVESTIGAÇÃO <b data-in="muirhead" data-anim="type" data-dur="8">R. MUIRHEAD</b></div>
  <div class="note center" style="top:300px" data-in="oeste" data-anim="rise">CAIS OESTE</div>
  <div class="stamp" style="left:150px;top:460px;font-size:62px" data-in="quebrado" data-anim="stamp" data-r="-4">GUINDASTE QUEBRADO</div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:160px" data-in="cordas" data-anim="rise">CORDAS E SUPRIMENTOS</div>
  <div class="stamp" style="left:160px;top:360px;font-size:84px" data-in="mar" data-anim="stamp" data-r="-3">LEVADOS PELO MAR?</div>
</section>

<section class="sc" id="s10">
  <div class="stamp" style="left:180px;top:120px;font-size:84px" data-in="corpos" data-anim="stamp" data-r="-4">SEM CORPOS</div>
  <div class="bignum" style="top:420px;font-size:120px;color:#c8102e" data-in="sabe" data-anim="type" data-dur="8">CAUSA ABERTA</div>
</section>

<section class="sc" id="s11">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="diario" data-anim="drop" data-r="1">
    <div class="form-title">O "DIÁRIO" DO FAROL</div>
    <div class="row big"><span>SURGIU</span><em data-in="diario" data-anim="type" data-delay="10" data-dur="8">ANOS DEPOIS</em></div>
    <div class="row big"><span>VEREDITO</span><em class="red" data-in="inventado" data-anim="type" data-dur="8">INVENTADO</em></div>
  </div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O FAROL</span><span class="red">CONTINUA LÁ</span></div>
  <div class="art" style="left:260px;top:330px" data-in="automatico" data-anim="rise">${farol(560)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["ducat", "apagado", "moore", "quebrado", "inventado"];
export const hits = ["vazio"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
