import { test } from 'node:test'
import assert from 'node:assert/strict'
import { trilhas } from '../public/js/trilhas.js'
import { perguntas } from '../public/js/perguntas.js'
import { calcularPontos, ordenarTrilhas } from '../public/js/pontuacao.js'

const ids = trilhas.map((trilha) => trilha.id)

test('cada trilha tem os quatro tipos de informação', () => {
  for (const trilha of trilhas) {
    assert.ok(trilha.descricao)
    assert.ok(trilha.competencias.length)
    assert.ok(trilha.tecnologias.length)
    assert.ok(trilha.passos.length)
  }
})

test('toda pergunta tem uma opção principal para cada trilha', () => {
  for (const pergunta of perguntas) {
    const principais = pergunta.opcoes.map(([, principal]) => principal)
    assert.deepEqual(principais.sort(), [...ids].sort(), pergunta.texto)
  }
})

test('quem responde sempre por uma área recebe essa área em primeiro', () => {
  for (const id of ids) {
    const respostas = perguntas.map(({ opcoes }) => opcoes.findIndex(([, principal]) => principal === id))
    assert.equal(ordenarTrilhas(calcularPontos(respostas))[0].id, id)
  }
})

test('a área secundária vale um ponto', () => {
  const pontos = calcularPontos([3])
  assert.equal(pontos.infraestrutura, 2)
  assert.equal(pontos.desenvolvimento, 1)
})
