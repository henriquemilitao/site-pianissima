import { Plus } from 'lucide-react'
import { totalEad } from '@/app/confra2026/programa'
import { anoLetivo, aulasJaComecaram, linkWhatsApp } from '@/lib/escola'

export function Duvidas() {
  const duvidas = [
    ...(aulasJaComecaram()
      ? []
      : [
          {
            pergunta: `Quando começam as aulas de ${anoLetivo.ano}?`,
            resposta: `Em ${anoLetivo.inicioPorExtenso}. As matrículas já estão abertas.`,
          },
        ]),
    {
      pergunta: 'Preciso saber alguma coisa antes de começar?',
      resposta: 'Não. As aulas servem para quem nunca encostou em um instrumento e para quem tocou há anos e quer voltar.',
    },
    {
      pergunta: 'Tem idade mínima?',
      resposta: 'Ensinamos em qualquer idade. Se for para uma criança, conte a idade dela no WhatsApp para combinarmos a melhor forma de começar.',
    },
    {
      pergunta: 'As aulas são em grupo?',
      resposta: 'Não, são individuais: uma hora por semana, sempre no mesmo dia e horário.',
    },
    {
      pergunta: 'Dá para fazer aula online?',
      resposta: `Dá, com o mesmo acompanhamento. O valor é outro: pergunte no WhatsApp. Quem estuda a distância também participa do recital: em 2026 foram ${totalEad} apresentações em vídeo.`,
    },
    {
      pergunta: 'E se eu precisar faltar?',
      resposta: 'Avisando até o dia anterior, você repõe a aula. Se quem faltar for o professor, a aula é sempre reposta.',
    },
    {
      pergunta: 'Quanto custa?',
      resposta: 'É uma mensalidade, com uma aula por semana. A aula online tem um valor diferente da aula na escola. Chame no WhatsApp que passamos os valores e os horários livres.',
    },
  ]

  return (
    <section id="duvidas" className="scroll-mt-16 border-t border-linha">
      <div className="mx-auto grid max-w-[86rem] gap-9 px-5 py-20 sm:px-8 lg:grid-cols-2 lg:gap-20 lg:px-12 lg:py-32">
        <div>
          <h2 className="titulo">Dúvidas de quem está chegando</h2>
          <p className="mt-5 text-lg text-texto">
            Não achou a sua dúvida aqui?{' '}
            <a
              href={linkWhatsApp('Olá, tenho uma dúvida sobre as aulas da Pianíssima.')}
              target="_blank"
              rel="noreferrer"
              className="rounded-sm font-semibold text-ebano underline decoration-ouro decoration-2 underline-offset-4 hover:text-ouro-texto"
            >
              Pergunte no WhatsApp
            </a>
            .
          </p>
        </div>
        <div className="divide-y divide-linha border-y border-linha">
          {duvidas.map(({ pergunta, resposta }) => (
            // Mesmo `name`: abrir uma fecha a outra, sem JavaScript
            <details key={pergunta} name="duvidas" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold leading-snug text-ebano hover:text-ouro-texto [&::-webkit-details-marker]:hidden">
                {pergunta}
                <Plus className="size-5 shrink-0 text-ouro transition-transform duration-200 group-open:rotate-45" aria-hidden />
              </summary>
              <p className="max-w-prose pb-6 pr-9 leading-relaxed text-texto">{resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
