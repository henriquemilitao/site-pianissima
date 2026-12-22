// As ondas do piano, do violão e da bateria, calculadas na hora: não há arquivo de som para baixar.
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

// ---------- Bateria ----------

// Modos de vibração de uma pele redonda: nota, força e duração de cada um
const MODOS = [
  [1, 1, 1],
  [1.59, 0.75, 0.55],
  [2.14, 0.65, 0.42],
  [2.65, 0.55, 0.34],
  [3.16, 0.5, 0.27],
  [4.15, 0.45, 0.2],
  [5.4, 0.4, 0.14],
  [6.8, 0.3, 0.1],
]

// Tom e surdo: a nota nasce mais alta e assenta logo depois da pancada da baqueta
function tambor(nota: number, dura: number, segundos: number) {
  const onda = silencio(segundos)
  for (const [vezes, forca, duraModo] of MODOS) {
    const cai = queda(dura * duraModo)
    const assenta = queda(0.045)
    let volume = forca
    let sobe = 0.36
    let fase = 0
    for (let n = 0; n < onda.length; n++) {
      fase += (2 * Math.PI * nota * vezes * (1 + sobe)) / TAXA
      onda[n] += Math.sin(fase) * volume
      volume *= cai
      sobe *= assenta
    }
  }
  return acabar(encorpar(somar(onda, batida(1.6, 0.007, 600, 5200)), 0.9), 0.1)
}

// Achata os picos: o som fica mais cheio e aparece melhor em alto-falante pequeno
function encorpar(onda: Float32Array, forca: number) {
  for (let n = 0; n < onda.length; n++) onda[n] = Math.tanh(onda[n] * forca)
  return onda
}

// O alto-falante do celular não toca o grave do bumbo: a batida do pedal (médio e agudo)
// é o que se ouve nele; no fone e no computador o grave aparece.
function bumbo() {
  const onda = silencio(0.6)
  let fase = 0
  let faseMedio = 0
  for (let n = 0; n < onda.length; n++) {
    const t = n / TAXA
    fase += (2 * Math.PI * (53 + 120 * Math.exp(-t / 0.024))) / TAXA
    faseMedio += (2 * Math.PI * (230 + 520 * Math.exp(-t / 0.014))) / TAXA
    onda[n] = 0.85 * Math.sin(fase) * Math.exp(-t / 0.115) + 1.15 * Math.sin(faseMedio) * Math.exp(-t / 0.045)
  }
  return acabar(encorpar(somar(onda, batida(2.6, 0.006, 700, 4200)), 1.8), 0.1)
}

function caixa() {
  const esteira = silencio(0.5)
  const chiado = ruido(77)
  for (let n = 0; n < esteira.length; n++) {
    const t = n / TAXA
    esteira[n] = chiado() * (0.8 * Math.exp(-t / 0.08) + 1.1 * Math.exp(-t / 0.014))
  }
  clarear(abafar(esteira, 7500), 950)
  for (let n = 0; n < esteira.length; n++) {
    const t = n / TAXA
    const tom = 0.5 * Math.sin(2 * Math.PI * 192 * t) * Math.exp(-t / 0.06) + 0.34 * Math.sin(2 * Math.PI * 335 * t) * Math.exp(-t / 0.04)
    esteira[n] += tom
  }
  return acabar(encorpar(esteira, 1.5), 0.1)
}

// Pratos: dezenas de notas que não combinam entre si, com as agudas sumindo primeiro
type Prato = { notas: number; de: number; ate: number; dura: number; ar: number; toque: number; brilho: number; segundos: number }

function metal({ notas, de, ate, dura, ar, toque, brilho, segundos }: Prato) {
  const onda = silencio(segundos)
  const sorte = ruido(notas * 131)
  for (let k = 0; k < notas; k++) {
    const nota = de * (ate / de) ** ((k + 0.5 + sorte() * 0.5) / notas)
    const forca = 0.6 + 0.4 * sorte()
    vibrar(onda, nota, forca, dura * (de / nota) ** 0.4, k)
  }
  const caiAr = queda(dura * 0.4)
  let volumeAr = ar * Math.sqrt(notas)
  for (let n = 0; n < onda.length; n++) {
    onda[n] += sorte() * volumeAr
    volumeAr *= caiAr
  }
  somar(onda, batida(toque * Math.sqrt(notas), 0.004, 1200, 7000))
  return acabar(clarear(clarear(onda, brilho), brilho), segundos * 0.3)
}

export const batidas = {
  bumbo,
  caixa,
  surdo: () => tambor(82, 0.24, 1.1),
  tom2: () => tambor(118, 0.19, 0.9),
  tom1: () => tambor(158, 0.16, 0.8),
  chimbal: () => metal({ notas: 26, de: 2600, ate: 10500, dura: 0.09, ar: 0.5, toque: 0.5, brilho: 3800, segundos: 0.4 }),
  ataque: () => metal({ notas: 54, de: 380, ate: 9000, dura: 1.25, ar: 0.55, toque: 0.5, brilho: 1000, segundos: 2.4 }),
  conducao: () => metal({ notas: 30, de: 470, ate: 8200, dura: 1.4, ar: 0.1, toque: 5, brilho: 500, segundos: 2.2 }),
}

export type Batida = keyof typeof batidas
