// Caso 083: o cânion Itaimbezinho (Parque Nacional de Aparados da Serra, RS/SC).
// Batidas = Moments de productions/083-itaimbezinho. Palco 1080 x 960. Desenhos são ilustração própria.

let n = 0;
// corte do cânion: paredões em camadas de basalto; cascata opcional
const canion = (w = 720, cascata = false, rio = true) => {
  const id = `it${n++}`;
  return `<svg viewBox="0 0 720 480" width="${w}" height="${w * 480 / 720}">
  <defs><clipPath id="${id}"><rect width="720" height="480" rx="18"/></clipPath></defs>
  <g clip-path="url(#${id})">
    <rect width="720" height="480" fill="#9fb8c4"/>
    <path d="M0 70 H250 L300 440 H420 L470 70 H720 V480 H0 Z" fill="#4a4540"/>
    ${[130, 200, 270, 340].map((y) => `<path d="M0 ${y} H${250 + (y - 70) * 50 / 370} M${470 - (y - 70) * 50 / 370} ${y} H720" stroke="#35312d" stroke-width="6"/>`).join("")}
    <path d="M0 62 H250 M470 62 H720" stroke="#6f8f3a" stroke-width="16"/>
    ${rio ? `<path d="M300 440 H420" stroke="#4f8fb0" stroke-width="16"/>` : ""}
    ${cascata ? `<path d="M470 70 L430 440" stroke="#e9f2f4" stroke-width="12" opacity=".85"/><path d="M470 70 L436 440" stroke="#ffffff" stroke-width="4"/>` : ""}
  </g>
</svg>`;
};

const divisa = (w = 640) => `<svg viewBox="0 0 640 420" width="${w}" height="${w * 420 / 640}">
  <rect width="640" height="420" rx="18" fill="#2f5f7a"/>
  <path d="M40 60 H520 L560 150 L470 170 H40 Z" fill="#c8b58a" stroke="#efe2c0" stroke-width="4"/>
  <path d="M40 176 H470 L560 156 L520 380 H40 Z" fill="#b39d6e" stroke="#efe2c0" stroke-width="4"/>
  <text x="230" y="125" text-anchor="middle" font-family="Arial Black,Arial" font-size="42" fill="#3b2f1c">SC</text>
  <text x="230" y="290" text-anchor="middle" font-family="Arial Black,Arial" font-size="42" fill="#3b2f1c">RS</text>
  <circle cx="478" cy="168" r="16" fill="#b3261e" stroke="#ece2ca" stroke-width="5"/>
</svg>`;

const lava = (w = 640, fria = false) => `<svg viewBox="0 0 640 400" width="${w}" height="${w * 400 / 640}">
  <rect width="640" height="400" rx="18" fill="#1d1a18"/>
  ${[0, 1, 2, 3, 4].map((i) => `<rect x="30" y="${300 - i * 60}" width="580" height="54" rx="6" fill="${fria ? ["#3a3632", "#45403a", "#3a3632", "#45403a", "#3a3632"][i] : ["#8a2a12", "#b3401a", "#d8621e", "#e98a2a", "#f2b23a"][i]}"/>`).join("")}
  <text x="320" y="380" text-anchor="middle" font-family="Arial Black,Arial" font-size="26" fill="#ece2ca">${fria ? "BASALTO" : "CAMADAS DE LAVA"}</text>
