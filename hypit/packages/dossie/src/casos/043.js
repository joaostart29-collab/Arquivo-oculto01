// Caso 043: A maldição de Tutancâmon (1922). Batidas = Moments de productions/043-maldicao-de-tutancamon.
// Palco 1080 x 960. Desenhos são ilustração própria.

const mascara = (w = 420) => `<svg viewBox="0 0 300 360" width="${w}" height="${w * 360 / 300}">
  <path d="M40 120 Q40 20 150 20 Q260 20 260 120 L280 330 L20 330 Z" fill="#1d3b8a"/>
  <g fill="#e8c040">${[0, 1, 2, 3, 4, 5].map((i) => `<rect x="${30 + i * 0}" y="${130 + i * 34}" width="240" height="14"/>`).join("")}</g>
  <ellipse cx="150" cy="150" rx="72" ry="88" fill="#e8b040"/>
  <ellipse cx="122" cy="135" rx="14" ry="8" fill="#1a1a1a"/><ellipse cx="178" cy="135" rx="14" ry="8" fill="#1a1a1a"/>
  <rect x="138" y="232" width="24" height="60" rx="6" fill="#1d3b8a"/>
</svg>`;

const vela = (w = 160) => `<svg viewBox="0 0 120 220" width="${w}" height="${w * 220 / 120}"><ellipse cx="60" cy="40" rx="18" ry="32" fill="#ffb02e"/><ellipse cx="60" cy="48" rx="8" ry="16" fill="#fff2b0"/><rect x="40" y="76" width="40" height="130" rx="6" fill="#efe6cf"/></svg>`;

const mosquito = (w = 240) => `<svg viewBox="0 0 240 160" width="${w}" height="${w * 160 / 240}"><g stroke="#ece2ca" stroke-width="5" fill="none"><path d="M80 90 L30 140"/><path d="M110 95 L90 150"/><path d="M140 95 L160 150"/><path d="M70 80 L10 60"/></g><ellipse cx="120" cy="80" rx="60" ry="16" fill="#ece2ca"/><ellipse cx="110" cy="45" rx="36" ry="18" fill="rgba(236,226,202,.5)"/><ellipse cx="150" cy="45" rx="36" ry="18" fill="rgba(236,226,202,.5)"/><circle cx="60" cy="78" r="14" fill="#ece2ca"/></svg>`;

