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

function renderizarEscalacoes() {
    listaEscaladosAmarelo.innerHTML = ""
    listaEscaladosVermelho.innerHTML = ""

    estadoPartida.escalados
        .filter((item) => item.teamName === "TIME_AMARELO")
        .forEach((item) => {
            listaEscaladosAmarelo.appendChild(criarCardEscalado(item))
        })

    estadoPartida.escalados
        .filter((item) => item.teamName === "TIME_VERMELHO")
        .forEach((item) => {
            listaEscaladosVermelho.appendChild(criarCardEscalado(item))
        })

}

function removerEscalado(playerId){
    estadoPartida.escalados = estadoPartida.escalados.filter((item) => {
        return String(item.playerId) !== String(playerId) 
    })

    renderizarEscalacoes()
}

function criarCardEscalado(item) {
    const card = document.createElement("div")
    card.className = "flex items-center justify-between bg-[#20273B] border border-[#2E3854] p-2 rounded-lg"

    const esquerda = document.createElement("div")
    esquerda.className = "flex items-center gap-2"

    const badgePosicao = document.createElement("div")
    badgePosicao.className = "bg-[#4EDEA3]/20 border border-[#4EDEA3]/30 px-1.5 py-0.5 rounded-md"

    const textoPosicao = document.createElement("p")
    textoPosicao.className ="text-[#4EDEA3] font-bold text-[10px]"
    textoPosicao.textContent = item.position
    badgePosicao.appendChild(textoPosicao)

    const boxNome = document.createElement("div")
    const nomeEl = document.createElement("p")
    nomeEl.className = "text-[#DCE2F7] font-bold text-base"
    nomeEl.textContent = item.name
    boxNome.appendChild(nomeEl)

    esquerda.append(badgePosicao, boxNome)

    const boxBotao = document.createElement("div")
    const btnRemover = document.createElement("button")
    btnRemover.type ="button"
    btnRemover.addEventListener("click", () => removerEscalado(item.playerId))

    const iconeX = document.createElement("img")
    iconeX.src = "../assets/icone-x.svg"
    iconeX.alt = "Ícone X"
    iconeX.className = "cursor-pointer"
    btnRemover.appendChild(iconeX)
    boxBotao.appendChild(btnRemover)

    card.append(esquerda, boxBotao)
    return card
}

function escalarJogador(teamName) {
    const isAmarelo = teamName === "TIME_AMARELO"
    const selectAtleta = isAmarelo ? selectAtletaAmarelo : selectAtletaVermelho
    const selectPosicao = isAmarelo ? selectPosicaoAmarelo : selectPosicaoVermelho

    const atletaId = selectAtleta.value
    const posicao = selectPosicao.value

    if (!atletaId || !posicao) {
        alert("Selecione o atleta e a posição.")
        return
    }

    const jaEscalado = estadoPartida.escalados.some(
        (item) => String(item.playerId) === String(atletaId)
    )

    if (jaEscalado) {
        alert("Este atleta já está escalado nesta partida.")
        return
    }

    const atletaSelecionado = atletasCadastrados.find(
        (atleta) => String(atleta.id) === String(atletaId)
    )

    if (!atletaSelecionado) return

    estadoPartida.escalados.push({
        playerId: atletaSelecionado.id,
        name: atletaSelecionado.name,
        teamName,
        position: posicao,
        goals: 0,
        assists: 0,
        yellowCards: 0,
        redCards: 0
    })

    selectAtleta.value = ""
    selectPosicao.value = ""

    renderizarEscalacoes()
}

btnEscalarAmarelo.addEventListener("click", () => escalarJogador("TIME_AMARELO"))
btnEscalarVermelho.addEventListener("click", () => escalarJogador("TIME_VERMELHO"))

carregarAtletas()