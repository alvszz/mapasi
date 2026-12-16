# MapaSI

Aplicação web para estudantes de Sistemas de Informação que ainda não sabem qual área seguir. São 8 perguntas, e o resultado mostra a afinidade com cinco trilhas: desenvolvimento, dados, segurança, infraestrutura e gestão.

Site: https://mapasi.vercel.app

## Como testar

1. Abra https://mapasi.vercel.app e clique em **Responder o questionário**.
2. Marque uma opção em cada uma das 8 perguntas e clique em **Ver meu resultado**.
3. No resultado, abra uma trilha. A página mostra descrição, competências, tecnologias e próximos passos.
4. Volte em **Resultado** e recarregue a página. O resultado continua lá.

## Funcionalidades

- Questionário com contagem de perguntas respondidas
- Recomendação ordenada por pontuação, com aviso de empate
- Uma página de detalhes para cada trilha
- Histórico dos 10 últimos resultados, salvo no navegador, com opção de apagar

## Como a pontuação funciona

Cada opção vale 2 pontos para uma área principal e, em algumas, 1 ponto para uma segunda área. Toda pergunta tem exatamente uma opção principal por área, então nenhuma trilha sai na frente. A porcentagem é a parte dos pontos que foi para cada área.

O resultado é um ponto de partida para pesquisar, não um teste vocacional validado.

## Rodando localmente

Precisa de Python para servir os arquivos e de Node 20 ou mais recente para os testes. Não há dependências para instalar.

```bash
python -m http.server 8000 --directory public
```

Depois abra http://localhost:8000.

```bash
npm test
```

## Organização

```
public/            o site
  js/perguntas.js  perguntas e pesos
  js/trilhas.js    conteúdo das trilhas
  js/pontuacao.js  cálculo do resultado
  js/registro.js   leitura e gravação no navegador
test/              testes da pontuação
```

## Decisões

**HTML, CSS e JavaScript sem framework.** A alternativa era Next.js. São quatro páginas com conteúdo fixo, e um framework traria build e dependências sem resolver nada a mais.

**Resultados no `localStorage`.** A alternativa era um banco de dados com login. O site não pede dado pessoal nenhum e não tem servidor para manter. O custo é que o histórico não passa de um aparelho para outro.

## O que ficou de fora

Login, comparação entre trilhas lado a lado e testes de interface.
