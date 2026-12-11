# Microlição Necessidade ou desejo?- Desafio técnico TT-2

## 1. Como abrir o projeto

Não há nada para instalar: o projeto usa apenas utiliza HTML, CSS e JavaScript.

1. Baixe ou clone o repositório.
2. Abra o arquivo `index.html` no navegador (duplo clique).

Estrutura:

```
index.html        estrutura da tela
style.css         estilos (layout do computador como base, ajustes para celular)
script.js         dados do quiz e lógica
img/ilustracao.svg  ilustração da lição

```

## 2. Decisões tomadas

- **HTML, CSS e JavaScript puros** Escolhi a opção que mais uso, principalmente pela questão do tempo. Não usei Angular nem o Ionic.
- **Perguntas em um array de objetos** (`perguntas` em `script.js`): enunciado, alternativas, índice da alternativa correta e mensagens de acerto e erro. Para mudar ou acrescentar uma pergunta, basta editar o array.
- **Textos do enunciado copiados sem alteração**, inclusive as mensagens de acerto e erro.
- **Depois de responder:** as alternativas ficam bloqueadas, a correta é destacada, a errada escolhida também é marcada, aparece a mensagem de feedback e só então surge o botão "Próxima pergunta" (ou "Ver resultado", na última).
- **Resultado final:** mostra a quantidade de acertos, o resumo "Pergunta X: acertou/errou" e os botões "Continuar a trilha" e "Refazer o quiz". O estado (acertos e resultados) é zerado ao refazer.
- **"Continuar a trilha":** como não existe uma próxima lição neste desafio, o botão apenas mostra um aviso de que aqui o app abriria a próxima lição.
- **Ordem das alternativas mantida como no enunciado:** a alternativa correta é sempre a letra b. Mantive para ficar fiel ao texto fornecido (embaralhar as alternativas seria uma melhoria possível).
- **Layout:** do computador, o texto e quiz ficam lado a lado, em telas com menos de 768 px, tudo vai para uma coluna.
- **Ilustração:**  não incluí uma ilustração nesta entrega, priorizei o quiz, a acessibilidade e o relatório de testes dentro do tempo disponível. Se houvesse, ela ficaria entre o título e o texto da lição, com o `alt` descritivo.
- **Sem armazenamento de dados:** nada é salvo; o quiz recomeça ao recarregar a página.

## 3. Acessibilidade (Parte 2)

Lista do que foi feito na tela:

- Idioma da página declarado (`lang="pt-BR"`).
- HTML semântico: `header`, `main`, `article`, `section`, `footer` e hierarquia de títulos.
- Texto alternativo descritivo (`alt`) na ilustração.
- Grupo do quiz com `fieldset` e `legend`, de modo que o enunciado é lido junto com as alternativas.
- Todas as alternativas e botões são `<button>`, acessíveis por teclado (Tab, Enter e Espaço), sem depender do mouse.
- Mensagem de acerto ou erro em uma região com `aria-live="polite"` (`role="status"`), para leitores de tela anunciarem o resultado.
- Gerenciamento de foco: depois de responder, o foco vai para o botão de avançar; ao mudar de pergunta, vai para a primeira alternativa; ao mostrar o resultado, vai para o título da tela.
- Foco visível em todos os elementos interativos (`:focus-visible`).
- O acerto e o erro não dependem só de cor: há também texto de feedback e os símbolos ✓ e ✗ nas alternativas.
- Alternativas bloqueadas mantêm texto legível (cor definida, sem aparência "apagada").
- Alvos de toque com pelo menos 44 px de altura.
- Cores com bom contraste entre texto e fundo; o amarelo é usado só como detalhe, nunca como cor de texto.
- Layout responsivo com `meta viewport`, tamanhos em `rem` e imagem que se ajusta à largura.
- Respeito à preferência de movimento reduzido (`prefers-reduced-motion`).

## 4. Relatório de testes (Parte 3)

Página testada: `pagina_teste.html` ("Simulador de meta de poupança").

- defeito 1
a. título do problema: página não consegue se adaptar ao celular
b. passos para reproduzir: abrir a página no Chrome; clicar o botão do teclado "F12" ou abrir em um celular
c. resultado esperado: esperavasse que o conteúdo se adapte ao tamanho da tela do celular, ou seja, que o conteúdo "caisse" para a vertical sem uma rolagem horizontal. 
d. resultado obtido: a página parece cortada, só é possivel acessá-la através da rolagem horizontal.
e. gravidade (baixa, média ou alta): alta
f. dispositivo ou navegador usado: computador, Chrome (com o botao F12 acionado)

- defeito 2
a. título do problema: aceita valores negativos e zeros
b. passos para reproduzir: nos campos "valor da meta" e "quanto você guarda por semana", coloque números negativos ou 0.
c. resultado esperado: um aviso pedindo valores maiores que zero.
d. resultado obtido: no campo "valor semanal", ao colocar 0, aparece "Infinity semanas", com uma meta negativa, aparece um número negativo de semanas. Ao colocar numeros negativos, por exemplo no primeiro campo, o resultado também fica negativo
e. gravidade (baixa, média ou alta): alta
f. dispositivo ou navegador usado: computador, Chrome 

- defeito 3:
a. título do problema: as semanas são arredondadas para baixo
b. passos para reproduzir: ao colocar uma meta de 100, e colocar no segundo campo o número 40.
c. resultado esperado: o resultado esperado seria 3, pois em 2 semanas não seria possivel atingir os 100 de meta, o usuário, teoricamente, teria apenas 80.
d. resultado obtido: o resultado mostrou uma semana a menos que a realmente necessária
e. gravidade (baixa, média ou alta): alta
f. dispositivo ou navegador usado: computador, Chrome 

- defeito 4:
a. título do problema: o resultado não é limpo
b. passos para reproduzir: depois de calcular uma meta, o resultado é obtido, ao clicar em "limpar"
c. resultado esperado: tudo é inteiramente apagado, o resultado também deve ser incluido
d. resultado obtido: os campos são apagados, porém, a mensagem com o último resultado continua na tela
e. gravidade (baixa, média ou alta): méid
f. dispositivo ou navegador usado:

- defeito 5:
a. título do problema: o link não abre nenhuma página
b. passos para reproduzir: clicar no link "ver dicas de economia"
c. resultado esperado: abrir uma páginas com as respectivas dicas
d. resultado obtido: a página não é encontrada pelo navegador
e. gravidade (baixa, média ou alta): baixa
f. dispositivo ou navegador usado: computador, Chrome



Usei IA neste desafio? (X) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Para que usei | O que mudei ou conferi depois |
|---|---|---|---|
| Quiz | claude (Anthropic) — claude Sonnet 5.5 | revisar meu `script.js`, identificar possíveis erros e verificar a lógica das respostas | testei todo o fluxo do quiz e ajustei as regras de negócio |
| Estilo e responsividade | claude (Anthropic) — claude Sonnet 5.5 | Gerar o `style.css` e desenvolver a estilização inicial para o computador e o celular. | filtrei estilizações desnecessárias e realizei testes nos dois formatos de tela  |
| README | claude (Anthropic) — claude Sonnet 5.5 | adaptar meus textos para uma apresentação mais organizada e adequada ao README | conferi a estrutura, a formatação e o conteúdo do documento |
