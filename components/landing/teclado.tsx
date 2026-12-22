'use client'

// Teclado do início da página: dá para tocar de verdade, no celular e no computador.
// O ponto dourado guia o começo de "Brilha, brilha, estrelinha" (melodia de domínio
// público); quem chega ao fim recebe o convite para aprender o resto com a escola.

import { useEffect, useRef, useState } from 'react'
import { Nome } from '@/components/logo'
import { cn } from '@/lib/utils'
import { LinkWhatsApp } from './link-whatsapp'
import estilos from './teclado.module.css'

// Notas em número MIDI: 60 é o dó central. Dó dó sol sol lá lá sol.
const MELODIA = [60, 60, 67, 67, 69, 69, 67]

const NOTAS = ['Dó', 'Dó sustenido', 'Ré', 'Ré sustenido', 'Mi', 'Fá', 'Fá sustenido', 'Sol', 'Sol sustenido', 'Lá', 'Lá sustenido', 'Si']
const nomeDaNota = (midi: number) => NOTAS[midi % 12]
const ehPreta = (midi: number) => nomeDaNota(midi).includes('sustenido')

// Uma oitava no celular (dó a dó), duas no tablet e três no computador.
// Assim as teclas ficam sempre num tamanho bom para o dedo.
const PRIMEIRA = 48
const ULTIMA = 84
const visivel = (midi: number) => {
  if (midi < 60) return 'hidden lg:block'
  if (midi > 72) return 'hidden sm:block'
  return ''
}
const brancas = Array.from({ length: ULTIMA - PRIMEIRA + 1 }, (_, i) => PRIMEIRA + i).filter((m) => !ehPreta(m))

// Som de piano suave feito na hora (Web Audio), sem baixar nenhum arquivo.
function soar(ctx: AudioContext, midi: number) {
  const inicio = ctx.currentTime + 0.005
  const nota = 440 * 2 ** ((midi - 69) / 12)
  const duracao = 2.6 - (midi - PRIMEIRA) * 0.03 // notas graves soam por mais tempo

  const volume = ctx.createGain()
  volume.gain.setValueAtTime(0, inicio)
  volume.gain.linearRampToValueAtTime(0.13, inicio + 0.006)
  volume.gain.exponentialRampToValueAtTime(0.0008, inicio + duracao)
  volume.connect(ctx.destination)

  // A nota e seus harmônicos, cada vez mais fracos e mais curtos
  const harmonicos = [1, 0.5, 0.22, 0.11, 0.05]
  harmonicos.forEach((forca, i) => {
    const n = i + 1
    const onda = ctx.createOscillator()
    const parcial = ctx.createGain()
    onda.frequency.value = nota * n
    parcial.gain.setValueAtTime(forca, inicio)
    parcial.gain.exponentialRampToValueAtTime(0.001, inicio + duracao / n ** 0.8)
    onda.connect(parcial).connect(volume)
    onda.start(inicio)
    onda.stop(inicio + duracao)
  })
}

