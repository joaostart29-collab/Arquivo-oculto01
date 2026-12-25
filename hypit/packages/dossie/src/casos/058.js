// Caso 058: Lago Natron (Tanzânia). Batidas = Moments de productions/058-lago-natron.
// Palco 1080 x 960. Desenhos são ilustração própria.

const lago = (w = 600) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#3a2a2a"/>
  <path d="M0 150 L120 60 L200 120 L300 30 L380 110 L470 70 L600 150 Z" fill="#5b4a44"/>
  <path d="M300 30 L285 50 L315 50 Z" fill="#d9d2c4"/>
  <ellipse cx="300" cy="280" rx="290" ry="110" fill="#b8423a"/>
  <ellipse cx="220" cy="270" rx="120" ry="40" fill="#d46a4a"/>
  <ellipse cx="420" cy="300" rx="90" ry="30" fill="#e5a06a"/>
  <ellipse cx="300" cy="350" rx="200" ry="20" fill="#8a2e2a"/>
</svg>`;

const ave = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#2a2f3f"/>
  <rect x="40" y="220" width="220" height="24" rx="10" fill="#5a4d3a"/>
  <path d="M110 220 Q100 150 150 130 Q200 120 215 160 L250 150 L222 175 Q215 210 170 220 Z" fill="#cfc6b4"/>
  <circle cx="205" cy="150" r="6" fill="#3a3a3a"/>
  <path d="M130 170 Q150 150 185 170" stroke="#a89f8e" stroke-width="6" fill="none"/>
</svg>`;

const flamingo = (w = 300) => `<svg viewBox="0 0 300 300" width="${w}" height="${w}">
  <rect width="300" height="300" rx="20" fill="#2a2f3f"/>
  <ellipse cx="150" cy="250" rx="120" ry="20" fill="#b8423a"/>
  <path d="M150 245 L150 175 M150 175 L170 215" stroke="#e98aa0" stroke-width="6" fill="none"/>
  <ellipse cx="150" cy="160" rx="55" ry="30" fill="#f2a0b4"/>
  <path d="M195 150 Q215 90 190 60 Q175 45 160 60" stroke="#f2a0b4" stroke-width="12" fill="none"/>
  <path d="M160 60 L140 75 L155 80 Z" fill="#2a2a2a"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="tanzania" data-anim="type" data-dur="8">TANZÂNIA</b></div>
  <div class="art" style="left:390px;top:220px" data-in="pedra" data-anim="rise">${ave(300)}</div>
  <div class="stamp" style="left:180px;top:600px;font-size:84px" data-in="pedra" data-anim="stamp" data-r="-4" data-delay="30">ESTÁTUAS?</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="natron" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>LAGO</span><em data-in="natron" data-anim="type" data-delay="6" data-dur="8">NATRON</em></div>
    <div class="row big"><span>pH</span><em class="red" data-in="ph" data-anim="type" data-dur="6">ATÉ 10,5</em></div>
  </div>
  <div class="note center" style="top:620px" data-in="ph" data-anim="rise" data-delay="50">QUASE AMÔNIA</div>
</section>

<section class="sc" id="s03">
  <div class="note center" style="top:140px" data-in="s03" data-anim="rise" data-delay="10">LAGO RASO</div>
  <div class="bignum" style="top:330px" data-in="sessenta" data-anim="type" data-dur="8">60 °C</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:240px;top:80px" data-in="vermelha" data-anim="rise">${lago(600)}</div>
  <div class="note center" style="top:600px" data-in="vermelha" data-anim="rise" data-delay="60">MICRÓBIOS QUE AMAM SAL</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">VULCÃO <b data-in="vulcao" data-anim="type" data-dur="8">OL DOINYO LENGAI</b></div>
  <div class="bignum" style="top:280px;font-size:140px" data-in="vulcao" data-anim="rise" data-delay="40">20 KM AO SUL</div>
  <div class="note center" style="top:560px" data-in="vulcao" data-anim="rise" data-delay="90">CARBONATO DE SÓDIO</div>
</section>

<section class="sc" id="s06">
  <div class="stamp" style="left:250px;top:170px;font-size:110px" data-in="natrao" data-anim="stamp" data-r="-3">NATRÃO</div>
  <div class="note center" style="top:520px" data-in="mumias" data-anim="rise">O SAL DAS MÚMIAS</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">FOTÓGRAFO <b data-in="brandt" data-anim="type" data-dur="8">NICK BRANDT</b></div>
  <div class="art" style="left:390px;top:280px" data-in="brandt" data-anim="rise" data-delay="40">${ave(300)}</div>
</section>

<section class="sc" id="s08">
  <div class="stamp" style="left:200px;top:180px;font-size:96px" data-in="pose" data-anim="stamp" data-r="-4">EM POSE</div>
  <div class="tab" style="left:330px;top:520px">LIVRO <b data-in="livro" data-anim="type" data-dur="6">2013</b></div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:180px" data-in="transforma" data-anim="rise">"VIRA PEDRA"</div>
  <div class="stamp" style="left:230px;top:420px;font-size:96px" data-in="s09" data-anim="stamp" data-r="-3" data-delay="120">EXAGERO</div>
</section>

<section class="sc" id="s10">
  <div class="paper form" style="left:140px;top:120px;width:800px" data-in="seca" data-anim="drop" data-r="-1">
    <div class="form-title">O QUE O SAL FAZ</div>
    <div class="row big"><span>SECA</span><em data-in="seca" data-anim="type" data-delay="6" data-dur="6">O CORPO</em></div>
    <div class="row big"><span>IMPEDE</span><em class="red" data-in="seca" data-anim="type" data-delay="40" data-dur="8">APODRECER</em></div>
  </div>
  <div class="note center" style="top:640px" data-in="s10" data-anim="rise" data-delay="200">HIPÓTESE: ÁGUA ESPELHADA</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:390px;top:60px" data-in="flamingos" data-anim="rise">${flamingo(300)}</div>
  <div class="bignum" style="top:420px;font-size:140px" data-in="flamingos" data-anim="type" data-delay="40" data-dur="8">+2 MILHÕES</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>CONSERVA OS MORTOS</span><span class="red">BERÇÁRIO DE AVES</span></div>
  <div class="art" style="left:390px;top:330px" data-in="vida" data-anim="rise">${flamingo(280)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["natron", "vulcao", "natrao", "brandt", "flamingos"];
export const hits = ["sessenta", "transforma"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
