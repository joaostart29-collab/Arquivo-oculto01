// Caso 019: meteorito de Bendegó (Monte Santo, BA; Museu Nacional). Batidas = Moments de productions/019-meteorito-bendego.
// Palco 1080 x 960. Desenhos são ilustração própria.

const rock = (w = 520) => `<svg viewBox="0 0 520 340" width="${w}" height="${w * 340 / 520}">
  <path d="M40 220 C20 150 70 70 160 50 C250 25 360 30 440 70 C500 100 510 190 480 250 C450 310 330 320 220 310 C120 302 55 280 40 220 Z" fill="#3e3a36" stroke="#1d1a16" stroke-width="8"/>
  <path d="M90 130 C160 90 300 80 420 110" fill="none" stroke="#7a736a" stroke-width="6" opacity=".7"/>
  <g fill="#26231f">${[[150,170,26],[260,140,18],[340,210,30],[420,170,16],[210,240,20],[120,230,14],[300,270,14]].map(([x,y,r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <path d="M170 80 C230 66 300 64 360 74" fill="none" stroke="#b8b0a4" stroke-width="5" opacity=".6"/>
</svg>`;

const cart = `<svg viewBox="0 0 640 380" width="640" height="380">
  <rect x="60" y="210" width="520" height="40" rx="6" fill="#7a5a3a" stroke="#3a2a1a" stroke-width="6"/>
  <circle cx="150" cy="290" r="62" fill="none" stroke="#7a5a3a" stroke-width="16"/><circle cx="150" cy="290" r="10" fill="#7a5a3a"/>
  <circle cx="490" cy="290" r="62" fill="none" stroke="#7a5a3a" stroke-width="16"/><circle cx="490" cy="290" r="10" fill="#7a5a3a"/>
  <g transform="translate(150,20) scale(.65)"><path d="M40 220 C20 150 70 70 160 50 C250 25 360 30 440 70 C500 100 510 190 480 250 C450 310 330 320 220 310 C120 302 55 280 40 220 Z" fill="#3e3a36" stroke="#1d1a16" stroke-width="10"/></g>
</svg>`;

