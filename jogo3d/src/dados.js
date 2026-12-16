/* Caso 1: A Casa dos Relógios. Ficção. */
window.CASO = {
  id: 'relogios',
  titulo: 'A Casa dos Relógios',
  briefing: [
    'Petrópolis, serra do Rio de Janeiro. Noite de tempestade.',
    'Augusto Lenz, o relojoeiro mais famoso da serra, morreu no mês passado. Amanhã será lido o testamento.',
    'Às 3h17 a luz da casa caiu e não voltou. Pouco depois, o cofre do escritório estava aberto e vazio.',
    'Sumiu o relógio de bolso de ouro que Augusto fez para a esposa. Vale mais que a casa.',
    'Os três hóspedes juram que foi o fantasma do velho. Você chega às 5h da manhã, de lanterna na mão.'
  ],
  provas: {
    quadro: { nome: 'Quadro de luz aberto', i: 'aparelho', desc: 'O fusível principal foi arrancado do quadro. A luz não caiu por causa da tempestade. Alguém desligou.' },
    relogioCoz: { nome: 'Relógio da cozinha', i: 'grafico', desc: 'Relógio elétrico parado às 3h17, a hora exata em que a energia foi cortada.' },
    botas: { nome: 'Botas enlameadas', i: 'tenis', desc: 'Botas molhadas de lama, ao lado da porta dos fundos do depósito. Na lingueta, uma etiqueta: R. Mattos.' },
    cobranca: { nome: 'Bilhete de cobrança', i: 'papel', desc: 'No bolso do casaco de Rodrigo: “Vence sexta. 80 mil. Não me faça ir buscar.” Sem assinatura.' },
    chave: { nome: 'Chave do escritório', i: 'chave', desc: 'Estava debaixo do banco do piano. Tem uma fita amarela, igual à do avental de Dona Celeste.' },
    carta: { nome: 'Carta do antiquário', i: 'papel', desc: 'Heitor Vasques oferece 2 milhões pelo relógio de bolso “guardado no seu cofre”. Na margem, Augusto escreveu: “Nunca.”' },
    cofre: { nome: 'Cofre aberto', i: 'aparelho', desc: 'Nenhum arranhão. Ao lado, o retrato do casamento de Augusto com a data gravada: 12/06/58. É a combinação. A família inteira sabia.' },
    diario: { nome: 'Diário do relojoeiro', i: 'livro', desc: '“Mandei abrir uma passagem atrás da estante da biblioteca até o armário do escritório. O caminho mais curto até o cofre começa no meu ofício. Só mostrei ao meu sobrinho, quando ele era menino.”' },
    pegadas: { nome: 'Pegadas na luz UV', i: 'tenis', desc: 'Na luz ultravioleta aparecem pegadas de lama seca: da porta da biblioteca até a estante, e do armário do escritório até o cofre.' },
    abotoadura: { nome: 'Abotoadura R.M.', i: 'chave', desc: 'Abotoadura de prata caída dentro da passagem secreta. Gravadas: R.M.' },
    relogioOuro: { nome: 'Relógio de bolso de ouro', i: 'relogio', desc: 'Escondido numa caixa de charutos dentro da passagem. Alguém pretendia buscar depois.' }
  },
  suspeitos: [
    {
      id: 'rodrigo', nome: 'Rodrigo Mattos', papel: 'Sobrinho de Augusto', bio: 'Chegou de São Paulo ontem. Não larga o celular.',
      cor: { casaco: '#2f3b52', calca: '#1c1c22', pele: '#e0b48f', cabelo: '#2a1a12', chapeu: null },
      r: { pele: '#e0b48f', cabelo: 'curto', cor: '#2a1a12', roupa: '#2f3b52', gravata: '#7a2e2e' },
      falas: [
        { id: 'r1', txt: '“Passei a noite toda no quarto. Nem pus o pé lá fora na chuva.”', contra: 'botas', revela: '“Eu... saí pra fumar.” Pela porta dos fundos do depósito, bem ao lado do quadro de luz.' },
        { id: 'r2', txt: '“Nunca entrei naquela biblioteca. Detesto aquele lugar.”', contra: 'abotoadura', revela: 'Ele olha para o próprio punho. Falta uma abotoadura.' },
        { id: 'r3', txt: '“Estou bem de dinheiro. Não preciso de herança nenhuma.”', contra: 'cobranca', revela: '“Isso aí é... brincadeira de um amigo.” A voz dele falha.' }
      ]
    },
    {
      id: 'celeste', nome: 'Dona Celeste', papel: 'Governanta há 30 anos', bio: 'Conhece cada rangido da casa.',
      cor: { casaco: '#3d4a5e', calca: '#3d4a5e', pele: '#9b6440', cabelo: '#d9d4cc', chapeu: null, saia: true },
      r: { pele: '#9b6440', cabelo: 'coque', cor: '#d9d4cc', roupa: '#3d4a5e', oc: true },
      falas: [
        { id: 'c1', txt: '“A chave do escritório não sai do meu avental.”', contra: 'chave', revela: '“Meu Deus. Tirei o avental pra servir o chá e deixei no piano. Qualquer um podia pegar.”' },
        { id: 'c2', txt: '“Ouvi passos dentro da parede. Era o senhor Augusto, eu sei.”' }
      ]
    },
    {
      id: 'heitor', nome: 'Heitor Vasques', papel: 'Antiquário', bio: 'Veio de Ouro Preto para a leitura do testamento.',
      cor: { casaco: '#6b4a2a', calca: '#3a2a1c', pele: '#c98e66', cabelo: '#bbbbbb', chapeu: null },
      r: { pele: '#c98e66', cabelo: 'careca', cor: '#bbbbbb', roupa: '#6b4a2a', oc: true, barba: true },
      falas: [
        { id: 'h1', txt: '“Eu nem sabia que o relógio ficava no cofre.”', contra: 'carta', revela: '“Está bem, eu sabia. Fiz uma oferta e ele recusou. Eu queria o relógio, mas queria comprado.”' },
        { id: 'h2', txt: '“Às três da manhã eu estava aqui na sala, lendo à luz de vela.”' }
      ]
    }
  ],
  acusar: {
    quem: { p: 'Quem roubou o relógio?', o: ['Rodrigo, o sobrinho', 'Dona Celeste, a governanta', 'Heitor, o antiquário', 'O fantasma de Augusto'], certo: 0 },
    como: { p: 'Como chegou ao cofre?', o: ['Cortou a luz no depósito e usou a passagem secreta da biblioteca', 'Pegou a chave no piano e entrou pela porta do escritório', 'Arrombou o cofre durante um trovão', 'Atravessou as paredes'], certo: 0 },
    porque: { p: 'Por quê?', o: ['Para pagar uma dívida de 80 mil', 'Para ficar com a herança toda', 'Para se vingar do tio', 'Para impedir a venda do relógio'], certo: 0 }
  },
  solucao: [
    'O fantasma tinha 31 anos, uma dívida de 80 mil e uma abotoadura a menos.',
    'Às 3h17, Rodrigo saiu pela porta dos fundos, arrancou o fusível principal no depósito e voltou com as botas cheias de lama. No escuro, entrou na biblioteca, abriu a passagem que o tio lhe mostrou quando era menino e chegou ao armário do escritório. A combinação do cofre estava no retrato do casamento.',
    'Os passos dentro da parede que Dona Celeste ouviu eram dele. O relógio ficou escondido na passagem, para ser buscado depois da leitura do testamento.',
    'A chave no piano foi só um descuido. E o antiquário queria o relógio, mas queria comprado.'
  ],
  ficha: { titulo: 'O roubo da Mona Lisa, 1911', texto: 'Em 21 de agosto de 1911, a Mona Lisa sumiu do Louvre. O ladrão era Vincenzo Peruggia, que já tinha trabalhado no museu. Ele passou a noite escondido num depósito e saiu com o quadro por baixo da roupa. A pintura só foi recuperada em dezembro de 1913, em Florença.' },
  // relógios: cor do ponto e hora marcada. Ordem do arco-íris: vermelho, amarelo, verde, azul = 8 6 1 3
  relogios: { hall: { cor: '#c0392b', nome: 'vermelho', h: 8 }, escritorio: { cor: '#e2b62b', nome: 'amarelo', h: 6 }, sala: { cor: '#2e8b4a', nome: 'verde', h: 1 }, biblioteca: { cor: '#2f62b0', nome: 'azul', h: 3 } },
  codigoGaveta: '8613',
  livros: ['Dom Casmurro', 'O Tempo e o Vento', 'Relojoaria Fina', 'Os Sertões', 'Iracema', 'Memórias Póstumas'],
  livroCerto: 2
};

