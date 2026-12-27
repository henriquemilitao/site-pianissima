import { getImageProps } from 'next/image'
import { LinkWhatsApp } from './link-whatsapp'
import { Palco } from './palco/palco'

// Foto da turma: recorte largo no computador e mais fechado no celular.
// No computador ela tem duas alturas, para o teclado caber na tela sem cortar o rosto do aluno
// menor, que está na frente: ou só a fileira de trás, ou ele inteiro.
function FotoDaTurma() {
  const alt = 'Os alunos da Pianíssima reunidos no palco do recital, com os três professores sentados à frente'
  const comum = { alt, sizes: '(min-width: 1376px) 1280px, 100vw' }
  const { props: larga } = getImageProps({ ...comum, src: '/fotos/turma.jpg', width: 2600, height: 880 })
  const { props: celular } = getImageProps({ ...comum, src: '/fotos/turma-celular.jpg', width: 1500, height: 1001 })

  return (
    <picture>
      <source media="(min-width: 640px)" srcSet={larga.srcSet} sizes={larga.sizes} />
      <img
        {...celular}
        loading="eager"
        fetchPriority="high"
        className="aspect-[1500/1001] w-full object-cover sm:aspect-[2600/880] lg:aspect-auto lg:h-[12.5rem] lg:object-[50%_4%] lg:[@media(min-height:56rem)]:h-[clamp(16.5rem,calc(78svh-29.25rem),20rem)]"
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
          <h1 className="text-lg font-semibold leading-relaxed text-ebano md:text-base">Escola de música em Campo Grande</h1>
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
