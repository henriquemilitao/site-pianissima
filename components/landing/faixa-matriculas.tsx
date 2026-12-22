import { ArrowRight } from 'lucide-react'
import { anoLetivo, aulasJaComecaram, linkWhatsApp } from '@/lib/escola'

// Faixa do topo. Some sozinha no dia em que as aulas começam.
export function FaixaMatriculas() {
  if (aulasJaComecaram()) return null

  return (
    <aside aria-label="Aviso de matrículas" className="bg-ebano">
      <a
        href={linkWhatsApp(`Olá, gostaria de fazer a matrícula para ${anoLetivo.ano}.`)}
        target="_blank"
        rel="noreferrer"
        className="group flex items-center justify-center gap-2 px-4 py-2.5 text-center text-[13px] leading-snug text-marfim focus-visible:-outline-offset-4 sm:text-sm"
      >
        <span>
          <strong className="font-semibold text-ouro-claro">Matrículas {anoLetivo.ano} abertas.</strong> Início em{' '}
          {anoLetivo.inicioPorExtenso}.
        </span>
        <ArrowRight
          className="hidden size-4 shrink-0 text-ouro-claro transition-transform group-hover:translate-x-0.5 sm:block"
          aria-hidden
        />
      </a>
    </aside>
  )
}
