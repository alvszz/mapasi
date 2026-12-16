// Cada opção é [texto, área principal, área secundária]. A principal vale 2 pontos e a secundária 1.
export const perguntas = [
  {
    texto: 'Num trabalho em grupo, qual parte você pega primeiro?',
    opcoes: [
      ['Programar a solução', 'desenvolvimento'],
      ['Juntar e conferir as informações', 'dados'],
      ['Dividir as tarefas e cobrar os prazos', 'gestao'],
      ['Montar o ambiente para todo mundo rodar', 'infraestrutura', 'desenvolvimento'],
      ['Procurar onde a solução pode falhar', 'seguranca']
    ]
  },
  {
    texto: 'O computador de um amigo está com um problema estranho. O que você faz?',
    opcoes: [
      ['Verifico se não é vírus ou conta invadida', 'seguranca'],
      ['Vou olhando rede, drivers e sistema até achar', 'infraestrutura'],
      ['Pergunto o que mudou e anoto os passos que dão erro', 'gestao', 'dados'],
      ['Escrevo um script para resolver de vez', 'desenvolvimento', 'infraestrutura'],
      ['Procuro um padrão: quando acontece e com que frequência', 'dados']
    ]
  },
  {
    texto: 'Qual disciplina ou assunto te prende mais?',
    opcoes: [
      ['Banco de dados e estatística', 'dados'],
      ['Algoritmos e programação', 'desenvolvimento'],
      ['Redes e sistemas operacionais', 'infraestrutura', 'seguranca'],
      ['Administração e engenharia de requisitos', 'gestao'],
      ['Criptografia e ataques que viram notícia', 'seguranca']
    ]
  },
  {
    texto: 'O que te deixa mais satisfeito no fim do dia?',
    opcoes: [
      ['Tudo rodando sem ninguém precisar mexer', 'infraestrutura'],
      ['Uma tela nova funcionando', 'desenvolvimento'],
      ['O time sabendo exatamente o que fazer amanhã', 'gestao'],
      ['Ter fechado uma brecha antes de virar problema', 'seguranca'],
      ['Um número que explica algo que ninguém entendia', 'dados']
    ]
  },
  {
    texto: 'Como você prefere passar a maior parte do tempo de trabalho?',
    opcoes: [
      ['Conversando com pessoas e alinhando ideias', 'gestao'],
      ['Escrevendo código', 'desenvolvimento'],
      ['Investigando registros atrás de algo suspeito', 'seguranca', 'dados'],
      ['Explorando planilhas e gráficos', 'dados'],
      ['No terminal, configurando serviços', 'infraestrutura']
    ]
  },
  {
    texto: 'Qual desses erros mais te incomodaria cometer?',
    opcoes: [
      ['Entregar algo que ninguém tinha pedido', 'gestao'],
      ['Tirar uma conclusão errada dos dados', 'dados'],
      ['Deixar o sistema fora do ar', 'infraestrutura'],
      ['Deixar uma senha exposta', 'seguranca'],
      ['Publicar código que quebra para o usuário', 'desenvolvimento']
    ]
  },
  {
    texto: 'Você tem um sábado livre para aprender algo. O que escolhe?',
    opcoes: [
      ['Fazer um joguinho ou um site', 'desenvolvimento'],
      ['Um desafio de invasão em laboratório', 'seguranca'],
      ['Subir um servidor em casa', 'infraestrutura'],
      ['Analisar dados de um assunto que você gosta', 'dados'],
      ['Planejar um produto e testar a ideia com conhecidos', 'gestao', 'desenvolvimento']
    ]
  },
  {
    texto: 'Que pergunta você gostaria de responder no trabalho?',
    opcoes: [
      ['Quem deveria ter acesso a isso?', 'seguranca', 'gestao'],
      ['Como faço isso funcionar?', 'desenvolvimento'],
      ['O que os números mostram?', 'dados'],
      ['Isso aguenta mil pessoas ao mesmo tempo?', 'infraestrutura'],
      ['Vale a pena construir isso?', 'gestao']
    ]
  }
]
