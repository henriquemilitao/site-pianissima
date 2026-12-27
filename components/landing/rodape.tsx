import Link from 'next/link'
import { Nome, Simbolo } from '@/components/logo'
import { escola } from '@/lib/escola'
import { instrumentos, linkDoInstrumento } from '@/lib/instrumentos'
import { secoes } from './cabecalho'
import { LinkWhatsApp } from './link-whatsapp'

// Convite final e rodapé, no mesmo fundo escuro.
export function Rodape() {
  return (
    <footer id="rodape" className="bg-ebano text-marfim">
      <div className="mx-auto max-w-[86rem] px-5 sm:px-8 lg:px-12">
        <div className="py-20 lg:flex lg:items-end lg:justify-between lg:gap-16 lg:py-36">
          <h2 className="max-w-[12ch] font-serif lg:max-w-none text-[clamp(3rem,13.5vw,4.5rem)] leading-[1.02] tracking-[-0.025em] lg:text-[clamp(5rem,7.4vw,6.75rem)]">
            Vamos encontrar <br className="max-lg:hidden" />a sua <em className="text-ouro-claro">música?</em>
          </h2>
          <LinkWhatsApp tom="dourado" mensagem="Olá, gostaria de saber mais sobre as aulas da Pianíssima." className="mt-9 w-full sm:w-auto lg:mb-3 lg:mt-0">
            Chamar no WhatsApp
          </LinkWhatsApp>
        </div>

        <div className="grid grid-cols-2 gap-x-6 gap-y-9 border-t border-white/15 py-12 text-[15px] leading-relaxed text-marfim/80 lg:grid-cols-[1.4fr_1fr_1fr_1fr] lg:py-14">
          <div className="flex items-center gap-4 self-start text-marfim [--dourado-logo:#d7a95e] col-span-2 lg:col-span-1">
            <Simbolo className="h-16 w-auto" />
            <div>
              <Nome className="h-[17px] w-auto" />
              <p className="mt-2 text-ouro-claro">Aqui tem música</p>
            </div>
          </div>
          <address className="col-span-2 not-italic lg:col-span-1">
            {escola.rua}
            <br />
            {escola.bairro}
            <br />
            {escola.cidade}
            <br />
            {escola.cep}
            <br />
            <a href={`tel:+${escola.whatsapp}`} className="mt-2 inline-block rounded-sm hover:text-marfim hover:underline">
              {escola.telefone}
            </a>
          </address>
          <nav aria-label="Seções da página, no rodapé" className="flex flex-col items-start gap-1.5">
            {secoes.map(({ href, nome }) => (
              <a key={href} href={href} className="rounded-sm hover:text-marfim hover:underline">
                {nome}
              </a>
            ))}
            <a href={escola.app} className="rounded-sm hover:text-marfim hover:underline">
              Entrar no app
            </a>
          </nav>
          <nav aria-label="Aulas por instrumento, no rodapé" className="flex flex-col items-start gap-1.5">
            {instrumentos.map((instrumento) => (
              <Link key={instrumento.slug} href={linkDoInstrumento(instrumento)} className="rounded-sm hover:text-marfim hover:underline">
                Aulas de {instrumento.nome}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
