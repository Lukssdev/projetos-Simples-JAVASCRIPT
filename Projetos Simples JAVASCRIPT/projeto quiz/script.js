let currentQuestion = 0
let currentAnwers = 0
ShowQuestions ()

document.querySelector ('.scoreArea button').addEventListener ('click', ResetEvent)

function ShowQuestions () {
    if (questions[currentQuestion]) {
        let q = questions[currentQuestion]
        
        let pct = Math.floor((currentQuestion / questions.length) * 100)
     
        document.querySelector ('.progress--bar').style.width = `${pct}%`

       document.querySelector('.scoreArea').style.display = 'none'
       document.querySelector('.questionArea').style.display = 'block'

       document.querySelector ('.question').innerHTML = (q.question)

       let optionHTML = ''

       for (let i in q.options) {
        optionHTML += `<div data-op="${i}" class="option"><span>${parseInt([i])+1}</span> ${q.options[i]}</div>`
       }

       document.querySelector ('.options').innerHTML = optionHTML

       document.querySelectorAll ('.option').forEach (item => {
        item.addEventListener ('click', OptionEventClick)
       })
    }   else {
        finishQuiz()
    }
}

function OptionEventClick (e) {
    let clickedOption = parseInt(e.target.getAttribute('data-op'))

    if (questions[currentQuestion].answer === clickedOption) {
        currentAnwers++
    } 
    currentQuestion++
    ShowQuestions()
}

function finishQuiz () {
    let poits = Math.floor((currentAnwers/ questions.length) *100)

    if (poits < 30) {
        document.querySelector ('.scoreText1').innerHTML = ('Ta ruim ein bixokk')
        document.querySelector ('.scorePct').style.color = 'red'
    } else if (poits >=30 && poits < 70 ) {
        document.querySelector ('.scoreText1').innerHTML = ('ta bom meu nego')
        document.querySelector ('.scorePct').style.color = 'yellow'
    }else if (poits >= 70 ) {
        document.querySelector ('.scoreText1').innerHTML = ('otimo meu principe')
        document.querySelector ('.scorePct').style.color = 'green'
    }

    document.querySelector('.scorePct').innerHTML = (`acertou ${poits}%`)
    document.querySelector('.scoreText2').innerHTML = (`você respondeu ${questions.length} questões e acertou ${currentAnwers}`) 

    document.querySelector('.scoreArea').style.display = 'block'
    document.querySelector('.questionArea').style.display = 'none'
    document.querySelector ('.progress--bar').style.width = `100%`

}


function ResetEvent () {
    currentQuestion = 0
    currentAnwers = 0
    ShowQuestions()
}