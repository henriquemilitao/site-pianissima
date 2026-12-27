'use client'

// A janela que mostra um vídeo da escola, com o botão do WhatsApp já falando daquele
// instrumento. O vídeo só carrega depois do toque.

import { useRef, useState } from 'react'
import { X } from 'lucide-react'
import { LinkWhatsApp } from './link-whatsapp'

export type Video = {
  nome: string
  aulas: string // completa "gostaria de saber mais sobre as aulas de..."
  botao: string
  youtube: string
  arquivo?: string // vídeo próprio (.mp4), no lugar do YouTube
}

export function useJanelaVideo() {
  const janela = useRef<HTMLDialogElement>(null)
  const [aberto, setAberto] = useState<Video | null>(null)

  function abrir(video: Video) {
    setAberto(video)
    janela.current?.showModal()
  }

  return {
    abrir,
    janela: (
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
            {aberto.arquivo ? (
              <video
                className="aspect-[9/16] w-full rounded-2xl bg-black"
                src={aberto.arquivo}
                aria-label={`Vídeo de ${aberto.nome}`}
                controls
                autoPlay
                playsInline
              />
            ) : (
              <iframe
                className="aspect-[9/16] w-full rounded-2xl border-0 bg-black"
                src={`https://www.youtube-nocookie.com/embed/${aberto.youtube}?autoplay=1&rel=0&playsinline=1`}
                title={`Vídeo de ${aberto.nome}`}
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            )}
            <LinkWhatsApp tom="dourado" mensagem={`Olá, gostaria de saber mais sobre as aulas de ${aberto.aulas}.`}>
              {aberto.botao}
            </LinkWhatsApp>
          </div>
        )}
      </dialog>
    ),
  }
}
