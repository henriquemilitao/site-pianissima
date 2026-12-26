import { MessageCircle } from 'lucide-react'
import { linkWhatsApp } from '@/lib/escola'
import { botao, type Tom } from './botao'

type Props = {
  mensagem: string
  children: React.ReactNode
  tom?: Tom
  className?: string
}

// Botão que abre o WhatsApp já com a mensagem escrita.
export function LinkWhatsApp({ mensagem, children, tom = 'ebano', className }: Props) {
  return (
    <a href={linkWhatsApp(mensagem)} target="_blank" rel="noreferrer" className={botao(tom, className)}>
      <MessageCircle className="size-5 shrink-0" aria-hidden />
      {children}
    </a>
  )
}
