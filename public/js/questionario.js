import { perguntas } from './perguntas.js'
import { calcularPontos } from './pontuacao.js'
import { salvarResultado } from './registro.js'

const formulario = document.querySelector('#questionario')
const andamento = document.querySelector('#andamento')

const blocos = perguntas.map((pergunta, numero) => {
  const opcoes = pergunta.opcoes.map(([texto], indice) => `
    <label><input type="radio" name="p${numero}" value="${indice}" required> ${texto}</label>`)

  return `<fieldset><legend>${numero + 1}. ${pergunta.texto}</legend>${opcoes.join('')}</fieldset>`
})

formulario.insertAdjacentHTML('afterbegin', blocos.join(''))

function contarRespostas() {
  const marcadas = formulario.querySelectorAll('input:checked').length
  andamento.textContent = `${marcadas} de ${perguntas.length} respondidas`
}

formulario.addEventListener('change', contarRespostas)
contarRespostas()

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault()
  const dados = new FormData(formulario)
  const respostas = perguntas.map((_, numero) => Number(dados.get(`p${numero}`)))

  try {
    salvarResultado(calcularPontos(respostas))
  } catch {
    andamento.textContent = 'Não consegui salvar o resultado. Libere o armazenamento do site no navegador e tente de novo.'
    return
  }

  location.href = 'resultado.html'
})
