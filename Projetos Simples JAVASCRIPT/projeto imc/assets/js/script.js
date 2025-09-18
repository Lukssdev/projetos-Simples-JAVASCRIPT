let botao = document.querySelector ('.botão')
let nome = document.querySelector ('#Nome')
let Peso = document.querySelector ('#peso')
let altura = document.querySelector ('#Altura')
let h2Resultado = document.querySelector ('.resultado')


function CalcularIMC () {
    
    let NomeValor = nome.value

    let pesoValor = Peso.value;

    let alturaValor = altura.value;

    let AlturaAoQuadrado = alturaValor ** 2   

    let ResultadoDaConta = (pesoValor/AlturaAoQuadrado)

    if (ResultadoDaConta < 18.4) {
        h2Resultado.innerHTML = (`${NomeValor} esta abaixo do peso normal`)
    }
    if (ResultadoDaConta >= 18.5 && ResultadoDaConta <= 24.9) {
        h2Resultado.innerHTML = (`${NomeValor} esta no peso normal`)
    }
    if (ResultadoDaConta >= 25 && ResultadoDaConta <= 29.9) {
        h2Resultado.innerHTML = (`${NomeValor} esta com excesso de peso `)
    }
    if (ResultadoDaConta >= 30 && ResultadoDaConta <= 34.9) {
        h2Resultado.innerHTML = (`${NomeValor} esta com obesidade grau 1`)
    }
    if (ResultadoDaConta >= 35 && ResultadoDaConta <= 39.9) {
        h2Resultado.innerHTML = (`${NomeValor} esta com obesidade grau 2`)
    }
    if (ResultadoDaConta > 40) {
        h2Resultado.innerHTML = (`${NomeValor} esta com obesidade grau 3`)
    }
    
}



botao.addEventListener ('click', () =>  {
    CalcularIMC ()
})