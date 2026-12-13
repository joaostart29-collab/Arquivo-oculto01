// Caso 022: chuva de meteoritos de Santa Filomena (PE, 2020). Batidas = Moments de productions/022-meteorito-santa-filomena.
// Palco 1080 x 960. Desenhos são ilustração própria.

const stone = (w = 300, seed = 0) => `<svg viewBox="0 0 300 220" width="${w}" height="${w * 220 / 300}">
  <path d="M30 140 C20 90 60 40 120 34 C190 26 260 50 274 110 C286 170 230 200 150 198 C80 196 40 180 30 140 Z" fill="#2e2a26" stroke="#0e0c0a" stroke-width="8"/>
  <path d="M60 90 C110 60 190 56 240 80" fill="none" stroke="#6a625a" stroke-width="5" opacity=".7"/>
  <g fill="#8a8278" opacity=".55">${[[100, 120], [170, 140], [210, 110], [130, 160]].map(([x, y]) => `<circle cx="${x + seed}" cy="${y}" r="6"/>`).join("")}</g>
</svg>`;

const sky = `<svg viewBox="0 0 860 420" width="860" height="420">
  <rect x="0" y="0" width="860" height="420" rx="18" fill="#1b2a44"/>
  <rect x="0" y="330" width="860" height="90" fill="#8a6a3a"/>
  <path d="M120 360 l30 -60 l30 60 z M640 360 l24 -46 l24 46 z" fill="#4a6a2a"/>
  <g stroke="#f6d27a" stroke-width="6" stroke-linecap="round">
    <path d="M780 40 L520 250" opacity=".95"/><path d="M700 30 L470 210" opacity=".6"/><path d="M820 90 L600 270" opacity=".5"/>
  </g>
  <circle cx="520" cy="250" r="22" fill="#fff4cc"/><circle cx="470" cy="210" r="12" fill="#fff4cc"/><circle cx="600" cy="270" r="10" fill="#fff4cc"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>CHOVEU PEDRA</span><span class="red">DO ESPAÇO</span></div>
  <div class="art" style="left:110px;top:280px" data-in="pedra" data-anim="rise">${sky}</div>
  <div class="tab" style="left:120px;top:740px">PERNAMBUCO <b data-in="pernambuco" data-anim="type" data-dur="12">2020</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="s02" data-anim="drop" data-delay="6" data-r="-1">
    <div class="form-title">QUEDA DE METEORITOS</div>
    <div class="row big"><span>CIDADE</span><em class="red" data-in="filomena" data-anim="type" data-delay="10" data-dur="12">SANTA FILOMENA</em></div>
    <div class="row big"><span>DATA</span><em>19/08/2020</em></div>
    <div class="row big"><span>HORA</span><em data-in="clarao" data-anim="type" data-dur="10">PERTO DO MEIO-DIA</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="stamp" style="left:80px;top:120px;font-size:68px" data-in="s03" data-delay="10" data-anim="stamp" data-r="-5">CORRIDA PELAS PEDRAS</div>
  <div class="note center" style="top:420px" data-in="olho" data-anim="rise">MORADORES, CURIOSOS E PESQUISADORES</div>
</section>

<section class="sc" id="s04">
  <div class="bignum" style="top:60px" data-in="s04" data-anim="pop" data-delay="10">+80 KG</div>
  <div class="art" style="left:390px;top:300px" data-in="maior" data-anim="drop">${stone(300)}</div>
  <div class="note center" style="top:600px" data-in="maior" data-anim="rise" data-delay="20">MAIOR PEDAÇO: ~38 KG</div>
</section>

<section class="sc" id="s05">
  <div class="paper form" style="left:140px;top:60px" data-in="condrito" data-anim="drop" data-r="-1">
    <div class="form-title">ANÁLISE</div>
    <div class="row big"><span>TIPO</span><em class="red" data-in="condrito" data-anim="type" data-delay="10" data-dur="10">CONDRITO</em></div>
    <div class="row big"><span>IDADE</span><em data-in="bilhoes" data-anim="type" data-dur="12">~4,5 BILHÕES DE ANOS</em></div>
  </div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:390px;top:80px" data-in="s06" data-anim="pop" data-delay="6">${stone(300, 8)}</div>
  <div class="note center" style="top:380px" data-in="sistema" data-anim="rise" data-delay="20">DA ÉPOCA DO SISTEMA SOLAR JOVEM</div>
  <div class="note center" style="top:500px" data-in="sertao" data-anim="rise">CAIU NO SERTÃO</div>
</section>

<section class="sc" id="s07">
  <div class="chip" style="left:120px;top:0px"><span data-in="s07" data-anim="type" data-delay="6" data-dur="12">COMPRADORES</span></div>
  <div class="open-q" style="top:200px" data-in="compradores" data-anim="slideL" data-delay="20"><i></i><span>GENTE DE FORA</span><b>$</b></div>
  <div class="open-q" style="top:370px" data-in="dinheiro" data-anim="slideL"><i></i><span>ESTRANGEIROS</span><b>$</b></div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:0px">PEDRA DE <b data-in="s08" data-anim="type" data-delay="20" data-dur="10">38 KG</b></div>
  <div class="bignum" style="top:300px" data-in="mil" data-anim="pop">R$ 120 MIL</div>
  <div class="stamp" style="left:270px;top:560px;font-size:96px" data-in="mil" data-anim="stamp" data-delay="40" data-r="-5">OFERTA</div>
</section>

<section class="sc" id="s09">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="venderam" data-anim="slideL"><div class="form-title">UNS</div><b>VENDERAM</b><div class="tiny">PRA QUEM PAGOU</div></div>
    <div class="paper side" style="left:560px" data-in="pesquisa" data-anim="slideR"><div class="form-title">OUTROS</div><b>DOARAM</b><div class="tiny">PRA PESQUISA</div></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="pesquisa" data-anim="pop" data-delay="10">≠</div>
</section>

<section class="sc" id="s10">
  <div class="tab" style="left:120px;top:0px">RIO DE JANEIRO <b data-in="s10" data-anim="type" data-delay="20" data-dur="10">2023</b></div>
  <div class="paper news" style="left:150px;top:300px" data-in="s10" data-anim="drop" data-delay="40" data-r="-2">
    <div class="form-title">MUSEU NACIONAL</div><b>~3 KG</b>
    <div class="tiny">FRAGMENTO DE SANTA FILOMENA</div>
  </div>
</section>

<section class="sc" id="s11">
  <div class="stamp" style="left:80px;top:120px;font-size:68px" data-in="primeiro" data-anim="stamp" data-r="-4">1º DEPOIS DO INCÊNDIO</div>
  <div class="note center" style="top:440px" data-in="incendio" data-anim="rise" data-delay="30">O MESMO QUE O BENDEGÓ AGUENTOU</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>VENDIA</span><span class="red">OU GUARDAVA?</span></div>
  <div class="art" style="left:390px;top:330px" data-in="s12" data-anim="rise">${stone(300)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["filomena", "maior", "condrito", "mil", "museu"];
export const hits = [];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:62px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
