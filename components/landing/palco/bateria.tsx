import { useEffect, useRef } from 'react'
import { Simbolo } from '@/components/logo'
import { cn } from '@/lib/utils'
import type { PropsInstrumento } from './palco'
import { aoTocar, carregar, soltar } from './som'
import base from './palco.module.css'
import estilos from './bateria.module.css'

// Bateria vista por quem toca, sentado no banco. O lugar e o tamanho de cada peça estão no CSS.
//
// Os sons são gravações de uma bateria de verdade, em public/sons/bateria: Big Rusty Drums,
// da Karoryfer Samples, em domínio público (CC0). Bumbo e caixa têm duas gravações cada um,
// que se alternam: repetir sempre a mesma é o que deixa uma bateria com cara de eletrônica.
type Peca = {
  id: string
  nome: string
  tipo: 'tambor' | 'prato'
  volume: number
  lado: number // de onde vem o som, no fone: -1 esquerda, 1 direita
  sons?: string[]
}

const pecas: Peca[] = [
  { id: 'chimbal', nome: 'Chimbal', tipo: 'prato', volume: 0.95, lado: -0.4 },
  { id: 'caixa', nome: 'Caixa', tipo: 'tambor', volume: 0.66, lado: -0.1, sons: ['caixa1', 'caixa2'] },
  { id: 'bumbo', nome: 'Bumbo', tipo: 'tambor', volume: 0.9, lado: 0, sons: ['bumbo1', 'bumbo2'] },
  { id: 'tom1', nome: 'Tom 1', tipo: 'tambor', volume: 0.68, lado: -0.2 },
  { id: 'tom2', nome: 'Tom 2', tipo: 'tambor', volume: 0.68, lado: 0.2 },
  { id: 'surdo', nome: 'Surdo', tipo: 'tambor', volume: 0.8, lado: 0.4 },
  { id: 'ataque', nome: 'Prato', tipo: 'prato', volume: 0.72, lado: -0.35 },
  { id: 'conducao', nome: 'Condução', tipo: 'prato', volume: 0.85, lado: 0.45 },
]

const arquivos = ({ id, sons = [id] }: Peca) => sons.map((som) => `/sons/bateria/${som}.mp3`)

// O tambor cede com a pancada; o prato balança até parar
function animar(peca: HTMLElement, tipo: Peca['tipo']) {
  peca.lastElementChild?.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, easing: 'ease-out' })
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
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
  const botoes = useRef(new Map<string, HTMLButtonElement>())
  const batidas = useRef(0)

  useEffect(() => {
    // Ao escolher a bateria, já baixa tudo (uns 130 KB) para a primeira batida sair na hora
    pecas.flatMap(arquivos).forEach((arquivo) => void carregar(arquivo).catch(() => {}))
  }, [])

  async function soar(peca: Peca) {
    const sons = arquivos(peca)
    const pedido = performance.now()
    const som = await carregar(sons[batidas.current++ % sons.length]).catch(() => null)
    // Internet lenta: melhor calar do que soar muito depois do toque
    if (!som || performance.now() - pedido > 700) return
    // Uma pequena diferença a cada batida, como na mão de um baterista
    const jeito = 1 + (Math.random() - 0.5) * 0.02
    soltar(som, peca.volume * (0.94 + Math.random() * 0.12), { lado: peca.lado, velocidade: jeito })
  }

  function bater(peca: Peca) {
    void soar(peca)
    const botao = botoes.current.get(peca.id)
    if (botao) animar(botao, peca.tipo)
    tocou(peca.id)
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
