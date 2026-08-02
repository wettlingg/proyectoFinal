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


/* =========================
   OBTENER CARRITO DESDE LOCALSTORAGE
   *** USO DE IA ***
========================= */

const Storage = {
  get(key) {
    // → Obtiene datos del localStorage y los convierte a objeto
    return JSON.parse(localStorage.getItem(key)) || [];
  },
  set(key, value) {
    // → Guarda datos en localStorage en formato JSON
    localStorage.setItem(key, JSON.stringify(value));
  },
  remove(key) {
    // → Elimina una clave del localStorage
    localStorage.removeItem(key);
  }
};


/* =========================
   ELEMENTOS DEL DOM
========================= */

const checkoutCart = document.querySelector("#checkoutCart"); // contenedor general
const checkoutItems = document.querySelector("#checkoutItems"); // lista de productos
const checkoutTotal = document.querySelector("#checkoutTotal"); // total
const form = document.querySelector(".Checkout-form"); // formulario
const submitButton = document.querySelector(".CheckoutForm-submit"); // botón pagar
const paymentRadios = document.querySelectorAll(".Checkout-radio"); // opciones pago
const paymentInfo = document.querySelector("#paymentInfo"); // info dinámica pago


/* =========================
   RENDER CHECKOUT
========================= */

function renderCheckout() {
  // → Si no existen elementos, no hace nada
  if (!checkoutCart || !checkoutItems || !checkoutTotal) {
    return;
  }

  const cart = Storage.get("cart"); // obtiene carrito
  let cartUpdated = false;

  checkoutItems.innerHTML = ""; // limpia contenido

  let total = 0;

  // → Si el carrito está vacío
  if (cart.length === 0) {
    checkoutItems.innerHTML = '<p class="Checkout-empty">Tu carrito está vacío ):</p>';
    checkoutTotal.textContent = "0 €";

    if (submitButton) {
      submitButton.disabled = true; // desactiva botón
    }

    return;
  }

  cart.forEach((item, index) => {
    // → Asegura que la cantidad siempre sea válida
    const quantity = Number.isFinite(item.quantity) && item.quantity > 0
      ? item.quantity
      : 1;

    if (item.quantity !== quantity) {
      item.quantity = quantity;
      cartUpdated = true;
    }

    total += parseFloat(item.price) * quantity;

    // → Render de cada producto
    checkoutItems.innerHTML += `
      <div class="CheckoutItem">
        <img class="CheckoutItem-img" src="${item.img}" alt="${item.title}">

        <div class="CheckoutItem-info">
          <h4 class="CheckoutItem-title">${item.title}</h4>
          <p class="CheckoutItem-author">${item.author}</p>
          <p class="CheckoutItem-price">${item.price}</p>
          <div class="CheckoutItem-qty" aria-label="Cantidad">
            <button class="CheckoutItem-qtyBtn" data-action="decrease" data-index="${index}" type="button">−</button>
            <span class="CheckoutItem-qtyValue">${quantity}</span>
            <button class="CheckoutItem-qtyBtn" data-action="increase" data-index="${index}" type="button">+</button>
          </div>
        </div>

        <button class="CheckoutItem-remove" data-index="${index}" type="button">×</button>
      </div>
    `;
  });

  // → Guarda cambios si se corrigieron cantidades
  if (cartUpdated) {
    Storage.set("cart", cart);
  }

  checkoutTotal.textContent = `${total.toFixed(2)} €`;

  if (submitButton) {
    submitButton.disabled = false;
  }
}


/* =========================
   ELIMINAR PRODUCTO / CAMBIAR CANTIDAD
========================= */

if (checkoutItems) {
  checkoutItems.addEventListener("click", (event) => {

    // → Botones + y -
    const qtyButton = event.target.closest(".CheckoutItem-qtyBtn");
    if (qtyButton) {
      const index = Number(qtyButton.dataset.index)
      const action = qtyButton.dataset.action
      const cart = Storage.get("cart")

      if (!cart[index]) {
        return;
      }

      const currentQty = Number.isFinite(cart[index].quantity) && cart[index].quantity > 0
        ? cart[index].quantity
        : 1

      if (action === "increase") {
        cart[index].quantity = currentQty + 1
      }

      if (action === "decrease") {
        cart[index].quantity = Math.max(1, currentQty - 1)
      }

      Storage.set("cart", cart)
      renderCheckout()
      return
    }

    // → Botón eliminar
    const removeButton = event.target.closest(".CheckoutItem-remove")

    if (!removeButton) {
      return;
    }

    const index = Number(removeButton.dataset.index)
    const cart = Storage.get("cart")

    cart.splice(index, 1)

    Storage.set("cart", cart)
    renderCheckout()
  });
}


/* =========================
   FORMULARIO (SIMULACIÓN)
========================= */

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // evita recarga

    const cart = Storage.get("cart");

    if (cart.length === 0) {
      renderCheckout();
      return;
    }

    alert("Compra realizada 🎉");
    Storage.remove("cart"); // limpia carrito
    form.reset();
    renderCheckout();
  });
}


/* =========================
   INFO DINÁMICA DE PAGO
========================= */

if (paymentInfo && paymentRadios.length > 0) {
  const updatePaymentInfo = () => {
    // → Muestra texto según opción seleccionada
    const selected = Array.from(paymentRadios).find((radio) => radio.checked);
    paymentInfo.textContent = selected?.dataset.info || ""
  };

  paymentRadios.forEach((radio) => {
    radio.addEventListener("change", updatePaymentInfo)
  });

  updatePaymentInfo(); // inicializa
}


/* =========================
   INIT
========================= */

renderCheckout(); // → carga inicial del checkout
