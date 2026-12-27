import { Star } from 'lucide-react'
import { escola } from '@/lib/escola'

// Frases de avaliações públicas da escola no Google, copiadas como foram escritas.
// Ao trocar, copie de lá do mesmo jeito: nada de frase inventada.
const destaque = 'Queria ter mais estrelas para dar... 5 é pouco...'
const outras = [
  'Escola excelente, professores de alto nível!',
  'Profissional competente e que educa através da música! A melhor opção de Campo Grande!',
]

export function Avaliacoes() {
  return (
    <section id="avaliacoes" className="mx-auto max-w-[86rem] scroll-mt-16 px-5 pt-20 sm:px-8 lg:px-12 lg:pt-36">
      <h2 className="sr-only">O que dizem da escola</h2>
      <div className="flex gap-1.5 text-ouro" role="img" aria-label={`Nota ${escola.google.nota} no Google`}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Star key={n} className="size-6 fill-current lg:size-7" aria-hidden />
        ))}
      </div>
      <blockquote className="titulo mt-6 max-w-[20ch] lining-nums">“{destaque}”</blockquote>

      <div className="mt-10 grid gap-x-14 border-t border-linha pt-7 md:grid-cols-2 lg:mt-14 lg:grid-cols-[1fr_1.35fr_auto] lg:items-start lg:pt-9">
        {outras.map((frase) => (
          <blockquote key={frase} className="mb-6 max-w-[34rem] text-lg leading-relaxed text-texto">
            “{frase}”
          </blockquote>
        ))}
        <p className="text-texto md:max-lg:col-span-2 lg:text-right">
          Nota {escola.google.nota} no Google
          <br />
          <a
            href={escola.google.avaliacoes}
            target="_blank"
            rel="noreferrer"
            className="rounded-sm font-semibold text-ebano underline decoration-ouro decoration-2 underline-offset-4 hover:text-ouro-texto"
          >
            Ler as avaliações
          </a>
        </p>
      </div>
    </section>
  )
}
