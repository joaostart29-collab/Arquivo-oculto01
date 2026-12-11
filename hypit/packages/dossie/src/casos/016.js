// Caso 016: Pedra do Ingá (Ingá, Paraíba). Batidas = Moments de productions/016-pedra-do-inga.
// Palco 1080 x 960. Desenhos são ilustração própria, não cópia das gravuras reais.

const spiral = (s = 90, c = "#e0a83c") => `<svg viewBox="0 0 100 100" width="${s}" height="${s}"><path d="M50 50 m0 -4 a4 4 0 1 1 -4 4 a10 10 0 1 1 10 10 a18 18 0 1 1 -18 -18 a28 28 0 1 1 28 28" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/></svg>`;
const dots = (n = 7, c = "#e0a83c") => `<svg viewBox="0 0 ${n * 22} 24" width="${n * 22}" height="24">${Array.from({ length: n }, (_, i) => `<circle cx="${11 + i * 22}" cy="12" r="7" fill="${c}"/>`).join("")}</svg>`;

const stone = (w = 820) => `<svg viewBox="0 0 820 300" width="${w}" height="${w * 300 / 820}">
  <path d="M20 250 C10 170 60 80 170 60 C300 30 520 40 660 70 C760 92 812 170 800 240 C790 290 60 300 20 250 Z" fill="#4a4038" stroke="#2a2420" stroke-width="8"/>
  <g fill="none" stroke="#e0a83c" stroke-width="5" stroke-linecap="round" opacity=".9">
    <path d="M140 160 m0 -3 a3 3 0 1 1 -3 3 a8 8 0 1 1 8 8 a15 15 0 1 1 -15 -15 a24 24 0 1 1 24 24"/>
    <path d="M330 120 v80 M310 140 h40 M310 180 h40"/>
    <path d="M430 110 c30 -30 60 30 90 0 c30 -30 60 30 90 0"/>
    <path d="M620 160 m0 -3 a3 3 0 1 1 -3 3 a8 8 0 1 1 8 8 a15 15 0 1 1 -15 -15"/>
    <path d="M230 210 l20 -30 l20 30 z M700 120 l14 -24 l14 24 z"/>
  </g>
  <g fill="#e0a83c">${Array.from({ length: 18 }, (_, i) => `<circle cx="${200 + i * 26}" cy="${236 - (i % 2) * 4}" r="5"/>`).join("")}</g>
</svg>`;

const glyph = (k) => ({
  espiral: spiral(110),
  pontos: dots(5),
  bicho: `<svg viewBox="0 0 120 80" width="130" height="86"><path d="M10 50 Q30 20 70 30 Q100 34 110 20 M30 48 v26 M60 46 v28 M90 40 v32 M110 20 l6 -10" fill="none" stroke="#e0a83c" stroke-width="7" stroke-linecap="round"/></svg>`,
  fruto: `<svg viewBox="0 0 80 100" width="76" height="96"><ellipse cx="40" cy="60" rx="30" ry="34" fill="none" stroke="#e0a83c" stroke-width="7"/><path d="M40 26 V8" stroke="#e0a83c" stroke-width="7" stroke-linecap="round"/></svg>`,
  gente: `<svg viewBox="0 0 80 120" width="70" height="106"><circle cx="40" cy="18" r="12" fill="none" stroke="#e0a83c" stroke-width="7"/><path d="M40 32 V76 M12 48 H68 M40 76 L18 112 M40 76 L62 112" stroke="#e0a83c" stroke-width="7" stroke-linecap="round" fill="none"/></svg>`,
  estrela: `<svg viewBox="0 0 100 100" width="96" height="96"><path d="M50 6 L60 40 L94 40 L66 60 L76 94 L50 74 L24 94 L34 60 L6 40 L40 40 Z" fill="none" stroke="#e0a83c" stroke-width="6" stroke-linejoin="round"/></svg>`,
})[k];

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>A PEDRA</span><span class="red">DOS SÍMBOLOS</span></div>
  <div class="rock" style="left:130px;top:330px" data-in="pedra" data-anim="rise">${stone(820)}</div>
  <div class="tab" style="left:120px;top:700px">PARAÍBA <b data-in="simbolos" data-anim="type" data-dur="12">INGÁ</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO SÍTIO</div>
    <div class="row big"><span>CIDADE</span><em data-in="inga" data-anim="type" data-dur="10">INGÁ · PB</em></div>
    <div class="row big"><span>ROCHA</span><em class="red" data-in="gnaisse" data-anim="type" data-dur="10">GNAISSE</em></div>
    <div class="row big"><span>ONDE</span><em data-in="gnaisse" data-anim="type" data-delay="16" data-dur="12">LEITO DO RIO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="rock" style="left:130px;top:160px" data-in="s03" data-anim="fade">${stone(820)}</div>
  <div class="ruler" style="left:150px;top:500px" data-in="quinze" data-anim="grow"><i></i><b>~15 METROS</b></div>
  <div class="note center" style="top:700px" data-in="centenas" data-anim="rise">CENTENAS DE GRAVURAS</div>
</section>

<section class="sc" id="s04">
  <div class="chip" style="left:120px;top:0px"><span data-in="itacoatiara" data-anim="type" data-dur="14">ITACOATIARA</span></div>
  <div class="paper form" style="left:140px;top:200px" data-in="itacoatiara" data-anim="drop" data-delay="10" data-r="1">
    <div class="form-title">DO TUPI</div>
    <div class="row big"><span>SIGNIFICA</span><em>PEDRA PINTADA</em></div>
  </div>
  <div class="stamp" style="left:190px;top:600px;font-size:92px" data-in="cavado" data-anim="stamp" data-r="-6">CAVADO NA ROCHA</div>
