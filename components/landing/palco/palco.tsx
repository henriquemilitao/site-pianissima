'use client'

// Os instrumentos do início da página: a pessoa escolhe um e toca de verdade.
// O ponto dourado guia uma música curta; quem chega ao fim recebe o convite para a aula.

import { useEffect, useRef, useState } from 'react'
import { Drum, Guitar, Piano, Volume2 } from 'lucide-react'
import { cn } from '@/lib/utils'
import { LinkWhatsApp } from '../link-whatsapp'
import { Bateria } from './bateria'
import { ligarSom } from './som'
import { Teclado } from './teclado'
import { Violao } from './violao'
import estilos from './palco.module.css'

// Uma tecla do piano (nota MIDI), um lugar no violão ("corda-casa") ou uma peça da bateria
type Nota = number | string
export type PropsInstrumento = {
  proxima?: Nota
  noMeio: boolean // já começou a música e ainda não terminou
  tocou: (nota: Nota) => void
}

const instrumentos = [
  {
    nome: 'Piano',
    icone: Piano,
    Instrumento: Teclado,
    // Dó dó sol sol lá lá sol: o começo de "Brilha, brilha, estrelinha", de domínio público
    musica: [60, 60, 67, 67, 69, 69, 67],
    passo: 'nota',
    comeco: 'Toque a tecla com o ponto dourado.',
    fim: 'Você tocou o começo de “Brilha, brilha, estrelinha”.',
    convite: 'Quero aprender o resto',
    mensagem: 'Olá! Toquei o começo de Brilha, brilha, estrelinha no site e quero aprender o resto.',
  },
  {
    nome: 'Violão',
    icone: Guitar,
    Instrumento: Violao,
    // Mi ré# mi ré# mi si ré dó lá: o começo de "Für Elise", de Beethoven, de domínio público
    musica: ['5-0', '4-4', '5-0', '4-4', '5-0', '4-0', '4-3', '4-1', '3-2'],
    passo: 'nota',
    comeco: 'Toque a corda no ponto dourado.',
    fim: 'Você tocou o começo de “Für Elise”, de Beethoven.',
    convite: 'Quero aprender violão',
    mensagem: 'Olá! Toquei o começo de Für Elise no violão do site e quero aprender de verdade.',
  },
  {
    nome: 'Bateria',
    icone: Drum,
    Instrumento: Bateria,
    // Uma levada própria: "tum, tum, pá" duas vezes, uma virada descendo os tambores e o prato
    musica: ['bumbo', 'bumbo', 'caixa', 'bumbo', 'bumbo', 'caixa', 'tom1', 'tom2', 'surdo', 'ataque'],
    passo: 'batida',
    comeco: 'Toque a peça com o ponto dourado.',
    fim: 'Uma levada e uma virada: você já tocou bateria.',
    convite: 'Quero aprender bateria',
    mensagem: 'Olá! Fiz uma levada e uma virada na bateria do site e quero aprender de verdade.',
  },
] satisfies { musica: Nota[]; [outro: string]: unknown }[]

export function Palco() {
  const [escolhido, setEscolhido] = useState(instrumentos[0])
  const [feitas, setFeitas] = useState(0)
  const dica = useRef<HTMLDivElement>(null)

  const { Instrumento } = escolhido
  const musica: Nota[] = escolhido.musica
  const faltam = musica.length - feitas
  const terminou = faltam === 0

  // O convite entra embaixo do instrumento: rola só o necessário para ele ser visto
  useEffect(() => {
    if (terminou) dica.current?.scrollIntoView({ block: 'nearest' })
  }, [terminou])

  function escolher(instrumento: (typeof instrumentos)[number]) {
    setEscolhido(instrumento)
    setFeitas(0)
    ligarSom() // este toque já libera o som, e o instrumento responde na hora
  }

  return (
    <div className="p-2 text-marfim lg:px-3">
      <fieldset className="mx-auto mb-2.5 mt-1.5 flex min-w-0 max-w-[26rem] gap-1 rounded-full bg-white/[0.09] p-1 lg:mb-2 lg:mt-0">
        <legend className="sr-only">Escolha o instrumento para tocar</legend>
        {instrumentos.map((instrumento) => {
          const { nome, icone: Icone } = instrumento
          return (
            <label
              key={nome}
              className="relative flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-[15px] font-semibold text-marfim/85 outline-offset-2 transition-colors hover:text-marfim has-checked:bg-marfim has-checked:text-ebano has-focus-visible:outline-3 has-focus-visible:outline-ouro-claro"
            >
              <input
                type="radio"
                name="instrumento"
                className="sr-only"
                checked={instrumento === escolhido}
                onChange={() => escolher(instrumento)}
              />
              <Icone className="size-[1.15rem] shrink-0 max-[350px]:hidden" strokeWidth={1.9} aria-hidden />
              {nome}
            </label>
          )
        })}
      </fieldset>

      {/* A mesma altura para os três: trocar de instrumento não mexe no resto da página */}
      <div className={cn(estilos.instrumento, 'h-72 sm:h-60 lg:h-[clamp(11.5rem,22svh,15rem)]')}>
        <Instrumento
          proxima={musica[feitas]}
          noMeio={feitas > 0 && !terminou}
          tocou={(nota) => setFeitas((n) => (nota === musica[n] ? n + 1 : n))}
        />
      </div>

      <div
        ref={dica}
        className="flex min-h-[4.75rem] scroll-mb-4 flex-wrap content-center items-center justify-center gap-x-7 gap-y-1.5 px-3 py-2 text-center text-base sm:min-h-14 lg:py-1"
      >
        <p aria-live="polite" className="text-balance">
          {terminou ? (
            escolhido.fim
          ) : feitas === 0 ? (
            escolhido.comeco
          ) : (
            <>
              Isso! Siga o ponto.{' '}
              <span className="text-ouro-claro">
                {faltam === 1 ? `Falta 1 ${escolhido.passo}.` : `Faltam ${faltam} ${escolhido.passo}s.`}
              </span>
            </>
          )}
        </p>
        {terminou ? (
          <LinkWhatsApp tom="dourado" mensagem={escolhido.mensagem} className="my-1 min-h-11 px-5 py-2 text-[15px] lg:my-0">
            {escolhido.convite}
          </LinkWhatsApp>
        ) : (
          <p className="inline-flex items-center gap-2 text-[15px] text-marfim/80">
            <Volume2 className="size-[1.1rem] shrink-0 text-ouro-claro" aria-hidden />
            Aumente o som para escutar.
          </p>
        )}
      </div>
    </div>
  )
}