/* Fichas reais destravadas por código na máquina de escrever. Fatos de episódios do canal. */
window.FICHAS_CODIGO = [
  { cod: ['6EQUJ5', 'WOW'], id: 'wow', titulo: 'Sinal Wow!, 1977', texto: 'Em 15 de agosto de 1977, o radiotelescópio Big Ear, da Universidade Estadual de Ohio, captou um sinal forte que durou 72 segundos. O astrônomo Jerry Ehman circulou a sequência 6EQUJ5 no papel e escreveu ao lado: “Wow!”. O sinal nunca mais apareceu.' },
  { cod: ['1872'], id: 'mary', titulo: 'Mary Celeste, 1872', texto: 'Em dezembro de 1872, a tripulação do Dei Gratia encontrou o Mary Celeste à deriva entre os Açores e Portugal. Não havia ninguém a bordo. O bote salva-vidas tinha sumido, e 9 dos 1.701 barris de álcool estavam vazios.' },
  { cod: ['VOYNICH'], id: 'voynich', titulo: 'Manuscrito Voynich', texto: 'Um livro escrito numa língua que ninguém conseguiu ler, cheio de plantas que não existem. Em 2009, a Universidade do Arizona datou o pergaminho por carbono-14: entre 1404 e 1438. O nome vem de Wilfrid Voynich, que o comprou em 1912.' },
  { cod: ['TAMAMSHUD'], id: 'somerton', titulo: 'Homem de Somerton, 1948', texto: 'Em 1º de dezembro de 1948, um homem sem documentos foi encontrado na praia de Somerton, em Adelaide, na Austrália. No bolso, um papel com as palavras “Tamám Shud”, arrancado de um livro de poemas. Em 2022, pesquisadores o identificaram por DNA como Carl Webb, um engenheiro de Melbourne.' },
  { cod: ['BLOOP'], id: 'bloop', titulo: 'Bloop, 1997', texto: 'Em 1997, hidrofones da NOAA, a agência oceânica dos Estados Unidos, gravaram um som grave e fortíssimo no Pacífico Sul. Anos depois, a própria NOAA concluiu que ele combinava com tremores de gelo, quando grandes blocos racham na Antártida.' }
];