const route = `<svg viewBox="0 0 860 120" width="860" height="120"><path d="M30 60 H830" stroke="#e0a83c" stroke-width="6" stroke-dasharray="16 12"/>${[30,300,570,830].map(x => `<circle cx="${x}" cy="60" r="18" fill="#c8102e" stroke="#ece2ca" stroke-width="5"/>`).join("")}</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>A PEDRA QUE</span><span class="red">O FOGO NÃO LEVOU</span></div>
  <div class="art" style="left:280px;top:290px" data-in="cinco" data-anim="rise">${rock(520)}</div>
  <div class="tab" style="left:120px;top:680px">MUSEU NACIONAL <b data-in="cinco" data-anim="type" data-delay="20" data-dur="12">2018</b></div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:60px" data-in="bendego" data-anim="drop" data-r="-1">
    <div class="form-title">MAIOR METEORITO DO BRASIL</div>
    <div class="row big"><span>NOME</span><em class="red" data-in="bendego" data-anim="type" data-delay="10" data-dur="10">BENDEGÓ</em></div>
    <div class="row big"><span>MATERIAL</span><em data-in="ferro" data-anim="type" data-dur="12">FERRO E NÍQUEL</em></div>
    <div class="row big"><span>PESO</span><em>~5,36 T</em></div>
    <div class="row"><span>COMPRIMENTO</span><em>+2 METROS</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:0px">ENCONTRADO EM <b data-in="s03" data-anim="type" data-delay="20" data-dur="12">1784</b></div>
  <div class="note center" style="top:300px" data-in="sertao" data-anim="rise">SERTÃO DA BAHIA</div>
  <div class="note center" style="top:420px" data-in="sertao" data-anim="rise" data-delay="30">PERTO DO RIACHO BENDEGÓ</div>
  <div class="stamp" style="left:250px;top:580px;font-size:96px" data-in="montesanto" data-anim="stamp" data-r="-4">MONTE SANTO</div>
</section>

<section class="sc" id="s04">
  <div class="paper index" style="left:160px;top:60px" data-in="garoto" data-anim="drop" data-r="-2">
    <div class="avatar"><b>MB</b></div><div class="index-text"><div class="small-label">MOTTA BOTELHO</div><div class="tiny">GAROTO · CAMPEAVA GADO</div></div>
  </div>
  <div class="open-q" style="top:460px" data-in="registro" data-anim="slideL"><i></i><span>PRIMEIRO NOME</span><b>?</b></div>
</section>

<section class="sc" id="s05">
  <div class="chip" style="left:120px;top:0px"><span data-in="tirar" data-anim="type" data-dur="12">1ª TENTATIVA</span></div>
  <div class="art" style="left:220px;top:180px" data-in="carreta" data-anim="drop">${cart}</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:220px;top:120px" data-in="s06" data-anim="fade" data-r="14">${cart}</div>
  <div class="note center" style="top:540px" data-in="perdeu" data-anim="rise">LADEIRA ABAIXO</div>
  <div class="stamp" style="left:150px;top:660px;font-size:92px" data-in="leito" data-anim="stamp" data-r="-5">CAIU NO RIACHO</div>
</section>

<section class="sc" id="s07">
  <div class="bignum" style="top:180px" data-in="cem" data-anim="pop">+100 ANOS</div>
  <div class="note center" style="top:480px" data-in="cem" data-anim="rise" data-delay="30">LARGADO NO SERTÃO</div>
</section>

<section class="sc" id="s08">
  <div class="tab" style="left:120px;top:0px">ORDEM DE <b data-in="pedro" data-anim="type" data-dur="14">D. PEDRO II</b></div>
  <div class="paper index" style="left:160px;top:260px" data-in="carvalho" data-anim="drop" data-r="-2">
    <div class="avatar"><b>JC</b></div><div class="index-text"><div class="small-label">JOSÉ CARLOS DE CARVALHO</div><div class="tiny">OFICIAL DA MARINHA · 1887</div></div>
  </div>
</section>

<section class="sc" id="s09">
  <div class="paper form" style="left:140px;top:60px" data-in="s09" data-anim="drop" data-r="-1">
    <div class="form-title">A VIAGEM PELO SERTÃO</div>
    <div class="row big"><span>EIXO QUEBRADO</span><em class="red" data-in="eixo" data-anim="type" data-dur="8">4 VEZES</em></div>
    <div class="row big"><span>ATÉ</span><em data-in="jacurici" data-anim="type" data-dur="14">ESTAÇÃO JACURICI</em></div>
  </div>
</section>

<section class="sc" id="s10">
  <div class="art" style="left:110px;top:120px" data-in="s10" data-anim="fade">${route}</div>
  <div class="note center" style="top:320px" data-in="salvador" data-anim="rise">TREM ATÉ SALVADOR</div>
  <div class="note center" style="top:440px" data-in="salvador" data-anim="rise" data-delay="40">NAVIO ATÉ O RIO</div>
  <div class="stamp" style="left:190px;top:600px;font-size:96px" data-in="museu" data-anim="stamp" data-r="-4">MUSEU · 1888</div>
</section>

<section class="sc" id="s11">
  <div class="split">
    <div class="paper side" style="left:60px" data-in="acervo" data-anim="slideL"><div class="form-title">ACERVO</div><b>QUEIMADO</b><div class="tiny">GRANDE PARTE</div></div>
    <div class="paper side" style="left:560px" data-in="resistiu" data-anim="slideR"><div class="form-title">BENDEGÓ</div><b>INTEIRO</b><div class="tiny">PRATICAMENTE INTACTO</div></div>
  </div>
  <div class="vs" style="left:470px;top:250px" data-in="resistiu" data-anim="pop" data-delay="10">≠</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>ESPAÇO, SERTÃO</span><span class="red">E FOGO</span></div>
  <div class="art" style="left:300px;top:320px" data-in="s12" data-anim="rise">${rock(480)}</div>
  <div class="cta" data-in="comenta" data-anim="pop"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["bendego", "montesanto", "garoto", "carvalho", "resistiu"];
export const hits = [];

export const css = `
.split{left:0;top:120px;width:1080px;height:500px}
.side{position:absolute;width:460px;height:380px;text-align:center;padding-top:70px}
.side b{display:block;font-family:var(--display);font-weight:inherit;font-size:66px;letter-spacing:3px;margin-top:40px;white-space:nowrap}
.side .form-title{font-size:40px}
.vs{font-family:var(--display);font-size:200px;color:#c8102e;text-shadow:0 10px 30px rgba(0,0,0,.8)}
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.news{width:780px;padding:40px 52px}
.news b{display:block;font-family:var(--display);font-weight:inherit;font-size:130px;letter-spacing:6px;margin:10px 0 10px;color:#c8102e}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
