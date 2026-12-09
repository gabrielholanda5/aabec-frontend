const main = document.querySelector("main")
const listaJogadores = document.createElement("section")
listaJogadores.id = "lista-jogadores"
listaJogadores.className = "flex flex-col gap-2 mb-4"
main.appendChild(listaJogadores)


async function buscarJogadores(){
    try {
        const response = await fetch("https://aabec-api.onrender.com/player")
        const jogadores = await response.json()

        if(jogadores.length == 0){
            listaJogadores.innerHTML = `
                    <p class="text-[#DCE2F7] text-xs text-center py-6">Nenhum jogador encontrado.</p>
                `
            return
        }

        listaJogadores.innerHTML = jogadores.map(jogador => `
                <div class="bg-[#191F2F] mx-4 p-4 rounded-lg">
                    <div class="flex items-center justify-between mb-2">
                        <h2 class="font-semibold text-lg text-[#DCE2F7]">${jogador.name}</h2>
                        <div>
                            <button onclick="abrirModalDeletar()" class="flex items-center justify-center h-8 w-8 bg-[#93000A]/20 rounded-lg cursor-pointer"><img src="../assets/icone-deletar.svg" alt="ícone Deletar"></button>
                        </div>
                    </div>
                    <div class="bg-[#141B2B] flex items-center gap-2.5 pl-2 py-2 rounded-lg">
                        <p class="text-[10px] font-bold text-[#BBCABF]">Jogos</p><p class="text-xs font-bold text-[#DCE2F7]">10</p>
                        <p class="text-[10px] font-bold text-[#94DE2D]/80">VIT</p><p class="text-xs font-bold text-[#94DE2D]">7</p>
                    </div>
                </div>
            `).join("")

    } catch {
        listaJogadores.innerHTML = `
                <p class="text-[#DCE2F7] text-xs text-center py-6">Erro ao carregar jogadores.</p>
            `
        console.log("Erro na API, consulte.")
    }
}

buscarJogadores()