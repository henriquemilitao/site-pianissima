'use client'

// Faixa de fotos que rola para o lado: com o dedo no celular, pelas setas no computador.
// Foto nova: ponha o arquivo em public/fotos/galeria e acrescente uma linha na lista.
// Pode ser em pé ou deitada; a altura é a mesma e a largura acompanha a foto.

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import palco from '@/public/fotos/galeria/palco.jpg'
import piano from '@/public/fotos/galeria/piano.jpg'
import turma from '@/public/fotos/galeria/turma.jpg'
import violoes from '@/public/fotos/galeria/violoes.jpg'

const fotos = [
  { foto: palco, alt: 'Alunos no palco da escola, apontando para o alto' },
  { foto: violoes, alt: 'Dois músicos tocando violão no quintal, à noite' },
  { foto: turma, alt: 'A turma reunida no quintal com bateria, violões e piano' },
  { foto: piano, alt: 'Aluna ao piano no quintal iluminado' },
]

// Largura de cada foto na tela, para o celular não baixar uma maior do que precisa.
// Lá vale 3/4 do tamanho real: em tela muito densa a diferença não se vê.
const tamanho = ({ width, height }: { width: number; height: number }) =>
  `(min-width: 1024px) ${Math.round((512 * width) / height)}px, ${Math.round((234 * width) / height)}px`

export function Fotos({ titulo }: { titulo: string }) {
  const faixa = useRef<HTMLDivElement>(null)
  const [tem, setTem] = useState({ antes: false, depois: false })

  // As setas só ficam ativas quando há foto daquele lado
  function medir() {
    const f = faixa.current
    if (f) setTem({ antes: f.scrollLeft > 8, depois: f.scrollLeft + f.clientWidth < f.scrollWidth - 8 })
  }

  useEffect(() => {
    medir()
    window.addEventListener('resize', medir)
    return () => window.removeEventListener('resize', medir)
  }, [])

  const andar = (lado: 1 | -1) => faixa.current?.scrollBy({ left: lado * faixa.current.clientWidth * 0.6, behavior: 'smooth' })

  const setas = [
    { nome: 'Fotos anteriores', lado: -1, ativa: tem.antes, Icone: ArrowLeft },
    { nome: 'Próximas fotos', lado: 1, ativa: tem.depois, Icone: ArrowRight },
  ] as const

  return (
    <>
      <div className="mx-auto flex max-w-[86rem] items-end justify-between gap-8 px-5 sm:px-8 lg:px-12">
        <h2 className="titulo max-w-[14ch]">{titulo}</h2>
        {(tem.antes || tem.depois) && (
          <div className="hidden gap-3 md:flex lg:mb-2">
            {setas.map(({ nome, lado, ativa, Icone }) => (
              <button
                key={nome}
                type="button"
                aria-label={nome}
                aria-disabled={!ativa}
                onClick={() => andar(lado)}
                className="flex size-13 items-center justify-center rounded-full border border-white/30 text-marfim transition-colors hover:border-ouro-claro hover:text-ouro-claro aria-disabled:cursor-default aria-disabled:border-white/15 aria-disabled:text-marfim/35"
              >
                <Icone className="size-5" aria-hidden />
              </button>
            ))}
          </div>
        )}
      </div>

      <div
        ref={faixa}
        role="region"
        aria-label="Fotos da escola"
        tabIndex={0}
        onScroll={medir}
        className="mt-9 snap-x snap-proximity scroll-px-5 overflow-x-auto overscroll-x-contain px-5 outline-offset-[-3px] [scrollbar-width:none] sm:scroll-px-8 sm:px-8 lg:mt-12 lg:scroll-px-[max(3rem,calc((100vw-80rem)/2))] lg:px-[max(3rem,calc((100vw-80rem)/2))] [&::-webkit-scrollbar]:hidden"
      >
        <ul className="flex w-max gap-2.5 lg:gap-3.5">
          {fotos.map(({ foto, alt }) => (
            <li key={foto.src} className="max-w-[84vw] snap-start overflow-hidden rounded-2xl lg:rounded-[1.25rem]">
              <Image
                src={foto}
                alt={alt}
                placeholder="blur"
                sizes={tamanho(foto)}
                className="h-[19.5rem] w-auto max-w-full object-cover sm:h-[24rem] lg:h-[clamp(24rem,54svh,32rem)]"
              />
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
