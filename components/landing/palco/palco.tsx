'use client'

// Os instrumentos do início da página: a pessoa escolhe um e toca de verdade.
// O ponto dourado guia uma sequência curta; quem chega ao fim recebe o convite para a aula.

import { useEffect, useRef, useState } from 'react'
import { Drum, Guitar, Piano, Volume2 } from 'lucide-react'
import { Nome } from '@/components/logo'
import { cn } from '@/lib/utils'
import { LinkWhatsApp } from '../link-whatsapp'
import { Bateria } from './bateria'
import { ligarSom } from './som'
import { Teclado } from './teclado'
import { Violao } from './violao'
import estilos from './palco.module.css'

// Uma tecla do piano (nota MIDI), um acorde do violão ou uma peça da bateria
type Nota = number | string
export type PropsInstrumento = { proxima?: Nota; tocou: (nota: Nota) => void }

const instrumentos = [
  {
    nome: 'Piano',
    icone: Piano,
    Instrumento: Teclado,
    // Dó dó sol sol lá lá sol: o começo de "Brilha, brilha, estrelinha", de domínio público
    sequencia: [60, 60, 67, 67, 69, 69, 67],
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
    sequencia: ['Sol', 'Ré', 'Mi menor', 'Dó'],
    passo: 'acorde',
    comeco: 'Toque o acorde com o ponto dourado ou deslize pelas cordas.',
    fim: 'Com esses quatro acordes já dá para tocar muita música.',
    convite: 'Quero aprender violão',
    mensagem: 'Olá! Toquei os primeiros acordes de violão no site e quero aprender de verdade.',
  },
  {
    nome: 'Bateria',
    icone: Drum,
    Instrumento: Bateria,
    sequencia: ['bumbo', 'bumbo', 'caixa', 'bumbo', 'bumbo', 'caixa'],
    passo: 'batida',
    comeco: 'Toque a peça com o ponto dourado.',
    fim: 'Tum, tum, pá: você já segurou o ritmo.',
    convite: 'Quero aprender bateria',
    mensagem: 'Olá! Segurei o ritmo da bateria no site e quero aprender de verdade.',
  },
] satisfies { sequencia: Nota[]; [outro: string]: unknown }[]

export function Palco() {
  const [escolhido, setEscolhido] = useState(instrumentos[0])
  const [feitos, setFeitos] = useState(0)
  const convite = useRef<HTMLDivElement>(null)

  const { Instrumento } = escolhido
  const sequencia: Nota[] = escolhido.sequencia
  const faltam = sequencia.length - feitos
  const terminou = faltam === 0

  // No celular o convite aparece embaixo do instrumento: rola só o necessário para ele ser visto
  useEffect(() => {
    if (terminou) convite.current?.scrollIntoView({ block: 'nearest' })
  }, [terminou])

  function escolher(instrumento: (typeof instrumentos)[number]) {
    setEscolhido(instrumento)
    setFeitos(0)
    ligarSom() // este toque já libera o som, e o instrumento responde na hora
  }

  return (
    <div className={cn(estilos.palco, 'text-marfim')} data-fim={terminou || undefined}>
      <fieldset className={cn(estilos.escolha, 'flex min-w-0 gap-1 rounded-full bg-white/[0.09] p-1')}>
        <legend className="sr-only">Escolha o instrumento para tocar</legend>
        {instrumentos.map((instrumento) => {
          const { nome, icone: Icone } = instrumento
          return (
            <label
              key={nome}
              className="relative flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-3 text-[15px] font-semibold text-marfim/85 outline-offset-2 transition-colors hover:text-marfim has-checked:bg-marfim has-checked:text-ebano has-focus-visible:outline-3 has-focus-visible:outline-ouro-claro md:px-5"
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

      {/* O nome da escola fica onde os pianos levam a marca */}
      <Nome className={cn(estilos.marca, 'h-[17px] w-auto text-ouro-claro [--dourado-logo:currentColor]')} />

      <div className={cn(estilos.dica, 'text-[15px] leading-snug')}>
        <p aria-live="polite">
          {terminou ? (
            escolhido.fim
          ) : feitos === 0 ? (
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
        {!terminou && (
          <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-marfim/80">
            <Volume2 className="size-[1.1rem] shrink-0 text-ouro-claro" aria-hidden />
            Aumente o som para escutar.
          </p>
        )}
      </div>

      <div ref={convite} className={cn(estilos.convite, 'scroll-mb-4')}>
        {terminou && (
          <LinkWhatsApp tom="dourado" mensagem={escolhido.mensagem} className="min-h-11 px-5 py-2 text-[15px]">
            {escolhido.convite}
          </LinkWhatsApp>
        )}
      </div>

      <div className={estilos.instrumento}>
        <Instrumento proxima={sequencia[feitos]} tocou={(nota) => setFeitos((n) => (nota === sequencia[n] ? n + 1 : n))} />
      </div>
    </div>
  )
}
