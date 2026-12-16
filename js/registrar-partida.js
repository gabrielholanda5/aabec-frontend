const API_BASE = "https://aabec-api.onrender.com"

const selectAtletaAmarelo = document.querySelector("#select-atleta-amarelo")
const selectPosicaoAmarelo = document.querySelector("#select-posicao-amarelo")
const btnEscalarAmarelo = document.querySelector("#btn-escalar-amarelo")
const listaEscaladosAmarelo = document.querySelector("#lista-escalados-amarelo")

const selectAtletaVermelho = document.querySelector("#select-atleta-vermelho")
const selectPosicaoVermelho = document.querySelector("#select-posicao-vermelho")
const btnEscalarVermelho = document.querySelector("#btn-escalar-vermelho")
const listaEscaladosVermelho = document.querySelector("#lista-escalados-vermelho")

const selectGol = document.querySelector("#select-gol")
const selectAssistencia = document.querySelector("#select-assistencia")
const selectCartaoAmarelo = document.querySelector("#select-cartao-amarelo")
const selectCartaoVermelho = document.querySelector("#select-cartao-vermelho")

let atletasCadastrados = []

const estadoPartida = {
  golsAmarelo: 0,
  golsVermelho: 0,
  escalados: [],        
  gols: [],             
  assistencias: [],     
  cartoesAmarelos: [],  
  cartoesVermelhos: []  
}

async function carregarAtletas() {
    try {
        const response = await fetch(`${API_BASE}/player`)
        
        if(!response.ok) {
            throw new Error("Erro ao buscar atletas na API.");
        }

        atletasCadastrados = await response.json()
        preencherSelectTimes(atletasCadastrados)
        
    } catch (erro) {
        console.error("Falha ao carregar atletas:", erro)
    }
}

function preencherSelectTimes(atletas){
    
    atletas.forEach((atleta) => {
        const optionAmarelo = document.createElement("option")
        optionAmarelo.value = atleta.id
        optionAmarelo.textContent = atleta.name
        optionAmarelo.className = "bg-[#191F2F] text-white"
        selectAtletaAmarelo.appendChild(optionAmarelo)
    })

    
    atletas.forEach((atleta) => {
        const optionVermelho = document.createElement("option")
        optionVermelho.value = atleta.id
        optionVermelho.textContent = atleta.name
        optionVermelho.className = "bg-[#191F2F] text-white"
        selectAtletaVermelho.appendChild(optionVermelho)
    })
}

carregarAtletas()