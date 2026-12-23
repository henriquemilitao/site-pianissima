import { useEffect, useRef, useState } from 'react'
import { Nome } from '@/components/logo'
import { cn } from '@/lib/utils'
import { corda as ondaDaCorda } from './ondas'
import type { PropsInstrumento } from './palco'
import { adiantar, aoTocar, ligarSom, preparar, soltar, somLigado, type Som } from './som'
import base from './palco.module.css'
import estilos from './violao.module.css'

// Violão visto de frente: corda mais grave em cima, braço e pestana para a direita.
// Encostou numa casa do braço, soa a casa; fora do braço, a corda solta.
//
// Um lugar no violão é "corda-casa": corda de 0 (a mais grave) a 5 e casa 0 para solta.
type Lugar = [corda: number, casa: number]
const SOLTAS = [40, 45, 50, 55, 59, 64] // mi lá ré sol si mi, em MIDI
const CASAS = [6, 5, 4, 3, 2, 1] // da boca para a pestana; a 6 só aparece do tablet para cima

// `dedos`: as casas apertadas. `desde`: corda em que a batida começa (em Ré e Dó as graves não entram)
const acordes: { nome: string; dedos: Lugar[]; desde: number }[] = [
  { nome: 'Sol', dedos: [[0, 3], [1, 2], [5, 3]], desde: 0 },
  { nome: 'Ré', dedos: [[3, 2], [4, 3], [5, 2]], desde: 2 },
  { nome: 'Mi menor', dedos: [[1, 2], [2, 2]], desde: 0 },
  { nome: 'Dó', dedos: [[1, 3], [2, 2], [4, 1]], desde: 1 },
]
type Acorde = (typeof acordes)[number]

const casaEm = (dedos: Lugar[], corda: number) => dedos.find(([c]) => c === corda)?.[1] ?? 0
const som = (nota: number): Som => [`violao ${nota}`, () => ondaDaCorda(nota)]

// Altura das cordas, em % do desenho (os pinos do cavalete, no CSS, usam as mesmas)
const GROSSURAS = [3.6, 3, 2.5, 2, 1.7, 1.5]
const alturaDaCorda = (i: number) => 9 + i * 16.4
const cordaPerto = (y: number) => Math.round((y - 9) / 16.4)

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

type Soando = { nota: number; calar: ReturnType<typeof soltar> }
type Toque = { y: number; corda: number; casa: number; recem?: number }

