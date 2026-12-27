// As páginas /aulas/<instrumento>, feitas para quem procura no Google por "aula de violão
// em Campo Grande". Instrumento novo? Acrescente um item: a página, os links da página
// inicial, o rodapé e o mapa do site se atualizam sozinhos.

// Os vídeos da escola. Para trocar um: ponha em public/videos o .mp4 (H.264, uns 5 MB) e um .jpg
// com o mesmo nome, que é a imagem mostrada enquanto ele carrega, e acerte a `proporcao`.
export const videos = {
  piano: { video: 'piano', proporcao: '9/16' },
  violao: { video: 'violao', proporcao: '9/16' },
  bateria: { video: 'bateria', proporcao: '4/5' },
}

// Do programa do recital de 2026: só música e artista, sem nome de aluno
const nasTeclas = {
  titulo: 'Nas teclas, os alunos já tocaram',
  lista: [
    { titulo: 'Tema da Família Addams', artista: 'Vic Mizzy' },
    { titulo: 'Tema de Pokémon', artista: 'John Siegler' },
    { titulo: 'Ballade pour Adeline', artista: 'Paul de Senneville' },
    { titulo: 'Aleluia', artista: 'Leonard Cohen' },
    { titulo: 'Je Te Laisserai des Mots', artista: 'Patrick Watson' },
    { titulo: 'Super Mario World', artista: 'Koji Kondo' },
  ],
}

const nasBandas = {
  titulo: 'As bandas da escola já tocaram',
  lista: [
    { titulo: 'Nothing Else Matters', artista: 'Metallica' },
    { titulo: 'The Winner Takes It All', artista: 'ABBA' },
    { titulo: 'Menino da Porteira', artista: 'Sérgio Reis' },
    { titulo: 'Ovelhinha', artista: 'Isadora Pompeu' },
  ],
}

export type Instrumento = {
  slug: string
  nome: string
  no: 'no' | 'na' // "antes de começar na guitarra"
  abertura: string
  descricao: string // o texto que aparece embaixo do título no Google
  foto: string
  alt: string
  foco?: number // o ponto da foto que fica quando as laterais são cortadas: 0 é a esquerda, 100 a direita
  video?: { video: string; proporcao: string } // guitarra e baixo ainda não têm o seu
  musicas: { titulo: string; lista: { titulo: string; artista: string }[] }
  duvidas: { pergunta: string; resposta: string }[]
}

