import { cn } from '@/lib/utils'

// Aparência dos botões da página. `ebano` em fundo claro e `dourado` em fundo escuro:
// é sempre o maior contraste da tela. `contorno` é o botão ao lado do principal.
const tons = {
  ebano: 'bg-ebano text-marfim hover:bg-ebano-claro [&_svg]:text-ouro-claro',
  dourado: 'bg-ouro-claro text-ebano hover:bg-[#e4bb74]',
  contorno: 'border border-ebano/30 text-ebano hover:border-ebano',
}

export type Tom = keyof typeof tons

export const botao = (tom: Tom, className?: string) =>
  cn(
    'inline-flex min-h-13 items-center justify-center gap-2.5 rounded-full px-7 py-3 text-base font-semibold transition-colors',
    tons[tom],
    className,
  )
