// Uma página por instrumento. Os textos ficam em lib/instrumentos.ts.

import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { BarraWhatsApp } from '@/components/landing/barra-whatsapp'
import { Cabecalho } from '@/components/landing/cabecalho'
import { ComoEAAula } from '@/components/landing/como-e-a-aula'
import { DadosParaOGoogle } from '@/components/landing/dados-para-o-google'
import { FotoComVideo } from '@/components/landing/foto-com-video'
import { Fotos } from '@/components/landing/fotos'
import { galeriaPorInstrumento } from '@/components/landing/galeria'
import { LinkWhatsApp } from '@/components/landing/link-whatsapp'
import { Perguntas } from '@/components/landing/perguntas'
import { Rodape } from '@/components/landing/rodape'
import { instrumentos, linkDoInstrumento } from '@/lib/instrumentos'

type Props = { params: Promise<{ instrumento: string }> }

export const dynamicParams = false
export const generateStaticParams = () => instrumentos.map(({ slug }) => ({ instrumento: slug }))

const buscar = async (params: Props['params']) => {
  const { instrumento: slug } = await params
  return instrumentos.find((i) => i.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const instrumento = await buscar(params)
  const title = `Aulas de ${instrumento.nome} em Campo Grande - MS | Pianíssima`
  const description = instrumento.descricao
  return {
    title,
    description,
    alternates: { canonical: linkDoInstrumento(instrumento) },
    openGraph: { title, description, siteName: 'Pianíssima', locale: 'pt_BR', type: 'website', images: ['/og.jpg'] },
  }
}

export default async function PaginaDoInstrumento({ params }: Props) {
  const instrumento = await buscar(params)
  const { slug, nome, no, abertura, foto, alt, foco, video, musicas, duvidas } = instrumento
  const mensagem = `Olá, gostaria de saber mais sobre as aulas de ${nome}.`

  return (
    <div className="min-h-screen bg-marfim text-ebano">
      <DadosParaOGoogle />
      <Cabecalho />
      <main>
        <section id="inicio" className="mx-auto grid max-w-[86rem] gap-10 px-4 pb-20 pt-9 sm:px-8 lg:grid-cols-[1fr_minmax(0,38rem)] lg:gap-16 lg:px-12 lg:pb-32 lg:pt-14">
          <div className="px-1 lg:self-center lg:px-0">
            <h1 className="titulo max-w-[12ch]">Aulas de {nome} em Campo Grande</h1>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-texto lg:text-xl lg:leading-relaxed">{abertura}</p>
            <LinkWhatsApp mensagem={mensagem} className="mt-8 w-full sm:w-auto">
              Quero aula de {nome}
            </LinkWhatsApp>
          </div>
          <FotoComVideo
            foto={foto}
            alt={alt}
            foco={foco}
            video={video && { nome: `Aulas de ${nome}`, aulas: nome, botao: `Quero aula de ${nome}`, ...video }}
          />
        </section>

        <section className="bg-ebano py-20 text-marfim lg:py-28">
          <Fotos titulo="Quem estuda aqui sobe no palco." fotos={galeriaPorInstrumento[slug]} />
          <div className="mx-auto mt-16 grid max-w-[86rem] gap-8 px-5 sm:px-8 lg:mt-24 lg:grid-cols-2 lg:gap-20 lg:px-12">
            <h3 className="max-w-[16ch] font-serif text-[2.1rem] font-medium leading-tight lg:text-[2.75rem]">{musicas.titulo}</h3>
            <ul className="border-b border-white/15">
              {musicas.lista.map(({ titulo, artista }) => (
                <li key={titulo} className="flex items-baseline justify-between gap-6 border-t border-white/15 py-3.5">
                  <span className="font-serif text-xl leading-snug">{titulo}</span>
                  <span className="shrink-0 text-[15px] text-marfim/70 max-sm:max-w-[42%] max-sm:text-right">{artista}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid max-w-[86rem] gap-10 px-4 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:pt-32">
          <Image
            src="/fotos/professores.jpg"
            alt="Os três professores da Pianíssima abraçados, com a camiseta da escola"
            width={1800}
            height={1200}
            sizes="(min-width: 1024px) 720px, 100vw"
            className="aspect-[3/2] w-full rounded-[1.5rem] object-cover lg:aspect-[5/4] lg:self-center lg:rounded-[1.75rem]"
          />
          <div className="px-1 lg:px-0">
            <h2 className="titulo max-w-[11ch]">Uma hora por semana, só você e o professor.</h2>
            <ComoEAAula className="mt-9 lg:mt-12" />
          </div>
        </section>

        <section className="mx-auto grid max-w-[86rem] gap-9 px-5 pt-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:pt-32">
          <h2 className="titulo max-w-[12ch]">Antes de começar {no} {nome}</h2>
          <Perguntas perguntas={duvidas} />
        </section>

        <nav aria-label="Outros instrumentos" className="mx-auto max-w-[86rem] px-5 py-20 sm:px-8 lg:px-12 lg:py-32">
          <h2 className="text-lg text-texto">Também ensinamos</h2>
          <ul className="mt-4 flex flex-wrap gap-x-7 gap-y-2 lg:gap-x-10">
            {instrumentos
              .filter((outro) => outro !== instrumento)
              .map((outro) => (
                <li key={outro.slug}>
                  <Link
                    href={linkDoInstrumento(outro)}
                    className="rounded-sm font-serif text-[1.9rem] capitalize leading-tight underline decoration-ouro decoration-1 underline-offset-[7px] hover:text-ouro-texto hover:decoration-2 lg:text-4xl"
                  >
                    {outro.nome}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>
      </main>
      <Rodape />
      <BarraWhatsApp />
    </div>
  )
}
