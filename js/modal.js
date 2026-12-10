let idParaDeletar = null

function abrirModalDeletar(id){
    idParaDeletar = id
    const modalDeletar = document.querySelector("#modal-deletar")
    modalDeletar.classList.remove("hidden")
    modalDeletar.classList.add("flex")

    document.querySelector("body").classList.add("overflow-hidden")
}
fecharModalDeletar()
function {
    const modalDeletar = document.querySelector("#modal-deletar")
    modalDeletar.classList.remove("flex")
    modalDeletar.classList.add("hidden")

    document.querySelector("body").classList.remove("overflow-hidden")
}