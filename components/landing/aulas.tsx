import { anoLetivo, aulasJaComecaram } from '@/lib/escola'
import { ComoEAAula } from './como-e-a-aula'
import { LinkWhatsApp } from './link-whatsapp'

export function Aulas() {
  const passos = [
    { nome: 'Chame no WhatsApp', texto: 'Conte qual instrumento, a idade do aluno e os horários que funcionam.' },
    { nome: 'Combine o dia', texto: 'Acertamos um horário fixo na semana, na escola ou online.' },
    {
      nome: 'Comece a tocar',
      texto: aulasJaComecaram()
        ? 'Sua aula fica marcada toda semana, no mesmo horário.'
        : `As aulas de ${anoLetivo.ano} começam em ${anoLetivo.inicioPorExtenso}.`,
    },
  ]

  return (
    <section id="aulas" className="mx-auto max-w-[86rem] scroll-mt-16 px-5 py-20 sm:px-8 lg:px-12 lg:py-36">
      <div className="grid gap-10 lg:grid-cols-2 lg:gap-20">
        <h2 className="titulo max-w-[11ch]">Uma hora por semana, só você e o professor.</h2>
        <ComoEAAula className="lg:self-end" />
      </div>

      <div className="mt-14 rounded-[1.5rem] bg-areia px-6 py-9 sm:p-10 lg:mt-24 lg:rounded-[1.75rem] lg:p-14">
        <h3 className="font-serif text-3xl font-medium text-ebano lg:text-[2.5rem]">Como começar</h3>
        <ol className="mt-7 grid gap-7 md:grid-cols-3 md:gap-8 lg:mt-10 lg:gap-14">
          {passos.map(({ nome, texto }, i) => (
            <li key={nome} className="grid grid-cols-[2.75rem_1fr] md:block">
              <span className="font-serif text-[2.6rem] leading-none text-ouro-titulo lining-nums lg:text-6xl" aria-hidden>
                {i + 1}
              </span>
              <div className="md:mt-4">
                <h4 className="text-lg font-semibold text-ebano">{nome}</h4>
                <p className="mt-1 leading-relaxed text-texto">{texto}</p>
              </div>
            </li>
          ))}
        </ol>
        <LinkWhatsApp mensagem="Olá, gostaria de saber os valores e os horários das aulas." className="mt-9 w-full sm:w-auto lg:mt-12">
          Consultar valores
        </LinkWhatsApp>
      </div>
    </section>
  )
}
