// O que os alunos tocaram no recital de 2026. Vem do programa oficial (app/confra2026/programa.ts),
// só com música, artista e instrumento: nome de aluno, muitos deles menores, não aparece aqui.

import { programa, totalApresentacoes, totalEad, type Bloco } from '@/app/confra2026/programa'
import { cn } from '@/lib/utils'
import { Fotos } from './fotos'

const instrumento: Partial<Record<Bloco['tipo'], string>> = {
  piano: 'Piano',
  violao: 'Violão',
  banda: 'Banda',
  ead: 'Em vídeo',
}

// Músicas mostradas, na ordem do recital. As quatro últimas da lista só aparecem do tablet para cima.
const escolhidas = [
  'Tema de Pokémon',
  'Marcha Turca',
  'Tocando em Frente',
  'O Autor da Vida',
  'Wave',
  'Nothing Else Matters',
  'Aleluia',
  'Super Mario World – Overworld Theme',
]
const soEmTelasMaiores = ['Depois do Universo', 'Só os Loucos Sabem', 'Ballade pour Adeline', 'The Winner Takes It All']

const lista = programa.flatMap((bloco) =>
  bloco.apresentacoes.flatMap(({ musicas }) =>
    musicas
      .filter(({ titulo }) => escolhidas.includes(titulo) || soEmTelasMaiores.includes(titulo))
      .map(({ titulo, artista }) => ({
        titulo: titulo.replace(' – Overworld Theme', ''),
        artista,
        como: instrumento[bloco.tipo],
        extra: soEmTelasMaiores.includes(titulo),
      })),
  ),
)

export function Recital() {
  return (
    <section id="recital" className="scroll-mt-16 bg-ebano py-20 text-marfim lg:py-32">
      <Fotos titulo="Quem estuda aqui sobe no palco." />

      <div className="mx-auto mt-16 grid max-w-[86rem] gap-9 px-5 sm:px-8 lg:mt-24 lg:px-12 xl:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] xl:gap-20">
        <div>
          <h3 className="font-serif text-[2.1rem] font-medium leading-tight text-balance lg:text-[2.75rem]">De Mozart a Super Mario</h3>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-marfim/85">
            No recital de 2026, os alunos fizeram {totalApresentacoes} apresentações ao vivo e {totalEad} em vídeo, de quem
            estuda a distância.
          </p>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-marfim/85">
            O próximo é em dezembro de 2027. Dá tempo de começar do zero.
          </p>
        </div>

        <ul className="border-b border-white/15 sm:grid sm:grid-cols-2 sm:gap-x-10" aria-label="Algumas músicas do recital de 2026">
          {lista.map(({ titulo, artista, como, extra }) => (
            <li
              key={titulo}
              className={cn('items-baseline justify-between gap-5 border-t border-white/15 py-3.5', extra ? 'hidden sm:flex' : 'flex')}
            >
              <span>
                <span className="block font-serif text-xl leading-snug">{titulo}</span>
                <span className="block text-[15px] text-marfim/70">{artista}</span>
              </span>
              <span className="shrink-0 text-[15px] text-ouro-claro">{como}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
