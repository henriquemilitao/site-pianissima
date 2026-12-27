import { Plus } from 'lucide-react'

// Lista de perguntas que abrem e fecham. Mesmo `name`: abrir uma fecha a outra, sem JavaScript
export function Perguntas({ perguntas }: { perguntas: { pergunta: string; resposta: string }[] }) {
  return (
    <div className="divide-y divide-linha border-y border-linha">
      {perguntas.map(({ pergunta, resposta }) => (
        <details key={pergunta} name="duvidas" className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 text-lg font-semibold leading-snug text-ebano hover:text-ouro-texto [&::-webkit-details-marker]:hidden">
            {pergunta}
            <Plus className="size-5 shrink-0 text-ouro transition-transform duration-200 group-open:rotate-45" aria-hidden />
          </summary>
          <p className="max-w-prose pb-6 pr-9 leading-relaxed text-texto">{resposta}</p>
        </details>
      ))}
    </div>
  )
}
