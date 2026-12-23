// Saída de som dos instrumentos da página inicial e a regra de quando a nota sai.

import { TAXA } from './ondas'

let ctx: AudioContext | undefined
let mesa: GainNode
let descanso = 0

// O eco curto de uma sala, para o som não ficar seco
function sala(audio: AudioContext) {
  const eco = audio.createBuffer(2, audio.sampleRate * 0.7, audio.sampleRate)
  for (const canal of [0, 1]) {
    const onda = eco.getChannelData(canal)
    let macio = 0
    for (let i = 0; i < onda.length; i++) {
      macio += 0.45 * ((Math.random() * 2 - 1) * Math.exp(-i / (0.13 * audio.sampleRate)) - macio)
      onda[i] = macio
    }
  }
  return new ConvolverNode(audio, { buffer: eco })
}

// Cria o áudio, ou acorda se estiver parado. Só funciona dentro de um toque ou clique:
// antes disso o navegador não deixa nenhuma página fazer som.
export function ligarSom() {
  if (!ctx) {
    // iPhone no silencioso: sem isto o instrumento fica mudo. "playback" é como tocam música e vídeo.
    const sessao = (navigator as Navigator & { audioSession?: { type: string } }).audioSession
    if (sessao) sessao.type = 'playback'

    ctx = new AudioContext()
    mesa = ctx.createGain()
    // Segura os picos quando muitas notas soam juntas, para não estourar o alto-falante
    const limite = new DynamicsCompressorNode(ctx, { threshold: -9, knee: 6, ratio: 14, attack: 0.002, release: 0.16 })
    mesa.connect(limite).connect(ctx.destination)
    mesa.connect(sala(ctx)).connect(new GainNode(ctx, { gain: 0.16 })).connect(limite)
  }
  if (ctx.state !== 'running') void ctx.resume()

  // Sem ninguém tocando, desliga: não gasta bateria e devolve o som aos outros aplicativos
  window.clearTimeout(descanso)
  descanso = window.setTimeout(() => void ctx?.suspend(), 8000)

  return { ctx, mesa }
}

export const somLigado = () => ctx?.state === 'running'

// ---------- Sons calculados (piano e violão) ----------

// Cada som é calculado uma vez só e fica guardado
export type Som = [nome: string, criar: () => Float32Array]
const prontos = new Map<string, AudioBuffer>()

export function preparar([nome, criar]: Som) {
  let som = prontos.get(nome)
  if (!som) {
    const onda = criar()
    som = new AudioBuffer({ length: onda.length, sampleRate: TAXA })
    som.getChannelData(0).set(onda)
    prontos.set(nome, som)
  }
  return som
}

// Vai calculando os sons que ainda não foram pedidos, um por vez, para saírem sem atraso.
// Devolve a função que interrompe.
export function adiantar(sons: Som[]) {
  let i = 0
  let espera = window.setTimeout(function proximo() {
    const som = sons[i++]
    if (!som) return
    preparar(som)
    espera = window.setTimeout(proximo, 10)
  }, 0)
  return () => window.clearTimeout(espera)
}

// ---------- Sons gravados (bateria) ----------

const gravados = new Map<string, Promise<AudioBuffer>>()

// Baixa e guarda. O mp3 ganha um silêncio no começo, que varia de navegador para navegador:
// ele é cortado aqui para a batida sair na hora do toque.
export function carregar(endereco: string) {
  let som = gravados.get(endereco)
  if (!som) {
    const { ctx } = ligarSom()
    som = fetch(endereco)
      .then((resposta) => resposta.arrayBuffer())
      .then((dados) => ctx.decodeAudioData(dados))
      .then((inteiro) => {
        const onda = inteiro.getChannelData(0)
        const inicio = Math.max(0, onda.findIndex((v) => Math.abs(v) > 0.02) - 20)
        const cortado = new AudioBuffer({ length: onda.length - inicio, sampleRate: inteiro.sampleRate })
        cortado.getChannelData(0).set(onda.subarray(inicio))
        return cortado
      })
    som.catch(() => gravados.delete(endereco)) // sem internet: tenta de novo no próximo toque
    gravados.set(endereco, som)
  }
  return som
}

// ---------- Tocar ----------

type Opcoes = { espera?: number; saida?: AudioNode; lado?: number; velocidade?: number }

// Toca um som. Devolve a função que o cala, para as cordas do violão.
export function soltar(som: AudioBuffer, volume: number, { espera = 0, saida, lado = 0, velocidade = 1 }: Opcoes = {}) {
  const { ctx, mesa } = ligarSom()
  const fonte = new AudioBufferSourceNode(ctx, { buffer: som, playbackRate: velocidade })
  const ganho = new GainNode(ctx, { gain: volume })
  fonte.connect(ganho).connect(new StereoPannerNode(ctx, { pan: lado })).connect(saida ?? mesa)
  fonte.start(ctx.currentTime + espera)
  return (daqui = 0, suave = 0.012) => {
    const quando = ctx.currentTime + daqui
    ganho.gain.setTargetAtTime(0, quando, suave)
    fonte.stop(quando + suave * 8)
  }
}

// Quando a nota sai:
// - mouse: ao apertar;
// - dedo, na primeira vez: ao soltar. É o que libera o som no celular, e quem só está
//   rolando a página por cima do instrumento não faz barulho;
// - dedo, com o som já ligado: assim que encosta, e com vários dedos ao mesmo tempo;
// - teclado (Enter ou espaço): no clique que o navegador gera.
let jaSoou = false

export function aoTocar<E extends Element>(tocar: (evento: React.MouseEvent<E>) => void) {
  return {
    onPointerDown(evento: React.PointerEvent<E>) {
      jaSoou = evento.pointerType === 'mouse' ? evento.button === 0 : somLigado()
      if (jaSoou) tocar(evento)
    },
    onClick(evento: React.MouseEvent<E>) {
      if (evento.detail === 0 || !jaSoou) tocar(evento)
    },
  }
}
