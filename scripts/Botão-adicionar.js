//Global
let contador = 0 
const listaDeCompras = document.getElementById("lista-de-compras");

export function adcionar (){
    const qtd = document.getElementById("input-item-qtd").value;
    const input = document.getElementById("input-item").value;
    if (input === "" || qtd === ""){
        alert("Coloque o item e a quantidade que deseja comprar ");
        return;
    }else{
        //Atribuições/Criações
        const itemDaLista = document.createElement("li");
        const containerDaLista = document.createElement("div");
        containerDaLista.classList.add("lista-item-container"); 
        const inputDaLista = document.createElement("input");
        inputDaLista.type = "checkbox";
        inputDaLista.id = "checkbox-" + contador++;
        const paragrafoDaLista = document.createElement("p");
        paragrafoDaLista.innerText = `${input} x ${qtd}`; 

        //Checkbox
        inputDaLista.addEventListener("click", function(){
            if (inputDaLista.checked) {
                paragrafoDaLista.style.textDecoration = "line-through"
            }else{
                paragrafoDaLista.style.textDecoration = "none"
            }
        })

        //Classificações appendChild
        containerDaLista.appendChild(inputDaLista);
        containerDaLista.appendChild(paragrafoDaLista);
        itemDaLista.appendChild(containerDaLista);
        listaDeCompras.appendChild(itemDaLista);

        return itemDaLista
        }
    }