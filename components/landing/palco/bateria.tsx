import { useEffect, useRef } from 'react'
import { Simbolo } from '@/components/logo'
import { cn } from '@/lib/utils'
import { batidas, type Batida } from './ondas'
import type { PropsInstrumento } from './palco'
import { adiantar, aoTocar, disparar } from './som'
import base from './palco.module.css'
import estilos from './bateria.module.css'

// Bateria vista por quem toca, sentado no banco. O lugar e o tamanho de cada peça estão no CSS.
type Peca = { id: Batida; nome: string; tipo: 'tambor' | 'prato'; volume: number }
const pecas: Peca[] = [
  { id: 'chimbal', nome: 'Chimbal', tipo: 'prato', volume: 0.52 },
  { id: 'caixa', nome: 'Caixa', tipo: 'tambor', volume: 0.5 },
  { id: 'bumbo', nome: 'Bumbo', tipo: 'tambor', volume: 0.62 },
  { id: 'tom1', nome: 'Tom 1', tipo: 'tambor', volume: 0.5 },
  { id: 'tom2', nome: 'Tom 2', tipo: 'tambor', volume: 0.5 },
  { id: 'surdo', nome: 'Surdo', tipo: 'tambor', volume: 0.58 },
  { id: 'ataque', nome: 'Prato', tipo: 'prato', volume: 0.36 },
  { id: 'conducao', nome: 'Condução', tipo: 'prato', volume: 0.45 },
]

const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// O tambor cede com a pancada; o prato balança até parar
function animar(peca: HTMLElement, tipo: Peca['tipo']) {
  peca.lastElementChild?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' })
  if (semMovimento()) return
  if (tipo === 'tambor') {
    peca.animate([{ transform: 'scale(0.955)' }, { transform: 'scale(1.012)', offset: 0.45 }, { transform: 'none' }], 210)
  } else {
    const graus = [0, 13, -10, 7, -5, 3, -1.5, 0]
    peca.animate(
      graus.map((g) => ({ transform: `perspective(26rem) rotate3d(1, 0.35, 0, ${g}deg)` })),
      { duration: 1100, easing: 'ease-out' },
    )
  }
}

export function Bateria({ proxima, tocou }: PropsInstrumento) {
  const botoes = useRef(new Map<Batida, HTMLButtonElement>())

  useEffect(() => adiantar(pecas.map(({ id }) => [id, batidas[id]])), [])

  function bater({ id, tipo, volume }: Peca) {
    disparar([id, batidas[id]], volume)
    const botao = botoes.current.get(id)
    if (botao) animar(botao, tipo)
    tocou(id)
  }

  return (
    <div role="group" aria-label="Bateria para tocar" className={estilos.bateria}>
      {pecas.map((peca) => (
        <button
          key={peca.id}
          type="button"
          ref={(botao) => {
            if (botao) botoes.current.set(peca.id, botao)
          }}
          className={cn(estilos.peca, estilos[peca.tipo], estilos[peca.id])}
          {...aoTocar(() => bater(peca))}
        >
          {peca.id === 'bumbo' && <Simbolo className={estilos.logo} />}
          {peca.id === proxima && <span className={cn(base.ponto, estilos.ponto)} />}
          <span className={estilos.nome}>{peca.nome}</span>
          <span className={estilos.brilho} />
        </button>
      ))}
    </div>
  )
}
