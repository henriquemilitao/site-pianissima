import Image from 'next/image'
import { CalendarClock, NotebookPen, Receipt } from 'lucide-react'
import { escola } from '@/lib/escola'

const itens = [
  { icone: CalendarClock, nome: 'Próxima aula', texto: 'Dia, horário e professor, sempre à mão.' },
  { icone: NotebookPen, nome: 'Anotações do professor', texto: 'O que foi visto na aula e o que praticar em casa.' },
  { icone: Receipt, nome: 'Mensalidade por Pix', texto: 'Pague pelo app, com aviso antes do vencimento.' },
]

// Celular com um print de verdade da tela inicial do aluno (dados fictícios).
function Celular() {
  return (
    <div className="mx-auto w-[18rem] rounded-[2.6rem] bg-ebano p-2.5 shadow-[0_24px_60px_-12px_rgb(80_55_25/0.35)] sm:w-[19rem] lg:w-[22rem]">
      <div className="relative overflow-hidden rounded-[2.1rem] bg-[#f5f0ea]">
        <span className="absolute left-1/2 top-2.5 h-[1.35rem] w-20 -translate-x-1/2 rounded-full bg-ebano" />
        <Image
          src="/fotos/app-inicio.png"
          alt="Tela inicial do app da Pianíssima: próxima aula, anotação do professor na última aula e situação dos pagamentos"
          width={975}
          height={1850}
          sizes="(min-width: 1024px) 332px, 300px"
          className="h-auto w-full"
        />
      </div>
    </div>
  )
}

export function AppDaEscola() {
  return (
    <section id="app" className="bg-areia">
      <div className="mx-auto grid max-w-[86rem] gap-12 px-5 py-20 sm:px-8 md:grid-cols-2 md:items-center md:gap-8 lg:gap-20 lg:px-12 lg:py-28">
        <div>
          <h2 className="titulo max-w-[12ch]">A escola também cabe no celular.</h2>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-texto">
            O aluno, ou o responsável, acompanha tudo pelo app da Pianíssima.
          </p>
          <ul className="mt-9 space-y-6">
            {itens.map(({ icone: Icone, nome, texto }) => (
              <li key={nome} className="flex gap-4">
                <Icone className="mt-0.5 size-6 shrink-0 text-ouro" strokeWidth={1.75} aria-hidden />
                <div>
                  <h3 className="text-lg font-semibold leading-snug text-ebano">{nome}</h3>
                  <p className="mt-0.5 leading-relaxed text-texto">{texto}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-9 text-texto">
            Disponível para Android, na{' '}
            <a href={escola.app} target="_blank" rel="noreferrer" className="rounded-sm font-semibold text-ebano underline decoration-ouro decoration-2 underline-offset-4 hover:text-ouro-texto">
              Google Play
            </a>
            .
          </p>
        </div>
        <Celular />
      </div>
    </section>
  )
}
