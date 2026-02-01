function horario (){
        const agora = new Date();
        const horas = agora.getHours();
        const minutos = agora.getMinutes();
        const dia = String(agora.getDate()).padStart(2, '0');
        const mes = String(agora.getMonth() + 1).padStart(2, '0');
        const ano = agora.getFullYear();
        const diasDaSemana = [
        "domingo",
        "segunda-feira",
        "terça-feira",
        "quarta-feira",
        "quinta-feira",
        "sexta-feira",
        "sábado"
        ];
        const diaSemana = diasDaSemana[agora.getDay()];
        const textoData = (`${diaSemana} (${dia}/${mes}/${ano}) às ${horas}:${minutos}`);
        
        const paragrafoDaData = document.createElement("p");
        paragrafoDaData.classList.add("texto-data");
        paragrafoDaData.innerText = textoData

        return paragrafoDaData
}

export default horario