// Fotos da faixa "Quem estuda aqui sobe no palco", na ordem em que aparecem: piano, violão,
// bateria e turma se alternam. Os arquivos levam o nome do instrumento.
//
// Foto nova: ponha em public/fotos/galeria (1100 px de altura já basta), importe e acrescente
// uma linha onde quiser. Pode ser em pé ou deitada. Nome de aluno não entra aqui: muitos são menores.

import type { StaticImageData } from 'next/image'
import bateria01 from '@/public/fotos/galeria/bateria-01.jpg'
import bateria02 from '@/public/fotos/galeria/bateria-02.jpg'
import berrante from '@/public/fotos/galeria/berrante.jpg'
import piano01 from '@/public/fotos/galeria/piano-01.jpg'
import piano02 from '@/public/fotos/galeria/piano-02.jpg'
import piano03 from '@/public/fotos/galeria/piano-03.jpg'
import piano04 from '@/public/fotos/galeria/piano-04.jpg'
import piano05 from '@/public/fotos/galeria/piano-05.jpg'
import piano06 from '@/public/fotos/galeria/piano-06.jpg'
import piano07 from '@/public/fotos/galeria/piano-07.jpg'
import piano08 from '@/public/fotos/galeria/piano-08.jpg'
import piano09 from '@/public/fotos/galeria/piano-09.jpg'
import piano10 from '@/public/fotos/galeria/piano-10.jpg'
import piano11 from '@/public/fotos/galeria/piano-11.jpg'
import piano12 from '@/public/fotos/galeria/piano-12.jpg'
import piano13 from '@/public/fotos/galeria/piano-13.jpg'
import piano14 from '@/public/fotos/galeria/piano-14.jpg'
import piano15 from '@/public/fotos/galeria/piano-15.jpg'
import piano16 from '@/public/fotos/galeria/piano-16.jpg'
import piano17 from '@/public/fotos/galeria/piano-17.jpg'
import piano18 from '@/public/fotos/galeria/piano-18.jpg'
import piano19 from '@/public/fotos/galeria/piano-19.jpg'
import turmaApontando from '@/public/fotos/galeria/turma-apontando.jpg'
import turmaPensando from '@/public/fotos/galeria/turma-pensando.jpg'
import violao01 from '@/public/fotos/galeria/violao-01.jpg'
import violao02 from '@/public/fotos/galeria/violao-02.jpg'
import violao03 from '@/public/fotos/galeria/violao-03.jpg'
import violao04 from '@/public/fotos/galeria/violao-04.jpg'
import violao05 from '@/public/fotos/galeria/violao-05.jpg'
import violao06 from '@/public/fotos/galeria/violao-06.jpg'
import violao07 from '@/public/fotos/galeria/violao-07.jpg'
import violao08 from '@/public/fotos/galeria/violao-08.jpg'
import violao09 from '@/public/fotos/galeria/violao-09.jpg'

export type FotoDaGaleria = {
  foto: StaticImageData
  alt: string
  // No celular a foto deitada perde as laterais. Aqui vai o ponto que fica: 0 é a esquerda e
  // 100, a direita. Sem nada, fica o meio.
  foco?: number
}

export const galeria: FotoDaGaleria[] = [
  { foto: turmaApontando, alt: 'Alunos no palco, todos apontando para o alto', foco: 45 },
  { foto: piano07, alt: 'Aluno tocando piano' },
  { foto: violao01, alt: 'Aluno pequeno com o violão no colo, olhando para o professor, que canta ao lado', foco: 64 },
  { foto: bateria01, alt: 'Aluno na bateria' },
  { foto: piano12, alt: 'Aluna tocando piano e cantando, com a professora segurando o microfone', foco: 57 },
  { foto: violao06, alt: 'Aluno tocando violão' },
  { foto: piano03, alt: 'Aluna de laço branco tocando piano' },
  { foto: piano01, alt: 'Aluna tocando piano' },
  { foto: violao08, alt: 'Dois alunos ao violão, acompanhados pelo professor no baixo', foco: 45 },
  { foto: piano06, alt: 'Aluna tocando piano, com as luzes do palco ao fundo' },
  { foto: piano18, alt: 'Aluna tocando piano', foco: 63 },
  { foto: violao04, alt: 'Aluno tocando violão', foco: 57 },
  { foto: piano08, alt: 'Aluna tocando piano, com violões e bateria ao fundo' },
  { foto: turmaPensando, alt: 'Alunos no palco fazendo pose de quem está pensando' },
  { foto: piano05, alt: 'Aluno tocando piano' },
  { foto: violao05, alt: 'Aluno tocando violão' },
  { foto: piano02, alt: 'Aluna de laço vermelho tocando piano', foco: 60 },
  { foto: bateria02, alt: 'Professor na bateria' },
  { foto: piano11, alt: 'Aluna e professora sorrindo, tocando piano a quatro mãos' },
  { foto: violao03, alt: 'Aluno tocando violão com o professor', foco: 74 },
  { foto: piano10, alt: 'Aluna tocando piano' },
  { foto: piano14, alt: 'Aluna tocando piano', foco: 27 },
  { foto: violao07, alt: 'Aluno tocando violão' },
  { foto: piano16, alt: 'Aluna tocando piano' },
  { foto: piano15, alt: 'Aluna tocando piano, com um violão e a bateria ao fundo', foco: 78 },
  { foto: violao09, alt: 'Um aluno ao violão e outro na bateria', foco: 60 },
  { foto: piano19, alt: 'Aluna tocando piano', foco: 65 },
  { foto: piano04, alt: 'Aluna tocando piano, com um violão ao fundo', foco: 35 },
  { foto: violao02, alt: 'Professor e aluna tocando violão', foco: 10 },
  { foto: piano09, alt: 'Aluna tocando piano', foco: 66 },
  { foto: piano13, alt: 'Aluna tocando piano, com um violão e um baixo ao fundo', foco: 47 },
  { foto: piano17, alt: 'Aluna tocando piano', foco: 62 },
  { foto: berrante, alt: 'Aluna tocando berrante no encerramento do recital', foco: 84 },
]

// As fotos de cada página /aulas/<instrumento>, na ordem em que aparecem lá.
// Guitarra e baixo ainda não têm foto própria: mostram os alunos tocando juntos.
const so = (...escolhidas: StaticImageData[]) => escolhidas.flatMap((escolhida) => galeria.filter(({ foto }) => foto === escolhida))
const tocandoJuntos = so(violao08, bateria01, violao09, turmaPensando, bateria02)

export const galeriaPorInstrumento: Record<string, FotoDaGaleria[]> = {
  piano: so(piano12, piano03, piano06, piano02, piano08, piano15, piano10, piano13, piano04),
  teclado: so(piano07, piano01, piano18, piano05, piano14, piano16, piano09, piano19, piano17),
  violao: so(violao01, violao06, violao08, violao04, violao02, violao05, violao07, violao03, violao09),
  guitarra: tocandoJuntos,
  baixo: tocandoJuntos,
  bateria: so(bateria01, violao09, bateria02, turmaApontando),
}
