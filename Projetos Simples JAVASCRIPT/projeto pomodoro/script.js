let data = new Date()
data.setMinutes(25);
data.setSeconds(0)
let somDespertar = document.querySelector('audio') 
    let seconds = data.getSeconds()
    let minutos = data.getMinutes()
let number = document.querySelector ('.Number')
let relogio = document.querySelector('.relogio')

function iniciar () {
    data.setSeconds(data.getSeconds() -1)

    
    seconds = data.getSeconds()
    minutos = data.getMinutes()
    number.innerHTML = (minutos+':'+fixZero(seconds))

    
    if (seconds == '0' && minutos == '0') {
        PararContador()
        document.querySelector('img').style.display = "block"
        somDespertar.play()
        somDespertar.loop = true
    } else {
        document.querySelector('img').style.display = "none"
        somDespertar.pause()
        somDespertar.loop = false
    }
}

function IniciarContador() {
   loop = setInterval (iniciar, 1000)
}
function PararContador() {
    clearInterval(loop)
}
function ResetarContador() {
    data.setMinutes(25)
    data.setSeconds(0)
    number.innerHTML = ('25:00')
    PararContador()
    relogio.style.display = "block"
    document.querySelector('img').style.display = "none"
    somDespertar.pause()
    somDespertar.loop = false


}

function fixZero (seconds) {
    if (seconds<10) {
        return '0'+seconds
    } else {
        return seconds
    }
}

function vibrarRelogio () {
    setInterval (Rel_l, 200)
    setInterval (Rel_r, 400)
}

function Rel_r () {
    relogio.style.marginRight= '20px'
    relogio.style.marginRight= '0px'

}

function Rel_l () {
    relogio.style.marginLeft= '20px'
    relogio.style.marginLeft= '0px'
}



