// As ondas do piano e do violão, calculadas na hora: não há arquivo de som para baixar.
// Cada função devolve uma onda mono, com pico em 1. Quem toca é o som.ts.

export const TAXA = 44100

const silencio = (segundos: number) => new Float32Array(Math.round(segundos * TAXA))

// Quanto sobra por amostra de algo que cai para 37% em `segundos`
const queda = (segundos: number) => Math.exp(-1 / (segundos * TAXA))

// Ruído sempre igual (sem Math.random): a mesma peça soa sempre do mesmo jeito
function ruido(semente: number) {
  let s = semente
  return () => {
    s = (Math.imul(s, 1664525) + 1013904223) | 0
    return s / 2147483648
  }
}

// Filtro simples. `abafar` tira o que está acima da frequência; `clarear`, o que está abaixo.
function abafar(onda: Float32Array, frequencia: number) {
  const k = 1 - Math.exp((-2 * Math.PI * frequencia) / TAXA)
  let y = 0
  for (let i = 0; i < onda.length; i++) onda[i] = y += k * (onda[i] - y)
  return onda
}

function clarear(onda: Float32Array, frequencia: number) {
  const k = 1 - Math.exp((-2 * Math.PI * frequencia) / TAXA)
  let y = 0
  for (let i = 0; i < onda.length; i++) onda[i] -= y += k * (onda[i] - y)
  return onda
}

// Pico em 1, começo sem estalo e final apagado aos poucos
function acabar(onda: Float32Array, final: number) {
  let pico = 0
  for (let i = 0; i < onda.length; i++) pico = Math.max(pico, Math.abs(onda[i]))
  const n = final * TAXA
  for (let i = 0; i < onda.length; i++) onda[i] *= Math.min(1, i / 24, (onda.length - i) / n) / pico
  return onda
}

function somar(onda: Float32Array, outra: Float32Array) {
  for (let n = 0; n < outra.length; n++) onda[n] += outra[n]
  return onda
}

// Soma um seno que vai sumindo. Cada ponto sai dos dois anteriores: bem mais leve que Math.sin.
function vibrar(onda: Float32Array, nota: number, forca: number, dura: number, fase: number) {
  const w = (2 * Math.PI * nota) / TAXA
  const cai = queda(dura)
  const a = 2 * cai * Math.cos(w)
  const b = -cai * cai
  let y1 = forca * Math.sin(w + fase)
  let y2 = (forca * Math.sin(fase)) / cai
  const fim = Math.min(onda.length, dura * TAXA * Math.log(forca / 0.0002)) // daí em diante não se ouve
  for (let n = 0; n < fim; n++) {
    const y = a * y1 + b * y2
    onda[n] += y
    y2 = y1
    y1 = y
  }
}

// Pancada curta de ruído, entre duas frequências
function batida(forca: number, dura: number, de: number, ate: number) {
  const onda = silencio(dura * 9)
  const chiado = ruido(4242)
  const cai = queda(dura)
  let volume = forca
  for (let n = 0; n < onda.length; n++) {
    onda[n] = chiado() * volume
    volume *= cai
  }
  return clarear(abafar(onda, ate), de)
}

// ---------- Piano ----------

// Força de cada harmônico, em decibéis, de oitava em oitava (dó 3 ao dó 6):
// o grave é mais cheio e o agudo, mais puro
const HARMONICOS = [
  [0, -5, -12, -14, -18, -20, -24, -28, -32],
  [0, -4, -14, -18, -19, -25, -26, -34, -40],
  [0, -11, -15, -23, -26, -32, -44, -56, -70],
  [0, -10, -28, -46, -60, -70, -80, -80, -80],
]

export function tecla(midi: number) {
  const onda = silencio(3.4)
  const nota = 440 * 2 ** ((midi - 69) / 12)
  const oitava = Math.min(2.999, Math.max(0, (midi - 48) / 12))
  const antes = HARMONICOS[Math.floor(oitava)]
  const depois = HARMONICOS[Math.floor(oitava) + 1]
  const rigidez = 0.0002 * 2.1 ** oitava // a corda de aço é dura: os harmônicos sobem um pouquinho

  antes.forEach((db, i) => {
    const k = i + 1
    const forca = 10 ** ((db + (depois[i] - db) * (oitava % 1)) / 20)
    const frequencia = nota * k * Math.sqrt(1 + rigidez * k * k)
    // Duas cordas quase iguais: uma some logo depois do martelo e a outra fica cantando
    vibrar(onda, frequencia, forca * 0.72, 0.4 / k ** 0.3, k * 1.7)
    vibrar(onda, frequencia + 0.32, forca * 0.28, 1.3 / k ** 0.35, k * 2.3)
  })
  return acabar(somar(onda, batida(0.5, 0.009, 180, 1500)), 1.5)
}

// ---------- Violão ----------

// Corda dedilhada (Karplus-Strong): a onda dá voltas num laço do tamanho da nota e perde
// um pouco a cada volta, mais no agudo do que no grave, como na corda de verdade.
export function corda(midi: number) {
  const nota = 440 * 2 ** ((midi - 69) / 12)

  const duracao = 9 - (midi - 40) * 0.2 // cordas graves soam por mais tempo
  const perda = 10 ** (-3 / (nota * duracao))

  // Quanto abafar por volta para o que está perto de 2 kHz durar 1,7 segundo
  const alvo = 10 ** (-3 / (nota * 1.7))
  const x = (1 / alvo ** 2 - 1) / (2 * (1 - Math.cos((2 * Math.PI * 2000) / TAXA)))
  const p = (2 + 1 / x - Math.sqrt((2 + 1 / x) ** 2 - 4)) / 2

  // Tamanho do laço: a parte inteira vira memória; a quebrada, um pequeno atraso (afinação)
  const volta = TAXA / nota - p / (1 - p)
  const tamanho = Math.floor(volta - 0.2)
  const quebra = volta - tamanho
  const c = (1 - quebra) / (1 + quebra)

  // Corda puxada perto da boca do violão, com a maciez da ponta do dedo
  const chiado = ruido(midi * 7919)
  const puxada = 0.19
  const duasVoltas = new Float32Array(tamanho * 2)
  for (let i = 0; i < duasVoltas.length; i++) {
    duasVoltas[i] = (i % tamanho < tamanho * puxada ? 1 - puxada : -puxada) + chiado() * 0.12
  }
  const laco = abafar(abafar(duasVoltas, 4800), 4800).slice(tamanho)

  const onda = silencio(3.4)
  let i = 0
  let abafada = 0
  let anterior = 0
  let afinada = 0
  for (let n = 0; n < onda.length; n++) {
    const v = laco[i]
    onda[n] = v
    abafada = (1 - p) * v + p * abafada
    afinada = c * abafada + anterior - c * afinada
    anterior = abafada
    laco[i] = perda * afinada
    if (++i === tamanho) i = 0
  }
  return acabar(onda, 1.2)
}
