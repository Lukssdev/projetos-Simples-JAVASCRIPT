let lampadaDesligada = document.querySelector('.lampada-desligada')
let lampadaLigada = document.querySelector('.lampada-ligada')
let lampadaQuebrada = document.querySelector('.lampada-quebrada')
let areaDasLampadas = document.querySelector('.Lampadas-img')

let botãoLigar = document.getElementById('botao-ligar')
let botãoDesligar = document.getElementById('botao-desligar')

let LampadaEstaQuebrada = false


function ligarLampada () {
    if (LampadaEstaQuebrada) return
        lampadaLigada.classList.remove ('off')
        lampadaQuebrada.classList.add ('off') 
        lampadaDesligada.classList.add ('off')
}

botãoLigar.addEventListener ('click' , ligarLampada)

function DesligarLampada () {
    if (LampadaEstaQuebrada) return
    lampadaDesligada.classList.remove ('off') 
    lampadaQuebrada.classList.add ('off') 
    lampadaLigada.classList.add ('off')
}
botãoDesligar.addEventListener ('click', DesligarLampada)



function QuebrarLampada () {
    LampadaEstaQuebrada = true
    lampadaQuebrada.classList.remove ('off') 
    lampadaLigada.classList.add ('off')
    lampadaDesligada.classList.add ('off')

}



areaDasLampadas.addEventListener ('mouseover' , ligarLampada)
areaDasLampadas.addEventListener ('mouseout', DesligarLampada)
areaDasLampadas.addEventListener ('dblclick', QuebrarLampada)



/*
lampadaLigada.classList.add ('off') 
lampadaDesligada.classList.add ('off')
lampadaQuebrada.classList.remove ('off')
*/