let NumeroSlides = document.querySelectorAll('.slider--item').length
let currentSlide = 0
document.querySelector('.slider--width').style.width = `calc(100vw * ${NumeroSlides})`
document.querySelector('.slider--controls').style.height = `${document.querySelector('.slider').clientHeight}px`

function goPrev () {
    currentSlide--

    if (currentSlide < 0) {
        currentSlide = NumeroSlides -1
    }
    updateMargin()
}
function goNext () {
currentSlide++

    if (currentSlide > (NumeroSlides-1)) {
        currentSlide = 0
    }
    updateMargin()
}

function updateMargin() {
    let SliderItemWidth = document.querySelector('.slider--item').clientWidth
    let newMargin = (currentSlide * SliderItemWidth)

    document.querySelector('.slider--width').style.marginLeft = `-${newMargin}px`
}