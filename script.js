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
const tituloResultado= document.getElementById("titulo-resultado")
const pontuacao = document.getElementById("pontuacao")
const resumo=document.getElementById("resumo")
const botaoContinuar = document.getElementById("continuar")
const avisoTrilha = document.getElementById("aviso-trilha")
const botaoRefazer = document.getElementById("refazer")

const licao = document.getElementById("licao")
const quiz = document.getElementById("quiz")

let acertos = 0
let perguntaAtual= 0
let resultados=[]



function mostraPergunta() {
  const pergunta = perguntas[perguntaAtual]

  progresso.textContent = `Pergunta ${{perguntaAtual} + 1} de ${perguntas.length}`

  feedback.textContent =""
  feedback.className =""

  botaoProximo.hidden=true
  perguntaContainer.innerHTML=""
  
  //alternativas
  const fieldset = document.createElement("fieldset")
  const legend = document.createElement("legend")
  legend.textContent = pergunta.pergunta

  fieldset.appendChild(legend)



  //fazer um forEach, percorrendo as alternativas
  pergunta.alternativas.forEach(function(alternativa, indice) {

    const botao = document.createElement("button")
    botao.type = "button"
    botao.className = "alternativa"
    botao.textContent = `${String.fromCharCode(97 + indice)}) ${alternativa}` // a) b) c)

    botao.addEventListener("click", function () {
      verificarResposta(indice, botao)
    })

    fieldset.appendChild(botao)
  })

    perguntaContainer.appendChild(fieldset)
}

//verificar se a resposta está correta
function verificarResposta(indiceEscolhido, botaoEscolhido) {

    const pergunta = perguntas[perguntaAtual]
    const acertou = indiceEscolhido === pergunta.respostaCorreta

    const botoes = perguntaContainer.querySelectorAll(".alternativa")

    botoes.forEach(function (botao, indice) {
    botao.disabled = true

    if (indice === pergunta.respostaCorreta) {
      botao.classList.add("correta")
    }
  })

  if (!acertou) {
    botaoEscolhido.classList.add("errada")
  }

  resultados.push(acertou)

  if (acertou) {
    acertos++
    feedback.textContent = pergunta.mensagemAcerto
    feedback.className = "feedback-acerto"
  } else {
    feedback.textContent = pergunta.mensagemErro
    feedback.className = "feedback-erro"
  }

  botaoProximo.textContent =
    perguntaAtual === perguntas.length - 1 ? "Ver resultado" : "Próxima pergunta"

  botaoProximo.hidden = false

  botaoProximo.focus()
}


//avança
botaoProximo.addEventListener ("click", function () {
  if (perguntaAtual< perguntas.length - 1) {
    perguntaAtual++
    mostraPergunta()
    perguntaContainer.querySelector(".alternativa").focus()
  } else {
    mostraResultado()
  }
})


//resultado
function mostraResultado() {
  licao.hidden = true
  quiz.hidden = true
  telaResultado.hidden = false

  pontuacao.textContent = `${acertos} de ${perguntas.length} acertos no quiz`

  resumo.innerHTML = ""
  resultados.forEach(function (acertou, indice) {
    const item = document.createElement("li")
    item.textContent = `Pergunta ${indice + 1}: ${acertou ? "acertou" : "errou"}`
    resumo.appendChild(item)
  })

  avisoTrilha.textContent = ""
  tituloResultado.focus()
}


//refazer
botaoRefazer.addEventListener("click", function () {
  perguntaAtual = 0
  acertos = 0
  resultados = []

  telaResultado.hidden = true
  licao.hidden = false
  quiz.hidden = false

  mostraPergunta()
  perguntaContainer.querySelector(".alternativa").focus()
})

//opção de continuar
botaoContinuar.addEventListener("click", function () {
  avisoTrilha.textContent = "aqui o app abriria a lição 4"
})


mostraPergunta()

//mostra as perguntas
//vericar se as respoostas estão certas -
//avançar as perguntas - 
//mostrar a tela do resultado
//ainda tem que dar pra refazer o quiz

