//cores dos semaforos:
let semaforoDesligado = document.querySelector ('.semaforo-desligado')
let semaforoVermelho = document.querySelector ('.semaforo-vermelho')
let semaforoAmarelo = document.querySelector ('.semaforo-amarelo')
let semaforoVerde = document.querySelector ('.semaforo-verde')

//botões dos semaforos:
let botãoDoVermelho = document.querySelector ('#botão-do-vermelho')
let botãoDoAmarelo = document.querySelector ('#botão-do-amarelo')
let botãoDoVerde = document.querySelector ('#botão-do-verde')
let botãoDoModoAutomatico = document.querySelector ('#botão-do-automatico')
let botãoDoDesligarAutomatico = document.querySelector ('#Parar-o-automatico')


//eventos dos botões:

//vermelho:
function AcionarBotãoVermelho () {
    semaforoVermelho.classList.remove('oculto')

    semaforoDesligado.classList.add('oculto')
    semaforoAmarelo.classList.add('oculto')
    semaforoVerde.classList.add('oculto')
}
botãoDoVermelho.addEventListener ('click', AcionarBotãoVermelho)


//amarelo: 
    function AcionarBotãoAmarelo () {
    semaforoAmarelo.classList.remove('oculto')

    semaforoDesligado.classList.add('oculto')
    semaforoVermelho.classList.add('oculto')
    semaforoVerde.classList.add('oculto')
    }

    botãoDoAmarelo.addEventListener ('click', AcionarBotãoAmarelo)
//verde
function AcionarBotãoVerde () {
        semaforoVerde.classList.remove('oculto')
        
        semaforoDesligado.classList.add('oculto')
        semaforoVermelho.classList.add('oculto')
        semaforoAmarelo.classList.add('oculto')
        
}

botãoDoVerde.addEventListener ('click', AcionarBotãoVerde)
    

//automatico

function AcionarBotãoAutomatico () {
    setTimeout (AcionarBotãoVermelho, 1000)
    setTimeout (AcionarBotãoAmarelo, 2000)
    setTimeout (AcionarBotãoVerde, 3000)
}

function LoopDoBotao () {
    AcionarBotãoAutomatico()
    setInterval (AcionarBotãoAutomatico, 3000)
}

botãoDoModoAutomatico.addEventListener ('click', LoopDoBotao)


//parar a desgraça do modo automatico



