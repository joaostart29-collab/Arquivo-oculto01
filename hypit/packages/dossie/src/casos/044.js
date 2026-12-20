// Caso 044: Relâmpago do Catatumbo (Venezuela). Batidas = Moments de productions/044-relampago-do-catatumbo.
// Palco 1080 x 960. Desenhos são ilustração própria.

const raio = (w = 700) => `<svg viewBox="0 0 760 420" width="${w}" height="${w * 420 / 760}">
  <rect width="760" height="420" rx="18" fill="#141a30"/>
  <ellipse cx="380" cy="90" rx="320" ry="70" fill="#2a3150"/>
  <path d="M360 120 L300 240 L360 240 L310 380 L450 200 L380 200 L430 120 Z" fill="#fff2b0"/>
  <path d="M170 130 L140 220 L175 220 L150 300" stroke="#c8c0ff" stroke-width="8" fill="none"/>
  <path d="M590 130 L620 210 L585 210 L610 290" stroke="#c8c0ff" stroke-width="8" fill="none"/>
  <rect y="360" width="760" height="60" rx="0" fill="#1d3b5a"/>
</svg>`;

const montanhas = (w = 760) => `<svg viewBox="0 0 760 360" width="${w}" height="${w * 360 / 760}">
  <rect width="760" height="360" rx="18" fill="#141a30"/>
  <path d="M0 300 L120 110 L220 260 L320 140 L380 300 Z" fill="#4a4a5a"/>
  <path d="M380 300 L470 150 L560 250 L660 90 L760 300 Z" fill="#4a4a5a"/>
  <rect y="290" width="760" height="70" fill="#2a6a9a"/>
  <g stroke="#9ad0ff" stroke-width="6" fill="none"><path d="M140 170 Q220 230 300 280"/><path d="M640 160 Q560 230 470 280"/></g>
  <g stroke="#ffb02e" stroke-width="6" fill="none"><path d="M380 285 L380 200"/><path d="M360 220 L380 195 L400 220"/></g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>O CÉU QUE ACENDE</span><span class="red">QUASE TODA NOITE</span></div>
  <div class="tab" style="left:120px;top:360px">PAÍS <b data-in="venezuela" data-anim="type" data-dur="8">VENEZUELA</b></div>
  <div class="art" style="left:200px;top:560px" data-in="raios" data-anim="rise">${raio(680)}</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="catatumbo" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>NOME</span><em data-in="catatumbo" data-anim="type" data-delay="6" data-dur="8">CATATUMBO</em></div>
    <div class="row big"><span>RIO</span><em data-in="s02" data-anim="type" data-delay="80" data-dur="8">CATATUMBO</em></div>
    <div class="row big"><span>LAGO</span><em class="red" data-in="maracaibo" data-anim="type" data-dur="8">MARACAIBO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="bignum" style="top:120px" data-in="hora" data-anim="type" data-delay="10" data-dur="8">280 RAIOS</div>
  <div class="note center" style="top:340px" data-in="hora" data-anim="rise" data-delay="40">POR HORA</div>
  <div class="note center" style="top:520px" data-in="longe" data-anim="rise">VISTOS DE LONGE</div>
</section>

<section class="sc" id="s04">
  <div class="stamp" style="left:140px;top:180px;font-size:80px" data-in="farol" data-anim="stamp" data-r="-4">FAROL DE MARACAIBO</div>
  <div class="note center" style="top:480px" data-in="orientar" data-anim="rise">GUIA PARA NAVEGANTES</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">SATÉLITES <b data-in="nasa" data-anim="type" data-dur="6">NASA</b></div>
  <div class="tab" style="left:120px;top:240px">ANO <b data-in="s05" data-anim="type" data-delay="100" data-dur="6">2016</b></div>
  <div class="stamp" style="left:200px;top:440px;font-size:90px" data-in="primeiro" data-anim="stamp" data-r="-3">1º NO MUNDO</div>
</section>

<section class="sc" id="s06">
  <div class="bignum" style="top:140px" data-in="media" data-anim="type" data-dur="8">232</div>
  <div class="note center" style="top:380px" data-in="media" data-anim="rise" data-delay="30">RAIOS POR KM² POR ANO</div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:80px" data-in="quente" data-anim="rise">LAGO QUENTE</div>
  <div class="art" style="left:160px;top:240px" data-in="montanhas" data-anim="rise">${montanhas(760)}</div>
  <div class="tab" style="left:120px;top:690px">ANDES + <b data-in="montanhas" data-anim="type" data-delay="50" data-dur="8">PERIJÁ</b></div>
</section>

<section class="sc" id="s08">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="s08" data-anim="drop" data-r="1">
    <div class="form-title">COMO SE FORMA</div>
    <div class="row big"><span>MONTANHAS</span><em data-in="s08" data-anim="type" data-delay="20" data-dur="8">VENTO FRIO</em></div>
    <div class="row big"><span>DO LAGO</span><em data-in="umido" data-anim="type" data-dur="8">AR ÚMIDO</em></div>
    <div class="row big"><span>RESULTADO</span><em class="red" data-in="umido" data-anim="type" data-delay="60" data-dur="8">TEMPESTADE</em></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="10" data-dur="6">2013</b></div>
  <div class="stamp" style="left:220px;top:320px;font-size:110px" data-in="guinness" data-anim="stamp" data-r="-4">GUINNESS</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="10" data-dur="6">2010</b></div>
  <div class="note center" style="top:260px" data-in="seca" data-anim="rise">SECA FORTE</div>
  <div class="stamp" style="left:260px;top:440px;font-size:110px" data-in="sumiu" data-anim="stamp" data-r="-4">SUMIU</div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:260px;top:160px;font-size:110px" data-in="voltou" data-anim="stamp" data-r="3">VOLTOU</div>
  <div class="note center" style="top:480px" data-in="turistas" data-anim="rise">TURISTAS À NOITE NO LAGO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>MESMO LUGAR</span><span class="red">QUASE TODA NOITE</span></div>
  <div class="art" style="left:250px;top:300px" data-in="lugar" data-anim="rise">${raio(580)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["catatumbo", "hora", "nasa", "montanhas", "sumiu"];
export const hits = ["sumiu"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
