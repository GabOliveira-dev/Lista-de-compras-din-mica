//Global
import VerificarVazio from "./scripts/VerificarVazio.js";
import horario from "./scripts/geradorDeHorário.js";
import { adcionar } from "./scripts/Botão-adicionar.js";

const listaDeCompras = document.getElementById("lista-de-compras");

    document.getElementById("adicionar-item").addEventListener("click", function(event){
        event.preventDefault();

        //adcionar
        const itemDaLista = adcionar();
        listaDeCompras.appendChild(itemDaLista);

        //Horário
        const horarioDaLista = horario();
        listaDeCompras.appendChild(horarioDaLista);

        //Verificar vazio
        VerificarVazio(listaDeCompras);
        }
)

VerificarVazio(listaDeCompras)