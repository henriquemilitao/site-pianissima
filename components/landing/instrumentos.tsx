'use client'

// Um painel por instrumento: a foto abre o vídeo da escola numa janela, com o botão
// do WhatsApp já falando daquele instrumento. O vídeo só carrega depois do toque.
//
// Para trocar um vídeo: ponha em public/videos o .mp4 (H.264, uns 5 MB) e um .jpg com o mesmo
// nome, que é a imagem mostrada enquanto ele carrega, e acerte a `proporcao`.

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Play, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LinkWhatsApp } from './link-whatsapp'

type Instrumento = {
  nome: string
  titulo?: React.ReactNode // o nome no painel, quando precisa quebrar a linha num lugar certo
  aulas: string // completa "gostaria de saber mais sobre as aulas de..."
  botao: string
  texto: string
  foto: string
  alt: string
  foco: string // parte da foto que não pode ser cortada: no computador o painel é em pé
  video: string // em public/videos, sem a extensão
  proporcao: string // largura/altura do vídeo
}

const instrumentos: Instrumento[] = [
  {
    nome: 'Piano e teclado',
    aulas: 'piano e teclado',
    botao: 'Quero aula de piano',
    texto: 'Técnica, repertório e expressão.',
    foto: '/fotos/piano.jpg',
    alt: 'Aluno ao piano, com violão e bateria ao fundo',
    foco: 'object-[40%_60%]',
    video: 'piano',
    proporcao: '9/16',
  },
  {
    nome: 'Violão, guitarra e baixo',
    titulo: (
      <>
        Violão, guitarra <br />e baixo
      </>
    ),
    aulas: 'violão, guitarra e baixo',
    botao: 'Quero uma dessas aulas',
    texto: 'Acompanhamento e repertório.',
    foto: '/fotos/violao.jpg',
    alt: 'Aluna sorrindo, cantando e tocando violão',
    foco: 'object-[47%_33%]',
    video: 'violao',
    proporcao: '9/16',
  },
  {
    nome: 'Bateria',
    aulas: 'bateria',
    botao: 'Quero aula de bateria',
    texto: 'Ritmo, coordenação e energia.',
    foto: '/fotos/bateria.jpg',
    alt: 'Aluno na bateria, olhando para a câmera',
    foco: 'object-[50%_68%]',
    video: 'bateria',
    proporcao: '4/5',
  },
]

// No iPhone, vídeo com som só começa sozinho se o play sair do próprio toque. Se ainda assim
// for barrado, ficam a imagem e o botão de play do aparelho.
const tocar = (video: HTMLVideoElement | null) => void video?.play().catch(() => {})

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
          Toque em uma foto para ver um vídeo da escola.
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
                sizes="(min-width: 768px) 870px, 100vw"
                className={cn('object-cover', instrumento.foco)}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent to-75% md:from-black/85 md:via-black/10 md:to-100%" />
              <span className="relative flex size-12 shrink-0 items-center justify-center rounded-full bg-ouro-claro text-ebano transition-transform group-hover:scale-105 max-md:order-last md:mt-auto lg:size-14">
                <Play className="ml-0.5 size-5 fill-current" aria-hidden />
                <span className="sr-only">Ver vídeo:</span>
              </span>
              <span className="relative block">
                {/* Do tablet para cima todos reservam duas linhas: os botões de play ficam alinhados */}
                <span className="block font-serif text-[1.7rem] font-medium leading-tight md:flex md:min-h-[2lh] md:items-end md:text-[1.45rem] lg:whitespace-nowrap lg:text-[1.9rem] xl:text-[2.1rem]">
                  <span>{instrumento.titulo ?? instrumento.nome}</span>
                </span>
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
          <div
            style={{ '--proporcao': aberto.proporcao } as React.CSSProperties}
            className="flex w-[min(88vw,calc((100svh-10rem)*var(--proporcao)),25rem)] flex-col gap-3"
          >
            <div className="flex items-center justify-between text-marfim">
              <p className="font-serif text-2xl">{aberto.nome}</p>
              <button type="button" onClick={() => janela.current?.close()} className="-mr-2 flex size-11 items-center justify-center rounded-full hover:bg-white/10" aria-label="Fechar vídeo">
                <X className="size-6" aria-hidden />
              </button>
            </div>
            <video
              ref={tocar}
              className="aspect-(--proporcao) w-full rounded-2xl bg-black"
              src={`/videos/${aberto.video}.mp4`}
              poster={`/videos/${aberto.video}.jpg`}
              aria-label={`Vídeo de ${aberto.nome}`}
              controls
              playsInline
            />
            <LinkWhatsApp tom="dourado" mensagem={`Olá, gostaria de saber mais sobre as aulas de ${aberto.aulas}.`}>
              {aberto.botao}
            </LinkWhatsApp>
          </div>
        )}
      </dialog>
    </section>
  )
}
