const container = document.querySelector('.container')
let items = document.createElement('div')
items.classList.add('container-items')
container.appendChild(items)
for (let i = 1; i < 581; i++) {
    items.innerHTML += "<div class='square'></div>"
}
let boxes = document.querySelectorAll('.container .square')
for (let i = 1; i < boxes.length; i++){
    boxes[i].addEventListener('mouseenter', function () {
        let red = Math.floor(Math.random() * 255)
        let green = Math.floor(Math.random() * 255)
        let navy = Math.floor(Math.random() * 255)
        boxes[i].style.background = "rgb(" + red + "," + green + "," + navy +")"
    })
    boxes[i].addEventListener('mouseleave', function () {
    boxes[i].style.background = 'rgb(67, 67, 67)'
    boxes[i].style.transition = '.5s'
})
}
