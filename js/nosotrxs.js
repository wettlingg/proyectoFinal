'use strict'

// MENU

// CUANDO HAGO CLICK EN .Header-toggle
// .Header-sub TOGGLE CLASS isActive

const button = document.querySelector('.Header-toggle') 
const subMenu = document.querySelector('.Header-sub') 

// → Compruebo en consola que el botón se ha seleccionado correctamente
console.log(button)
console.log(subMenu)


button.addEventListener('click', () => {
    subMenu.classList.toggle('isActive')
})