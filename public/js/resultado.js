import { ordenarTrilhas } from './pontuacao.js'
import { lerResultados, apagarResultados } from './registro.js'

const resumo = document.querySelector('#resumo')
const lista = document.querySelector('#ranking')
const historico = document.querySelector('#historico')

const resultados = lerResultados()
const formatarData = (data) => new Date(data).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })

function mostrarRanking(resultado) {
  const ranking = ordenarTrilhas(resultado.pontos)
  const empatadas = ranking.filter((trilha) => trilha.pontos === ranking[0].pontos)
  const nomes = empatadas.map((trilha) => trilha.nome).join(' e ')

  resumo.textContent = empatadas.length > 1
    ? `Deu empate entre ${nomes}. Vale olhar as duas com calma.`
    : `Suas respostas puxaram mais para ${nomes}.`

  lista.innerHTML = ranking.map((trilha) => `
    <li>
      <a href="trilha.html?id=${trilha.id}">${trilha.nome}</a>
      <span>${trilha.percentual}%</span>
      <div class="barra" aria-hidden="true"><div style="width: ${trilha.percentual}%"></div></div>
      <p>${trilha.resumo}</p>
    </li>`).join('')
}

if (resultados.length === 0) {
  resumo.innerHTML = 'Você ainda não respondeu. <a href="questionario.html">Responder o questionário</a>.'
  document.querySelector('#anteriores').hidden = true
} else {
  mostrarRanking(resultados[0])

  historico.innerHTML = resultados.map((resultado, indice) => `
    <li><button type="button" data-indice="${indice}">${formatarData(resultado.data)}</button>
    ${ordenarTrilhas(resultado.pontos)[0].nome}</li>`).join('')
}

historico.addEventListener('click', (evento) => {
  const botao = evento.target.closest('button')
  if (!botao) return

  mostrarRanking(resultados[botao.dataset.indice])
  resumo.scrollIntoView()
})

document.querySelector('#apagar').addEventListener('click', () => {
  if (!confirm('Apagar todos os resultados salvos neste navegador?')) return
  apagarResultados()
  location.reload()
})
