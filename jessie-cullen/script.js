



const easeInSine = function (x) {
    return 1 - Math.cos((x * Math.PI) / 2)
}

const easing = function (x) {
    return x * x * x;
}

const fadeHeader = function () {
    const header_element = document.querySelector('header')
    const scroll_position = window.scrollY;
    const header_opacity = 1 - easeInSine(scroll_position / 500)
    header_element.style.opacity = header_opacity
}


const fadeArrow = function () {
    const arrow_image = document.querySelector('.arrow')
    const scroll_position = window.scrollY;
    const arrow_opacity = 1 - easing(scroll_position / 250)
    arrow_image.style.opacity = arrow_opacity
}


window.addEventListener('scroll', function () {
    fadeHeader()
    fadeArrow()
})