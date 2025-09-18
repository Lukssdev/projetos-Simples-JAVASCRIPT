let defaultCharacter = {
    name: '',
    life: 1,
    maxlife: 1,
    attack: 0,
    defense: 0
}

function creatKnight (name) {

    return {
        defaultCharacter,
        name,
        life: 100,
        maxlife: 100,
        attack: 10,
        defense: 8
    }

}

function creatSorcerer (name) {

    return {
        defaultCharacter,
        name,
        life: 50,
        maxlife: 50,
        attack: 14,
        defense: 3,
    }

}

function creatLittleMonster () {

    return {
        ...defaultCharacter,
        name: 'pequeno monstrengo',
        life: 40 ,
        maxlife: 40 ,
        attack: 4 ,
        defense: 4 ,
    }
}
function creatBigMonster () {

    return {
        ...defaultCharacter,
        name: 'Monstro Enorme',
        life: 120 ,
        maxlife: 120 ,
        attack: 16 ,
        defense: 6 ,
    }

}

let arena = {
    fighter1: null,
    fighter2: null,
    fighter1El: null,
    fighter2El: null,


    /*Na logica dessa joça, tem 3 passos*/ 

    /*Passo 1*/

    start(fighter1 , fighter2 , fighter1El , fighter2El) {
        this.fighter1 = fighter1
        this.fighter2 = fighter2
        this.fighter1El = fighter1El
        this.fighter2El = fighter2El

        this.fighter1El.querySelector('.attakbutton').addEventListener('click' ,() => this.doAttack(this.fighter1, this.fighter2))
        this.fighter2El.querySelector('.attakbutton').addEventListener('click' ,() => this.doAttack(this.fighter2, this.fighter1))


        this.update ();
    },


    /*Passo 3*/

    update () {
        /* Lutador 1 */
        this.fighter1El.querySelector('.name').innerText = `${this.fighter1.name} - ${this.fighter1.life.toFixed(2)} HP`
        let f1pct = (this.fighter1.life / this.fighter1.maxlife) *100
        this.fighter1El.querySelector('.bar').style.width = `${f1pct}%`
        /* Lutador 2 */
        this.fighter2El.querySelector('.name').innerText = `${this.fighter2.name} - ${this.fighter2.life.toFixed(2)} HP`
         let f2pct = (this.fighter2.life / this.fighter2.maxlife) *100
        this.fighter2El.querySelector('.bar').style.width = `${f2pct}%`
    },


    /*Passo 2*/
        
    doAttack (attacking , attacked) {

        if (attacking.life <= 0 || attacked.life <= 0) {
            log.addMessage ('ta bicando cachorro morto')
            return
        } 

        let attackFactor = (Math.random() *2).toFixed(2)
        let defenseFactor = (Math.random() * 2).toFixed(2)

        let actualattack = attacking.attack * attackFactor;
        let actualDefense = attacked.defense * defenseFactor

        if (actualattack > actualDefense) {
            attacked.life -= actualattack
            attacked.life = attacked.life < 0 ? 0 : attacked.life;
            log.addMessage (`${attacking.name} surrou o ${attacking.name} e deu ${actualattack.toFixed(2)}`)
        } else {
            log.addMessage (`${attacked.name} Defendeu a bordoada`)
        }

        this.update()
    }

}

let log = {
    list: [],
    addMessage(msg) {
        this.list.push (msg);
        this.render(); 
    },
    render () {
        let logEl = document.querySelector('.log');
        logEl.innerHTML = '';

        for(let i in this.list) {
            logEl.innerHTML += `<li>${this.list[i]}</li>`
        }
        
    }
}