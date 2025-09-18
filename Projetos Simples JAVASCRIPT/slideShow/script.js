let slides = [
    document.querySelector('.img_1'),
    document.querySelector('.img_2'),
    document.querySelector('.img_3'),
    document.querySelector('.img_4'),
    document.querySelector('.img_5'),
    document.querySelector('.img_6')
  ];

  let numeroSlide = 1
function AdicionarUmNumero () {
    
    for (let i in slides) {
        if (slides[i].classList.contains ('off') === false) {
            slides[i].classList.add ('off')
        }
    }
    
    numeroSlide = (numeroSlide + 1) % slides.length;

    slides[numeroSlide].classList.remove ('off')
    
}

function SubtrairNumero () {
    for (let i in slides) {
        if (slides[i].classList.contains ('off') === false) {
            slides[i].classList.add ('off')
        }
    }

    numeroSlide = (numeroSlide - 1 + slides.length) % slides.length;


    slides[numeroSlide].classList.remove ('off')
    
}

AdicionarUmNumero()
SubtrairNumero()

document.querySelector ('.botao-direito').addEventListener ('click', AdicionarUmNumero)
document.querySelector ('.botao-esquerdo').addEventListener ('click', SubtrairNumero)

