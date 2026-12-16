



const easing = function (x) {
    return x * x * x;
}

const fadeHeader = function () {
    const header_element = document.querySelector('header')
    const scroll_position = window.scrollY;
    const header_opacity = 1 - easing(scroll_position / 500)
    header_element.style.opacity = header_opacity
}


const fadeArrow = function () {
    const arrow_image = document.querySelector('.arrow')
    const scroll_position = window.scrollY;
    const arrow_opacity = 1 - easing(scroll_position / 250)
    arrow_image.style.opacity = arrow_opacity
}


const animateBlob = function () {
    const blobGroups = document.querySelectorAll('.blob')
    const sections = document.querySelectorAll('section')

    blobGroups.forEach((blob, index) => {
        const currentSection = sections[index]
        if (window.scrollY > (currentSection.offsetTop - 350)) {
            blob.classList.add('in-view')
        } else {
            blob.classList.remove('in-view')
        }
    })
}

window.addEventListener('scroll', function () {
    fadeHeader()
    fadeArrow()
    animateBlob()
})