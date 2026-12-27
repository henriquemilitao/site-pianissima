const como = [
  { nome: 'Na escola ou online', texto: 'Você escolhe o que cabe melhor na sua rotina.' },
  { nome: 'Segunda a sexta', texto: 'Com dia e horário fixos, combinados com você.' },
  { nome: 'Em qualquer idade', texto: 'Para quem nunca tocou e para quem quer voltar a tocar.' },
]

export function ComoEAAula({ className }: { className?: string }) {
  return (
    <dl className={`divide-y divide-linha border-y border-linha ${className ?? ''}`}>
      {como.map(({ nome, texto }) => (
        <div key={nome} className="py-5 sm:grid sm:grid-cols-[13rem_1fr] sm:items-baseline sm:gap-6 lg:py-6">
          <dt className="font-serif text-[1.4rem] font-medium text-ebano">{nome}</dt>
          <dd className="mt-1 leading-relaxed text-texto sm:mt-0">{texto}</dd>
        </div>
      ))}
    </dl>
  )
}