export function Violao({ proxima, noMeio, tocou }: PropsInstrumento) {
  const [dedos, setDedos] = useState<Lugar[]>([])
  const [acorde, setAcorde] = useState<string>()
  const [tocando, setTocando] = useState(false)
  const soando = useRef<(Soando | undefined)[]>([])
  const desenho = useRef<SVGSVGElement>(null)
  const casas = useRef(new Map<number, HTMLDivElement>())
  const puxadas = useRef<({ inicio: number; fim: number } | undefined)[]>([]) // quando, e até onde a corda vibra
  const quadro = useRef(0)
  const levantar = useRef(0)
  const toques = useRef(new Map<number, Toque>()) // por ponteiro: onde ele estava
  const ponto = useRef<HTMLButtonElement>(null)
  const peloTeclado = useRef(false)

  useEffect(() => {
    // Adianta os sons que têm mais chance de serem pedidos primeiro: os acordes e as cordas soltas
    const primeiros = acordes.flatMap((a) => SOLTAS.map((nota, i) => nota + casaEm(a.dedos, i)))
    const parar = adiantar([...new Set([...SOLTAS, 63, 62, 60, 57, ...primeiros])].map(som))
    return () => {
      parar()
      window.clearTimeout(levantar.current)
      cancelAnimationFrame(quadro.current)
    }
  }, [])

  // O ponto muda de lugar a cada nota; quem está no teclado continua com o foco nele
  useEffect(() => {
    if (peloTeclado.current) ponto.current?.focus({ preventScroll: true })
    peloTeclado.current = false
  }, [proxima])

  // Mostra os dedos no braço por um instante
  function apertar(lugares: Lugar[], tempo: number) {
    setDedos(lugares.filter(([, casa]) => casa > 0))
    window.clearTimeout(levantar.current)
    levantar.current = window.setTimeout(() => {
      setDedos([])
      setAcorde(undefined)
    }, tempo)
  }

  function soar(corda: number, casa: number, espera = 0, forca = 0.8) {
    const nota = SOLTAS[corda] + casa
    soando.current.forEach((outra, i) => {
      if (!outra) return
      // A mesma corda só dá uma nota por vez; e nota vizinha (um ou dois semitons) embola, então some
      if (i === corda) outra.calar(espera)
      else if (Math.abs(outra.nota - nota) <= 2) outra.calar(espera, 0.05)
      else return
      soando.current[i] = undefined
    })
    soando.current[corda] = { nota, calar: soltar(preparar(som(nota)), forca, { espera, saida: ligarCorpo() }) }

    const area = desenho.current?.getBoundingClientRect()
    const fio = casas.current.get(casa)?.getBoundingClientRect()
    const fim = area && fio?.width ? ((fio.left - area.left) / area.width) * 100 : 100
    puxadas.current[corda] = { inicio: performance.now() + espera * 1000, fim }
    cancelAnimationFrame(quadro.current)
    quadro.current = requestAnimationFrame(vibrar)
    if (!tocando) setTocando(true)
  }

  function puxar(corda: number, casa: number, espera = 0, forca = 0.8, valeNaMusica = true) {
    soar(corda, casa, espera, forca)
    setAcorde(undefined)
    apertar([[corda, casa]], 1100)
    if (valeNaMusica) tocou(`${corda}-${casa}`)
  }

  // Uma batida para baixo: da corda grave para a aguda, uma logo depois da outra
  function bater({ nome, dedos, desde }: Acorde) {
    SOLTAS.forEach((_, i) => {
      if (i < desde) soando.current[i]?.calar()
      else soar(i, casaEm(dedos, i), (i - desde) * 0.024, 0.9 - i * 0.04)
    })
    apertar(dedos, 1700)
    setAcorde(nome)
  }

  // Balança as cordas na tela enquanto soam. Nada roda quando estão paradas.
  function vibrar(agora: number) {
    let alguma = false
    const parado = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ;[...(desenho.current?.children ?? [])].forEach((grupo, i) => {
      const puxada = puxadas.current[i]
      if (!puxada) return
      const t = (agora - puxada.inicio) / 1000
      let desvio = 0
      if (t < 0) alguma = true
      else if (t < 2.4 && !parado) {
        alguma = true
        desvio = (4.6 - i * 0.45) * Math.exp(-t * (1.7 + i * 0.25)) * Math.sin(2 * Math.PI * (17 + i * 2.3) * t)
      } else puxadas.current[i] = undefined
      const y = alturaDaCorda(i)
      const d = `M0 ${y}Q${puxada.fim / 2} ${y + desvio * 2} ${puxada.fim} ${y}H100`
      for (const linha of grupo.children) linha.setAttribute('d', d)
    })
    if (alguma) quadro.current = requestAnimationFrame(vibrar)
  }

  // Em que corda e casa está o ponteiro. Casa 0 é fora do braço: corda solta.
  function onde(evento: React.MouseEvent): Toque {
    const area = evento.currentTarget.getBoundingClientRect()
    const y = ((evento.clientY - area.top) / area.height) * 100
    const casa = CASAS.find((n) => {
      const fio = casas.current.get(n)?.getBoundingClientRect()
      return fio?.width && evento.clientX >= fio.left && evento.clientX < fio.right
    })
    return { y, corda: cordaPerto(y), casa: casa ?? 0 }
  }

  const aoPuxar = aoTocar<HTMLDivElement>((evento) => {
    const { corda, casa } = onde(evento)
    if (corda in SOLTAS) puxar(corda, casa)
  })

  // Deslizar puxa cada corda atravessada; e, na mesma corda, muda a nota a cada casa.
  // O mouse soa até sem apertar, menos no meio da música, para não atrapalhar.
  function deslizar(evento: React.PointerEvent) {
    const agora = onde(evento)
    const antes = toques.current.get(evento.pointerId)
    const apertado = evento.buttons > 0

    // A corda puxada ao encostar só pode soar de novo depois que o dedo sai de perto dela
    const recem = antes?.recem
    const perto = recem !== undefined && Math.abs(agora.y - alturaDaCorda(recem)) < 8
    toques.current.set(evento.pointerId, { ...agora, recem: perto ? recem : undefined })
    if (!antes || (apertado ? !somLigado() : noMeio)) return

    const atravessadas = SOLTAS.map((_, i) => i).filter((i) => {
      const y = alturaDaCorda(i)
      return i !== recem && ((antes.y < y && y <= agora.y) || (agora.y <= y && y < antes.y))
    })
    if (agora.y < antes.y) atravessadas.reverse()
    atravessadas.forEach((i, ordem) => puxar(i, agora.casa, ordem * 0.012, 0.7, apertado))

    const mudouDeCasa = antes.casa && agora.casa && antes.casa !== agora.casa
    if (apertado && mudouDeCasa && !atravessadas.length && agora.corda in SOLTAS) puxar(agora.corda, agora.casa, 0, 0.55)
  }

  const largar = (evento: React.PointerEvent) => toques.current.delete(evento.pointerId)

  // O ponto dourado também é um botão: quem usa o teclado toca a música inteira por ele
  const [cordaDoPonto, casaDoPonto] = proxima ? String(proxima).split('-').map(Number) : []
  const botaoDoPonto = proxima && (
    <button
      ref={ponto}
      type="button"
      aria-label={`Próxima nota: ${6 - cordaDoPonto}ª corda, ${casaDoPonto ? `casa ${casaDoPonto}` : 'solta'}`}
      className={cn(base.ponto, estilos.ponto)}
      style={{ top: `${alturaDaCorda(cordaDoPonto)}%` }}
      onClick={(evento) => {
        if (evento.detail > 0) return // dedo e mouse são tratados pelo violão inteiro
        evento.stopPropagation()
        peloTeclado.current = true
        puxar(cordaDoPonto, casaDoPonto)
      }}
    />
  )

  return (
    <div className={estilos.violao}>
      <div
        role="group"
        aria-label="Violão para tocar"
        className={estilos.madeira}
        // Depois do primeiro som, arrastar o dedo aqui toca em vez de rolar a página
        style={{ touchAction: tocando ? 'none' : 'pan-y' }}
        onPointerDown={(evento) => {
          const toque = onde(evento)
          toques.current.set(evento.pointerId, { ...toque, recem: toque.corda })
          aoPuxar.onPointerDown(evento)
        }}
        onClick={aoPuxar.onClick}
        onPointerMove={deslizar}
        onPointerUp={(evento) => evento.pointerType !== 'mouse' && largar(evento)}
        onPointerCancel={largar}
        onPointerLeave={largar}
      >
        <div className={estilos.boca}>
          <Nome className={estilos.etiqueta} />
          {casaDoPonto === 0 && botaoDoPonto}
        </div>
        <div className={estilos.cavalete} />
        <div className={estilos.braco}>
          {CASAS.map((n) => (
            <div
              key={n}
              ref={(casa) => {
                if (casa) casas.current.set(n, casa)
              }}
              className={cn(estilos.casa, (n === 3 || n === 5) && estilos.marca)}
              style={{ flexGrow: 2 ** (-n / 12) }} // as casas estreitam em direção à boca, como no de verdade
            >
              {dedos.map(
                ([corda, casa]) =>
                  casa === n && <span key={corda} className={estilos.dedo} style={{ top: `${alturaDaCorda(corda)}%` }} />,
              )}
              {casaDoPonto === n && botaoDoPonto}
            </div>
          ))}
        </div>
        <svg ref={desenho} viewBox="0 0 100 100" preserveAspectRatio="none" className={estilos.cordas} aria-hidden>
          {GROSSURAS.map((grossura, i) => {
            const d = `M0 ${alturaDaCorda(i)}H100`
            return (
              <g key={i}>
                <path d={d} className={estilos.sombra} strokeWidth={grossura} />
                <path d={d} className={i < 3 ? estilos.grave : estilos.aguda} strokeWidth={grossura} />
                <path d={d} className={estilos.luz} strokeWidth={grossura / 3} />
              </g>
            )
          })}
        </svg>
      </div>

      <div role="group" aria-label="Acordes do violão" className={estilos.acordes}>
        {acordes.map((este) => (
          <button
            key={este.nome}
            type="button"
            className={estilos.acorde}
            data-tocando={este.nome === acorde || undefined}
            {...aoTocar(() => bater(este))}
          >
            {este.nome}
          </button>
        ))}
      </div>
    </div>
  )
}
