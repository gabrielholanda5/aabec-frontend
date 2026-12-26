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
const btnAdicionarGol = document.querySelector("#btn-adicionar-gol")
const listaGol = document.querySelector("#lista-gol")

const selectAssistencia = document.querySelector("#select-assistencia")
const btnAdicionarAssistencia = document.querySelector("#btn-adicionar-assistencia")
const listaAssistencia = document.querySelector("#lista-assistencia")

const selectCartaoAmarelo = document.querySelector("#select-cartao-amarelo")
const listaCartaoAmarelo = document.querySelector("#lista-cartao-amarelo")

const selectCartaoVermelho = document.querySelector("#select-cartao-vermelho")
const listaCartaoVermelho = document.querySelector("#lista-cartao-vermelho")

const placarAmarelo = document.querySelector("#placar-amarelo")
const placarVermelho = document.querySelector("#placar-vermelho")

const btnSalvarSumula = document.querySelector("#btn-salvar-sumula")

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
        atualizarSelects()
        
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
    
    atualizarSelects()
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

function preencherSelectComEscalados(selectGAC){

    selectGAC.innerHTML = `<option value="" disabled selected class="bg-[#191F2F] text-[#9BA6C1]">
                                Selecionar atleta cadastrado...
                            </option>`

    estadoPartida.escalados.forEach((item) => {
        const option = document.createElement("option")
        option.value = item.playerId
        option.textContent = `${item.name} (${item.teamName === "TIME_AMARELO" ? "Amarelo" : "Vermelho"})`
        option.className = "bg-[#191F2F] text-white"
        selectGAC.appendChild(option)
    })
}

function atualizarSelects() {
    preencherSelectComEscalados(selectGol)
    preencherSelectComEscalados(selectAssistencia)
    preencherSelectComEscalados(selectCartaoAmarelo)
    preencherSelectComEscalados(selectCartaoVermelho)
}

function buscarEscalado(playerId) {
    return estadoPartida.escalados.find((item) => String(item.playerId) === String(playerId))
}

function adicionarGol() {
    const atleta = buscarEscalado(selectGol.value)
    if (!atleta) return alert("Nenhum jogador selecionado.")

    estadoPartida.gols.push({
        id: crypto.randomUUID(),
        playerId: atleta.playerId,
        name: atleta.name,
        teamName: atleta.teamName
    })

    selectGol.value = ""
    renderizarGols()
}

function renderizarGols() {
    listaGol.innerHTML = ""
    estadoPartida.gols.forEach((gol) => {
        const card = document.createElement("div")
        card.className = "flex items-center justify-between bg-[#20273B] border border-[#2E3854] p-2 rounded-lg"
        card.innerHTML = `
            <div class="flex items-center gap-2">
                <div class="bg-[#4EDEA3]/20 h-7 w-7 rounded-full flex items-center justify-center">
                    <img src="../assets/icone-bola2.svg" alt="Ícone Bola" class="h-4 w-4">
                </div>
                <p class="text-[#DCE2F7] font-bold text-base">${gol.name}</p>
            </div>
        `
        const btnRemover = document.createElement("button")
        btnRemover.type = "button"
        btnRemover.innerHTML = `<img src="../assets/icone-x.svg" alt="Remover" class="cursor-pointer">`
        btnRemover.addEventListener("click", () => {
            estadoPartida.gols = estadoPartida.gols.filter((item) => item.id !== gol.id)
            renderizarGols()
        })
        card.appendChild(btnRemover)
        listaGol.appendChild(card)
    })
}

function adicionarAssistencia(){
    const atleta = buscarEscalado(selectAssistencia.value)

    if(!atleta){
        return alert ("Nenhum jogador selecionado.")
    }

    estadoPartida.assistencias.push({
        id: crypto.randomUUID(),
        playerId: atleta.playerId,
        name: atleta.name,
        teamName: atleta.teamName
    })

    selectAssistencia.value = ""
    renderizarAssistencia()
}

function renderizarAssistencia(){
    listaAssistencia.innerHTML = ""

    estadoPartida.assistencias.forEach((assistencia) => {
        const card = document.createElement("div")
        card.className = "flex items-center justify-between bg-[#20273B] border border-[#2E3854] p-2 rounded-lg"
        card.innerHTML = `
                <div class="flex items-center gap-2">
                    <div class="bg-[#94DE2D]/20 h-7 w-7 rounded-full flex items-center justify-center">
                        <img src="../assets/icone-assistencia.svg" alt="Ícone Assistencia" class="h-4 w-4">
                    </div>
                    <div>
                        <p class="text-[#DCE2F7] font-bold text-base">${assistencia.name}</p>
                    </div>
                </div>
            `
        const btnRemover = document.createElement("button")
        btnRemover.type = "button"
        btnRemover.innerHTML = `<img src="../assets/icone-x.svg" alt="Remover" class="cursor-pointer">`
        btnRemover.addEventListener("click", () => {
            estadoPartida.assistencias = estadoPartida.assistencias.filter((item) => item.id !== assistencia.id)
            renderizarAssistencia()
        })

        card.appendChild(btnRemover)
        listaAssistencia.appendChild(card)
    })
}

