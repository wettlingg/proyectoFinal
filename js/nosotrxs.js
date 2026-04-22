`use strict`

// MENU

//CUANDO HAGO CLICK EN .Header-toggle
  // .Header-sub TOGGLE CLASS isActive


const button = document.querySelector('.Header-toggle')
const subMenu = document.querySelector('.Header-sub')

console.log(button)
console.log(subMenu)


button.addEventListener('click', () => {
    subMenu.classList.toggle('isActive')
})

//-----------------------------------------------------------------

