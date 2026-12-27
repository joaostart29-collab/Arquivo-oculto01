// Caso 064: Centralia (Pensilvânia, EUA). Batidas = Moments de productions/064-centralia.
// Palco 1080 x 960. Desenhos são ilustração própria.

const chao = (w = 600, fogo = true) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#1b1712"/>
  <rect y="150" width="600" height="250" fill="#2a2119"/>
  <path d="M150 150 L180 200 L160 240 L200 300 M420 150 L400 210 L440 260" stroke="#0e0b08" stroke-width="10" fill="none"/>
  ${fogo ? '<path d="M0 330 Q100 290 200 330 T400 330 T600 330 L600 400 L0 400 Z" fill="#c8481e"/><path d="M0 360 Q120 330 240 360 T480 360 T600 360 L600 400 L0 400 Z" fill="#f08a2a"/>' : ""}
  <path d="M175 150 Q150 100 185 60 Q215 20 190 -10 M425 150 Q450 100 415 60" stroke="#8f8a82" stroke-width="16" fill="none" opacity=".55" stroke-linecap="round"/>
</svg>`;

const placa = (w = 520) => `<svg viewBox="0 0 520 300" width="${w}" height="${w * 300 / 520}">
  <rect width="520" height="300" rx="16" fill="#2a2119"/>
  <rect x="40" y="40" width="440" height="140" rx="10" fill="#e8dfc8"/>
  <text x="260" y="100" text-anchor="middle" font-family="Oswald, sans-serif" font-size="44" fill="#1b1712">ROTA 61</text>
  <text x="260" y="150" text-anchor="middle" font-family="Oswald, sans-serif" font-size="30" fill="#b3201f">FECHADA</text>
  <rect x="245" y="180" width="30" height="120" fill="#5a4e40"/>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PAÍS <b data-in="eua" data-anim="type" data-dur="6">EUA</b></div>
  <div class="art" style="left:240px;top:250px" data-in="rachaduras" data-anim="rise">${chao(600, true)}</div>
  <div class="note center" style="top:700px" data-in="rachaduras" data-anim="rise" data-delay="60">FOGO DESDE 1962</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="centralia" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>CIDADE</span><em data-in="centralia" data-anim="type" data-delay="6" data-dur="8">CENTRALIA</em></div>
    <div class="row big"><span>ESTADO</span><em data-in="pensilvania" data-anim="type" data-dur="8">PENSILVÂNIA</em></div>
    <div class="row big"><span>EMBAIXO</span><em class="red" data-in="carvao" data-anim="type" data-dur="8">CARVÃO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="10" data-dur="6">1962</b></div>
  <div class="note center" style="top:230px" data-in="lixao" data-anim="rise">LIMPEZA DO LIXÃO</div>
  <div class="stamp" style="left:300px;top:400px;font-size:110px" data-in="fogo" data-anim="stamp" data-r="-4" data-delay="10">FOGO</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:240px;top:80px" data-in="galerias" data-anim="rise">${chao(600, true)}</div>
  <div class="note center" style="top:600px" data-in="camadas" data-anim="rise">O FOGO DESCEU PARA O CARVÃO</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ATÉ <b data-in="s05" data-anim="type" data-delay="60" data-dur="6">1978</b></div>
  <div class="bignum" style="top:230px" data-in="milhoes" data-anim="type" data-dur="8">US$ 3 MI</div>
  <div class="stamp" style="left:250px;top:500px;font-size:80px" data-in="milhoes" data-anim="stamp" data-r="-3" data-delay="70">SEM SUCESSO</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:240px;top:80px" data-in="fumaca" data-anim="rise">${chao(600, false)}</div>
  <div class="note center" style="top:600px" data-in="fumaca" data-anim="rise" data-delay="50">FUMAÇA NOS QUINTAIS</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="10" data-dur="6">1981</b></div>
  <div class="paper form" style="left:140px;top:270px;width:800px" data-in="todd" data-anim="drop" data-r="1">
    <div class="form-title">TESTEMUNHA</div>
    <div class="row big"><span>NOME</span><em data-in="todd" data-anim="type" data-delay="6" data-dur="8">TODD DOMBOSKI</em></div>
    <div class="row big"><span>IDADE</span><em data-in="todd" data-anim="type" data-delay="20" data-dur="4">12 ANOS</em></div>
  </div>
  <div class="stamp" style="left:230px;top:780px;font-size:76px" data-in="abriu" data-anim="stamp" data-r="-3">O CHÃO ABRIU</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:200px" data-in="raiz" data-anim="rise">SEGURO NUMA RAIZ</div>
  <div class="stamp" style="left:175px;top:420px;font-size:62px" data-in="monoxido" data-anim="stamp" data-r="-3">GÁS EM NÍVEL MORTAL</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s09" data-anim="type" data-delay="60" data-dur="6">1983</b></div>
  <div class="bignum" style="top:260px" data-in="quarentadois" data-anim="type" data-dur="8">US$ 42 MI</div>
  <div class="note center" style="top:520px" data-in="quarentadois" data-anim="rise" data-delay="60">PARA TIRAR OS MORADORES</div>
</section>

<section class="sc" id="s10">
  <div class="bignum" style="top:150px" data-in="milpessoas" data-anim="type" data-dur="8">+1.000</div>
  <div class="note center" style="top:360px" data-in="milpessoas" data-anim="rise" data-delay="30">PESSOAS SAÍRAM</div>
  <div class="bignum" style="top:480px;font-size:140px" data-in="quinhentas" data-anim="type" data-dur="8">~500</div>
  <div class="note center" style="top:660px" data-in="quinhentas" data-anim="rise" data-delay="30">CONSTRUÇÕES DERRUBADAS</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:280px;top:110px" data-in="rodovia" data-anim="rise">${placa(520)}</div>
  <div class="note center" style="top:540px" data-in="grafite" data-anim="rise">COBERTA DE GRAFITE</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A CIDADE QUASE VAZIA</span><span class="red">O FOGO CONTINUA</span></div>
  <div class="art" style="left:300px;top:340px" data-in="continua" data-anim="rise">${chao(460, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["centralia", "lixao", "fumaca", "todd", "quarentadois"];
export const hits = ["fogo", "monoxido"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
