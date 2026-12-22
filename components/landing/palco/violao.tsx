import { useEffect, useRef, useState } from 'react'
import { Nome } from '@/components/logo'
import { cn } from '@/lib/utils'
import { corda as ondaDaCorda } from './ondas'
import type { PropsInstrumento } from './palco'
import { adiantar, aoTocar, disparar, ligarSom, somLigado, type Som } from './som'
import base from './palco.module.css'
import estilos from './violao.module.css'

// Violão visto de frente: corda mais grave em cima, braço para a direita.
// `notas`: o que cada corda toca (MIDI), da grave para a aguda. `dedos`: [corda, casa] no braço.
// `desde`: corda em que a batida começa (em Ré e Dó as mais graves ficam de fora).
const acordes = [
  { nome: 'Sol', notas: [43, 47, 50, 55, 59, 67], dedos: [[0, 3], [1, 2], [5, 3]], desde: 0 },
  { nome: 'Ré', notas: [42, 45, 50, 57, 62, 66], dedos: [[3, 2], [4, 3], [5, 2]], desde: 2 },
  { nome: 'Mi menor', notas: [40, 47, 52, 55, 59, 64], dedos: [[1, 2], [2, 2]], desde: 0 },
  { nome: 'Dó', notas: [40, 48, 52, 55, 60, 64], dedos: [[1, 3], [2, 2], [4, 1]], desde: 1 },
]
type Acorde = (typeof acordes)[number]
const som = (nota: number): Som => [`violao ${nota}`, () => ondaDaCorda(nota)]

// Desenho, em % da largura e da altura (as mesmas medidas estão no CSS)
const GROSSURAS = [3.6, 3, 2.5, 2, 1.7, 1.5]
const alturaDaCorda = (i: number) => 17 + i * 13.2
const cordaPerto = (y: number) => Math.round((y - 17) / 13.2) // fora de 0 a 5 é madeira, não corda
const CAVALETE = 9
const inicioDaCasa = (casa: number) => 62 + (4 - casa) * 9.5

// O corpo do violão corta os graves mais fundos e reforça estas regiões: é o que dá som de madeira
let corpo: AudioNode | undefined
function ligarCorpo() {
  const { ctx, mesa } = ligarSom()
  if (!corpo) {
    corpo = new GainNode(ctx, { gain: 0.32 })
    let fim = corpo.connect(new BiquadFilterNode(ctx, { type: 'highpass', frequency: 92, Q: 0.8 }))
    for (const [frequency, Q, gain] of [[112, 2.5, 3], [205, 3, 5], [410, 2.5, 3], [2600, 0.8, 3]]) {
      fim = fim.connect(new BiquadFilterNode(ctx, { type: 'peaking', frequency, Q, gain }))
    }
    fim.connect(mesa)
  }
  return corpo
}

