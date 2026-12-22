import { MessageCircle } from 'lucide-react'
import { linkWhatsApp } from '@/lib/escola'
import { cn } from '@/lib/utils'

// Botão que abre o WhatsApp já com a mensagem escrita.
// `ebano` em fundo claro, `dourado` em fundo escuro: é sempre o maior contraste da tela.
const tons = {
  ebano: 'bg-ebano text-marfim hover:bg-ebano-claro [&_svg]:text-ouro-claro',
  dourado: 'bg-ouro-claro text-ebano hover:bg-[#e4bb74]',
}

type Props = {
  mensagem: string
  children: React.ReactNode
  tom?: keyof typeof tons
  className?: string
}

export function LinkWhatsApp({ mensagem, children, tom = 'ebano', className }: Props) {
  return (
    <a
      href={linkWhatsApp(mensagem)}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-base font-semibold transition-colors',
        tons[tom],
        className,
      )}
    >
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      {children}
    </a>
  )
}
