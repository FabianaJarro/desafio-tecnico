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
- **Ilustração:**  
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
- Cores com bom contraste entre texto e fundo; o amarelo é usado só como detalhe, nunca como cor de texto. Conferido com: PREENCHER (por exemplo, Lighthouse do Chrome ou WebAIM Contrast Checker).
- Layout responsivo com `meta viewport`, tamanhos em `rem` e imagem que se ajusta à largura.
- Respeito à preferência de movimento reduzido (`prefers-reduced-motion`).

## 4. Relatório de testes (Parte 3)

Página testada: `pagina_teste.html` ("Simulador de meta de poupança").



Usei IA neste desafio? (X) Sim ( ) Não

| Parte do desafio | Ferramenta de IA (nome e versão) | Para que usei | O que mudei ou conferi depois |
|---|---|---|---|

| Quiz | Claude (Anthropic), Claude Sonnet 5.5 | Revisar meu `script.js`, apontar erros e verficar se a resposta do problema estava correta | testei o fluxo todo e ajustei as regras de negócio |
| Estilo e responsividade | Claude (Anthropic), Claude Sonnet 5.5 | Gerar o `style.css` e ajustá-lo para o layout do computador como base | filtrei estilizações desnecessárias e fiz testes tanto para o computador e celular |
| README | Claude (Anthropic), Claude Sonnet 5.5 | Adaptar meu texto a um formato mais limpo, próprio para o README| conferi o formato do documento e o texto |

