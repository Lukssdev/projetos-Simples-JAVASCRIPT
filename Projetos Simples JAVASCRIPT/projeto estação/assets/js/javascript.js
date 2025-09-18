let body = document.querySelector ('body')
let tituloDoHorario = document.querySelector ('#titulo-do-horario')
let imgManha = document.querySelector ('#img-manha')
let imgTarde = document.querySelector ('#img-tarde')
let imgNoite = document.querySelector ('#img-noite')

//fazendo as horas
let data = new Date()
    let hora = data.getHours()
    let minutos = data.getMinutes()
    let segundos = data.getSeconds()
    console.log (`${hora}:${minutos}:${segundos}`)


//manha:

function Manha() {
    if (hora >= 5 && hora <12) {
        tituloDoHorario.innerHTML = ('é de Manha')
        imgManha.classList.remove ('off')
        body.classList.add ('manha')
    }
}
Manha ();
function Tarde() {
    if (hora >= 12 && hora <19) {
        tituloDoHorario.innerHTML = ('é de Tarde')
        imgTarde.classList.remove ('off')
        body.classList.add ('tarde')
    }
}
Tarde ();
function Noite() {
    if (hora >= 20 || hora < 5) {
        tituloDoHorario.innerHTML = ('é de Noite')
        imgNoite.classList.remove ('off')
        body.classList.add ('noite')
    }
}
Noite ();


