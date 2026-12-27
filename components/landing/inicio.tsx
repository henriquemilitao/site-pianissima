import { getImageProps } from 'next/image'
import { LinkWhatsApp } from './link-whatsapp'
import { Palco } from './palco/palco'

// Foto da turma: recorte largo no computador e mais fechado no celular.
function FotoDaTurma() {
  const alt = 'Alunos da Pianíssima com bateria, violões e piano no quintal da escola, à noite'
  const comum = { alt, sizes: '(min-width: 1376px) 1280px, 100vw' }
  const { props: larga } = getImageProps({ ...comum, src: '/fotos/banda.jpg', width: 2600, height: 1063 })
  const { props: celular } = getImageProps({ ...comum, src: '/fotos/banda-celular.jpg', width: 1400, height: 1024 })

  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={larga.srcSet} sizes={larga.sizes} />
      <img
        {...celular}
        loading="eager"
        fetchPriority="high"
        className="aspect-[1400/1024] w-full object-cover sm:aspect-[2.45] lg:aspect-auto lg:h-[clamp(12.5rem,calc(78svh-29.25rem),20rem)] lg:object-[50%_20%]"
      />
    </picture>
  )
}

export function Inicio() {
  return (
    <section id="inicio" className="mx-auto max-w-[86rem] px-4 pt-7 sm:px-8 sm:pt-10 lg:px-12 lg:pt-4">
      <div className="px-1 md:grid md:grid-cols-[minmax(0,1fr)_17.5rem] md:items-end md:gap-8 lg:grid-cols-[auto_minmax(0,21rem)] lg:justify-between lg:px-0">
        <p className="font-serif text-[clamp(4rem,20.5vw,7rem)] leading-[0.93] tracking-[-0.03em] text-ebano md:text-[12.6vw] lg:whitespace-nowrap lg:text-[clamp(5.4rem,calc(9.9vw-0.8rem),8.25rem)] lg:leading-none">
          Aqui tem <em className="text-ouro-titulo">música.</em>
        </p>
        <div className="mt-6 md:mb-3 md:mt-0">
          {/* O título para o Google é este: diz o que é e onde fica */}
          <h1 className="text-lg font-semibold leading-relaxed text-ebano lg:text-base">Escola de música em Campo Grande</h1>
          <p className="max-w-md text-lg leading-relaxed text-texto lg:text-base">
            Aulas individuais de piano, teclado, violão, guitarra, baixo e bateria, para crianças e adultos.
          </p>
          <LinkWhatsApp mensagem="Olá, gostaria de saber mais sobre as aulas da Pianíssima." className="mt-6 w-full sm:w-auto lg:mt-4">
            Agendar uma conversa
          </LinkWhatsApp>
        </div>
      </div>

      {/* A foto da turma em cima e, embaixo, os instrumentos para tocar */}
      <div className="mt-8 overflow-hidden rounded-[1.5rem] bg-ebano lg:mt-6 lg:rounded-[1.75rem]">
        <FotoDaTurma />
        <Palco />
      </div>
    </section>
  )
}
