export const trilhas = [
  {
    id: 'desenvolvimento',
    nome: 'Desenvolvimento de software',
    resumo: 'Criar e manter sites, aplicativos e sistemas.',
    descricao: 'Quem desenvolve transforma um problema em código que funciona e que outra pessoa consegue manter. Boa parte do tempo vai em ler código que já existe, corrigir erros e combinar detalhes com o time.',
    diaADia: ['Implementar uma tela ou uma rota de API', 'Investigar um bug que só acontece em produção', 'Revisar o código de um colega'],
    competencias: ['Lógica de programação', 'Modelagem de dados', 'Testes', 'Ler documentação em inglês'],
    tecnologias: ['HTML, CSS e JavaScript', 'TypeScript', 'Git', 'SQL', 'Um framework de back-end'],
    passos: [
      'Publique um projeto pequeno que você mesmo usaria.',
      'Aprenda o básico de Git e suba o projeto no GitHub.',
      'Escreva um teste para a parte que mais quebra.'
    ],
    cargos: 'Estágio em desenvolvimento web, front-end ou back-end',
    roteiro: 'https://roadmap.sh/full-stack'
  },
  {
    id: 'dados',
    nome: 'Dados',
    resumo: 'Organizar informação e responder perguntas com ela.',
    descricao: 'A área de dados pega registros espalhados, limpa, cruza e mostra o que eles dizem. A análise só vale quando ajuda alguém a decidir alguma coisa, então explicar o resultado faz parte do trabalho.',
    diaADia: ['Escrever consultas SQL', 'Arrumar uma planilha cheia de valores repetidos', 'Montar um painel e explicar os números'],
    competencias: ['SQL', 'Estatística básica', 'Limpeza de dados', 'Comunicar resultados'],
    tecnologias: ['SQL', 'Excel', 'Power BI', 'Python com pandas'],
    passos: [
      'Escolha uma base aberta, por exemplo no portal dados.gov.br.',
      'Responda três perguntas sobre ela usando SQL ou planilha.',
      'Monte um gráfico para cada resposta e escreva o que ele mostra.'
    ],
    cargos: 'Estágio em análise de dados ou BI',
    roteiro: 'https://roadmap.sh/data-analyst'
  },
  {
    id: 'seguranca',
    nome: 'Segurança da informação',
    resumo: 'Proteger sistemas, contas e dados.',
    descricao: 'Segurança cuida de quem pode acessar o quê, encontra falhas antes que alguém as explore e responde quando algo dá errado. Há bastante rotina e documentação, além da parte investigativa.',
    diaADia: ['Revisar as permissões de usuários', 'Analisar um alerta de login suspeito', 'Orientar o time sobre senhas e MFA'],
    competencias: ['Redes', 'Sistemas operacionais', 'Controle de acesso', 'Atenção a detalhes'],
    tecnologias: ['Linux', 'Wireshark', 'OWASP Top 10', 'Gerenciadores de identidade'],
    passos: [
      'Ative MFA nas suas contas e entenda o que ele protege.',
      'Leia o OWASP Top 10 e procure um exemplo de cada falha.',
      'Treine só em laboratórios feitos para isso, como TryHackMe.'
    ],
    cargos: 'Estágio em segurança, SOC ou gestão de acessos (IAM)',
    roteiro: 'https://roadmap.sh/cyber-security'
  },
  {
    id: 'infraestrutura',
    nome: 'Infraestrutura e nuvem',
    resumo: 'Manter servidores e redes funcionando.',
    descricao: 'Infraestrutura garante que os sistemas fiquem no ar. Envolve servidores, redes, nuvem e automação de tarefas que ninguém quer repetir à mão.',
    diaADia: ['Configurar um servidor', 'Descobrir por que um serviço caiu', 'Automatizar um backup'],
    competencias: ['Redes', 'Linux', 'Automação com scripts', 'Diagnóstico de problemas'],
    tecnologias: ['Linux', 'Docker', 'Shell script', 'AWS ou Azure', 'GitHub Actions'],
    passos: [
      'Instale um Linux em máquina virtual e use só o terminal por um dia.',
      'Coloque um site simples dentro de um container Docker.',
      'Escreva um script que faça uma tarefa que você repete.'
    ],
    cargos: 'Estágio em suporte, infraestrutura ou DevOps',
    roteiro: 'https://roadmap.sh/devops'
  },
  {
    id: 'gestao',
    nome: 'Gestão de tecnologia',
    resumo: 'Entender o negócio e organizar o trabalho do time.',
    descricao: 'Aqui o foco é descobrir o que precisa ser feito, em que ordem e por quê. A pessoa conversa com quem usa o sistema, escreve requisitos e acompanha a entrega.',
    diaADia: ['Entrevistar usuários', 'Priorizar a lista de tarefas', 'Mapear como um processo funciona hoje'],
    competencias: ['Levantamento de requisitos', 'Comunicação', 'Modelagem de processos', 'Organização'],
    tecnologias: ['Jira ou Trello', 'BPMN', 'Figma', 'Planilhas'],
    passos: [
      'Escolha um processo da sua rotina e desenhe cada etapa.',
      'Converse com três pessoas sobre um problema antes de propor solução.',
      'Organize um trabalho em grupo com um quadro de tarefas.'
    ],
    cargos: 'Estágio em análise de sistemas, produto ou projetos',
    roteiro: 'https://roadmap.sh/product-manager'
  }
]

export function buscarTrilha(id) {
  return trilhas.find((trilha) => trilha.id === id)
}
