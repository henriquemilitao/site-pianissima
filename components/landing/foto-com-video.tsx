'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { useJanelaVideo, type Video } from './janela-video'

const moldura =
  'relative block aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-ebano lg:aspect-auto lg:h-full lg:min-h-[30rem] lg:rounded-[1.75rem]'

// Foto grande da página de cada instrumento. Se ele tem vídeo, o toque abre.
export function FotoComVideo({ foto, alt, foco = 50, video }: { foto: string; alt: string; foco?: number; video?: Video }) {
  const { abrir, janela } = useJanelaVideo()
  const imagem = (
    <Image
      src={foto}
      alt={alt}
      fill
      priority
      sizes="(min-width: 1024px) 800px, 120vw"
      style={{ objectPosition: `${foco}% 50%` }}
      className="object-cover"
    />
  )

  if (!video) return <div className={moldura}>{imagem}</div>

  return (
    <>
      <button type="button" onClick={() => abrir(video)} className={`group ${moldura}`}>
        {imagem}
        <span className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent to-50%" />
        <span className="absolute bottom-5 left-5 flex items-center gap-3.5 font-semibold text-marfim lg:bottom-7 lg:left-7">
          <span className="flex size-12 items-center justify-center rounded-full bg-ouro-claro text-ebano transition-transform group-hover:scale-105 lg:size-14">
            <Play className="ml-0.5 size-5 fill-current" aria-hidden />
          </span>
          Ver um vídeo da escola
        </span>
      </button>
      {janela}
    </>
  )
}
