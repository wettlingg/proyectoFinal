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


// -------------

//Cuando hago click en .Identity-btn
  // .Identity-text LE TOGGLE CLASS isActive

const items = document.querySelectorAll(".Identity-subtn");

console.log(items)

items.forEach((item) => {
    const btn = item.querySelector(".Identity-btn")
    const text = item.querySelector(".Identity-text")

    console.log(btn)
    console.log(text)

    btn.addEventListener("click", () => {
        text.classList.toggle("isActive")
    })
})


//-----------------------------------------------------------------

