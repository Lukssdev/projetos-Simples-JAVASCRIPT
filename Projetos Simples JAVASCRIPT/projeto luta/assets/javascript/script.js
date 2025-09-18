let log = new Log(document.querySelector(".log"));

let char = new Knight ('cebolão')
let monster = new LittleMonster ()

let stage = new Stage(
    char,
    monster,
    document.querySelector('#caracter'),
    document.querySelector('#monster'),
    log
)

stage.start()

