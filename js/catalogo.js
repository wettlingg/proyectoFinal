`use strict`

// MENU

//CUANDO HAGO CLICK EN .Header-toggle
// quiero mostrar/ocultar el submenú (.Header-sub)
// usando la clase isActive que controlo con CSS


document.addEventListener('DOMContentLoaded', () => {

    const button = document.querySelector('.Header-toggle')
    const subMenu = document.querySelector('.Header-sub')

    if (button && subMenu) {
        button.addEventListener('click', (event) => {
            event.preventDefault()
            subMenu.classList.toggle('isActive')
        })
    }

    // FILTRO CATÁLOGO POR GÉNERO

    // CUANDO HAGO CLICK EN UN (.Genre-item)
    // obtengo su atributo data-genre
    // comparo con cada libro (.Catalog-book)
    // muestro solo los que coinciden y oculto el resto

    // Cuando hago click en (.Catalog-button)
    // restablezco el catálogo completo (muestro todos)

    const genreItems = document.querySelectorAll('.Genre-item')
    const books = document.querySelectorAll('.Catalog-book')
    const catalogButton = document.querySelector('.Catalog-button')

    // recorro cada género
    genreItems.forEach(item => {
        item.addEventListener('click', () => {

            // obtengo el género seleccionado desde el HTML (data-genre)
            const selectedGenre = item.dataset.genre?.toLowerCase()

            books.forEach(book => {
                const bookGenre = book.dataset.genre?.toLowerCase()

                // si coincide el género → se muestra
                // si no → se oculta
                book.style.display = (bookGenre === selectedGenre)
                    ? 'block'
                    : 'none'
            })

        })
    })

    // BOTÓN CATÁLOGO (reset filtro)
    if (catalogButton) {
        catalogButton.addEventListener('click', () => {
            books.forEach(book => {
                book.style.display = 'block'
            })
        })
    }

})


// ABRIR DETALLES DE CADA LIBRO

// CUANDO HAGO CLICK EN (.Catalog-btn--open)
// se abre el lightbox
// y se rellenan los datos dinámicamente con info del libro

document.addEventListener('DOMContentLoaded', () => {
    const openButtons = document.querySelectorAll('.Catalog-btn--open')
    const lightbox = document.querySelector('.Lightbox')
    const closeButton = lightbox ? lightbox.querySelector('.Lightbox-close') : null

    if (!lightbox) {
        return
    }

    // recorro todos los botones "Detalles"
    openButtons.forEach(button => {
        button.addEventListener('click', (e) => {

            // busco el contenedor del libro clicado
            const book = e.target.closest('.Catalog-book')

            if (!book) {
                return
            }

            // saco la información del libro desde el DOM
            const title = book.querySelector('.Catalog-title')?.textContent || ''
            const author = book.querySelector('.Catalog-author')?.textContent || ''
            const description = book.querySelector('.Catalog-desc')?.textContent || ''
            const price = book.querySelector('.Catalog-price')?.textContent || ''
            const img = book.querySelector('.Catalog-img')?.src || ''

            // RELLENAR LIGHTBOX CON DATOS DE CADA LIBRO

            lightbox.querySelector('.Lightbox-title').textContent = title
            lightbox.querySelector('.Lightbox-author').textContent = author
            lightbox.querySelector('.Lightbox-details').textContent = description
            lightbox.querySelector('.Lightbox-price').textContent = price
            lightbox.querySelector('.Lightbox-img').src = img

            // mostrar el lightbox
            lightbox.classList.add('isActive')
        })
    })

    //CUANDO HAGO CLICK EN .Lightbox-close
    // cierro el lightbox quitando la clase

    if (closeButton) {
        closeButton.addEventListener('click', () => {
            lightbox.classList.remove('isActive')
        })
    }

    // CERRAR CON TECLA ESC
    // si el lightbox está abierto y pulso Escape → se cierra
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('isActive')) {
            lightbox.classList.remove('isActive')
        }
    })

    // CERRAR HACIENDO CLICK FUERA
    // si hago click en el overlay (fondo oscuro) → se cierra
    lightbox.addEventListener('click', (e) => {
        if (e.target.classList.contains('Lightbox-overlay')) {
            lightbox.classList.remove('isActive')
        }
    })
})


//-----------------------------------------------------------------
  /// IAAAAAA
//CARRITO DE COMPRAS Y WISHLIST GLOBAL

document.addEventListener('DOMContentLoaded', () => {
  // selecciono todos los botones de "añadir al carrito"
  const cartButtons = document.querySelectorAll('.Catalog-shop');

  // recorro cada botón
  cartButtons.forEach((button) => {
    button.addEventListener('click', (e) => {

      // busco el libro asociado al botón
      const book = e.target.closest('.Catalog-book');

      if (!book) {
        return;
      }

      // creo un objeto con los datos del libro
      const item = {
        title: book.querySelector('.Catalog-title')?.textContent || '',
        author: book.querySelector('.Catalog-author')?.textContent || '',
        price: book.querySelector('.Catalog-price')?.textContent || '',
        img: book.querySelector('.Catalog-img')?.src || ''
      };

      // si existe el módulo Shop → añado al carrito
      if (window.Shop && typeof window.Shop.addToCart === 'function') {
        window.Shop.addToCart(item);
      }
    });
  });

  // icono de wishlist dentro del lightbox
  const lightboxWishlistIcon = document.querySelector('.Lightbox-icon');

  if (lightboxWishlistIcon) {
    lightboxWishlistIcon.addEventListener('click', () => {

      // creo objeto desde los datos del lightbox (no del catálogo)
      const item = {
        title: document.querySelector('.Lightbox-title')?.textContent || '',
        author: document.querySelector('.Lightbox-author')?.textContent || '',
        price: document.querySelector('.Lightbox-price')?.textContent || '',
        img: document.querySelector('.Lightbox-img')?.src || ''
      };

      // lo añado a wishlist si la función existe
      if (window.Shop && typeof window.Shop.addToWishlist === 'function') {
        window.Shop.addToWishlist(item);
      }
    });
  }

  // esto permite abrir automáticamente un libro desde la URL
  // ejemplo: catalogo.html?libro=nombre-del-libro

  // leo parámetros de la URL
  const params = new URLSearchParams(window.location.search);
  const libro = params.get('libro');

  if (libro) {

    // busco el elemento con ese data-libro
    const elemento = document.querySelector(`[data-libro="${libro}"]`);
    
    if (elemento) {

      // Scroll suave hasta el libro en la página
      elemento.scrollIntoView({ behavior: 'smooth', block: 'center' });

      // espero un poco (para que cargue bien)
      // y simulo click en el botón de detalles
      setTimeout(() => {
        const boton = elemento.querySelector('.Catalog-btn--open');
        if (boton) boton.click();
      }, 500);
    }
  }
});