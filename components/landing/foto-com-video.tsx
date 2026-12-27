'use client'

import Image from 'next/image'
import { Play } from 'lucide-react'
import { useJanelaVideo, type Video } from './janela-video'

// Foto grande da página de cada instrumento: o toque abre o vídeo da escola
export function FotoComVideo({ foto, alt, video }: { foto: string; alt: string; video: Video }) {
  const { abrir, janela } = useJanelaVideo()

  return (
    <>
      <button
        type="button"
        onClick={() => abrir(video)}
        className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[1.5rem] bg-ebano lg:aspect-auto lg:h-full lg:min-h-[30rem] lg:rounded-[1.75rem]"
      >
        <Image src={foto} alt={alt} fill priority sizes="(min-width: 1376px) 620px, (min-width: 1024px) 46vw, 100vw" className="object-cover" />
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
