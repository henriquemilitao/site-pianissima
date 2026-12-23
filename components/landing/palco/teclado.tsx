import { useEffect, useRef, useState } from 'react'
import { Nome } from '@/components/logo'
import { cn } from '@/lib/utils'
import { tecla as ondaDaTecla } from './ondas'
import type { PropsInstrumento } from './palco'
import { adiantar, aoTocar, preparar, soltar, type Som } from './som'
import base from './palco.module.css'
import estilos from './teclado.module.css'

// Notas em número MIDI: 60 é o dó central
const NOTAS = ['Dó', 'Dó sustenido', 'Ré', 'Ré sustenido', 'Mi', 'Fá', 'Fá sustenido', 'Sol', 'Sol sustenido', 'Lá', 'Lá sustenido', 'Si']
const nomeDaNota = (midi: number) => NOTAS[midi % 12]
const ehPreta = (midi: number) => nomeDaNota(midi).includes('sustenido')
const som = (midi: number): Som => [`piano ${midi}`, () => ondaDaTecla(midi)]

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

export function Teclado({ proxima, tocou }: PropsInstrumento) {
  const [abaixadas, setAbaixadas] = useState<number[]>([])
  const teclas = useRef<HTMLDivElement>(null)
  const parar = useRef<() => void>(undefined)

  useEffect(() => () => parar.current?.(), [])

  const naTela = () => [...(teclas.current?.querySelectorAll('button') ?? [])].filter((b) => b.offsetParent)

  function tocar(midi: number) {
    soltar(preparar(som(midi)), 0.34)
    // Só quem começa a tocar gasta processamento com as outras teclas
    parar.current ??= adiantar(naTela().map((b) => som(Number(b.value))))
    setAbaixadas((atuais) => [...atuais, midi])
    window.setTimeout(() => {
      setAbaixadas((atuais) => {
        const i = atuais.indexOf(midi)
        return atuais.filter((_, j) => j !== i)
      })
    }, 240)
    tocou(midi)
  }

  // Setas andam pelas teclas; o Tab entra e sai do teclado de uma vez só
  function andar(evento: React.KeyboardEvent) {
    const lado = { ArrowRight: 1, ArrowLeft: -1 }[evento.key]
    if (!lado) return
    evento.preventDefault()
    const botoes = naTela()
    const i = botoes.indexOf(document.activeElement as HTMLButtonElement)
    botoes[i + lado]?.focus()
  }

  function tecla(midi: number) {
    const preta = ehPreta(midi)
    return (
      <button
        type="button"
        value={midi}
        aria-label={nomeDaNota(midi)}
        tabIndex={midi === 60 ? 0 : -1}
        data-tocando={abaixadas.includes(midi) || undefined}
        className={cn(preta ? estilos.preta : estilos.branca, preta && visivel(midi))}
        {...aoTocar(() => tocar(midi))}
      >
        {!preta && midi >= 60 && midi <= 72 && (
          <span className="absolute inset-x-0 bottom-4 text-center text-[13px] font-medium text-apoio" aria-hidden>
            {nomeDaNota(midi)}
          </span>
        )}
        {midi === proxima && <span className={cn(base.ponto, estilos.ponto)} />}
      </button>
    )
  }

  return (
    <div className="flex size-full flex-col">
      {/* O nome da escola fica onde os pianos levam a marca */}
      <div className="flex h-7 shrink-0 items-start justify-center border-b-3 border-ouro bg-ebano pt-0.5">
        <Nome className="h-3.5 w-auto text-ouro-claro [--dourado-logo:currentColor]" />
      </div>
      <div
        ref={teclas}
        role="group"
        aria-label="Piano para tocar. Use as setas para andar pelas teclas."
        onKeyDown={andar}
        className="flex min-h-0 flex-1"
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
