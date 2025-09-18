let peso = document.querySelector('.peso')
let resultado = document.querySelector ('span')

function calc () {
    let pesoValor = peso.value * 2.20462
    resultado.innerHTML = pesoValor.toFixed(2)
}

calc()
peso.addEventListener ('keyup', calc)