export const instrumentos: Instrumento[] = [
  {
    slug: 'piano',
    nome: 'piano',
    no: 'no',
    abertura:
      'Da primeira escala à música que você sempre quis tocar. A aula é só sua, então o ritmo também: dá para começar do zero ou voltar depois de anos sem tocar.',
    descricao:
      'Aulas individuais de piano em Campo Grande - MS, na escola ou online. Para crianças e adultos, do zero ou de volta ao instrumento. Fale com a Pianíssima.',
    foto: '/fotos/piano.jpg',
    alt: 'Aluno ao piano, com violão e bateria ao fundo',
    video: videos.piano,
    musicas: nasTeclas,
    duvidas: [
      {
        pergunta: 'Preciso ter um piano em casa?',
        resposta:
          'Não. Para começar, um teclado resolve. Se puder escolher, prefira um com teclas sensíveis: elas soam mais forte ou mais fraco conforme o toque, como no piano.',
      },
      {
        pergunta: 'Preciso saber ler partitura?',
        resposta: 'Não. A leitura vem aos poucos, junto com as primeiras músicas.',
      },
      {
        pergunta: 'Quanto preciso estudar por dia?',
        resposta: 'Pouco e sempre rende mais do que muito de uma vez. Uns 15 minutos na maior parte dos dias já fazem diferença.',
      },
    ],
  },
  {
    slug: 'teclado',
    nome: 'teclado',
    no: 'no',
    abertura:
      'Acordes em uma mão, melodia na outra e os ritmos do próprio teclado para acompanhar. Bom para tocar em casa, na igreja ou em uma banda.',
    descricao:
      'Aulas individuais de teclado em Campo Grande - MS, na escola ou online. Para crianças e adultos, mesmo sem nunca ter tocado. Fale com a Pianíssima.',
    foto: '/fotos/galeria/piano-11.jpg',
    alt: 'Aluna e professora sorrindo, tocando juntas no teclado',
    video: videos.piano,
    musicas: nasTeclas,
    duvidas: [
      {
        pergunta: 'Qual é a diferença entre teclado e piano?',
        resposta:
          'O teclado tem teclas leves, vários sons e ritmos prontos, e vai com você para qualquer lugar. O piano tem teclas mais pesadas e um som só, que muda com a força dos dedos. Quem começa em um consegue passar para o outro.',
      },
      {
        pergunta: 'Que teclado comprar para começar?',
        resposta: 'Um de 61 teclas, com sensibilidade ao toque, dá conta do começo. Antes de comprar, vale conversar com o professor.',
      },
    ],
  },
  {
    slug: 'violao',
    nome: 'violão',
    no: 'no',
    abertura:
      'Acordes, batidas e dedilhados para tocar as músicas de que você gosta, sozinho ou acompanhando alguém. Do sertanejo à bossa nova.',
    descricao:
      'Aulas individuais de violão em Campo Grande - MS, na escola ou online. Para crianças e adultos, do primeiro acorde em diante. Fale com a Pianíssima.',
    foto: '/fotos/violao.jpg',
    alt: 'Aluna sorrindo, cantando e tocando violão',
    video: videos.violao,
    musicas: {
      titulo: 'No violão, os alunos já tocaram',
      lista: [
        { titulo: 'Tocando em Frente', artista: 'Almir Sater' },
        { titulo: 'Só os Loucos Sabem', artista: 'Charlie Brown Jr.' },
        { titulo: 'Wave', artista: 'Tom Jobim' },
        { titulo: 'Fico Assim Sem Você', artista: 'Adriana Calcanhotto' },
        { titulo: 'O Autor da Vida', artista: 'Pedro Valença (Vocal Livre)' },
        { titulo: 'Dona Maria', artista: 'Thiago Brava' },
      ],
    },
    duvidas: [
      {
        pergunta: 'Violão de nylon ou de aço?',
        resposta:
          'Para começar, o de nylon costuma ser mais confortável: as cordas são mais macias para os dedos. O de aço tem o som mais brilhante, comum no sertanejo e no pop.',
      },
      {
        pergunta: 'O dedo dói no começo?',
        resposta: 'Um pouco, nas primeiras semanas. Tocando um pouco por dia, a ponta dos dedos se acostuma.',
      },
      {
        pergunta: 'Criança precisa de um violão menor?',
        resposta:
          'Depende do tamanho dela. Existem violões menores, que ajudam quem tem a mão pequena. Conte a idade no WhatsApp antes de comprar.',
      },
    ],
  },
  {
    slug: 'guitarra',
    nome: 'guitarra',
    no: 'na',
    abertura: 'Riffs, bases e solos. Você aprende a técnica dentro das músicas que já ouve e entende o que está tocando.',
    descricao:
      'Aulas individuais de guitarra em Campo Grande - MS, na escola ou online. Do primeiro riff ao solo, para jovens e adultos. Fale com a Pianíssima.',
    foto: '/fotos/galeria/turma-apontando.jpg',
    alt: 'Alunos no palco do recital, todos apontando para o alto',
    foco: 45,
    musicas: nasBandas,
    duvidas: [
      {
        pergunta: 'Preciso aprender violão antes?',
        resposta: 'Não. Dá para começar direto na guitarra. As cordas são mais finas e macias, e muita coisa serve para os dois.',
      },
      {
        pergunta: 'Preciso de um amplificador?',
        resposta: 'Ajuda, mas não precisa ser grande. Um pequeno, com saída para fone, já serve para estudar em casa sem incomodar ninguém.',
      },
    ],
  },
  {
    slug: 'baixo',
    nome: 'baixo',
    no: 'no',
    abertura: 'O baixo liga o ritmo da bateria ao resto da banda. Você aprende a segurar o tempo e a ouvir o que a música pede.',
    descricao:
      'Aulas individuais de contrabaixo elétrico em Campo Grande - MS, na escola ou online. Para quem está começando e para quem já toca. Fale com a Pianíssima.',
    foto: '/fotos/turma-celular.jpg',
    alt: 'Os alunos da Pianíssima no palco do recital, com os três professores sentados à frente',
    musicas: nasBandas,
    duvidas: [
      {
        pergunta: 'Baixo é mais fácil do que guitarra?',
        resposta: 'O começo costuma ser rápido, porque quase sempre se toca uma nota por vez. O desafio vem depois: firmeza no tempo e boas escolhas de nota.',
      },
      {
        pergunta: 'Baixo de 4 ou de 5 cordas?',
        resposta: 'Para começar, 4 cordas. A quinta traz notas mais graves e faz sentido quando o seu repertório pedir.',
      },
    ],
  },
  {
    slug: 'bateria',
    nome: 'bateria',
    no: 'na',
    abertura: 'Cada mão e cada pé aprende a sua parte, até tudo virar uma levada só. Ritmo, coordenação e energia.',
    descricao:
      'Aulas individuais de bateria em Campo Grande - MS. Para crianças e adultos, mesmo sem ter bateria em casa. Fale com a Pianíssima.',
    foto: '/fotos/bateria.jpg',
    alt: 'Aluno na bateria, olhando para a câmera',
    video: videos.bateria,
    musicas: nasBandas,
    duvidas: [
      {
        pergunta: 'Preciso ter uma bateria em casa?',
        resposta: 'Não para começar. Com um par de baquetas e uma borracha de estudo, você treina em casa quase sem barulho.',
      },
      {
        pergunta: 'Com que idade uma criança pode começar?',
        resposta: 'O que conta é alcançar os pedais e ter vontade. Conte a idade no WhatsApp para combinarmos a melhor forma de começar.',
      },
    ],
  },
]

export const linkDoInstrumento = ({ slug }: Pick<Instrumento, 'slug'>) => `/aulas/${slug}`
