import { Nome, Simbolo } from '@/components/logo'
import { LinkWhatsApp } from './link-whatsapp'

export const secoes = [
  { href: '#instrumentos', nome: 'Instrumentos' },
  { href: '#aulas', nome: 'Aulas' },
  { href: '#recital', nome: 'Recital' },
  { href: '#contato', nome: 'Onde fica' },
  { href: '#duvidas', nome: 'Dúvidas' },
]

// Em telas grandes acompanha a rolagem; no celular quem faz esse papel é a BarraWhatsApp.
export function Cabecalho() {
  return (
    <header className="z-30 bg-marfim lg:sticky lg:top-0 lg:border-b lg:border-linha/70">
      <div className="mx-auto flex max-w-[86rem] items-center justify-between gap-6 px-5 py-3.5 sm:px-8 lg:px-12">
        <a href="#inicio" className="flex items-center gap-3 rounded-sm text-ebano" aria-label="Pianíssima, ir para o início">
          <Simbolo className="h-11 w-auto" />
          <Nome className="h-[15px] w-auto translate-y-px sm:h-4" />
        </a>
        <nav className="hidden items-center gap-7 text-[15px] text-texto lg:flex" aria-label="Seções da página">
          {secoes.map(({ href, nome }) => (
            <a key={href} href={href} className="rounded-sm underline-offset-[6px] hover:text-ebano hover:underline hover:decoration-ouro hover:decoration-2">
              {nome}
            </a>
          ))}
        </nav>
        <LinkWhatsApp mensagem="Olá, gostaria de saber mais sobre as aulas da Pianíssima." className="min-h-11 shrink-0 px-4 py-2 text-sm max-[350px]:hidden sm:px-5">
          <span className="sm:hidden">WhatsApp</span>
          <span className="hidden sm:inline">Falar no WhatsApp</span>
        </LinkWhatsApp>
      </div>
    </header>
  )
}
