const main = document.querySelector("main")
const listaJogadores = document.createElement("section")
listaJogadores.id = "lista-jogadores"
listaJogadores.className = "flex flex-col gap-2 mb-4"
main.appendChild(listaJogadores)

async function buscarJogadores(){
    try {
        const [resPlayers, resRanking, resStats] = await Promise.all([
            fetch("https://aabec-api.onrender.com/player"),
            fetch("https://aabec-api.onrender.com/ranking"),
            fetch("https://aabec-api.onrender.com/playerStat")
        ])

        const jogadores = await resPlayers.json()
        const ranking = await resRanking.json()
        const stats = await resStats.json()

        if(jogadores.length == 0){
            listaJogadores.innerHTML = `
                <p class="text-[#DCE2F7] text-xs text-center py-6">Nenhum jogador encontrado.</p>
            `
            return
        }

        listaJogadores.innerHTML = jogadores.map(jogador => {

            const dadosRanking = ranking.find(item => item.playerId === jogador.id || item.id === jogador.id)

            const totalJogos = stats.filter(stat => stat.playerId === jogador.id).length

            const totalVitorias = dadosRanking?.wins ?? 0


            return `
                <div class="bg-[#191F2F] mx-4 p-4 rounded-lg">
                    <div class="flex items-center justify-between mb-2">
                        <h2 class="font-semibold text-lg text-[#DCE2F7]">${jogador.name}</h2>
                        <div>
                            <button onclick="abrirModalDeletar(${jogador.id})" class="flex items-center justify-center h-8 w-8 bg-[#93000A]/20 rounded-lg cursor-pointer"><img src="../assets/icone-deletar.svg" alt="ícone Deletar"></button>
                        </div>
                    </div>
                    <div class="bg-[#141B2B] flex items-center gap-2.5 pl-2 py-2 rounded-lg">
                        <p class="text-[10px] font-bold text-[#BBCABF]">Jogos</p><p class="text-xs font-bold text-[#DCE2F7]">${totalJogos}</p>
                        <p class="text-[10px] font-bold text-[#94DE2D]/80">VIT</p><p class="text-xs font-bold text-[#94DE2D]">${totalVitorias}</p>
                    </div>
                </div>
            `
        }).join("")

    } catch {
        listaJogadores.innerHTML = `
                <p class="text-[#DCE2F7] text-xs text-center py-6">Erro ao carregar jogadores.</p>
            `
        console.log("Erro na API, consulte.")
    }
}

async function deletarJogador(){
    if(!idParaDeletar){
        return
    }

    const btnConfirmarExclusao = document.querySelector("#btn-confirmar-exclusao")
    btnConfirmarExclusao.disabled = true
    btnConfirmarExclusao.classList.add("opacity-60")
    
    try {
        const response = await fetch(`https://aabec-api.onrender.com/player/${idParaDeletar}`, {
            method: "DELETE"
        })
        
        fecharModalDeletar()
        await buscarJogadores()

    } catch {
        console.log("Erro ao excluir jogador na API.")
    } finally {
        btnConfirmarExclusao.disabled = false
        btnConfirmarExclusao.classList.remove("opacity-60")
    }
}

buscarJogadores()