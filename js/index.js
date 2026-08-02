`use strict`

// MENU


//CUANDO HAGO CLICK EN .Header-toggle
// El submenú (.Header-sub) aparezca o desaparezca
// LE ADD CLASS (isActive) 

const button = document.querySelector('.Header-toggle')
const subMenu = document.querySelector('.Header-sub')

// compruebo en consola que los elementos se están seleccionando bien
console.log(button)
console.log(subMenu)


// Cuando hago click en button
   // LE ADD toggle

button.addEventListener('click', () => {
    subMenu.classList.toggle('isActive')
  
})


// -------------

// Cuando hago click en .Identity-btn
// quiero mostrar u ocultar el texto asociado (.Identity-text)

// selecciono todos los items (cada bloque completo)
const items = document.querySelectorAll(".Identity-item");

console.log(items)

// recorro cada item para trabajar uno por uno
items.forEach((item) => {

    const btn = item.querySelector(".Identity-btn")
    const text = item.querySelector(".Identity-text")

    // compruebo en consola que todo está bien conectado
    console.log(btn)
    console.log(text)

    // añado evento click al botón
    btn.addEventListener("click", () => {

        // al hacer click:
        // → si el texto está oculto, se muestra
        // → si está visible, se oculta
        text.classList.toggle("isActive")
    })
})


