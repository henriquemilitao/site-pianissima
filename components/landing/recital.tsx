// O que os alunos tocaram no recital de 2026. Vem do programa oficial (app/confra2026/programa.ts),
// só com música, artista e instrumento: nome de aluno, muitos deles menores, não aparece aqui.

import Image from 'next/image'
import { programa, totalApresentacoes, totalEad, type Bloco } from '@/app/confra2026/programa'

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
    <section id="recital" className="scroll-mt-16 bg-ebano text-marfim">
      <div className="mx-auto grid max-w-[86rem] lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-32">
        <Image
          src="/fotos/recital.jpg"
          alt="Alunos no palco da escola, apontando para o alto"
          width={1600}
          height={1191}
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="h-auto w-full lg:sticky lg:top-28 lg:self-start lg:rounded-[1.75rem]"
        />

        <div className="px-5 pb-20 pt-10 sm:px-8 lg:p-0">
          <h2 className="titulo">De Mozart a Super Mario.</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-marfim/85">
            No recital de 2026, os alunos fizeram {totalApresentacoes} apresentações ao vivo e {totalEad} em vídeo, de quem
            estuda a distância. Algumas das músicas:
          </p>

          <ul className="mt-8 divide-y divide-white/15 border-y border-white/15 lg:mt-10">
            {lista.map(({ titulo, artista, como, extra }) => (
              <li key={titulo} className={extra ? 'hidden items-baseline justify-between gap-5 py-3.5 sm:flex' : 'flex items-baseline justify-between gap-5 py-3.5'}>
                <span className="sm:flex sm:flex-wrap sm:items-baseline sm:gap-x-3">
                  <span className="block font-serif text-xl leading-snug lg:text-[1.4rem]">{titulo}</span>
                  <span className="block text-[15px] text-marfim/70">{artista}</span>
                </span>
                <span className="shrink-0 text-[15px] text-ouro-claro">{como}</span>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-xl text-lg leading-relaxed text-marfim/85">
            O próximo é em dezembro de 2027. Dá tempo de começar do zero e subir no palco.
          </p>
        </div>
      </div>
    </section>
  )
}
