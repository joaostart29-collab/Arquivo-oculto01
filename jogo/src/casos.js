/* Arquivo Oculto: o jogo. Dados dos casos (ficção). As fichas reais estão no fim. */
(function () {
  'use strict';

  // gato preto escondido (easter egg). x,y = canto superior esquerdo, ~28x18
  function gato(x, y, s) {
    s = s || 1;
    return `<g transform="translate(${x},${y}) scale(${s})"><path d="M0 14 Q0 4 6 4 L8 0 L10 4 L13 4 L15 0 L16 4 Q22 6 21 14Z" fill="#0a0a0c"/><circle cx="9" cy="7" r="1.1" fill="#e8d34a"/><circle cx="14" cy="7" r="1.1" fill="#e8d34a"/><path d="M21 13 Q28 10 26 3" stroke="#0a0a0c" stroke-width="2.2" fill="none" stroke-linecap="round"/></g>`;
  }
  function estrelas(n, seed) {
    let o = '', x = seed || 7;
    for (let i = 0; i < n; i++) {
      x = (x * 9301 + 49297) % 233280;
      const cx = (x / 233280) * 360;
      x = (x * 9301 + 49297) % 233280;
      const cy = (x / 233280) * 110;
      o += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${i % 3 ? 0.7 : 1.1}" fill="#fff" opacity="${i % 2 ? 0.5 : 0.85}"/>`;
    }
    return o;
  }

  const CASOS = [];

  /* ================= CASO 1 ================= */
  CASOS.push({
    id: 'c1', num: 1, dif: 1,
    titulo: 'O Farol que Acendia Sozinho',
    local: 'Ilha da Gaivota, SC', ano: 'Hoje',
    resumo: 'Um farol desativado há 25 anos volta a acender toda noite.',
    briefing: [
      'Ilha da Gaivota, litoral de Santa Catarina.',
      'O farol da ilha foi desativado em 1998. Desde março, ele volta a acender toda noite.',
      'Os moradores dizem que é o fantasma de Benedito, o último faroleiro.',
      'Os turistas adoraram. A prefeitura quer uma resposta.',
      'Descubra quem, ou o quê, está acendendo esse farol.'
    ],
    pistas: [
      'Olhe a porta do farol com calma. Tem coisa caída na areia.',
      'O cadeado pede um ano. O diário do faroleiro, na pousada, fala de um navio famoso.',
      'O Titanic afundou em 1912. Depois, confronte o Otávio com o chaveiro e com a nota fiscal.'
    ],
    provas: {
      e1: { nome: 'Timer de tomada', i: 'aparelho', desc: 'Timer digital ligado na lâmpada do farol. Programado: liga 23:00, desliga 23:40. Ainda tem a etiqueta de preço da Ferragem Ilhéu.' },
      e2: { nome: 'Chaveiro da pousada', i: 'chave', desc: 'Chaveiro de madeira com o logo da Pousada Maré Alta e uma chave antiga, de ferro. Estava na areia, na porta do farol.' },
      e3: { nome: 'Nota fiscal', i: 'papel', desc: 'Ferragem Ilhéu, 02/03: 1 timer digital, 1 cadeado de segredo, 20 m de fio. Cliente: Pousada Maré Alta.' },
      e4: { nome: 'Vídeos do Caio', i: 'foto', desc: '14 vídeos, 14 noites. Em todos, o farol acende às 23:00:00 em ponto e apaga às 23:40.' },
      e5: { nome: 'Livro de reservas', i: 'livro', desc: 'Pousada vazia até fevereiro. Desde março, quando o farol voltou a acender, lotada todo fim de semana.' },
      e6: { nome: 'Diário do faroleiro', i: 'livro', desc: 'Diário de Benedito: “Meu avô acendeu este farol pela primeira vez no mesmo ano em que o Titanic afundou.”' }
    },
    cenas: [
      {
        id: 's1', nome: 'O farol',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="c1s1a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#071126"/><stop offset="1" stop-color="#1f3156"/></linearGradient></defs>
<rect width="360" height="240" fill="url(#c1s1a)"/>${estrelas(40, 3)}
<circle cx="305" cy="38" r="14" fill="#f2ead0"/><circle cx="300" cy="34" r="3" fill="#ddd3b4"/>
<polygon class="feixe" points="148,48 360,14 360,88" fill="#ffe9a8" opacity=".16"/>
<rect y="165" width="360" height="75" fill="#0c2036"/>
<path d="M0 178 q15 -4 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0" stroke="#23466b" fill="none"/>
<path d="M190 200 q15 -4 30 0 t30 0 t30 0 t30 0 t30 0" stroke="#23466b" fill="none"/>
<path d="M0 186 Q40 172 80 184 Q120 178 170 192 Q215 186 270 198 L270 240 L0 240Z" fill="#1a1d23"/>
<path d="M88 202 Q150 190 205 202 L214 240 L78 240Z" fill="#2f2a22"/>
<path d="M112 62 L148 62 L160 194 L100 194Z" fill="#e9e2d0"/>
<path d="M109 92 L151 92 L153 112 L107 112Z" fill="#a8322b"/><path d="M105 134 L155 134 L157 154 L103 154Z" fill="#a8322b"/>
<rect x="105" y="58" width="50" height="5" fill="#26282c"/>
<rect class="lampada" x="114" y="38" width="32" height="20" fill="#ffe9a8"/><path d="M114 38 v20 M124 38 v20 M136 38 v20 M146 38 v20" stroke="#26282c" stroke-width="1.2"/>
<path d="M109 38 L130 23 L151 38Z" fill="#a8322b"/>
<rect x="139" y="53" width="7" height="6" rx="1" fill="#c9a24a"/><path d="M140.5 53 Q142.5 48.5 144.5 53" stroke="#c9a24a" stroke-width="1.3" fill="none"/>
<path d="M147 63 Q151 120 158 186" stroke="#1b1b1b" stroke-width="1.1" fill="none"/>
<path d="M123 194 L123 170 Q130 162 137 170 L137 194Z" fill="#3b2a1f"/>
<g fill="#1e1b17"><ellipse cx="196" cy="221" rx="3" ry="1.6"/><ellipse cx="186" cy="214" rx="3" ry="1.6"/><ellipse cx="176" cy="209" rx="3" ry="1.6"/><ellipse cx="166" cy="204" rx="3" ry="1.6"/></g>
<g transform="translate(150,201)"><circle r="3.6" fill="none" stroke="#d9b45a" stroke-width="1.5"/><rect x="3" y="-1" width="8" height="2" fill="#d9b45a"/><rect x="6" y="-5" width="9" height="6" rx="1" fill="#8a3b2a"/></g>
<text x="26" y="222" font-size="7" fill="#4a515c" font-family="monospace" transform="rotate(-7 26 222)">1872</text>
${gato(236, 190)}
</svg>`,
        hotspots: [
          { id: 'chaveiro', x: 140, y: 190, w: 30, h: 20, prova: 'e2', texto: 'Na areia, bem na porta do farol, um chaveiro de madeira.' },
          { id: 'lanterna', x: 106, y: 20, w: 50, h: 44, flag: 'cadeado', texto: 'A porta da lanterna tem um cadeado novinho, de 4 dígitos. Na plaquinha, escrito à caneta: “o ano em que tudo começou”. Abra pelo Enigma.' },
          { id: 'fio', x: 148, y: 70, w: 16, h: 110, texto: 'Um fio elétrico novo desce da lanterna, colado na parede, e entra pela janela do térreo. Fantasma usa tomada?' },
          { id: 'pegadas', x: 160, y: 200, w: 44, h: 26, texto: 'Pegadas de sapato social até a porta. Quase ninguém anda na areia assim.' }
        ]
      },
      {
        id: 's2', nome: 'Pousada Maré Alta',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#3a2a20"/><path d="M0 0h360v12H0z" fill="#2c2018"/>
<g stroke="#43311f" stroke-width="2">${Array.from({ length: 18 }, (_, i) => `<path d="M${i * 20 + 10} 12 V170"/>`).join('')}</g>
<rect y="170" width="360" height="70" fill="#22170f"/>
<rect x="20" y="40" width="72" height="62" fill="#0d1b30" stroke="#5a4232" stroke-width="5"/><path d="M56 40 V102 M20 71 H92" stroke="#5a4232" stroke-width="3"/>
<path d="M68 92 l3 -14 l3 14z" fill="#d8d0bd"/><circle cx="71" cy="77" r="2" fill="#ffe9a8"/>
<rect x="128" y="38" width="64" height="48" rx="3" fill="#5a4232"/><text x="134" y="48" font-size="6" fill="#d9c9a6" font-family="monospace">CHAVES</text>
<g fill="#c9a24a">${[0, 1, 2, 3].map(i => `<circle cx="${138 + i * 14}" cy="58" r="1.6"/>`).join('')}${[0, 1, 2, 3].map(i => `<circle cx="${138 + i * 14}" cy="74" r="1.6"/>`).join('')}</g>
<g stroke="#c9a24a" stroke-width="1.4">${[0, 1, 3].map(i => `<path d="M${138 + i * 14} 58 v8"/>`).join('')}${[0, 2, 3].map(i => `<path d="M${138 + i * 14} 74 v8"/>`).join('')}</g>
<text x="160" y="69" font-size="4.5" fill="#efe4cc" font-family="monospace">FAROL</text>
<rect x="238" y="50" width="106" height="6" fill="#6b4f3a"/><text x="246" y="34" font-size="6.5" fill="#d9c9a6" font-family="monospace">MUSEU DO FAROL</text>
<rect x="262" y="38" width="24" height="12" fill="#6e2a20"/><rect x="264" y="40" width="20" height="1" fill="#c9a24a"/>
<path d="M300 50 l8 -12 l8 12z" fill="#a8322b"/><rect x="306" y="40" width="4" height="10" fill="#e9e2d0"/>
<rect x="246" y="40" width="10" height="10" rx="2" fill="#2f4d3a"/>
<rect x="30" y="140" width="200" height="60" fill="#5b3a26"/><rect x="26" y="133" width="208" height="8" fill="#7a5236"/>
<path d="M58 133 L80 126 L102 133Z" fill="#efe5cf"/><path d="M80 126 V133" stroke="#b7a98a"/>
<path d="M130 133 Q130 124 137 124 Q144 124 144 133Z" fill="#c9a24a"/><circle cx="137" cy="122" r="1.5" fill="#c9a24a"/>
<rect x="170" y="118" width="28" height="15" rx="2" fill="#1b1b1b"/><circle cx="184" cy="125.5" r="5.5" fill="#333" stroke="#888"/><rect x="172" y="115" width="8" height="4" fill="#1b1b1b"/>
<path d="M262 172 L288 172 L284 206 L266 206Z" fill="#4d4d4d"/><path d="M268 172 q4 -8 10 -4 q6 -2 6 4z" fill="#efe5cf"/>
<rect x="306" y="150" width="20" height="24" fill="#6b4f3a"/><path d="M316 150 q-14 -16 -4 -30 q4 14 4 30 q2 -18 12 -26 q-2 16 -12 26" fill="#2f5d3a"/>
</svg>`,
        hotspots: [
          { id: 'livro', x: 52, y: 118, w: 56, h: 20, prova: 'e5', texto: 'O livro de reservas está aberto no balcão.' },
          { id: 'camera', x: 164, y: 110, w: 40, h: 28, prova: 'e4', texto: 'A câmera do Caio ficou carregando no balcão. Você passa os vídeos.' },
          { id: 'lixo', x: 256, y: 160, w: 38, h: 50, prova: 'e3', texto: 'No lixo da recepção, uma nota fiscal amassada.' },
          { id: 'diario', x: 258, y: 32, w: 32, h: 22, prova: 'e6', texto: 'Na prateleira do museu, o diário antigo do faroleiro.' },
          { id: 'quadro', x: 124, y: 34, w: 72, h: 56, texto: 'No quadro de chaves da recepção, o gancho com a etiqueta “FAROL” está vazio.' }
        ]
      }
    ],
    gato: { cena: 's1', x: 230, y: 184, w: 36, h: 26, letra: 'O' },
    suspeitos: [
      {
        id: 'otavio', nome: 'Otávio Prado', papel: 'Dono da Pousada Maré Alta', bio: 'Sempre de sapato social, até na praia.',
        r: { pele: '#e0b48f', cabelo: 'curto', cor: '#3a2a1e', roupa: '#2f3b52', gravata: '#a8322b' },
        falas: [
          { id: 'o1', txt: '“Nunca subi naquele farol. Nem sei onde fica a chave.”', contra: 'e2', revela: '“Esse chaveiro? Deve ter caído quando passei pela praia...” A chave pendurada nele abre a porta do farol.' },
          { id: 'o2', txt: '“Não entendo nada de eletrônica. Mal sei usar o celular.”', contra: 'e3', revela: '“Comprei pro... jardim.” A pousada fica de frente para a areia. Não tem jardim.' },
          { id: 'o3', txt: '“Essas aparições foram um presente para a ilha.”' }
        ]
      },
      {
        id: 'lurdes', nome: 'Dona Lurdes', papel: 'Viúva do faroleiro Benedito', bio: 'Mora ao lado do farol há 50 anos.',
        r: { pele: '#c98e66', cabelo: 'coque', cor: '#d9d4cc', roupa: '#5b3b5e', oc: true },
        falas: [
          { id: 'l1', txt: '“Só eu tenho a chave do farol, desde que o Benedito se foi.”', contra: 'e2', revela: '“Ai, é verdade... Emprestei a cópia pro Otávio em março. Ele disse que ia limpar a lanterna.”' },
          { id: 'l2', txt: '“O Benedito subia todo dia às onze da noite. Era a mania dele.”' }
        ]
      },
      {
        id: 'caio', nome: 'Caio Mendes', papel: 'Youtuber caça-fantasmas', bio: 'Canal “Caio Assombrado”, 80 mil inscritos.',
        r: { pele: '#8d5a3b', cabelo: 'bone', cor: '#c23b2e', roupa: '#1f1f1f' },
        falas: [
          { id: 'c1', txt: '“Gravei o farol acendendo 14 noites seguidas. Sempre às 23h em ponto.”' },
          { id: 'c2', txt: '“Não chego perto daquele farol. Tenho pavor de altura.”' }
        ]
      }
    ],
    enigma: {
      tipo: 'cadeado', titulo: 'Cadeado da lanterna', digitos: 4, resposta: '1912',
      instrucao: 'Quatro dígitos. Na plaquinha: “o ano em que tudo começou”.',
      requer: 'cadeado', bloqueado: 'Primeiro encontre o que precisa ser aberto. Procure no farol.',
      da: 'e1', ok: 'O cadeado abre. Lá dentro, ligado na lâmpada, um timer digital ainda com a etiqueta de preço.'
    },
    acusar: {
      min: 5,
      quem: { p: 'Quem está acendendo o farol?', o: ['Otávio, dono da pousada', 'Dona Lurdes, a viúva', 'Caio, o youtuber', 'O fantasma de Benedito'], certo: 0 },
      como: { p: 'Como o farol acende?', o: ['Um timer de tomada ligado à lâmpada', 'Alguém sobe toda noite com uma lanterna', 'Reflexo da lua no vidro', 'Um drone com luz'], certo: 0 },
      porque: { p: 'Por quê?', o: ['Para lotar a pousada de turistas', 'Para homenagear o faroleiro', 'Para ganhar views', 'Para espantar os pescadores'], certo: 0 }
    },
    solucao: [
      'Não tem fantasma. Tem um timer de 39 reais.',
      'Otávio pegou emprestada a cópia da chave com Dona Lurdes em março, dizendo que ia limpar a lanterna. Comprou timer, cadeado e fio na ferragem da ilha e programou o farol para acender às 23h, a hora em que Benedito fazia a ronda.',
      'A lenda encheu a pousada. Caio só filmou. Dona Lurdes acreditou porque queria acreditar.',
      'Hoje o farol acende uma vez por ano, no aniversário de Benedito. Ideia da própria Lurdes.'
    ],
    ficha: { titulo: 'Ilhas Flannan, 1900', texto: 'Em dezembro de 1900, o navio de abastecimento Hesperus chegou ao farol de Eilean Mòr, nas Ilhas Flannan, na Escócia. Os três faroleiros, James Ducat, Thomas Marshall e Donald MacArthur, tinham sumido. Nunca foram encontrados.' }
  });

  /* ================= CASO 2 ================= */
  CASOS.push({
    id: 'c2', num: 2, dif: 1,
    titulo: 'A Voz no Rádio da Fazenda',
    local: 'Sul de Minas', ano: 'Hoje',
    resumo: 'Toda madrugada, um rádio velho fala com a voz de um homem que morreu.',
    briefing: [
      'Fazenda Boa Esperança, sul de Minas.',
      'Toda madrugada, às 3h, o rádio velho da sala liga sozinho.',
      'A voz é de Seu Joaquim, o antigo dono, que morreu há cinco anos. Ela repete: “Não vendam a terra.”',
      'A família assina a venda da fazenda na sexta. Metade dela já quer desistir.',
      'Descubra de onde vem essa voz.'
    ],
    pistas: [
      'O rádio está numa frequência estranha. Quem nessa casa entende de rádio?',
      'O bilhete no quarto do Rafael troca letras por números: 1 é A, 2 é B, 3 é C...',
      'A resposta é PAIOL. Vá até lá. Depois confronte o Rafael com a apostila e com o tênis.'
    ],
    provas: {
      e1: { nome: 'Rádio da sala', i: 'aparelho', desc: 'Rádio de válvula dos anos 60, sintonizado em 107,7 FM. Nenhuma emissora da região transmite nessa frequência.' },
      e2: { nome: 'Fita cassete', i: 'fita', desc: 'Etiqueta: “Festa do vô, 2015”. A fita tem vários trechos cortados e emendados com durex.' },
      e3: { nome: 'Transmissor caseiro', i: 'aparelho', desc: 'Transmissor FM montado à mão, ligado a uma bateria de carro, a um toca-fitas e a um timer marcado para as 3h.' },
      e4: { nome: 'Apostila de rádio', i: 'livro', desc: '“Radioamador para iniciantes”. Na capa, escrito à mão: Rafael. Várias páginas sobre transmissores estão grifadas.' },
      e5: { nome: 'Tênis com barro', i: 'tenis', desc: 'Tênis do Rafael com barro vermelho na sola. Em volta da casa a terra é preta. Barro vermelho só existe no caminho do paiol.' },
      e6: { nome: 'Contrato de venda', i: 'papel', desc: 'Venda da fazenda para a Mineradora Serra Azul. Assinatura marcada para sexta, 10h. Faltam as assinaturas de Cida e de Rafael.' }
    },
    cenas: [
      {
        id: 's1', nome: 'Sala da fazenda',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#4a3526"/>
<g fill="#55402e">${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 30}" y="0" width="15" height="175"/>`).join('')}</g>
<rect y="175" width="360" height="65" fill="#2e2117"/><g stroke="#3a2a1d">${[0, 1, 2, 3].map(i => `<path d="M0 ${188 + i * 14} H360"/>`).join('')}</g>
<rect x="262" y="34" width="76" height="70" fill="#0b1426" stroke="#6b4f3a" stroke-width="6"/><circle cx="318" cy="52" r="7" fill="#f2ead0"/>${estrelas(6, 11).replace(/cx="(\d+\.?\d*)"/g, (m, v) => `cx="${270 + (+v / 6)}"`).replace(/cy="(\d+\.?\d*)"/g, (m, v) => `cy="${40 + (+v / 3)}"`)}
<rect x="256" y="104" width="88" height="6" fill="#6b4f3a"/>
<rect x="196" y="40" width="46" height="56" fill="#6b4f3a"/><rect x="201" y="45" width="36" height="46" fill="#cbbd9c"/>
<circle cx="219" cy="62" r="8" fill="#8a6a50"/><path d="M207 91 Q219 70 231 91Z" fill="#3a3a3a"/><rect x="226" y="66" width="3" height="10" fill="#222"/><circle cx="227.5" cy="65" r="2.5" fill="#222"/>
<rect x="30" y="160" width="170" height="8" fill="#6b4a33"/><rect x="38" y="168" width="6" height="40" fill="#5a3d2a"/><rect x="186" y="168" width="6" height="40" fill="#5a3d2a"/>
<rect x="60" y="120" width="80" height="40" rx="8" fill="#7a4a2a"/><rect x="66" y="126" width="44" height="28" rx="4" fill="#c9b37e"/>
<g stroke="#7a4a2a" stroke-width="1">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${70 + i * 7} 128 v24"/>`).join('')}</g>
<circle cx="124" cy="133" r="6" fill="#3b2516"/><circle cx="124" cy="149" r="6" fill="#3b2516"/><path d="M95 120 L80 96" stroke="#222" stroke-width="1.5"/>
<rect x="71" y="152" width="20" height="5" fill="#efe4cc"/><text x="72" y="156" font-size="3.6" fill="#2b221d" font-family="monospace">6EQUJ5</text>
<path d="M150 158 L190 158 L188 152 L152 150Z" fill="#efe5cf"/><path d="M154 154 h28" stroke="#a89a7c" stroke-width=".8"/>
${gato(290, 88)}
</svg>`,
        hotspots: [
          { id: 'radio', x: 56, y: 114, w: 88, h: 50, prova: 'e1', texto: 'O rádio velho está ligado, chiando baixinho.' },
          { id: 'contrato', x: 146, y: 142, w: 48, h: 20, prova: 'e6', texto: 'Papéis em cima da mesa: o contrato da venda.' },
          { id: 'foto', x: 194, y: 38, w: 50, h: 60, texto: 'Seu Joaquim na festa de 80 anos, em 2015. Ele segura um microfone e está rindo.' }
        ]
      },
      {
        id: 's2', nome: 'Quarto do Rafael',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#33404a"/><rect y="180" width="360" height="60" fill="#5a4636"/>
<rect x="200" y="140" width="140" height="44" rx="4" fill="#2c4a6b"/><rect x="200" y="128" width="40" height="18" rx="6" fill="#e6e0d4"/>
<rect x="30" y="140" width="130" height="8" fill="#8a6a4a"/><rect x="36" y="148" width="6" height="34" fill="#6b4f3a"/><rect x="148" y="148" width="6" height="34" fill="#6b4f3a"/>
<rect x="60" y="130" width="42" height="10" fill="#d9c27a"/><rect x="62" y="132" width="20" height="2" fill="#5a3a22"/>
<rect x="112" y="118" width="30" height="22" rx="2" fill="#222"/><rect x="115" y="121" width="24" height="15" fill="#3d6b8a"/>
<rect x="40" y="40" width="110" height="6" fill="#8a6a4a"/><rect x="48" y="26" width="8" height="14" fill="#a8322b"/><rect x="58" y="22" width="6" height="18" fill="#2f5d3a"/>
<path d="M90 40 L104 28 L108 32 L96 40Z" fill="#888"/><circle cx="125" cy="34" r="6" fill="none" stroke="#c87a3a" stroke-width="3"/>
<rect x="190" y="30" width="60" height="80" fill="#efe4cc" opacity=".9"/><path d="M196 44 h48 M196 54 h40 M196 64 h44" stroke="#2c4a6b" stroke-width="3"/><circle cx="220" cy="88" r="12" fill="#a8322b" opacity=".8"/>
<path d="M214 204 q6 -10 22 -8 l14 4 v8 h-36z" fill="#efefef"/><path d="M214 208 h36 v4 h-36z" fill="#9b3d22"/>
<path d="M254 206 q6 -10 22 -8 l14 4 v8 h-36z" fill="#efefef"/><path d="M254 210 h36 v4 h-36z" fill="#9b3d22"/>
<path d="M300 222 q-4 -8 4 -10 q8 -4 12 4 q4 8 -6 10z" fill="#efe5cf"/><path d="M304 214 l6 4 M302 220 l8 -2" stroke="#b7a98a" stroke-width=".8"/>
</svg>`,
        hotspots: [
          { id: 'apostila', x: 56, y: 124, w: 50, h: 20, prova: 'e4', texto: 'Uma apostila na escrivaninha, cheia de marcações.' },
          { id: 'tenis', x: 210, y: 192, w: 84, h: 26, prova: 'e5', texto: 'Os tênis do Rafael, largados no chão.' },
          { id: 'bilhete', x: 294, y: 206, w: 28, h: 22, flag: 'bilhete', texto: 'Um bilhete amassado com números: 16 · 1 · 9 · 15 · 12. Decifre no Enigma.' },
          { id: 'estante', x: 40, y: 18, w: 112, h: 30, texto: 'Na estante, um ferro de solda e um rolo de fio de cobre. Coisa estranha para quem diz que faz Administração.' }
        ]
      },
      {
        id: 's3', nome: 'Paiol', requer: 'paiol',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#2a1f16"/>
<g fill="#3a2a1c">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 40}" y="0" width="36" height="190"/>`).join('')}</g>
<rect y="186" width="360" height="54" fill="#5a2e1c"/>
<rect x="280" y="50" width="44" height="34" fill="#0b1426" stroke="#5a4232" stroke-width="4"/><path d="M284 54 L300 70 L292 80 M310 56 L318 76" stroke="#8aa0b8" stroke-width="1"/>
<rect x="20" y="150" width="70" height="40" fill="#c9a64a"/><path d="M20 160 h70 M20 172 h70" stroke="#a8862e"/><rect x="40" y="118" width="60" height="34" fill="#c9a64a"/><path d="M40 128 h60" stroke="#a8862e"/>
<rect x="130" y="150" width="70" height="40" fill="#5b3a26"/>
<rect x="140" y="128" width="40" height="24" rx="2" fill="#2b2b2b"/><circle cx="150" cy="138" r="4" fill="#d9a441"/><rect x="160" y="134" width="14" height="3" fill="#86c98f"/><path d="M174 128 L188 92" stroke="#bbb" stroke-width="1.5"/><circle cx="188" cy="92" r="2" fill="#e0544a"/>
<rect x="150" y="160" width="30" height="16" fill="#1a1a1a"/><text x="152" y="171" font-size="5" fill="#86c98f" font-family="monospace">03:00</text>
<rect x="222" y="164" width="26" height="16" rx="2" fill="#222"/><rect x="226" y="168" width="18" height="8" fill="#efe4cc"/><circle cx="231" cy="172" r="2" fill="#222"/><circle cx="239" cy="172" r="2" fill="#222"/>
</svg>`,
        hotspots: [
          { id: 'transmissor', x: 128, y: 86, w: 64, h: 92, prova: 'e3', texto: 'Escondido atrás dos sacos, um aparelho com antena. O visor marca 03:00.' },
          { id: 'fita', x: 216, y: 158, w: 38, h: 28, prova: 'e2', texto: 'Uma fita cassete ao lado do aparelho.' },
          { id: 'janela', x: 274, y: 44, w: 56, h: 46, texto: 'A janelinha dos fundos está quebrada. Dá para um rapaz magro passar.' }
        ]
      }
    ],
    gato: { cena: 's1', x: 284, y: 82, w: 36, h: 26, letra: 'C' },
    suspeitos: [
      {
        id: 'rafael', nome: 'Rafael', papel: 'Neto de Seu Joaquim, 19 anos', bio: 'Diz que faz Administração em Varginha.',
        r: { pele: '#d7a77f', cabelo: 'cacheado', cor: '#2a1a12', roupa: '#3d6b4f' },
        falas: [
          { id: 'r1', txt: '“Nem sei ligar esse rádio velho.”', contra: 'e4', revela: '“Isso aí era... trabalho da faculdade.” Ele faz Administração.' },
          { id: 'r2', txt: '“Às três da manhã eu estava dormindo.”', contra: 'e5', revela: '“Levantei pra ir ao banheiro.” O banheiro fica dentro de casa. O barro vermelho só existe no caminho do paiol.' },
          { id: 'r3', txt: '“Eu também não queria vender. Mas fazer o quê.”' }
        ]
      },
      {
        id: 'cida', nome: 'Tia Cida', papel: 'Filha de Seu Joaquim', bio: 'Quer vender. Precisa operar o joelho.',
        r: { pele: '#b7825c', cabelo: 'longo', cor: '#5a3a22', roupa: '#9b3b4a' },
        falas: [
          { id: 'ci1', txt: '“Quero vender, sim. Preciso do dinheiro pra cirurgia.”' },
          { id: 'ci2', txt: '“A voz é igualzinha à do meu pai. Até o jeito de rir.”' }
        ]
      },
      {
        id: 'ze', nome: 'Seu Zé', papel: 'Caseiro há 30 anos', bio: 'Se a fazenda for vendida, perde o emprego.',
        r: { pele: '#7a4a2e', cabelo: 'chapeu', cor: '#c9b27a', roupa: '#6b5a3a', barba: true },
        falas: [
          { id: 'z1', txt: '“Ninguém entra no paiol. A chave fica comigo.”', contra: 'e5', revela: '“A janelinha dos fundos tá quebrada faz um mês”, ele admite. “Dá pra passar um rapaz magro.”' },
          { id: 'z2', txt: '“Se venderem, eu fico sem trabalho. Isso eu não nego.”' }
        ]
      }
    ],
    enigma: {
      tipo: 'cifra', tabela: 'a1z26', titulo: 'Bilhete amassado', codigo: '16 · 1 · 9 · 15 · 12', resposta: 'PAIOL',
      instrucao: 'Cada número é uma letra do alfabeto. Digite a palavra.',
      requer: 'bilhete', bloqueado: 'Procure algum papel escrito no quarto do Rafael.',
      flag: 'paiol', ok: 'PAIOL. O depósito velho, no fundo do terreno. Uma nova cena foi liberada.'
    },
    acusar: {
      min: 5,
      quem: { p: 'Quem está por trás da voz?', o: ['Rafael, o neto', 'Tia Cida', 'Seu Zé, o caseiro', 'O espírito de Seu Joaquim'], certo: 0 },
      como: { p: 'Como a voz chega ao rádio?', o: ['Um transmissor FM tocando a voz montada de gravações antigas', 'Um celular escondido dentro do rádio', 'Alguém imitando a voz no quintal', 'Interferência das antenas da mineradora'], certo: 0 },
      porque: { p: 'Por quê?', o: ['Para impedir a venda da fazenda', 'Para assustar a tia', 'Para ganhar seguidores', 'Para salvar o emprego do caseiro'], certo: 0 }
    },
    solucao: [
      'A voz era mesmo de Seu Joaquim. Gravada em 2015, na festa de 80 anos dele.',
      'Rafael, que estuda eletrônica escondido da família, recortou frases da fita até montar “não vendam a terra”. Ligou um toca-fitas a um transmissor caseiro no paiol e marcou o timer para as 3h. O rádio da sala, sempre em 107,7, fazia o resto.',
      'Ele não queria ver a fazenda virar mina. Seu Zé tinha motivo, mas não sabia montar nada daquilo. Tia Cida queria vender.',
      'A venda foi adiada. A família agora discute o assunto acordada, na mesa do café.'
    ],
    ficha: { titulo: 'A Guerra dos Mundos, 1938', texto: 'Em 30 de outubro de 1938, Orson Welles levou ao ar pela rádio CBS uma adaptação de “A Guerra dos Mundos” narrada como se fosse um noticiário. Jornais da época falaram em pânico geral. Pesquisas posteriores indicam que o pânico foi bem menor do que se contou.' }
  });

  /* ================= CASO 3 ================= */
  CASOS.push({
    id: 'c3', num: 3, dif: 2,
    titulo: 'O Quadro que Chorava',
    local: 'Pedra Branca, GO', ano: 'Hoje',
    resumo: 'Toda tarde, lágrimas escuras escorrem pelo quadro de um santo.',
    briefing: [
      'Capela de São Roque, Pedra Branca, interior de Goiás.',
      'Desde setembro, o quadro do santo chora. Lágrimas escuras escorrem pela tela toda tarde.',
      'Romeiros chegam de ônibus. A caixa de doações nunca esteve tão cheia.',
      'A diocese pediu que você investigue antes de anunciar qualquer milagre.'
    ],
    pistas: [
      'Lágrima de verdade é salgada. Colha uma amostra e olhe atrás da moldura.',
      'Monte a linha do tempo com as datas escritas nas provas: ordem de serviço, bilhete, anotações da irmã e nota da tinta.',
      'O ar-condicionado liga às 15h. Confronte o Marcelo com a tinta e com o bilhete do Jonas.'
    ],
    provas: {
      e1: { nome: 'Amostra da lágrima', i: 'frasco', desc: 'Laudo da farmácia da cidade: água com ferrugem e poeira. Nenhum sal.' },
      e2: { nome: 'Parede molhada', i: 'foto', desc: 'Atrás da moldura, a parede está encharcada. A umidade desce de cima, do escritório paroquial.' },
      e3: { nome: 'Tinta marrom', i: 'frasco', desc: 'Lata de tinta marrom-ferrugem e um pincel ainda úmido, no armário da sacristia. Nota colada na lata: 14/09.' },
      e4: { nome: 'Bilhete do Jonas', i: 'papel', desc: '05/09. “Marcelo, o dreno do ar-condicionado lá de cima está pingando dentro da parede. Volto semana que vem pra refazer. Jonas.”' },
      e5: { nome: 'Caderno de doações', i: 'livro', desc: 'Média de R$ 300 por mês até agosto. Outubro: R$ 9.400.' },
      e6: { nome: 'Anotações da Irmã Teresa', i: 'livro', desc: '“12/09: primeira lágrima, 15h10. Desde então, sempre entre 15h e 16h.”' },
      e7: { nome: 'Ordem de serviço', i: 'papel', desc: '02/09. Instalação de ar-condicionado no escritório paroquial, andar de cima. Liga automaticamente às 15h. Dreno provisório.' },
      e8: { nome: 'Linha do tempo', i: 'grafico', desc: 'Ar instalado (02/09), aviso do vazamento (05/09), primeira lágrima (12/09), tinta comprada (14/09). A lágrima veio depois do ar. E alguém comprou tinta da cor dela.' }
    },
    cenas: [
      {
        id: 's1', nome: 'Capela',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#d8ccb2"/><rect y="190" width="360" height="50" fill="#7a5a3e"/>
<path d="M20 190 V70 Q20 30 60 30 Q100 30 100 70 V190" fill="#c9bb9c"/><path d="M260 190 V70 Q260 30 300 30 Q340 30 340 70 V190" fill="#c9bb9c"/>
<path d="M36 120 V76 Q36 52 60 52 Q84 52 84 76 V120Z" fill="#7aa0c8" opacity=".7"/><path d="M276 120 V76 Q276 52 300 52 Q324 52 324 76 V120Z" fill="#c87a7a" opacity=".6"/>
<rect x="144" y="34" width="72" height="92" fill="#a07a3a"/><rect x="150" y="40" width="60" height="80" fill="#3b4a5e"/>
<circle cx="180" cy="62" r="11" fill="#d9b48a"/><path d="M164 120 Q180 74 196 120Z" fill="#7a2e2e"/><circle cx="180" cy="58" r="17" fill="none" stroke="#e8c45a" stroke-width="2"/>
<path d="M176 66 Q175 80 177 96 Q178 104 176 112" stroke="#5a2a14" stroke-width="2" fill="none"/>
<rect x="212" y="44" width="5" height="80" fill="#6b5a40" opacity=".5"/>
<rect x="56" y="164" width="34" height="30" fill="#6b4a2a"/><rect x="66" y="166" width="14" height="3" fill="#1a1a1a"/><text x="58" y="186" font-size="5" fill="#efe4cc" font-family="monospace">DOAÇÕES</text>
<g fill="#efe4cc">${[0, 1, 2, 3, 4].map(i => `<rect x="${120 + i * 6}" y="${150 - (i % 2) * 6}" width="3" height="${20 + (i % 2) * 6}"/>`).join('')}</g><g fill="#ffcf5a">${[0, 1, 2, 3, 4].map(i => `<circle cx="${121.5 + i * 6}" cy="${148 - (i % 2) * 6}" r="1.6"/>`).join('')}</g>
<rect x="100" y="200" width="180" height="10" fill="#5a3d26"/><rect x="100" y="218" width="180" height="10" fill="#5a3d26"/>
<rect x="232" y="196" width="30" height="10" fill="#2b4a6b"/>
<rect x="290" y="130" width="50" height="60" fill="#6b4a2a"/><g>${['#8a2e2e', '#2e5a8a', '#3a6b3a', '#a8862e', '#5a3a6b'].map((c, i) => `<rect x="${294 + i * 9}" y="136" width="8" height="22" fill="${c}"/>`).join('')}</g>
<text x="0" y="0" font-size="3.4" fill="#efe4cc" font-family="monospace" transform="translate(313,157) rotate(-90)">VOYNICH</text>
<g fill="#5a3d26">${[0, 1, 2].map(i => `<rect x="${294 + i * 15}" y="166" width="12" height="20"/>`).join('')}</g>
${gato(108, 208, 0.9)}
</svg>`,
        hotspots: [
          { id: 'lagrima', x: 168, y: 62, w: 18, h: 54, prova: 'e1', texto: 'Você colhe uma gota da lágrima e leva até a farmácia da cidade.' },
          { id: 'moldura', x: 208, y: 36, w: 16, h: 92, prova: 'e2', flag: 'quadro', texto: 'Você afasta a moldura da parede.' },
          { id: 'doacoes', x: 52, y: 160, w: 42, h: 36, prova: 'e5', texto: 'Ao lado da caixa de doações, o caderno de controle.' },
          { id: 'caderno', x: 228, y: 192, w: 38, h: 18, prova: 'e6', texto: 'Um caderninho azul esquecido no banco: as anotações da Irmã Teresa.' },
          { id: 'velas', x: 116, y: 138, w: 34, h: 34, texto: 'Velas acesas. Nenhuma fica perto do quadro.' }
        ]
      },
      {
        id: 's2', nome: 'Sacristia',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#bfae8c"/><rect y="196" width="360" height="44" fill="#6b4f36"/>
<rect x="36" y="70" width="80" height="128" fill="#5a3d26"/><path d="M76 70 V198" stroke="#3b2716" stroke-width="2"/><circle cx="70" cy="134" r="2.5" fill="#c9a24a"/><circle cx="82" cy="134" r="2.5" fill="#c9a24a"/>
<rect x="150" y="46" width="76" height="54" fill="#a87a4a"/><rect x="154" y="50" width="68" height="46" fill="#c89a6a"/>
<rect x="160" y="54" width="26" height="20" fill="#efe4cc" transform="rotate(-4 173 64)"/><rect x="192" y="58" width="24" height="18" fill="#f5e27a"/><rect x="164" y="76" width="22" height="16" fill="#efe4cc" transform="rotate(3 175 84)"/>
<rect x="240" y="40" width="80" height="60" fill="#8ab0d0" stroke="#5a3d26" stroke-width="5"/><rect x="256" y="46" width="44" height="18" rx="2" fill="#e8e8e8"/><path d="M272 64 Q272 90 246 96" stroke="#555" stroke-width="2" fill="none"/>
<rect x="232" y="150" width="96" height="46" fill="#5a3d26"/><rect x="240" y="160" width="80" height="14" fill="#4a3220"/><circle cx="280" cy="167" r="2" fill="#c9a24a"/>
<path d="M140 188 h22 v-6 h-22z" fill="#8a4a2a"/>
</svg>`,
        hotspots: [
          { id: 'armario', x: 32, y: 66, w: 88, h: 134, prova: 'e3', texto: 'Dentro do armário da sacristia, uma lata de tinta e um pincel.' },
          { id: 'mural', x: 146, y: 42, w: 84, h: 62, prova: 'e4', texto: 'No mural de recados, um bilhete endereçado ao sacristão.' },
          { id: 'gaveta', x: 230, y: 148, w: 100, h: 50, prova: 'e7', texto: 'Na gaveta da escrivaninha, papéis da paróquia.' },
          { id: 'janela', x: 236, y: 36, w: 88, h: 68, texto: 'Pela janela, o aparelho de ar-condicionado do escritório de cima. O cano do dreno entra direto na parede da capela.' }
        ]
      }
    ],
    gato: { cena: 's1', x: 102, y: 202, w: 34, h: 24, letra: 'U' },
    suspeitos: [
      {
        id: 'marcelo', nome: 'Marcelo Bastos', papel: 'Sacristão', bio: 'Cuida da capela há 22 anos.',
        r: { pele: '#d2a07a', cabelo: 'careca', cor: '#6b5440', roupa: '#2b2b2b', oc: true },
        falas: [
          { id: 'm1', txt: '“Nunca toquei no quadro. Nem para tirar o pó.”', contra: 'e3', revela: '“Eu só... retoquei a moldura.” A tinta é marrom-ferrugem. A mesma cor das lágrimas.' },
          { id: 'm2', txt: '“Ninguém me falou de vazamento nenhum.”', contra: 'e4', revela: 'O bilhete tem o nome dele. Marcelo baixa os olhos: “O telhado está caindo. Essas doações vão salvar a capela.”' }
        ]
      },
      {
        id: 'teresa', nome: 'Irmã Teresa', papel: 'Organiza as romarias', bio: 'Anota tudo num caderninho azul.',
        r: { pele: '#f0c9a8', cabelo: 'veu', cor: '#1d2433', roupa: '#1d2433' },
        falas: [
          { id: 't1', txt: '“As lágrimas aparecem toda tarde, entre três e quatro horas.”' },
          { id: 't2', txt: '“Eu provei uma gota. É salgada como lágrima de gente.”', contra: 'e1', revela: '“Bom... eu não provei. Me contaram que era salgada.”' }
        ]
      },
      {
        id: 'jonas', nome: 'Jonas Ribeiro', papel: 'Técnico de ar-condicionado', bio: 'Instalou o aparelho do escritório em setembro.',
        r: { pele: '#5e3b26', cabelo: 'curto', cor: '#151010', roupa: '#2f5d8a', barba: true },
        falas: [
          { id: 'j1', txt: '“Deixei o dreno provisório e avisei o sacristão por escrito.”' },
          { id: 'j2', txt: '“O ar liga sozinho às três da tarde. O padre pediu assim.”' }
        ]
      }
    ],
    enigma: {
      tipo: 'ordem', titulo: 'Linha do tempo',
      instrucao: 'Toque nos fatos na ordem em que aconteceram. As datas estão escritas nas provas.',
      itens: [
        { id: 'c', txt: 'Primeira lágrima no quadro' },
        { id: 'a', txt: 'Ar-condicionado instalado no andar de cima' },
        { id: 'd', txt: 'Tinta marrom comprada' },
        { id: 'b', txt: 'Jonas avisa do vazamento' }
      ],
      resposta: ['a', 'b', 'c', 'd'],
      da: 'e8', ok: 'A linha do tempo fecha. Primeiro o ar, depois o vazamento, depois o “milagre”. E a tinta veio logo em seguida.'
    },
    acusar: {
      min: 6,
      quem: { p: 'Quem escondeu a verdade?', o: ['Marcelo, o sacristão', 'Irmã Teresa', 'Jonas, o técnico', 'Ninguém. É milagre'], certo: 0 },
      como: { p: 'De onde vêm as lágrimas?', o: ['Água do dreno do ar-condicionado vazando pela parede', 'Condensação das velas acesas', 'Umidade da chuva no telhado', 'Lágrimas de verdade'], certo: 0 },
      porque: { p: 'Por que esconder?', o: ['Para manter as doações da reforma do telhado', 'Para ficar famoso na cidade', 'Para vender o quadro caro', 'Para prejudicar o técnico'], certo: 0 }
    },
    solucao: [
      'O santo não chorava. Quem chorava era o ar-condicionado.',
      'Em 2 de setembro, Jonas instalou um aparelho no escritório de cima e deixou o dreno provisório, que pingava dentro da parede. Às 15h o ar ligava, a água descia pela parede e escorria pela tela, levando a ferrugem do prego da moldura.',
      'Marcelo recebeu o aviso por escrito e ficou quieto. Quando viu os romeiros chegando, comprou tinta marrom para deixar as lágrimas mais visíveis. O dinheiro foi todo para a obra do telhado, com recibo.',
      'O dreno foi refeito e o quadro, restaurado. A capela ganhou telhado novo.'
    ],
    ficha: { titulo: 'Sudário de Turim, 1988', texto: 'Em 1988, três laboratórios, em Oxford, Zurique e Arizona, dataram por carbono-14 amostras do Sudário de Turim. O resultado apontou um tecido feito entre 1260 e 1390. O debate sobre a peça continua.' }
  });

  /* ================= CASO 4 ================= */
  CASOS.push({
    id: 'c4', num: 4, dif: 2,
    titulo: 'O Andar que Não Existe',
    local: 'Centro de São Paulo', ano: 'Hoje',
    resumo: 'Um elevador para todo dia num andar que não existe.',
    briefing: [
      'Edifício Aurora, centro de São Paulo. Construído em 1958.',
      'O prédio não tem 13º andar no painel. Mas todo dia, à 0h13, o elevador para sozinho entre o 12º e o 14º.',
      'Moradores do 12º juram ouvir passos no teto e batidas nos canos.',
      'O síndico quer chamar um padre. Você chegou antes.'
    ],
    pistas: [
      'Ouça a gravação no Enigma. Batidas curtas e longas formam letras em código Morse.',
      'Quem recebe pizza num andar que não existe? Olhe as caixas de correio.',
      'Confronte o Wesley com a pizza e com o log do elevador.'
    ],
    provasIniciais: ['e1'],
    provas: {
      e1: { nome: 'Gravação do 12º', i: 'audio', desc: 'A moradora do 12º gravou as batidas no cano. Sempre a mesma sequência, toda noite, à 0h20.' },
      e2: { nome: 'Comprovante de pizza', i: 'papel', desc: '“Wesley. Ed. Aurora, 13º andar. Deixar com a zeladora.” Pago em dinheiro, ontem, 23h50.' },
      e3: { nome: 'Log do elevador', i: 'grafico', desc: 'Visor de manutenção: chave especial usada todos os dias entre 0h10 e 0h15. Parada no andar 13 (bloqueado).' },
      e4: { nome: 'Registro técnico', i: 'papel', desc: 'Elevadores Andorinha, 2019: “Chave reserva de manutenção entregue à zeladoria.”' },
      e5: { nome: 'Duas marmitas', i: 'comida', desc: 'Duas marmitas lavadas na pia da zeladoria. Dona Neide mora sozinha.' },
      e6: { nome: 'Mensagem decifrada', i: 'audio', desc: 'As batidas dizem M-A-E. Alguém lá em cima chama pela mãe toda noite.' }
    },
    cenas: [
      {
        id: 's1', nome: 'Hall do prédio',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#5a5048"/><rect y="0" width="360" height="40" fill="#4a423b"/>
<g fill="#e9e2d4">${Array.from({ length: 9 }, (_, i) => `<rect x="${i * 40}" y="196" width="40" height="44" fill="${i % 2 ? '#e9e2d4' : '#2b2622'}"/>`).join('')}</g>
<rect x="134" y="54" width="92" height="142" fill="#8a7a5a"/><rect x="140" y="62" width="40" height="134" fill="#b8b0a0"/><rect x="180" y="62" width="40" height="134" fill="#aaa290"/>
<rect x="152" y="30" width="56" height="16" rx="3" fill="#1a1a1a"/><text x="157" y="42" font-size="9" fill="#e0544a" font-family="monospace">12▸14</text>
<rect x="232" y="94" width="18" height="48" rx="2" fill="#3b3b3b"/><circle cx="241" cy="104" r="3" fill="#ccc"/><circle cx="241" cy="114" r="3" fill="#ccc"/><rect x="236" y="124" width="10" height="6" fill="#86c98f"/><rect x="238" y="133" width="6" height="5" fill="#d9a441"/>
<rect x="24" y="96" width="70" height="50" fill="#7a6040"/><g fill="#5a4630">${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${28 + c * 22}" y="${100 + r * 15}" width="19" height="12"/>`).join('')).join('')}</g>
<rect x="30" y="84" width="46" height="12" fill="#c9a64a"/><text x="36" y="92" font-size="6" fill="#8a2e2e" font-family="monospace">PIZZA</text>
<text x="20" y="178" font-size="5" fill="#2b2622" font-family="monospace" transform="rotate(-4 20 178)">TAMAM SHUD</text>
<rect x="300" y="168" width="26" height="28" fill="#6b4a2a"/><path d="M313 168 q-16 -20 -6 -40 q6 18 6 40 q2 -24 16 -34 q-2 20 -16 34" fill="#3a6b3a"/>
${gato(284, 180, 0.9)}
</svg>`,
        hotspots: [
          { id: 'painel', x: 228, y: 90, w: 26, h: 56, prova: 'e3', texto: 'O painel de manutenção do elevador guarda um histórico de uso.' },
          { id: 'pizza', x: 22, y: 78, w: 60, h: 24, prova: 'e2', texto: 'Uma caixa de pizza vazia em cima das caixas de correio. O comprovante ainda está grudado.' },
          { id: 'mostrador', x: 148, y: 26, w: 64, h: 24, texto: 'O mostrador pula do 12 para o 14. À meia-noite, ele fica um tempo apagado no meio.' },
          { id: 'porta', x: 138, y: 58, w: 84, h: 136, texto: 'Porta do elevador. Riscos de sapato bem na altura do chão.' }
        ]
      },
      {
        id: 's2', nome: 'Zeladoria',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#6b7a6a"/><rect y="190" width="360" height="50" fill="#4a3a2a"/>
<rect x="34" y="40" width="74" height="60" fill="#8a6a4a"/><g fill="#c9a24a">${[0, 1, 2].map(i => `<circle cx="${50 + i * 20}" cy="56" r="2"/>`).join('')}${[0, 1, 2].map(i => `<circle cx="${50 + i * 20}" cy="80" r="2"/>`).join('')}</g>
<g stroke="#c9a24a" stroke-width="1.6">${[0, 1, 2].map(i => `<path d="M${50 + i * 20} 56 v10"/>`).join('')}<path d="M50 80 v10 M70 80 v10"/></g>
<text x="84" y="96" font-size="4.6" fill="#efe4cc" font-family="monospace">RESERVA</text><rect x="38" y="104" width="30" height="18" fill="#efe4cc" transform="rotate(-3 53 113)"/>
<rect x="150" y="50" width="40" height="50" fill="#5a4a3a"/><rect x="154" y="54" width="32" height="42" fill="#cbbd9c"/><circle cx="164" cy="70" r="6" fill="#8a5636"/><circle cx="178" cy="68" r="6" fill="#9b6440"/><rect x="172" y="58" width="12" height="3" fill="#111"/>
<rect x="190" y="140" width="110" height="10" fill="#9aa0a0"/><rect x="196" y="150" width="98" height="40" fill="#7a8080"/>
<rect x="210" y="126" width="30" height="14" rx="3" fill="#d9d4cc"/><rect x="246" y="126" width="30" height="14" rx="3" fill="#d9d4cc"/>
<rect x="326" y="0" width="12" height="240" fill="#8a8a8a"/><rect x="324" y="60" width="16" height="6" fill="#6b6b6b"/><rect x="324" y="160" width="16" height="6" fill="#6b6b6b"/>
</svg>`,
        hotspots: [
          { id: 'ganchos', x: 30, y: 36, w: 82, h: 90, prova: 'e4', texto: 'No quadro de chaves, o gancho “RESERVA” está vazio. Embaixo, um papel da empresa do elevador.' },
          { id: 'pia', x: 190, y: 120, w: 112, h: 34, prova: 'e5', texto: 'Na pia, a louça do dia.' },
          { id: 'cano', x: 318, y: 20, w: 26, h: 200, texto: 'O cano sobe direto para os andares de cima. Passa pelo 13º.' },
          { id: 'foto', x: 146, y: 46, w: 48, h: 58, texto: 'Foto de Dona Neide abraçada com um rapaz de beca. Formatura do Wesley.' }
        ]
      }
    ],
    gato: { cena: 's1', x: 278, y: 174, w: 34, h: 24, letra: 'L' },
    suspeitos: [
      {
        id: 'neide', nome: 'Dona Neide', papel: 'Zeladora há 30 anos', bio: 'Conhece cada morador pelo nome.',
        r: { pele: '#9b6440', cabelo: 'coque', cor: '#2a2a2a', roupa: '#4a6b8a' },
        falas: [
          { id: 'n1', txt: '“Chave de manutenção só a empresa do elevador tem.”', contra: 'e4', revela: 'Ela aperta o avental. “Tá guardada... em algum lugar.” O gancho “RESERVA” está vazio.' },
          { id: 'n2', txt: '“Moro sozinha desde que meu filho foi pra Guarulhos.”', contra: 'e5', revela: 'Dona Neide começa a chorar baixinho e não responde.' }
        ]
      },
      {
        id: 'wesley', nome: 'Wesley Souza', papel: 'Filho da Neide, 24 anos', bio: 'Diz que só veio visitar a mãe.',
        r: { pele: '#8a5636', cabelo: 'curto', cor: '#120c0a', roupa: '#7a2e2e' },
        falas: [
          { id: 'w1', txt: '“Moro em Guarulhos, com a minha tia. Só vim visitar.”', contra: 'e2', revela: '“A pizza era pra um amigo.” Com o nome dele, no prédio da mãe, num andar que não existe.' },
          { id: 'w2', txt: '“Não ando de elevador de madrugada. Nunca.”', contra: 'e3', revela: '“Tá bom.” Ele respira fundo. “Perdi o emprego em agosto. Minha mãe me escondeu lá em cima pra eu não ficar na rua.”' }
        ]
      },
      {
        id: 'ademar', nome: 'Sr. Ademar', papel: 'Síndico', bio: 'Quer resolver isso antes da assembleia.',
        r: { pele: '#e8c4a0', cabelo: 'careca', cor: '#bbbbbb', roupa: '#3b3b3b', oc: true },
        falas: [
          { id: 'a1', txt: '“O 13º andar está lacrado desde 1987. Era depósito.”' },
          { id: 'a2', txt: '“Ninguém quer alugar apartamento em prédio assombrado.”' }
        ]
      }
    ],
    enigma: {
      tipo: 'cifra', tabela: 'morse', titulo: 'Batidas no cano', codigo: '— —  /  · —  /  ·', som: '--/.-/.', resposta: 'MAE',
      instrucao: 'Traço é batida longa, ponto é batida curta. Use a tabela e digite a palavra (sem acento).',
      da: 'e6', ok: 'M, A, E. Mãe. Alguém lá em cima chama pela mãe toda noite.'
    },
    acusar: {
      min: 5,
      quem: { p: 'Quem é o fantasma do 13º?', o: ['Wesley, filho da zeladora', 'Dona Neide, a zeladora', 'Sr. Ademar, o síndico', 'O fantasma do antigo porteiro'], certo: 0 },
      como: { p: 'Como o elevador para lá?', o: ['Com a chave de manutenção, que libera o andar lacrado', 'Pela escada de incêndio', 'Hackeando o painel pelo celular', 'É defeito elétrico'], certo: 0 },
      porque: { p: 'Por quê?', o: ['Para morar escondido depois de perder o emprego', 'Para assustar o síndico e baixar o preço do prédio', 'Para gravar vídeos de terror', 'Para roubar os vizinhos'], certo: 0 }
    },
    solucao: [
      'O fantasma do 13º andar tem 24 anos e gosta de pizza de calabresa.',
      'Wesley perdeu o emprego em agosto. Sem dinheiro para o aluguel, a mãe usou a chave reserva do elevador para escondê-lo no andar lacrado. Toda noite, à 0h13, ele subia. Os passos eram dele. As batidas no cano, em Morse, eram o jeito de dizer à mãe que estava bem.',
      'Ninguém fez isso por maldade. O Sr. Ademar, em vez de chamar a polícia, ofereceu a Wesley a vaga de porteiro da noite.',
      'O 13º andar continua lacrado. O elevador não para mais lá.'
    ],
    ficha: { titulo: 'Empire State, 1945', texto: 'Em 28 de julho de 1945, num dia de neblina, um bombardeiro B-25 bateu no Empire State Building, em Nova York. A ascensorista Betty Lou Oliver estava num elevador cujos cabos se romperam e caiu cerca de 75 andares. Sobreviveu, e o caso entrou para o Guinness.' }
  });

  /* ================= CASO 5 ================= */
  CASOS.push({
    id: 'c5', num: 5, dif: 3,
    titulo: 'Sinal 77',
    local: 'Chapada dos Veadeiros, GO', ano: 'Hoje',
    resumo: 'Um radiotelescópio capta um sinal que pode não ser deste mundo.',
    briefing: [
      'Radiotelescópio Serra do Céu, Chapada dos Veadeiros, Goiás.',
      'Há três meses, a antena capta um sinal curto e forte. A equipe apelidou de Sinal 77.',
      'A astrônoma Bia está convencida: é uma mensagem de fora da Terra.',
      'Antes que o rascunho dela vire manchete, a diretora pediu uma segunda opinião. A sua.'
    ],
    pistas: [
      'Repare em quando o sinal aparece: dias e horários.',
      'Sinal captado com a antena apontada para o chão não vem do espaço. Procure a fonte aqui embaixo.',
      'O manual do micro-ondas diz 2450 MHz, ou seja, 2,45 GHz. Ajuste o receptor. Depois confronte o Lucas com o crachá.'
    ],
    provas: {
      e1: { nome: 'Gráfico do Sinal 77', i: 'grafico', desc: 'Picos curtos e fortes, de menos de um segundo, com assinatura perto de 2,4 GHz.' },
      e2: { nome: 'Calendário dos sinais', i: 'papel', desc: 'Todos os sinais caíram em dias úteis, entre 12h e 12h10. Nenhum no fim de semana.' },
      e3: { nome: 'Manual do micro-ondas', i: 'livro', desc: 'Micro-ondas da copa. Frequência de operação: 2450 MHz.' },
      e4: { nome: 'Diário de manutenção', i: 'livro', desc: '“14/10, 12h04: Sinal 77 registrado durante a manutenção, com a antena apontada para o chão.”' },
      e5: { nome: 'Registro de crachá', i: 'papel', desc: 'Porta da copa: Lucas entra às 12h02 em todos os dias com sinal.' },
      e6: { nome: 'Planta do prédio', i: 'papel', desc: 'A copa fica a 30 metros da base da antena.' },
      e7: { nome: 'Assinatura do sinal', i: 'grafico', desc: 'A assinatura é igual à de um micro-ondas aberto antes do fim do tempo.' }
    },
    cenas: [
      {
        id: 's1', nome: 'Sala de controle',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#1d2630"/><rect y="186" width="360" height="54" fill="#2b2f36"/>
<rect x="30" y="44" width="130" height="80" rx="4" fill="#0a0f14" stroke="#3b4a5a" stroke-width="3"/>
<path d="M36 104 L60 104 L64 100 L70 104 L96 104 L99 60 L103 104 L130 104 L133 96 L136 104 L154 104" stroke="#86c98f" stroke-width="1.6" fill="none"/>
<text x="92" y="56" font-size="6" fill="#e0544a" font-family="monospace">12:02</text>
<rect x="20" y="124" width="150" height="62" fill="#3b4048"/>
<rect x="186" y="44" width="56" height="60" fill="#efe4cc"/><rect x="186" y="44" width="56" height="10" fill="#a8322b"/><g fill="#a8322b">${[0, 1, 2, 3, 4].map(i => `<circle cx="${194 + i * 10}" cy="${66 + (i % 2) * 10}" r="2.6"/>`).join('')}${[0, 1, 2].map(i => `<circle cx="${194 + i * 10}" cy="90" r="2.6"/>`).join('')}</g>
<rect x="250" y="36" width="64" height="64" fill="#f2f2ee"/><text x="255" y="54" font-size="9" fill="#2b4a8a" font-family="monospace">SINAL 77</text><text x="255" y="68" font-size="7" fill="#2b4a8a" font-family="monospace">= ET??</text>
<text x="276" y="90" font-size="6" fill="#a8322b" font-family="monospace">BLOOP?</text><path d="M274 88 h26" stroke="#a8322b"/>
<rect x="200" y="150" width="120" height="8" fill="#4a4f58"/><rect x="230" y="138" width="40" height="12" fill="#c9a24a"/><path d="M234 144 h30" stroke="#6b4a2a"/>
<rect x="40" y="134" width="44" height="30" fill="#e8e2d0"/><path d="M44 140 h16 v10 h-16z M64 140 h16 v18 h-16z" fill="none" stroke="#2b4a8a"/>
<rect x="320" y="104" width="30" height="82" fill="#11161c"/><g fill="#86c98f">${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="326" cy="${112 + i * 12}" r="1.2"/>`).join('')}</g>
${gato(321, 88, 0.9)}
</svg>`,
        hotspots: [
          { id: 'monitor', x: 26, y: 40, w: 138, h: 88, prova: 'e1', texto: 'O monitor mostra o último registro do Sinal 77.' },
          { id: 'calendario', x: 182, y: 40, w: 64, h: 68, prova: 'e2', texto: 'Um calendário com os dias do sinal marcados em vermelho.' },
          { id: 'diario', x: 226, y: 132, w: 48, h: 22, prova: 'e4', texto: 'O diário de manutenção, aberto na mesa.' },
          { id: 'planta', x: 36, y: 130, w: 52, h: 38, prova: 'e6', texto: 'A planta do prédio, presa com fita.' },
          { id: 'quadro', x: 246, y: 32, w: 72, h: 72, texto: 'O quadro branco da Bia. “SINAL 77 = ET??”, escrito com força.' }
        ]
      },
      {
        id: 's2', nome: 'Copa',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#d8d4c8"/><g fill="#c8c4b8">${Array.from({ length: 6 }, (_, r) => Array.from({ length: 12 }, (_, c) => `<rect x="${c * 30 + (r % 2) * 15}" y="${r * 20}" width="28" height="18"/>`).join('')).join('')}</g>
<rect y="190" width="360" height="50" fill="#8a8478"/>
<rect x="30" y="150" width="200" height="42" fill="#6b5a4a"/><rect x="26" y="144" width="208" height="8" fill="#9a8a7a"/>
<rect x="56" y="102" width="78" height="42" rx="3" fill="#e8e8e8"/><rect x="62" y="108" width="50" height="30" fill="#2b2b2b"/><rect x="116" y="110" width="12" height="20" fill="#bbb"/><text x="117" y="136" font-size="5" fill="#e0544a" font-family="monospace">0:03</text>
<rect x="150" y="128" width="30" height="16" rx="3" fill="#2f6b5a"/><rect x="146" y="120" width="38" height="6" fill="#efe4cc"/><text x="148" y="125" font-size="4" fill="#2b221d" font-family="monospace">LUCAS NAO MEXER</text>
<rect x="60" y="64" width="62" height="26" fill="#f5e27a" transform="rotate(-3 91 77)"/><text x="64" y="80" font-size="5.4" fill="#a8322b" font-family="monospace" transform="rotate(-3 91 77)">NÃO ABRA ANTES</text>
<rect x="250" y="60" width="50" height="130" fill="#e8e8e8"/><path d="M250 110 h50" stroke="#bbb"/><rect x="292" y="80" width="4" height="20" fill="#999"/>
<rect x="312" y="90" width="20" height="30" rx="3" fill="#2b2b2b"/><rect x="316" y="96" width="12" height="8" fill="#86c98f"/>
</svg>`,
        hotspots: [
          { id: 'micro', x: 52, y: 98, w: 86, h: 50, prova: 'e3', texto: 'O micro-ondas da copa. O manual está colado do lado, dentro de um saquinho.' },
          { id: 'cracha', x: 306, y: 84, w: 32, h: 42, prova: 'e5', texto: 'O leitor de crachá da porta da copa guarda os horários de entrada.' },
          { id: 'placa', x: 56, y: 58, w: 72, h: 38, texto: 'Placa meio rasgada: “NÃO ABRA ANTES DE A...”. O resto sumiu.' },
          { id: 'marmita', x: 144, y: 114, w: 44, h: 32, texto: 'Marmita etiquetada: “LUCAS, NÃO MEXER”. Ainda quente.' }
        ]
      }
    ],
    gato: { cena: 's1', x: 316, y: 82, w: 32, h: 24, letra: 'T' },
    suspeitos: [
      {
        id: 'bia', nome: 'Bia Takahashi', papel: 'Astrônoma', bio: 'Sonha em ouvir alguém lá fora desde criança.',
        r: { pele: '#f1d0b0', cabelo: 'longo', cor: '#141414', roupa: '#5a4a8a', oc: true },
        falas: [
          { id: 'b1', txt: '“O Sinal 77 vem do espaço profundo. Não tenho dúvida.”', contra: 'e4', revela: 'Ela fica pálida. “Apontada para o chão? Então... não vem do céu.”' },
          { id: 'b2', txt: '“Já mandei um rascunho para uma revista científica.”' }
        ]
      },
      {
        id: 'lucas', nome: 'Lucas Ferreira', papel: 'Estagiário', bio: 'Sempre com fome. Sempre com pressa.',
        r: { pele: '#c58c5c', cabelo: 'cacheado', cor: '#3a2614', roupa: '#2f6b5a' },
        falas: [
          { id: 'u1', txt: '“Eu só almoço depois da uma.”', contra: 'e5', revela: '“Tá, às vezes a fome bate antes.” E confessa: abre o micro-ondas antes de apitar, “pra não incomodar ninguém com o barulho”.' },
          { id: 'u2', txt: '“Nunca mexi em nenhum equipamento do telescópio.”' }
        ]
      },
      {
        id: 'helena', nome: 'Dra. Helena Vaz', papel: 'Diretora', bio: 'Precisa de verba para manter a antena.',
        r: { pele: '#a86f48', cabelo: 'coque', cor: '#8a8a8a', roupa: '#2b3a4a' },
        falas: [
          { id: 'h1', txt: '“Não existe nenhuma fonte de interferência perto da antena.”', contra: 'e6', revela: '“A copa? Ninguém pensaria na copa.” Ela fica a 30 metros da base.' },
          { id: 'h2', txt: '“Se o sinal for real, o observatório ganha verba nova.”' }
        ]
      }
    ],
    enigma: {
      tipo: 'frequencia', titulo: 'Receptor', alvo: 2.45, min: 1.0, max: 3.0,
      instrucao: 'Gire o receptor até a onda verde bater com a assinatura do Sinal 77, em vermelho. Depois trave o sinal.',
      da: 'e7', ok: 'As duas ondas se encaixam. A assinatura do Sinal 77 é a de um micro-ondas.'
    },
    acusar: {
      min: 6,
      quem: { p: 'Qual é a origem do Sinal 77?', o: ['O micro-ondas da copa', 'Uma civilização alienígena', 'Bia falsificou os dados', 'Um satélite espião'], certo: 0 },
      como: { p: 'Como o sinal era gerado?', o: ['A porta do micro-ondas aberta antes do fim, soltando um pulso de rádio', 'Um satélite passando sempre na mesma hora', 'Edição nos gráficos', 'Celulares dos visitantes'], certo: 0 },
      porque: { p: 'Por que só em dias úteis, perto do meio-dia?', o: ['Era a hora do almoço da equipe', 'Os alienígenas folgam no fim de semana', 'A diretora desligava a antena', 'O satélite só passa de segunda a sexta'], certo: 0 }
    },
    solucao: [
      'O Sinal 77 vinha de 30 metros de distância. Da copa.',
      'Todo dia útil, perto do meio-dia, Lucas esquentava a marmita e abria a porta do micro-ondas antes do apito. Nesse segundo, o aparelho soltava um pulso de rádio que a antena captava como se viesse de longe.',
      'Bia retirou o rascunho a tempo. O micro-ondas ganhou uma placa nova: “NÃO ABRA ANTES DE APITAR. É SÉRIO.”',
      'E essa história é quase real. Leia a ficha abaixo.'
    ],
    ficha: { titulo: 'Perytons, Parkes, 2015', texto: 'Por 17 anos, o radiotelescópio de Parkes, na Austrália, captou sinais curtos que os cientistas chamaram de perytons. Em 2015, a equipe da astrônoma Emily Petroff encontrou a origem: os micro-ondas da copa do observatório, abertos antes do fim do tempo.' }
  });

  /* ================= CASO 000 (secreto) ================= */
  CASOS.push({
    id: 'c0', num: '000', dif: 1, secreto: true,
    titulo: 'O Arquivista',
    local: 'Arquivo Oculto', ano: '????',
    resumo: 'Alguém deixou um gato preto em cada caso.',
    briefing: [
      'Você achou os cinco gatos.',
      'Cada um tinha uma letra na coleira. E em cima da sua mesa apareceu uma pasta sem nome.',
      'Dentro dela, um bilhete assinado só com a letra A.',
      'Quem é o Arquivista?'
    ],
    pistas: [
      'Junte as letras das coleiras, na ordem dos casos.',
      'O nome do arquivo tem seis letras. Falta só a última.',
      'Olhe no espelho.'
    ],
    provas: {
      e1: { nome: 'Cinco fotos', i: 'foto', desc: 'Cinco gatos pretos, um de cada caso. No verso das fotos, em ordem: O, C, U, L, T.' },
      e2: { nome: 'Espelho', i: 'foto', desc: 'Um espelho velho na parede do arquivo. Você se vê nele.' },
      e3: { nome: 'Bilhete', i: 'papel', desc: '“Arquivo ______. Quem chegou até aqui já sabe o resto.” Assinado: A.' },
      e4: { nome: 'Pasta do Arquivista', i: 'livro', desc: 'Dentro dela, os cinco casos que você resolveu. Na capa, um espaço em branco para o seu nome.' }
    },
    cenas: [
      {
        id: 's1', nome: 'O arquivo',
        svg: `<svg viewBox="0 0 360 240" xmlns="http://www.w3.org/2000/svg">
<rect width="360" height="240" fill="#1c1714"/>
<g fill="#2b231e">${[0, 1, 2, 3].map(i => `<rect x="${12 + i * 46}" y="20" width="40" height="150"/>`).join('')}</g>
<g fill="#3b3029">${[0, 1, 2, 3].map(i => [0, 1, 2, 3].map(r => `<rect x="${16 + i * 46}" y="${26 + r * 36}" width="32" height="30"/>`).join('')).join('')}</g>
<rect x="230" y="30" width="90" height="110" rx="45" fill="#6b5a3a"/><rect x="238" y="38" width="74" height="94" rx="37" fill="#9fb4c0"/><path d="M262 120 Q275 70 288 120Z" fill="#1c1714"/><circle cx="275" cy="76" r="10" fill="#1c1714"/>
<rect y="170" width="360" height="70" fill="#4a3424"/>
<g>${[0, 1, 2, 3, 4].map(i => `<g transform="translate(${30 + i * 40},${180 + (i % 2) * 6}) rotate(${(i - 2) * 5})"><rect width="30" height="34" fill="#efe4cc"/><rect x="3" y="3" width="24" height="22" fill="#26242a"/>${gato(4, 8, 0.8)}</g>`).join('')}</g>
<rect x="250" y="186" width="70" height="40" fill="#efe4cc" transform="rotate(4 285 206)"/><text x="258" y="206" font-size="7" fill="#2b221d" font-family="monospace" transform="rotate(4 285 206)">ARQUIVO</text><text x="258" y="216" font-size="7" fill="#2b221d" font-family="monospace" transform="rotate(4 285 206)">______</text>
</svg>`,
        hotspots: [
          { id: 'fotos', x: 24, y: 172, w: 206, h: 60, prova: 'e1', texto: 'As cinco fotos estão espalhadas na mesa. Tem letras no verso.' },
          { id: 'espelho', x: 226, y: 26, w: 98, h: 118, prova: 'e2', texto: 'Um espelho oval. Alguém deveria estar ali.' },
          { id: 'bilhete', x: 246, y: 180, w: 80, h: 52, prova: 'e3', texto: 'Um bilhete na mesa.' }
        ]
      }
    ],
    suspeitos: [
      {
        id: 'arquivista', nome: 'O Arquivista', papel: '???', bio: 'Ninguém sabe quem é.',
        r: { sombra: true },
        falas: [
          { id: 'x1', txt: '“Ninguém nunca viu meu rosto.”', contra: 'e2', revela: 'No espelho só aparece um rosto. O seu.' },
          { id: 'x2', txt: '“Deixei um gato preto em cada caso, para quem presta atenção.”' }
        ]
      }
    ],
    enigma: {
      tipo: 'cifra', tabela: null, titulo: 'O nome do arquivo', codigo: 'O · C · U · L · T · _', resposta: 'OCULTO',
      instrucao: 'Complete a palavra do bilhete.',
      da: 'e4', ok: 'ARQUIVO OCULTO. A pasta se abre.'
    },
    acusar: {
      min: 4,
      quem: { p: 'Quem é o Arquivista?', o: ['Você', 'Otávio, da pousada', 'Seu Joaquim, a voz do rádio', 'Um gato preto'], certo: 0 },
      como: { p: 'Como ele chegou aqui?', o: ['Abrindo cada pasta e seguindo cada pista', 'Invadindo o arquivo de madrugada', 'Com ajuda de cinco gatos', 'Por pura sorte'], certo: 0 },
      porque: { p: 'Por quê?', o: ['Porque não resiste a um mistério', 'Para ganhar um prêmio', 'Porque alguém mandou', 'Por engano'], certo: 0 }
    },
    solucao: [
      'O Arquivista é você.',
      'Cada pasta aberta, cada contradição, cada gato escondido num canto. Quem chega até aqui não resiste a um mistério.',
      'Obrigado por jogar. Novos casos chegam ao arquivo em breve.',
      'Se você gosta de mistério de verdade, o canal Arquivo Oculto conta casos reais todo dia.'
    ],
    ficha: { titulo: 'Arquivo Oculto', texto: 'O canal conta histórias reais e estranhas, com fontes checadas. Procure Arquivo Oculto no TikTok e no Instagram: @arquivo.oculto012.' }
  });

  /* Fichas reais destravadas por código no terminal. Fatos de episódios do canal. */
  const FICHAS_CODIGO = [
    { cod: ['6EQUJ5', 'WOW'], id: 'wow', titulo: 'Sinal Wow!, 1977', onde: 'Um rádio, numa fazenda...', texto: 'Em 15 de agosto de 1977, o radiotelescópio Big Ear, da Universidade Estadual de Ohio, captou um sinal forte que durou 72 segundos. O astrônomo Jerry Ehman circulou a sequência 6EQUJ5 no papel e escreveu ao lado: “Wow!”. O sinal nunca mais apareceu.' },
    { cod: ['1872'], id: 'mary', titulo: 'Mary Celeste, 1872', onde: 'Gravado numa pedra, perto do mar...', texto: 'Em dezembro de 1872, a tripulação do Dei Gratia encontrou o Mary Celeste à deriva entre os Açores e Portugal. Não havia ninguém a bordo. O bote salva-vidas tinha sumido, e 9 dos 1.701 barris de álcool estavam vazios.' },
    { cod: ['VOYNICH'], id: 'voynich', titulo: 'Manuscrito Voynich', onde: 'Na lombada de um livro...', texto: 'Um livro escrito numa língua que ninguém conseguiu ler, cheio de plantas que não existem. Em 2009, a Universidade do Arizona datou o pergaminho por carbono-14: entre 1404 e 1438. O nome vem de Wilfrid Voynich, que o comprou em 1912.' },
    { cod: ['TAMAMSHUD'], id: 'somerton', titulo: 'Homem de Somerton, 1948', onde: 'Pichado num hall de prédio...', texto: 'Em 1º de dezembro de 1948, um homem sem documentos foi encontrado na praia de Somerton, em Adelaide, na Austrália. No bolso, um papel com as palavras “Tamám Shud”, arrancado de um livro de poemas. Em 2022, pesquisadores o identificaram por DNA como Carl Webb, um engenheiro de Melbourne.' },
    { cod: ['BLOOP'], id: 'bloop', titulo: 'Bloop, 1997', onde: 'Riscado num quadro branco...', texto: 'Em 1997, hidrofones da NOAA, a agência oceânica dos Estados Unidos, gravaram um som grave e fortíssimo no Pacífico Sul. Anos depois, a própria NOAA concluiu que ele combinava com tremores de gelo, quando grandes blocos racham na Antártida.' }
  ];

  window.CASOS = CASOS;
  window.FICHAS_CODIGO = FICHAS_CODIGO;
  window.GATO_SVG = gato;
})();
