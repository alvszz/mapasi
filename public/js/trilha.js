import { trilhas, buscarTrilha } from './trilhas.js'

const conteudo = document.querySelector('#conteudo')
const trilha = buscarTrilha(new URLSearchParams(location.search).get('id'))

const itens = (lista) => lista.map((item) => `<li>${item}</li>`).join('')

if (trilha) {
  document.title = `${trilha.nome} | MapaSI`
  conteudo.innerHTML = `
    <h1>${trilha.nome}</h1>
    <p>${trilha.descricao}</p>
    <h2>No dia a dia</h2><ul>${itens(trilha.diaADia)}</ul>
    <h2>Competências</h2><ul>${itens(trilha.competencias)}</ul>
    <h2>Tecnologias para conhecer</h2><ul>${itens(trilha.tecnologias)}</ul>
    <h2>Próximos passos</h2><ol>${itens(trilha.passos)}</ol>
    <h2>Para onde procurar</h2>
    <p>${trilha.cargos}. Há um roteiro de estudos mais longo em <a href="${trilha.roteiro}">roadmap.sh</a>.</p>`
} else {
  conteudo.innerHTML = `
    <h1>Trilhas</h1>
    <ul>${itens(trilhas.map((opcao) => `<a href="trilha.html?id=${opcao.id}">${opcao.nome}</a>: ${opcao.resumo}`))}</ul>`
}
