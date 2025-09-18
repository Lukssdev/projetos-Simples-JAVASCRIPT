//initial data

    let square = {
        a1: '', a2: '', a3: '',     
        b1: '', b2: '', b3: '',
        c1: '', c2: '', c3: '',
    };

    let turn = '';
    let warning = '';
    let playing = false;



//Events

document.querySelector ('.reset').addEventListener ('click', reset); 
document.querySelectorAll ('.item').forEach(item => {
    item.addEventListener ('click' , itemClick);
})





//functions
reset()
function itemClick (event) {
    let item = event.target.getAttribute('data-item')

    if (playing && square[item]=== '') {
        square[item] = player
        renderSquare()
        togglePlayer()
    }
}


function reset() {
    warning = ''

    let randow = Math.floor(Math.random() * 2)
    if (randow === 0) {
        player = 'x'
    }
    else {
        player = 'o'
    }

    for (let Objetos in square) {
        square[Objetos] = ''
    }


    playing = true;
 
    renderSquare();
    RenderInfo ();
}


function renderSquare () {
    for (let objetos in square) {
        let item = document.querySelector (`div[data-item=${objetos}]`)
       
         item.innerHTML = square[objetos]

    }

    chechGame();
}

function RenderInfo () {
    document.querySelector ('.vez').innerHTML = player;
    document.querySelector('.resultado').innerHTML = warning
}
function togglePlayer() {
    if (player === 'x') {
        player= 'o'
    } else {
        player = 'x'
    }
    RenderInfo()
}

function chechGame () {
    if (checkWinnerFor('x')) {
        warning ='O "x" Venceu';
        playing = false;
    } else if (checkWinnerFor ('o')) {
        warning ='O "o" Venceu';
        playing = false
    } else if (isFull()) {
        warning = 'deu empate'
        playing = false
    }
}


function checkWinnerFor (player) {
    let pos = [
        'a1,a2,a3',
        'b1,b2,b3',
        'c1,c2,c3',

        'a1,b1,c1',
        'a2,b2,c2',
        'a3,b3,c3',

        'a1,b2,c3',
        'a3,b2,c1'
    ];

    for (let w in pos) {
        let pArray = pos[w].split(',')
          let hasWon =  pArray.every (option =>square[option] === player)
          if (hasWon) {
            return true
          }
    }
}

function isFull () {
    for(let i in square) {
        if(square[i] === ''){
            return false
        }
    }
}

