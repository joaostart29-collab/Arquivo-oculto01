// Caso 065: Hashima, a ilha do navio de guerra (Nagasaki, Japão). Batidas = Moments de productions/065-hashima.
// Palco 1080 x 960. Desenhos são ilustração própria.

const ilha = (w = 600, vazia = false) => `<svg viewBox="0 0 600 400" width="${w}" height="${w * 400 / 600}">
  <rect width="600" height="400" rx="18" fill="#141a20"/>
  <rect y="290" width="600" height="110" fill="#1d3442"/>
  <path d="M40 300 L80 250 L520 250 L570 300 Z" fill="#4a4a46"/>
  <rect x="110" y="130" width="70" height="120" fill="${vazia ? "#3b3a36" : "#6b6a63"}"/>
  <rect x="190" y="90" width="90" height="160" fill="${vazia ? "#33322e" : "#5e5d57"}"/>
  <rect x="290" y="150" width="60" height="100" fill="${vazia ? "#3b3a36" : "#6b6a63"}"/>
  <rect x="360" y="110" width="80" height="140" fill="${vazia ? "#33322e" : "#5e5d57"}"/>
  <rect x="450" y="170" width="50" height="80" fill="${vazia ? "#3b3a36" : "#6b6a63"}"/>
  ${vazia ? "" : '<g fill="#e8c873"><rect x="125" y="150" width="12" height="12"/><rect x="210" y="110" width="12" height="12"/><rect x="250" y="160" width="12" height="12"/><rect x="380" y="130" width="12" height="12"/><rect x="410" y="190" width="12" height="12"/></g>'}
</svg>`;

const predio = (w = 300) => `<svg viewBox="0 0 300 360" width="${w}" height="${w * 360 / 300}">
  <rect width="300" height="360" rx="18" fill="#1d1d1b"/>
  <rect x="70" y="40" width="160" height="300" fill="#6b6a63"/>
  <g fill="#2a2a27">${[0,1,2,3,4,5,6].map(i => `<rect x="90" y="${60 + i * 40}" width="40" height="24"/><rect x="170" y="${60 + i * 40}" width="40" height="24"/>`).join("")}</g>
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="tab" style="left:120px;top:60px">PERTO DE <b data-in="nagasaki" data-anim="type" data-dur="8">NAGASAKI</b></div>
  <div class="art" style="left:240px;top:250px" data-in="predios" data-anim="rise">${ilha(600)}</div>
  <div class="note center" style="top:700px" data-in="navio" data-anim="rise" data-delay="10">PARECE UM NAVIO DE GUERRA</div>
</section>

<section class="sc" id="s02">
  <div class="paper form" style="left:140px;top:110px;width:800px" data-in="gunkanjima" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CASO</div>
    <div class="row big"><span>APELIDO</span><em data-in="gunkanjima" data-anim="type" data-delay="6" data-dur="8">GUNKANJIMA</em></div>
    <div class="row big"><span>NOME</span><em class="red" data-in="hashima" data-anim="type" data-delay="20" data-dur="6">HASHIMA</em></div>
    <div class="row big"><span>PAÍS</span><em data-in="gunkanjima" data-anim="type" data-delay="30" data-dur="6">JAPÃO</em></div>
  </div>
</section>

<section class="sc" id="s03">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s03" data-anim="type" data-delay="40" data-dur="6">1890</b></div>
  <div class="stamp" style="left:330px;top:280px;font-size:100px" data-in="carvao" data-anim="stamp" data-r="-3">CARVÃO</div>
  <div class="note center" style="top:520px" data-in="mitsubishi" data-anim="rise">COMPRADA PELA MITSUBISHI</div>
</section>

<section class="sc" id="s04">
  <div class="art" style="left:240px;top:80px" data-in="aterro" data-anim="rise">${ilha(600)}</div>
  <div class="note center" style="top:600px" data-in="muros" data-anim="rise">MUROS CONTRA AS ONDAS</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s05" data-anim="type" data-delay="10" data-dur="6">1916</b></div>
  <div class="art" style="left:390px;top:200px" data-in="primeiro" data-anim="pop">${predio(300)}</div>
  <div class="note center" style="top:600px" data-in="primeiro" data-anim="rise" data-delay="60">1º PRÉDIO DE CONCRETO DO JAPÃO</div>
</section>

<section class="sc" id="s06">
  <div class="stamp" style="left:290px;top:250px;font-size:110px" data-in="tufoes" data-anim="stamp" data-r="-3">TUFÕES</div>
  <div class="note center" style="top:520px" data-in="s06" data-anim="rise" data-delay="150">UM PRÉDIO COLADO NO OUTRO</div>
</section>

<section class="sc" id="s07">
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s07" data-anim="type" data-delay="10" data-dur="6">1959</b></div>
  <div class="bignum" style="top:230px" data-in="cincomil" data-anim="type" data-dur="8">5.259</div>
  <div class="note center" style="top:450px" data-in="cincomil" data-anim="rise" data-delay="40">MORADORES</div>
  <div class="stamp" style="left:130px;top:580px;font-size:54px" data-in="nove" data-anim="stamp" data-r="-3">9× A DENSIDADE DE TÓQUIO</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:180px" data-in="escola" data-anim="rise">ESCOLA · HOSPITAL · CASAS</div>
  <div class="art" style="left:300px;top:320px" data-in="rocha" data-anim="rise">${ilha(480)}</div>
</section>

<section class="sc" id="s09">
  <div class="tab" style="left:120px;top:60px">PERÍODO <b data-in="guerra" data-anim="type" data-dur="8">2ª GUERRA</b></div>
  <div class="stamp" style="left:170px;top:330px;font-size:80px" data-in="forcados" data-anim="stamp" data-r="-3">TRABALHO FORÇADO</div>
  <div class="note center" style="top:560px" data-in="forcados" data-anim="rise" data-delay="50">COREANOS E CHINESES</div>
</section>

<section class="sc" id="s10">
  <div class="note center" style="top:250px" data-in="petroleo" data-anim="rise">DO CARVÃO PARA O PETRÓLEO</div>
  <div class="tab" style="left:120px;top:60px">ANO <b data-in="s10" data-anim="type" data-delay="100" data-dur="6">1974</b></div>
  <div class="stamp" style="left:250px;top:400px;font-size:100px" data-in="fechou" data-anim="stamp" data-r="-4">FECHADA</div>
  <div class="note center" style="top:660px" data-in="fechou" data-anim="rise" data-delay="60">EM ABRIL, ILHA VAZIA</div>
</section>

<section class="sc" id="s11">
  <div class="art" style="left:240px;top:80px" data-in="s11" data-anim="rise">${ilha(600, true)}</div>
  <div class="note center" style="top:540px" data-in="visitas" data-anim="rise">TURISTAS DESDE 2009</div>
  <div class="note center" style="top:660px" data-in="unesco" data-anim="rise">PATRIMÔNIO DA UNESCO · 2015</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>ILHA DE CONCRETO</span><span class="red">CENÁRIO DE 007</span></div>
  <div class="art" style="left:300px;top:340px" data-in="vilao" data-anim="rise">${ilha(460, true)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["gunkanjima", "mitsubishi", "primeiro", "cincomil", "fechou"];
export const hits = ["nove", "forcados"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