</svg>`;

const mirantes = (w = 700) => `<svg viewBox="0 0 700 300" width="${w}" height="${w * 300 / 700}">
  <rect width="700" height="300" rx="18" fill="#6f8f3a"/>
  <path d="M60 200 Q200 120 350 170 T640 110" stroke="#d8c596" stroke-width="14" fill="none" stroke-dasharray="4 16" stroke-linecap="round"/>
  ${[[180, 140], [380, 172], [610, 116]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="26" fill="#ece2ca"/><text x="${x}" y="${y + 11}" text-anchor="middle" font-family="Arial Black,Arial" font-size="30" fill="#3b2f1c">${i + 1}</text>`).join("")}
</svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="note center" style="top:80px" data-in="s01" data-anim="rise" data-delay="10">UMA FENDA NO SUL DO BRASIL</div>
  <div class="art" style="left:180px;top:200px" data-in="s01" data-anim="rise" data-delay="40">${canion(720)}</div>
  <div class="bignum" style="top:700px" data-in="altura" data-anim="type" data-dur="8">720 M</div>
</section>

<section class="sc" id="s02">
  <div class="note center" style="top:70px" data-in="itaimbe" data-anim="rise">CÂNION ITAIMBEZINHO</div>
  <div class="art" style="left:220px;top:200px" data-in="rs" data-anim="drop">${divisa(640)}</div>
  <div class="note center sm" style="top:690px" data-in="sc" data-anim="rise">DIVISA RS · SC</div>
</section>

<section class="sc" id="s03">
  <div class="paper form" style="left:140px;top:170px;width:800px" data-in="s03" data-anim="drop" data-r="-1">
    <div class="form-title">FICHA DO CÂNION</div>
    <div class="row big"><span>COMPRIMENTO</span><em data-in="seis" data-anim="type" data-dur="6">~5,8 KM</em></div>
    <div class="row big"><span>LARGURA MÁX.</span><em data-in="dois" data-anim="type" data-dur="6">~2 KM</em></div>
    <div class="row big"><span>PAREDÕES</span><em class="red" data-in="dois" data-anim="type" data-delay="30" data-dur="6">ATÉ 720 M</em></div>
  </div>
</section>

<section class="sc" id="s04">
  <div class="note center" style="top:90px" data-in="s04" data-anim="rise" data-delay="10">O NOME VEM DO TUPI</div>
  <div class="paper form" style="left:190px;top:220px;width:700px" data-in="ita" data-anim="drop" data-r="1">
    <div class="row big"><span>ITA</span><em data-in="ita" data-anim="type" data-delay="10" data-dur="6">PEDRA</em></div>
    <div class="row big"><span>AIMBÉ</span><em data-in="aimbe" data-anim="type" data-delay="10" data-dur="6">AFIADA</em></div>
  </div>
  <div class="stamp" style="left:250px;top:600px;font-size:84px" data-in="aimbe" data-anim="stamp" data-delay="50" data-r="-3">PEDRA CORTADA</div>
</section>

<section class="sc" id="s05">
  <div class="note center" style="top:100px" data-in="aparados" data-anim="rise">PARQUE NACIONAL DE</div>
  <div class="stamp" style="left:150px;top:240px;font-size:76px" data-in="aparados" data-anim="stamp" data-delay="20" data-r="-2">APARADOS DA SERRA</div>
  <div class="note center sm" style="top:520px" data-in="faca" data-anim="rise">BORDAS QUE PARECEM CORTADAS A FACA</div>
</section>

<section class="sc" id="s06">
  <div class="art" style="left:220px;top:60px" data-in="lava" data-anim="rise">${lava(640)}</div>
  <div class="bignum" style="top:520px;font-size:130px" data-in="s06" data-anim="type" data-delay="60" data-dur="8">~130 MILHÕES</div>
  <div class="note center sm" style="top:720px" data-in="cobriram" data-anim="rise">DE ANOS ATRÁS</div>
</section>

<section class="sc" id="s07">
  <div class="art" style="left:220px;top:60px" data-in="basalto" data-anim="fade">${lava(640, true)}</div>
  <div class="note center" style="top:520px" data-in="basalto" data-anim="rise" data-delay="20">A LAVA VIROU BASALTO</div>
  <div class="note center sm" style="top:650px" data-in="cavando" data-anim="rise">CHUVA E RIOS CAVARAM A ROCHA</div>
</section>

<section class="sc" id="s08">
  <div class="note center" style="top:80px" data-in="vertice" data-anim="rise">TRILHA DO VÉRTICE</div>
  <div class="note center sm" style="top:200px" data-in="vertice" data-anim="rise" data-delay="40">CURTA E PLANA, PELA BORDA</div>
  <div class="art" style="left:190px;top:340px" data-in="mirantes" data-anim="rise">${mirantes(700)}</div>
</section>

<section class="sc" id="s09">
  <div class="art" style="left:180px;top:40px" data-in="veu" data-anim="rise">${canion(720, true, false)}</div>
  <div class="note center sm" style="top:560px" data-in="veu" data-anim="rise" data-delay="20">CASCATA VÉU DA NOIVA</div>
  <div class="note center sm" style="top:660px" data-in="andorinhas" data-anim="rise">CASCATA DAS ANDORINHAS</div>
  <div class="note center sm" style="top:760px" data-in="comeco" data-anim="rise">E O COMEÇO DO CÂNION</div>
</section>

<section class="sc" id="s10">
  <div class="art" style="left:180px;top:40px" data-in="rio" data-anim="rise">${canion(720)}</div>
  <div class="note center sm" style="top:560px" data-in="rio" data-anim="rise" data-delay="20">LÁ EMBAIXO: RIO DO BOI</div>
  <div class="note center sm" style="top:660px" data-in="praia" data-anim="rise">SAÍDA POR PRAIA GRANDE (SC)</div>
  <div class="stamp" style="left:260px;top:760px;font-size:80px" data-in="praia" data-anim="stamp" data-delay="60" data-r="-3">SÓ COM GUIA</div>
</section>

<section class="sc" id="s11">
  <div class="tab" style="left:120px;top:60px">CRIADO EM <b data-in="ano" data-anim="type" data-dur="8">1959</b></div>
  <div class="note center sm" style="top:230px" data-in="s11" data-anim="rise" data-delay="10">PARQUE NACIONAL DE APARADOS DA SERRA</div>
  <div class="bignum" style="top:380px" data-in="dezoito" data-anim="type" data-dur="8">~18 KM</div>
  <div class="note center sm" style="top:620px" data-in="dezoito" data-anim="rise" data-delay="40">DO CENTRO DE CAMBARÁ DO SUL</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>700 METROS DE PEDRA</span><span class="red">QUE UM DIA FOI LAVA</span></div>
  <div class="art" style="left:300px;top:330px" data-in="s12" data-anim="rise" data-delay="10">${canion(480)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["altura", "seis", "aimbe", "lava", "basalto"];
export const hits = ["aparados", "praia"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:170px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
