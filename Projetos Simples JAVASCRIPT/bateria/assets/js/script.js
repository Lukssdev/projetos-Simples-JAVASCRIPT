document.body.addEventListener ('keyup', (event)=> {
    playSond(event.key.toLocaleLowerCase())
})

document.querySelector ('button').addEventListener ('click', ()=> {
    let song = document.querySelector('#escrever').value

    if (song !== '') {
        let songArray = song.split('')
        playComposition (songArray)
    }
})


function playSond (sound) {
    let audioElement = document.querySelector (`#som-${sound}`)
    let teclaElement = document.querySelector (`.tecla-${sound}`)
   
    if (audioElement) {
        audioElement.currentTime = 0
        audioElement.play()
    } 
    if (teclaElement) {
        teclaElement.classList.add('amarela')

        setTimeout(() => {
            teclaElement.classList.remove ('amarela')
        }, 300)
    } 
    
}

function playComposition (songArray) {
    let wait = 0
    
    for(let songItem of songArray) {
        setTimeout (()=> {
            playSond (songItem)
        }, wait)

        wait += 250
    }
}