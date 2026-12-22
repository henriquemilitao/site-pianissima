'use client'

// Um painel por instrumento: a foto abre o vídeo da escola numa janela, com o botão
// do WhatsApp já falando daquele instrumento. O YouTube só carrega depois do toque.

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Play, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LinkWhatsApp } from './link-whatsapp'

const instrumentos = [
  {
    nome: 'Piano e teclado',
    aula: 'piano',
    texto: 'Técnica, repertório e expressão.',
    foto: '/fotos/piano.jpg',
    alt: 'Aluna ao piano no quintal da escola',
    foco: 'object-[50%_20%]',
    video: '354XJYQl120',
  },
  {
    nome: 'Violão e guitarra',
    aula: 'violão',
    texto: 'Acompanhamento e repertório.',
    foto: '/fotos/violao.jpg',
    alt: 'Dois músicos tocando violão no quintal da escola',
    foco: 'object-[50%_24%]',
    video: 'IFZbssUG1hQ',
  },
  {
    nome: 'Bateria',
    aula: 'bateria',
    texto: 'Ritmo, coordenação e energia.',
    foto: '/fotos/bateria.jpg',
    alt: 'Aluno na bateria, cercado pelos colegas',
    foco: 'object-[50%_30%]',
    video: 'CEcHWjwa_7I',
  },
]

type Instrumento = (typeof instrumentos)[number]

export function Instrumentos() {
  const janela = useRef<HTMLDialogElement>(null)
  const [aberto, setAberto] = useState<Instrumento | null>(null)

  function abrir(instrumento: Instrumento) {
    setAberto(instrumento)
    janela.current?.showModal()
  }

  return (
    <section id="instrumentos" className="mx-auto max-w-[86rem] scroll-mt-16 px-4 pt-20 sm:px-8 lg:px-12 lg:pt-36">
      <div className="px-1 lg:flex lg:items-end lg:justify-between lg:gap-12 lg:px-0">
        <h2 className="titulo">Escolha o seu som.</h2>
        <p className="mt-4 max-w-sm text-lg leading-relaxed text-texto lg:mb-1.5 lg:mt-0">
          Toque em um instrumento para ver um vídeo da escola.
        </p>
      </div>

      <ul className="mt-9 flex flex-col gap-1.5 overflow-hidden rounded-[1.5rem] md:h-[31rem] md:flex-row lg:mt-12 lg:h-[36rem] lg:rounded-[1.75rem]">
        {instrumentos.map((instrumento) => (
          <li
            key={instrumento.nome}
            className="h-60 min-w-0 transition-[flex-grow] duration-500 ease-out sm:h-72 md:h-auto md:flex-1 md:hover:grow-[1.35] md:focus-within:grow-[1.35]"
          >
            <button
              type="button"
              onClick={() => abrir(instrumento)}
              className="group relative flex size-full items-end justify-between gap-3 overflow-hidden bg-ebano p-5 text-left text-marfim focus-visible:outline-offset-[-6px] md:flex-col md:items-start md:p-6 lg:p-8"
            >
              <Image
                src={instrumento.foto}
                alt={instrumento.alt}
                fill
                sizes="(min-width: 1376px) 560px, (min-width: 768px) 45vw, 100vw"
                className={cn('object-cover', instrumento.foco, 'md:object-center')}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent to-75% md:from-black/85 md:via-black/10 md:to-100%" />
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-ouro-claro text-ebano transition-transform group-hover:scale-105 max-md:order-last md:mt-auto lg:size-14">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                <span className="sr-only">Ver vídeo:</span>
              </span>
              <span className="relative block">
                <span className="block font-serif text-[1.7rem] font-medium leading-tight lg:whitespace-nowrap lg:text-[2.1rem]">{instrumento.nome}</span>
                <span className="mt-1 block text-[15px] leading-snug text-marfim/85 lg:whitespace-nowrap">{instrumento.texto}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={janela}
        aria-label={aberto ? `Vídeo de ${aberto.nome}` : undefined}
        // Fechar (botão, Esc ou toque fora) tira o vídeo da página, e o som para junto
        onClose={() => setAberto(null)}
        onClick={(e) => e.target === e.currentTarget && janela.current?.close()}
        className="m-auto max-h-none max-w-none overflow-visible bg-transparent p-0 backdrop:bg-black/80"
      >
        {aberto && (
          <div className="flex w-[min(88vw,calc((100svh-10rem)*9/16),25rem)] flex-col gap-3">
            <div className="flex items-center justify-between text-marfim">
              <p className="font-serif text-2xl">{aberto.nome}</p>
              <button type="button" onClick={() => janela.current?.close()} className="-mr-2 flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label="Fechar vídeo">
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <iframe
              className="aspect-[9/16] w-full rounded-2xl border-0 bg-black"
              src={`https://www.youtube-nocookie.com/embed/${aberto.video}?autoplay=1&rel=0&playsinline=1`}
              title={`Vídeo de ${aberto.nome}`}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
            />
            <LinkWhatsApp tom="dourado" mensagem={`Olá, gostaria de saber mais sobre as aulas de ${aberto.aula}.`}>
              Quero aula de {aberto.aula}
            </LinkWhatsApp>
          </div>
        )}
      </dialog>
    </section>
  )
}