function adicionarCartaoAmarelo(){
    const atleta = buscarEscalado(selectCartaoAmarelo.value)

    if(!atleta) return

    estadoPartida.cartoesAmarelos.push({
        id: crypto.randomUUID(),
        playerId: atleta.playerId,
        name: atleta.name,
        position: atleta.position,
        teamName: atleta.teamName
    })

    selectCartaoAmarelo.value = ""
    renderizarCartaoAmarelo()
}

function renderizarCartaoAmarelo(){
    listaCartaoAmarelo.innerHTML = ""

    estadoPartida.cartoesAmarelos.forEach((cartao) => {
        const card = document.createElement("div")
        card.className = "flex items-center justify-between bg-[#20273B] border border-[#2E3854] p-2 rounded-lg"
        card.innerHTML = `
            <div class="flex items-center gap-2">
                <div class="bg-[#4EDEA3]/20 border border-[#4EDEA3]/30 px-1.5 py-0.5 rounded-md">
                    <p class="text-[#4EDEA3] font-bold text-[10px]">${cartao.position}</p>
                </div>
                <div>
                    <p class="text-[#DCE2F7] font-bold text-base">${cartao.name}</p>
                </div>
            </div>
        `
        const btnRemover = document.createElement("button")
        btnRemover.type = "button"
        btnRemover.innerHTML = `<img src="../assets/icone-x.svg" alt="ícone X" class="cursor-pointer">`
        btnRemover.addEventListener("click", () => {
            estadoPartida.cartoesAmarelos = estadoPartida.cartoesAmarelos.filter((item) => item.id !== cartao.id)
            renderizarCartaoAmarelo()
        })
        
        card.appendChild(btnRemover)
        listaCartaoAmarelo.appendChild(card)
    })
    
}

function adicionarCartaoVermelho(){
    const atleta = buscarEscalado(selectCartaoVermelho.value)
    
    if(!atleta) return

    estadoPartida.cartoesVermelhos.push({
        id: crypto.randomUUID(),
        playerId: atleta.playerId,
        name: atleta.name,
        position: atleta.position,
        teamName: atleta.teamName
    })

    selectCartaoVermelho.value = ""
    renderizarCartaoVermelho()
}

function renderizarCartaoVermelho(){
    listaCartaoVermelho.innerHTML = ""

    estadoPartida.cartoesVermelhos.forEach((cartao) => {
        const card = document.createElement("div")
        card.className = "flex items-center justify-between  bg-[#20273B] border border-[#2E3854] p-2 rounded-lg"
        card.innerHTML = `
            <div class="flex items-center gap-2">
                <div class="bg-[#4EDEA3]/20 border border-[#4EDEA3]/30 px-1.5 py-0.5 rounded-md">
                    <p class="text-[#4EDEA3] font-bold text-[10px]">${cartao.position}</p>
                </div>
                <div>
                    <p class="text-[#DCE2F7] font-bold text-base">${cartao.name}</p>
                </div>
            </div>
        `
        const btnRemover = document.createElement("button")
        btnRemover.type = "button"
        btnRemover.innerHTML = `<img src="../assets/icone-x.svg" alt="ícone X" class="cursor-pointer">`
        btnRemover.addEventListener("click", () => {
            estadoPartida.cartoesVermelhos = estadoPartida.cartoesVermelhos.filter((item) => item.id !== cartao.id)

            renderizarCartaoVermelho()
        })
        
        card.appendChild(btnRemover)
        listaCartaoVermelho.appendChild(card)
    })
}

function atualizarPlacarAmarelo(){
    placarAmarelo.textContent = estadoPartida.golsAmarelo
}

function btnMaisAmarelo(){
    estadoPartida.golsAmarelo += 1
    atualizarPlacarAmarelo()
}

function btnMenosAmarelo(){
    if(estadoPartida.golsAmarelo === 0){
        return
    }

    estadoPartida.golsAmarelo -= 1
    atualizarPlacarAmarelo()
}

function atualizarPlacarVermelho(){
    placarVermelho.textContent = estadoPartida.golsVermelho
}

function btnMaisVermelho(){
    estadoPartida.golsVermelho += 1
    atualizarPlacarVermelho()
}

function btnMenosVermelho(){
    if(estadoPartida.golsVermelho === 0) return

    estadoPartida.golsVermelho -= 1
    atualizarPlacarVermelho()
}



carregarAtletas()