//Mensagem de lista vazia
const listaVazia = document.querySelector(".sem-item-no-momento");
function verificarVazio (listaDeCompras){
    const itensdaLista = listaDeCompras.querySelectorAll("li");
    if (itensdaLista.length === 0){
        listaVazia.style.display = "block";
    }else{
        listaVazia.style.display = "none";
    }
    return listaVazia
}

export default verificarVazio