</section>

<section class="sc" id="s05">
  <div class="glyphs" style="left:110px;top:80px">
    <div data-in="s05" data-anim="pop">${glyph("espiral")}<span>ESPIRAIS</span></div>
    <div data-in="s05" data-anim="pop" data-delay="14">${glyph("pontos")}<span>PONTOS</span></div>
    <div data-in="bichos" data-anim="pop">${glyph("bicho")}<span>BICHOS</span></div>
    <div data-in="bichos" data-anim="pop" data-delay="12">${glyph("fruto")}<span>FRUTOS</span></div>
    <div data-in="bichos" data-anim="pop" data-delay="22">${glyph("gente")}<span>GENTE</span></div>
    <div data-in="estrelas" data-anim="pop">${glyph("estrela")}<span>ESTRELAS</span></div>
  </div>
  <div class="note center" style="top:760px" data-in="estrelas" data-anim="rise" data-delay="12">SEGUNDO O IPHAN</div>
</section>

<section class="sc" id="s06">
  <div class="headline small"><span>AUTORIA</span><span class="red">DESCONHECIDA</span></div>
  <div class="paper form" style="left:140px;top:360px" data-in="s06" data-anim="drop" data-delay="60" data-r="-1">
    <div class="form-title">IDADE ESTIMADA</div>
    <div class="row big"><span>ENTRE</span><em class="red">5 E 7 MIL ANOS</em></div>
    <div class="row"><span>BASE</span><em>SÍTIOS VIZINHOS</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="paper news" style="left:150px;top:60px" data-in="iphan" data-anim="drop" data-r="-2">
    <div class="form-title">IPHAN · 1944</div><b>TOMBADA</b>
    <div class="tiny">PATRIMÔNIO NACIONAL</div>
  </div>
  <div class="note center" style="top:640px" data-in="protegido" data-anim="rise">1º SÍTIO DE ARTE RUPESTRE</div>
  <div class="note center" style="top:740px" data-in="protegido" data-anim="rise" data-delay="10">PROTEGIDO NO BRASIL</div>
</section>

<section class="sc" id="s08">
  <div class="chip" style="left:120px;top:0px"><span data-in="s08" data-anim="type" data-dur="12">TEORIAS</span></div>
  <div class="open-q" style="top:240px" data-in="fenicios" data-anim="slideL"><i></i><span>FENÍCIOS</span><b>?</b></div>
  <div class="note center" style="top:520px" data-in="fenicios" data-anim="rise" data-delay="14">NAVEGADORES DO MEDITERRÂNEO</div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:60px" data-in="s09" data-anim="drop" data-r="-1">
    <div class="form-title">INSCRIÇÃO "FENÍCIA" · PB</div>
    <div class="row big"><span>ANO</span><em>1875</em></div>
    <div class="row big"><span>VEREDITO</span><em class="red" data-in="fraude" data-anim="type" data-dur="10">FRAUDE</em></div>
  </div>
  <div class="stamp" style="left:300px;top:560px;font-size:120px" data-in="fraude" data-anim="stamp" data-delay="6" data-r="-8">FRAUDE</div>
</section>

<section class="sc" id="s10">
  <div class="sky" style="left:240px;top:40px" data-in="ceu" data-anim="fade">
    <svg viewBox="0 0 600 560" width="600" height="560">
      <g fill="#ece2ca">${[[150, 60], [430, 80], [250, 270], [300, 262], [350, 254], [170, 500], [450, 480]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="12"/>`).join("")}</g>
      <path data-in="orion" data-anim="draw" data-dur="30" d="M150 60 L250 270 L300 262 L350 254 L430 80 M250 270 L170 500 M350 254 L450 480" fill="none" stroke="#e0a83c" stroke-width="4" stroke-dasharray="10 8"/>
    </svg>
  </div>
  <div class="note center" style="top:630px" data-in="orion" data-anim="rise">ÓRION?</div>
  <div class="stamp" style="left:300px;top:730px;font-size:84px" data-in="orion" data-anim="stamp" data-delay="40" data-r="-5">SEM PROVA</div>
</section>

<section class="sc" id="s11">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="mito" data-anim="slideL"><div class="form-title">FENÍCIOS</div><b>MITO</b><div class="tiny">SEGUNDO ARQUEÓLOGOS</div></div>
    <div class="paper side" style="left:560px" data-in="povos" data-anim="slideR"><div class="form-title">MAIS PROVÁVEL</div><b>POVOS</b><div class="tiny">QUE VIVIAM ALI</div></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="povos" data-anim="pop" data-delay="10">≠</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>O RECADO</span><span class="red">CONTINUA LÁ</span></div>
  <div class="big-glyph" style="left:400px;top:300px" data-in="um" data-anim="pop">${spiral(280)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["inga", "itacoatiara", "cinco", "iphan", "orion"];
export const hits = ["fraude"];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:66px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.rock{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
.ruler{width:780px;height:90px}
.ruler i{position:absolute;left:0;right:0;top:20px;height:6px;background:#e0a83c}
.ruler i::before,.ruler i::after{content:"";position:absolute;top:-18px;width:6px;height:42px;background:#e0a83c}
.ruler i::before{left:0}.ruler i::after{right:0}
.ruler b{position:absolute;left:0;right:0;top:46px;text-align:center;font-family:var(--display);font-weight:inherit;font-size:60px;letter-spacing:4px;color:#ece2ca}
.glyphs{width:860px;display:grid;grid-template-columns:repeat(3,1fr);gap:40px 20px}
.glyphs>div{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;height:240px;gap:18px}
.glyphs span{font-family:var(--display);font-size:44px;letter-spacing:3px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.sky{width:600px}
.big-glyph{position:absolute}
`;