export const html = `
<section class="sc" id="s01">
  <div class="headline"><span>UM TÚMULO ABERTO</span><span class="red">E UMA MORTE</span></div>
  <div class="tab" style="left:120px;top:360px">ANO <b data-in="s01" data-anim="type" data-delay="10" data-dur="6">1922</b></div>
  <div class="note center" style="top:520px" data-in="egito" data-anim="rise">EGITO · VALE DOS REIS</div>
  <div class="stamp" style="left:240px;top:680px;font-size:84px" data-in="morreu" data-anim="stamp" data-r="-4">MESES DEPOIS</div>
</section>

<section class="sc" id="s02">
  <div class="art" style="left:330px;top:60px" data-in="tut" data-anim="rise">${mascara(420)}</div>
  <div class="tab" style="left:120px;top:640px">FARAÓ <b data-in="tut" data-anim="type" data-delay="10" data-dur="8">TUTANCÂMON</b></div>
  <div class="note center" style="top:820px" data-in="idade" data-anim="rise">MORREU COM 18 OU 19 ANOS</div>
</section>

<section class="sc" id="s03">
  <div class="paper index" style="left:160px;top:100px" data-in="carter" data-anim="drop" data-r="-2">
    <div class="avatar"><b>HC</b></div><div class="index-text"><div class="small-label">HOWARD CARTER</div><div class="tiny">ARQUEÓLOGO INGLÊS</div></div>
  </div>
  <div class="tab" style="left:120px;top:420px">DATA <b data-in="s03" data-anim="type" data-delay="60" data-dur="8">26/11/1922</b></div>
  <div class="art" style="left:460px;top:540px" data-in="vela" data-anim="pop">${vela(150)}</div>
</section>

<section class="sc" id="s04">
  <div class="paper index" style="left:160px;top:100px" data-in="carnarvon" data-anim="drop" data-r="2">
    <div class="avatar"><b>LC</b></div><div class="index-text"><div class="small-label">LORDE CARNARVON</div><div class="tiny">PAGAVA A ESCAVAÇÃO</div></div>
  </div>
  <div class="note center" style="top:440px" data-in="carnarvon" data-anim="rise" data-delay="40">"VÊ ALGUMA COISA?"</div>
  <div class="stamp" style="left:120px;top:600px;font-size:72px" data-in="maravilhosas" data-anim="stamp" data-r="-3">COISAS MARAVILHOSAS</div>
</section>

<section class="sc" id="s05">
  <div class="tab" style="left:120px;top:60px">DATA <b data-in="s05" data-anim="type" data-delay="10" data-dur="8">05/04/1923</b></div>
  <div class="note center" style="top:240px" data-in="cairo" data-anim="rise">MORRE NO CAIRO</div>
  <div class="art" style="left:420px;top:420px" data-in="mosquito" data-anim="pop">${mosquito(240)}</div>
</section>

<section class="sc" id="s06">
  <div class="paper form" style="left:140px;top:80px;width:800px" data-in="barba" data-anim="drop" data-r="-1">
    <div class="form-title">CAUSA DA MORTE</div>
    <div class="row big"><span>PICADA</span><em data-in="barba" data-anim="type" data-delay="6" data-dur="8">CORTADA</em></div>
    <div class="row big"><span>DEPOIS</span><em data-in="s06" data-anim="type" data-delay="90" data-dur="8">INFECÇÃO</em></div>
    <div class="row big"><span>FIM</span><em class="red" data-in="pneumonia" data-anim="type" data-dur="8">PNEUMONIA</em></div>
  </div>
</section>

<section class="sc" id="s07">
  <div class="note center" style="top:140px" data-in="s07" data-anim="rise" data-delay="30">OS JORNAIS PREFERIRAM</div>
  <div class="stamp" style="left:140px;top:340px;font-size:84px" data-in="maldicao" data-anim="stamp" data-r="-4">MALDIÇÃO DO FARAÓ</div>
</section>

<section class="sc" id="s08">
  <div class="paper index" style="left:160px;top:100px" data-in="corelli" data-anim="drop" data-r="-2">
    <div class="avatar"><b>MC</b></div><div class="index-text"><div class="small-label">MARIE CORELLI</div><div class="tiny">ESCRITORA</div></div>
  </div>
  <div class="note center" style="top:440px" data-in="castigo" data-anim="rise">"CASTIGO A QUEM VIOLAR"</div>
  <div class="tab" style="left:120px;top:620px">VIROU <b data-in="s08" data-anim="type" data-delay="200" data-dur="8">MANCHETE</b></div>
</section>

<section class="sc" id="s09">
  <div class="note center" style="top:120px" data-in="s09" data-anim="rise">A CONTA NÃO FECHA</div>
  <div class="tab" style="left:120px;top:300px">CARTER <b data-in="carter2" data-anim="type" data-delay="20" data-dur="8">MORRE EM 1939</b></div>
  <div class="bignum" style="top:480px" data-in="dezesseis" data-anim="type" data-dur="8">16 ANOS</div>
</section>

<section class="sc" id="s10">
  <div class="paper index" style="left:160px;top:100px" data-in="nelson" data-anim="drop" data-r="2">
    <div class="avatar"><b>MN</b></div><div class="index-text"><div class="small-label">MARK NELSON · 2002</div><div class="tiny">ESTUDO NO BMJ</div></div>
  </div>
  <div class="note center" style="top:440px" data-in="nao" data-anim="rise">ENTROU X NÃO ENTROU</div>
</section>

<section class="sc" id="s11">
  <div class="bignum" style="top:120px" data-in="vinte" data-anim="type" data-dur="8">25 PESSOAS</div>
  <div class="stamp" style="left:160px;top:400px;font-size:80px" data-in="relacao" data-anim="stamp" data-r="-4">SEM RELAÇÃO</div>
</section>

<section class="sc" id="s12">
  <div class="headline small"><span>A MALDIÇÃO</span><span class="red">VIROU LENDA</span></div>
  <div class="art" style="left:390px;top:300px" data-in="filme" data-anim="rise">${mascara(300)}</div>
  <div class="cta" data-in="fim" data-anim="pop" data-delay="10"><b>COMENTA AÍ</b><span>SIGA @ARQUIVO.OCULTO012 · TEM CASO NOVO TODO DIA</span></div>
</section>
`;

export const badge = "PISTA";
export const clues = ["tut", "carnarvon", "mosquito", "maldicao", "relacao"];
export const hits = ["maldicao"];

export const css = `
.bignum{position:absolute;left:0;right:0;text-align:center;font-family:var(--display);font-size:150px;letter-spacing:4px;color:#ece2ca}
.art{position:absolute;filter:drop-shadow(0 18px 24px rgba(0,0,0,.6))}
`;