export function Teclado() {
  const [passo, setPasso] = useState(0)
  const [abaixadas, setAbaixadas] = useState<number[]>([])
  const audio = useRef<AudioContext | null>(null)
  const ponteiro = useRef('')
  const teclas = useRef<HTMLDivElement>(null)
  const convite = useRef<HTMLDivElement>(null)

  const proxima = MELODIA[passo]
  const terminou = passo === MELODIA.length

  // No celular o convite aparece embaixo das teclas: rola só o necessário para ele ser visto
  useEffect(() => {
    if (terminou) convite.current?.scrollIntoView({ block: 'nearest' })
  }, [terminou])

  function tocar(midi: number) {
    audio.current ??= new AudioContext()
    if (audio.current.state === 'suspended') void audio.current.resume()
    soar(audio.current, midi)

    setAbaixadas((atuais) => [...atuais, midi])
    window.setTimeout(() => {
      setAbaixadas((atuais) => {
        const i = atuais.indexOf(midi)
        return atuais.filter((_, j) => j !== i)
      })
    }, 240)

    if (midi === proxima) setPasso(passo + 1)
  }

  // Setas andam pelas teclas; o Tab entra e sai do teclado de uma vez só.
  function andar(evento: React.KeyboardEvent) {
    const lado = { ArrowRight: 1, ArrowLeft: -1 }[evento.key]
    if (!lado) return
    evento.preventDefault()
    const botoes = [...(teclas.current?.querySelectorAll('button') ?? [])].filter((b) => b.offsetParent)
    const i = botoes.indexOf(document.activeElement as HTMLButtonElement)
    botoes[i + lado]?.focus()
  }

  function tecla(midi: number) {
    const preta = ehPreta(midi)
    return (
      <button
        type="button"
        aria-label={nomeDaNota(midi)}
        tabIndex={midi === 60 ? 0 : -1}
        data-tocando={abaixadas.includes(midi) || undefined}
        className={cn(preta ? estilos.preta : estilos.branca, preta && visivel(midi))}
        // Com o mouse a nota sai ao apertar. No toque, só no fim dele: assim rolar a
        // página com o dedo sobre as teclas não faz barulho.
        onPointerDown={(e) => {
          ponteiro.current = e.pointerType
          if (e.pointerType === 'mouse' && e.button === 0) tocar(midi)
        }}
        onClick={(e) => {
          const cliqueDoMouse = e.detail > 0 && ponteiro.current === 'mouse'
          if (!cliqueDoMouse) tocar(midi)
        }}
      >
        {!preta && midi >= 60 && midi <= 72 && (
          <span className="absolute inset-x-0 bottom-4 text-center text-[13px] font-medium text-apoio" aria-hidden>
            {nomeDaNota(midi)}
          </span>
        )}
        {midi === proxima && <span className={estilos.ponto} />}
      </button>
    )
  }

  return (
    <div className="grid px-2 pb-2 text-marfim lg:grid-cols-[1fr_auto_1fr] lg:px-3 lg:pb-3">
      <p className="order-3 px-3 pb-3 pt-4 text-center text-[15px] leading-snug lg:order-none lg:self-center lg:p-0 lg:pl-5 lg:text-left" aria-live="polite">
        {terminou ? (
          <>Você tocou o começo de “Brilha, brilha, estrelinha”.</>
        ) : passo === 0 ? (
          <>Toque a tecla com o ponto dourado.</>
        ) : (
          <>
            Isso! Siga o ponto.{' '}
            <span className="text-ouro-claro">
              {MELODIA.length - passo === 1 ? 'Falta 1 nota.' : `Faltam ${MELODIA.length - passo} notas.`}
            </span>
          </>
        )}
      </p>

      {/* O nome da escola fica onde os pianos levam a marca */}
      <div className="order-1 flex h-11 items-center justify-center text-ouro-claro [--dourado-logo:currentColor] lg:order-none lg:h-14">
        <Nome className="h-3.5 w-auto lg:h-[18px]" />
      </div>

      <div ref={convite} className="order-4 flex scroll-mb-4 justify-center lg:order-none lg:items-center lg:justify-end lg:pr-2">
        {terminou && (
          <LinkWhatsApp
            tom="dourado"
            mensagem="Olá! Toquei o começo de Brilha, brilha, estrelinha no site e quero aprender o resto."
            className="mb-3 min-h-11 px-5 py-2 text-[15px] lg:mb-0"
          >
            Quero aprender o resto
          </LinkWhatsApp>
        )}
      </div>

      <div
        ref={teclas}
        role="group"
        aria-label="Piano para tocar. Use as setas para andar pelas teclas."
        onKeyDown={andar}
        className="order-2 flex h-40 overflow-hidden rounded-b-xl border-t-[3px] border-ouro bg-[#1b1a19] sm:h-44 lg:order-none lg:h-[10.5rem] lg:col-span-3"
      >
        {brancas.map((midi) => (
          <div key={midi} className={cn('relative flex-1', visivel(midi))}>
            {tecla(midi)}
            {midi < ULTIMA && ehPreta(midi + 1) && tecla(midi + 1)}
          </div>
        ))}
      </div>
    </div>
  )
}
