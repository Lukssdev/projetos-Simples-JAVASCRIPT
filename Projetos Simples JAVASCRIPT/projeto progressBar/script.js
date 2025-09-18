let steps = document.querySelectorAll('.step')
let stepNumber = 0
let numberVerification = 1
let stepImg = document.querySelectorAll('.step-image')
let border = document.querySelector('.border')
let pct = 0
let ModPct = 100 / (steps.length - 1)

function clickDireito() {

    if (stepNumber < steps.length - 1) {
        stepNumber++
    }
    if (pct < 100) {
        pct = (pct + ModPct)
      let barUPD =  border.style.width = `${pct.toFixed(0)}%`
    }
    stepImg[stepNumber].src = 'imgs/cheack.png'
}
function clickEsquerdo() {
    if (stepNumber > 0) {
        stepNumber--
    }
    
    if (pct > 0) {
        pct = (pct - ModPct)
        let barUPD = border.style.width = `${pct.toFixed(0)}%`
    }
    stepImg[stepNumber+1].src = 'imgs/NoCheack.png'
}


//botão direito
document.querySelector('.botão-direita').addEventListener('click', clickDireito)

//botão esquerdo
document.querySelector('.botão-esquerda').addEventListener('click', clickEsquerdo)