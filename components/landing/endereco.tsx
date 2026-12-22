import Image from 'next/image'
import { MapPin } from 'lucide-react'
import { escola } from '@/lib/escola'
import { LinkWhatsApp } from './link-whatsapp'

const mapaIncorporado =
  'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3736.4300440874017!2d-54.666709688575125!3d-20.52957818091848!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9486e573ae43db47%3A0xff1d4affd1f23995!2sPian%C3%ADssima%20Aqui%20Tem%20M%C3%BAsica!5e0!3m2!1spt-BR!2sbr!4v1789908566774!5m2!1spt-BR!2sbr'

export function Endereco() {
  return (
    <section id="contato" className="mx-auto max-w-[86rem] scroll-mt-16 px-4 py-20 sm:px-8 lg:px-12 lg:py-36">
      <div className="grid gap-9 px-1 lg:grid-cols-2 lg:items-end lg:gap-20 lg:px-0">
        <h2 className="titulo max-w-[15ch]">Venha conhecer a escola.</h2>
        <div>
          <address className="text-lg not-italic leading-relaxed text-texto">
            <strong className="font-semibold text-ebano">{escola.rua}</strong>
            <br />
            {escola.bairro}
            <br />
            {escola.cidade}, {escola.cep}
          </address>
          <p className="mt-3 text-lg text-texto">De segunda a sábado, com horário marcado.</p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <LinkWhatsApp mensagem="Olá, gostaria de marcar uma visita para conhecer a escola.">Marcar uma visita</LinkWhatsApp>
            <a
              href={escola.mapa}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full border border-[#c3b7a6] px-7 py-3 font-semibold text-ebano transition-colors hover:border-ebano"
            >
              <MapPin className="size-5 text-ouro" aria-hidden /> Traçar rota
            </a>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-1.5 overflow-hidden rounded-[1.5rem] md:grid-cols-[1.25fr_1fr] lg:mt-14 lg:rounded-[1.75rem]">
        <Image
          src="/fotos/quintal.jpg"
          alt="Noite de apresentação no quintal da escola: uma aluna ao piano e os colegas assistindo"
          width={1280}
          height={931}
          sizes="(min-width: 1376px) 710px, (min-width: 768px) 55vw, 100vw"
          className="aspect-[4/3] size-full object-cover md:aspect-auto md:h-[30rem]"
        />
        <iframe
          src={mapaIncorporado}
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          className="h-72 w-full border-0 bg-areia md:h-full"
          title="Mapa: Pianíssima Aqui Tem Música"
        />
      </div>
    </section>
  )
}