export function Violao({ proxima, tocou }: PropsInstrumento) {
  const [acorde, setAcorde] = useState<Acorde | null>(null)
  const [tocando, setTocando] = useState(false)
  const calar = useRef<(((daqui?: number) => void) | undefined)[]>([]) // cala o que cada corda está soando
  const cordas = useRef<(SVGGElement | null)[]>([])
  const puxadas = useRef<(number | undefined)[]>([]) // quando cada corda foi puxada
  const quadro = useRef(0)
  const dedosNaTela = useRef(new Map<number, number>()) // ponteiro -> última altura, em %

  // Antes de escolher um acorde, as cordas já soam como Sol: qualquer toque fica bonito
  const { notas } = acorde ?? acordes[0]

  useEffect(() => {
    const parar = adiantar([...new Set(acordes.flatMap((a) => a.notas))].map(som))
    return () => {
      parar()
      cancelAnimationFrame(quadro.current)
    }
  }, [])

  function puxar(i: number, nota: number, espera = 0, forca = 0.8) {
    calar.current[i]?.(espera)
    calar.current[i] = disparar(som(nota), forca, { espera, saida: ligarCorpo() })

    puxadas.current[i] = performance.now() + espera * 1000
    cancelAnimationFrame(quadro.current)
    quadro.current = requestAnimationFrame(vibrar)
    if (!tocando) setTocando(true)
  }

  // Uma batida para baixo: da corda grave para a aguda, uma logo depois da outra
  function bater(novo: Acorde) {
    setAcorde(novo)
    novo.notas.forEach((nota, i) => {
      if (i < novo.desde) calar.current[i]?.()
      else puxar(i, nota, (i - novo.desde) * 0.024, 0.9 - i * 0.04)
    })
    tocou(novo.nome)
  }

  // Balança as cordas na tela enquanto soam. Nada roda quando estão paradas.
  function vibrar(agora: number) {
    let alguma = false
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    cordas.current.forEach((grupo, i) => {
      const inicio = puxadas.current[i]
      if (!grupo || inicio === undefined) return
      const t = (agora - inicio) / 1000
      let desvio = 0
      if (t < 0) alguma = true
      else if (t < 2.4 && !parado) {
        alguma = true
        desvio = (4.6 - i * 0.45) * Math.exp(-t * (1.7 + i * 0.25)) * Math.sin(2 * Math.PI * (17 + i * 2.3) * t)
      } else puxadas.current[i] = undefined
      const y = alturaDaCorda(i)
      const fim = Number(grupo.dataset.fim)
      const d = `M${CAVALETE} ${y}Q${(CAVALETE + fim) / 2} ${y + desvio * 2} ${fim} ${y}H100`
      for (const linha of grupo.children) linha.setAttribute('d', d)
    })
    if (alguma) quadro.current = requestAnimationFrame(vibrar)
  }

  const alturaDe = (evento: React.MouseEvent) => {
    const caixa = evento.currentTarget.getBoundingClientRect()
    return ((evento.clientY - caixa.top) / caixa.height) * 100
  }

  const aoPuxar = aoTocar<HTMLDivElement>((evento) => {
    const i = cordaPerto(alturaDe(evento))
    if (notas[i]) puxar(i, notas[i])
  })

  // Passar o mouse, ou arrastar o dedo, puxa cada corda atravessada
  function deslizar(evento: React.PointerEvent) {
    const agora = alturaDe(evento)
    const antes = dedosNaTela.current.get(evento.pointerId)
    dedosNaTela.current.set(evento.pointerId, agora)
    if (antes === undefined || (evento.pointerType !== 'mouse' && !somLigado())) return
    const atravessadas = notas
      .map((nota, i) => ({ nota, i, y: alturaDaCorda(i) }))
      .filter(({ y }) => (antes < y && y <= agora) || (agora <= y && y < antes))
    if (agora < antes) atravessadas.reverse()
    atravessadas.forEach(({ nota, i }, ordem) => puxar(i, nota, ordem * 0.012, 0.7))
  }

  const largar = (evento: React.PointerEvent) => dedosNaTela.current.delete(evento.pointerId)

  return (
    <div className={estilos.violao}>
      {/* As cordas são um extra para mouse e dedo; quem usa o teclado toca pelos acordes */}
      <div
        className={estilos.madeira}
        // Depois do primeiro som, arrastar o dedo aqui toca em vez de rolar a página
        style={{ touchAction: tocando ? 'none' : 'pan-y' }}
        onPointerDown={(evento) => {
          if (evento.pointerType !== 'mouse') {
            // O dedo parte da corda que acabou de puxar, para não puxar a mesma duas vezes
            const y = alturaDe(evento)
            const i = cordaPerto(y)
            dedosNaTela.current.set(evento.pointerId, notas[i] ? alturaDaCorda(i) : y)
          }
          aoPuxar.onPointerDown(evento)
        }}
        onClick={aoPuxar.onClick}
        onPointerMove={deslizar}
        onPointerUp={(evento) => evento.pointerType !== 'mouse' && largar(evento)}
        onPointerCancel={largar}
        onPointerLeave={largar}
        aria-hidden
      >
        <div className={estilos.boca}>
          <Nome className="w-[46%] text-ouro-claro/55 [--dourado-logo:currentColor]" />
        </div>
        <div className={estilos.cavalete} />
        <div className={estilos.braco} />
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" className={estilos.cordas}>
          {GROSSURAS.map((grossura, i) => {
            const casa = acorde?.dedos.find(([c]) => c === i)?.[1]
            const d = `M${CAVALETE} ${alturaDaCorda(i)}H100`
            return (
              <g
                key={i}
                ref={(g) => {
                  cordas.current[i] = g
                }}
                data-fim={casa ? inicioDaCasa(casa) : 100}
              >
                <path d={d} className={estilos.sombra} strokeWidth={grossura} />
                <path d={d} className={i < 3 ? estilos.grave : estilos.aguda} strokeWidth={grossura} />
                <path d={d} className={estilos.luz} strokeWidth={grossura / 3} />
              </g>
            )
          })}
        </svg>
        {acorde?.dedos.map(([c, casa]) => (
          <span
            key={`${acorde.nome} ${c}`}
            className={estilos.dedo}
            style={{ left: `${inicioDaCasa(casa) + 4.2}%`, top: `${alturaDaCorda(c)}%` }}
          />
        ))}
      </div>

      <div role="group" aria-label="Acordes do violão" className={estilos.acordes}>
        {acordes.map((este) => (
          <button
            key={este.nome}
            type="button"
            className={estilos.acorde}
            data-tocando={este === acorde || undefined}
            {...aoTocar(() => bater(este))}
          >
            {este.nome === proxima && <span className={cn(base.ponto, estilos.ponto)} />}
            {este.nome}
          </button>
        ))}
      </div>
    </div>
  )
}
