document.querySelector ('.campo').addEventListener('submit' , async (event)=> {
    event.preventDefault()

    let input = document.querySelector ('#serchInput').value

    if (input !== '') {
        clearInfo()
        showWarning ('Carregando')

        
        let url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURI(input)}&appid=05e6a8d6f0dcc86378807e68171d035d&units=metric&lang=pt_br`

        let results = await fetch (url)
        let json = await results.json()
        console.log (json)
        showWarning('')


        if (json.cod === 200) {
        
            showInfo ({
                name: json.name,
                country: json.sys.country,
                temperatura: json.main.temp,
                tempIcon: json.weather[0].icon,
                VelecidadeVento: json.wind.speed,
                DireçãoVento: json.wind.deg
            })


        } else {    
            clearInfo ();
            showWarning('Cidade não encontrada ou não existe')
        }
    }

})

function clearInfo () {
    document.querySelector('.resposta').classList.add('off')

}

function showInfo (json) {
    
    document.querySelector ('#titulo').innerHTML = `${json.name}, ${json.country}` 
    document.querySelector ('#Temperatura-text').innerHTML = `${json.temperatura}<sub>Cº</sub>`
    document.querySelector ('#Velocidade-vento-text').innerHTML = `${json.VelecidadeVento}<sub>KM/h</sub>`
    
    document.querySelector('.Temperatura img').setAttribute('src', `https://openweathermap.org/img/wn/${json.tempIcon}@2x.png`)
    document.querySelector ('.ventoPonto').style.transform = `rotate(${json.DireçãoVento-90}deg)`
    document.querySelector('.resposta').classList.remove('off')
}

function showWarning (Mensagem) {
    document.querySelector ('#aviso').innerHTML = Mensagem
}