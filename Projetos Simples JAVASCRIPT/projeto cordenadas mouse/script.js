let canvas = document.querySelector ('canvas')
let ctx = canvas.getContext('2d')

let conteudoX = document.querySelector('.cord-area-x')
let conteudoy = document.querySelector ('.cord-area-y')

let x = 0
let y = 0

canvas.addEventListener ('mousemove', ((x)=>{
   let pointX = x.clientX
   let pointY = x.clientY

   conteudoX.innerHTML =(pointX)
   conteudoy.innerHTML = (pointY)
}))