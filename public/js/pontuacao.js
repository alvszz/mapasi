import { trilhas } from './trilhas.js'
import { perguntas } from './perguntas.js'

const PONTOS_PRINCIPAL = 2
const PONTOS_SECUNDARIA = 1

export function calcularPontos(respostas) {
  const pontos = Object.fromEntries(trilhas.map((trilha) => [trilha.id, 0]))

  respostas.forEach((escolha, indice) => {
    const [, principal, secundaria] = perguntas[indice].opcoes[escolha]
    pontos[principal] += PONTOS_PRINCIPAL
    if (secundaria) pontos[secundaria] += PONTOS_SECUNDARIA
  })

  return pontos
}

export function ordenarTrilhas(pontos) {
  const total = Object.values(pontos).reduce((soma, valor) => soma + valor, 0)

  return trilhas
    .map((trilha) => ({
      ...trilha,
      pontos: pontos[trilha.id],
      percentual: total ? Math.round((pontos[trilha.id] / total) * 100) : 0
    }))
    .sort((a, b) => b.pontos - a.pontos)
}
