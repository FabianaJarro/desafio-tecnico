const perguntas = [
  //as alternativas certas, em todas, é a B

  {
    pergunta: "Qual destes itens é uma necessidade para o Lucas?",
    alternativas: [
      "Uma capa nova para o celular",
      "O caderno para as aulas",
      "Um lanche na cantina"
    ],
    respostaCorreta: 1,
    mensagemAcerto: "Acertou! O caderno é essencial para os estudos.",
    mensagemErro: "Ainda não. Esse item pode esperar; o caderno é essencial para os estudos."
  },

  {
    pergunta: "Qual atitude ajuda a separar necessidade de desejo antes de comprar?",
    alternativas: [
      "Comprar logo para não perder a promoção",
      "Esperar 48 horas e perguntar se precisa mesmo",
      "Comprar o que os amigos têm"
    ],
    respostaCorreta: 1,
    mensagemAcerto: "Isso! Esperar ajuda a evitar compras por impulso.",
    mensagemErro: "Ainda não. Dar um tempo antes de comprar ajuda a decidir melhor."
  },

  {
    pergunta: "Bianca tem R$ 50,00 de mesada. Ela precisa pagar R$ 20,00 de condução nesta semana e quer um lanche de R$ 35,00. O que faz mais sentido?",
    alternativas: [
      "Comprar o lanche e ver depois como paga a condução",
      "Pagar a condução e usar o que sobra com o lanche ou guardar",
      "Pedir dinheiro emprestado para fazer os dois"
    ],
    respostaCorreta: 1,
    mensagemAcerto: "Muito bem! Primeiro a necessidade, depois o desejo.",
    mensagemErro: "Ainda não. A condução é uma necessidade e vem antes do lanche."
  }
]

//conectar o js ao html


const progresso = document.getElementById("progresso")
const perguntaContainer = document.getElementById("pergunta-container")
const feedback = document.getElementById("feedback")
const botaoProximo = document.getElementById("proximo")
const telaResultado = document.getElementById("resultado")
const pontuacao = document.getElementById("pontuacao")
const botaoRefazer = document.getElementById("refazer")

const licao = document.getElementById("licao")
const quiz = document.getElementById("quiz")

let acertos = 0;



function mostraPergunta() {
  const pergunta = perguntas[0]

  progresso.textContent = `Pergunta ${[0] + 1} de ${perguntas.length}`;

  feedback.textContent =""
  feedback.className =""

  botaoProximo.hidden=true
  perguntaContainer.innerHTML=""
  
  //alternativas
  const fieldset = document.createElement("fieldset");
  const legend = document.createElement("legend");
  legend.textContent = pergunta.pergunta;

  fieldset.appendChild(legend);



  //fazer um forEach, percorrendo as alternativas
  pergunta.alternativas.forEach(function(alternativa, indice) {

    const input = document.createElement("input");

    input.type = "radio";
    input.name = "resposta";
    input.id = `resposta-${indice}`;
    input.value = indice

    const label = document.createElement("label");

    label.htmlFor = input.id;
    label.textContent = alternativa;

    //verifica a resposta que foi escolhida
    input.addEventListener("change", function() {
        verificarResposta(indice, input);
      });

    fieldset.appendChild(input);
    fieldset.appendChild(label);

    });

    perguntaContainer.appendChild(fieldset);
}

//verificar se a resposta está correta, avaçar as perguntas
//mostrar a tela do resultado
//ainda tem que dar pra refazer o quiz

