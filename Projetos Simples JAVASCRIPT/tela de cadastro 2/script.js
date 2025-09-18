

let FROGVALIDATOR = {
    handleSubmit:(event)=> {
        event.preventDefault()
        
        let inputs = document.querySelectorAll('input')
        let send = true

        FROGVALIDATOR.clearErrors()

         for (let i=0; i<inputs.length; i++) {
            let input = inputs[i]
            let check = FROGVALIDATOR.checkInput(input)

            if (check !== true) {
                send = false
                FROGVALIDATOR.showErro(input, check)
                
            }
         }
        if (send) {
            form.submit()
        }
    },

    checkInput:(input) => {
        let rules = input.getAttribute('data-rules');

        if (rules !== null) {
            rules = rules.split('/')

            for (let k in rules) {

                let rDetails = rules[k].split('=')

                switch(rDetails[0]) {
                    case 'required':
                        if (input.value === '') {
                            return 'Esse campo deve ser preenchido'
                        }
                    break

                     case 'min':
                        if (input.value.length < rDetails[1]) {
                            return `Nescessario ter pelo menos ${rDetails[1]} caracteres`
                        }
                    break
                    case 'email':
                        if (input.value !== '') {
                            let regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/

                            if (!regex.test(input.value.toLowerCase())) {
                                return 'campo de email invalido'
                            }
                        }
                    break
                }
                
            }
        }
        return true
    },

    showErro: (input, error) => {
        input.style.borderColor = 'red'

        let errorElement = document.createElement ('div')
        errorElement.classList.add ('error')
        errorElement.innerHTML = (error)

        input.parentElement.insertBefore(errorElement, input.ElementSibling)
    },

    clearErrors: () => {

        let inputs = form.querySelectorAll ('input')
    for (let i = 0;i<inputs.length; i++) {
        inputs[i].style.borderColor = 'black'
    }
        let errorElements = document.querySelectorAll ('.error')
        for (let i = 0;i<errorElements.length; i++) {
            errorElements[i].remove()
        }
    }
 
    

}
  
let form = document.querySelector('.FrogValidator')
form.addEventListener ('submit', FROGVALIDATOR.handleSubmit)