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


// FILTRO CATÁLOGO POR GÉNERO

// CUANDO HAGO CLICK EN UN (.Genre-item)
// OBTIENE SU data-genre
// MUESTRA LOS .Catalog-book QUE COINCIDEN
// OCULTA LOS QUE NO COINCIDEN

// Cuando hago click en (.Catalog-button)
//Se restablece el filtro
// puedo visualizar .Catalog completo

document.addEventListener('DOMContentLoaded', () => {

    const genreItems = document.querySelectorAll('.Genre-item')
    const books = document.querySelectorAll('.Catalog-book')
    const catalogButton = document.querySelector('.Catalog-button')

    genreItems.forEach(item => {
        item.addEventListener('click', () => {

            const selectedGenre = item.dataset.genre.toLowerCase()

            books.forEach(book => {
                const bookGenre = book.dataset.genre.toLowerCase()

                book.style.display = (bookGenre === selectedGenre)
                    ? 'block'
                    : 'none'
            })

        })
    })

    //BOTÓN CATÁLOGO

    catalogButton.addEventListener('click', () => {
        books.forEach(book => {
            book.style.display = 'block'
        })
    })

})


// ABRIR DETALLES DE CADA LIBRO

// CUANDO HAGO CLICK EN (.Catalog-btn--open)
// LIGHTBOX LE ADD CLASS isActive Y RELLENA CONTENIDO


const openButtons = document.querySelectorAll(`.Catalog-btn--open`)
const lightbox = document.querySelector(`.Lightbox`)
const closeButton = document.querySelector(`.Lightbox-close`)

console.log(openButtons)
console.log(lightbox)
console.log(closeButton)

openButtons.forEach(button => {
    button.addEventListener(`click`, (e) => {
        const book = e.target.closest(`.Catalog-book`)

        const title = book.querySelector(`.Catalog-title`).textContent
        const author = book.querySelector(`.Catalog-author`).textContent
        const description = book.querySelector(`.Catalog-desc`).textContent
        const price = book.querySelector(`.Catalog-price`).textContent
        const img = book.querySelector(`.Catalog-img`).src


        //RELLENAR LIGHTBOX CON DATOS DE CADA LIBRO

        lightbox.querySelector(`.Lightbox-title`).textContent = title
        lightbox.querySelector(`.Lightbox-author`).textContent = author
        lightbox.querySelector(`.Lightbox-details`).textContent = description
        lightbox.querySelector(`.Lightbox-price`).textContent = price
        lightbox.querySelector(`.Lightbox-img`).src = img


        lightbox.classList.add(`isActive`)
    })
})

//CUANDO HAGO CLICK EN .Lightbox-close
//.Lightbox REMOVE CLASS isActive

closeButton.addEventListener(`click`, () => {
    lightbox.classList.remove(`isActive`)
})


// CERRAR CON TECLA ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('isActive')) {
        lightbox.classList.remove('isActive')
    }
})

// CERRAR HACIENDO CLICK FUERA
lightbox.addEventListener('click', (e) => {
    if (e.target.classList.contains('Lightbox-overlay')) {
        lightbox.classList.remove('isActive')
    }
})



//---------------------------------------------------------------------------------------------
//CARRITO DE COMPRAS Y WISHLIST GLOBAL

const cartButtons = document.querySelectorAll('.Catalog-shop');

cartButtons.forEach((button) => {
  button.addEventListener('click', (e) => {
    const book = e.target.closest('.Catalog-book');

    if (!book) {
      return;
    }

    const item = {
      title: book.querySelector('.Catalog-title').textContent,
      author: book.querySelector('.Catalog-author').textContent,
      price: book.querySelector('.Catalog-price').textContent,
      img: book.querySelector('.Catalog-img').src
    };

    if (window.Shop && typeof window.Shop.addToCart === 'function') {
      window.Shop.addToCart(item);
    }
  });
});

const lightboxWishlistIcon = document.querySelector('.Lightbox-icon');

if (lightboxWishlistIcon) {
  lightboxWishlistIcon.addEventListener('click', () => {
    const item = {
      title: document.querySelector('.Lightbox-title').textContent,
      author: document.querySelector('.Lightbox-author').textContent,
      price: document.querySelector('.Lightbox-price').textContent,
      img: document.querySelector('.Lightbox-img').src
    };

    if (window.Shop && typeof window.Shop.addToWishlist === 'function') {
      window.Shop.addToWishlist(item);
    }
  });
}

//-----------------------------------------------------------------
  /// IAAAAAA

document.addEventListener("DOMContentLoaded", () => {
  const params = new URLSearchParams(window.location.search);
  const libro = params.get("libro");

  if (libro) {
    const elemento = document.querySelector(`[data-libro="${libro}"]`);
    
    if (elemento) {
      // Scroll suave hasta el libro
      elemento.scrollIntoView({ behavior: "smooth", block: "center" });

      // Espera un poco y abre el lightbox
      setTimeout(() => {
        const boton = elemento.querySelector(".Catalog-btn--open");
        if (boton) boton.click();
      }, 500);
    }
  }
});





