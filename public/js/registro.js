const CHAVE = 'mapasi:resultados'
const LIMITE = 10

export function lerResultados() {
  // O armazenamento pode estar bloqueado ou ter sido editado à mão.
  try {
    const salvos = JSON.parse(localStorage.getItem(CHAVE))
    return Array.isArray(salvos) ? salvos : []
  } catch {
    return []
  }
}

export function salvarResultado(pontos) {
  const resultados = [{ data: new Date().toISOString(), pontos }, ...lerResultados()]
  localStorage.setItem(CHAVE, JSON.stringify(resultados.slice(0, LIMITE)))
}

export function apagarResultados() {
  localStorage.removeItem(CHAVE)
}
