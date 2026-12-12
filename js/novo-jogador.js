const inputNome = document.querySelector("#input-nome")
const btnSalvar = document.querySelector("#btn-salvar")
const mensagemFeedback = document.querySelector("#mensagem-feedback")

async function cadastrarJogador() {
    const name = inputNome.value.trim()

    if(!name){
        mensagemFeedback.textContent = "Digite o nome ou apelido do jogador."
        return
    }

    btnSalvar.disabled = true
    btnSalvar.classList.add("opacity-60")
    mensagemFeedback.textContent = "Salvando atleta..."


    try {
        const resJogadores = await fetch("https://aabec-api.onrender.com/player")
        const jogadores = await resJogadores.json()
        const jogadorEncontrado = jogadores.find(jogador => jogador.name.trim().toLowerCase() === name.toLowerCase())

        if(jogadorEncontrado){
            mensagemFeedback.textContent = "Nome inválido. Esse jogador já foi cadastrado!!!"
            return
        }

        const response = await fetch(`https://aabec-api.onrender.com/player`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: 
                JSON.stringify({ name })
        })

        inputNome.value = ""
        mensagemFeedback.textContent = "Atleta cadastrado com sucesso!"        

    } catch {
        console.log("Erro ao conectar com a API")
    }  finally {
        btnSalvar.disabled = false
        btnSalvar.classList.remove("opacity-60")
    }
}