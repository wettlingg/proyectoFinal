"use strict";


// USO COMPLETO DE IA
  // Descripción: En esta página está todo el codigo de los asides de carro de compra y wishlist, 
  // los contadores de cantidad de libros elegidos. Tambien está la conexion entre paginas para recordar tanto en el carrito como en el wishlist.


// ------------------
// UTILIDAD PARA LOCALSTORAGE
// ------------------
const Storage = {
	// Obtiene datos del localStorage
	get(key) {
		return JSON.parse(localStorage.getItem(key)) || [];
	},
	// Guarda datos en localStorage
	set(key, value) {
		localStorage.setItem(key, JSON.stringify(value));
	}
};

// ------------------
// MÓDULO PRINCIPAL DE TIENDA
// ------------------
const Shop = (() => {

	// ESTADO GLOBAL (carrito y wishlist)
	const state = {
		cart: Storage.get("cart"),
		wishlist: Storage.get("wishlist")
	};

	// REFERENCIAS AL DOM
	const dom = {
		cartCounts: document.querySelectorAll("#cartCount"), // contador carrito
		wishlistCounts: document.querySelectorAll("#wishlistCount"), // contador wishlist
		cartPanel: document.querySelector("#cartPanel"),
		wishlistPanel: document.querySelector("#wishlistPanel"),
		cartContent: document.querySelector("#cartContent"),
		wishlistContent: document.querySelector("#wishlistContent"),
		cartTotal: document.querySelector("#cartTotal"),
		goCheckout: document.querySelector("#goCheckout"),
		emptyCartMessage: document.querySelector("#emptyCartMessage"),
		wishlistEmptyMessage: document.querySelector("#wishlistEmptyMessage"),
		cartIcons: document.querySelectorAll(".Shop-actions-item--cart"),
		wishlistIcons: document.querySelectorAll(".Shop-actions-item--wishlist"),
		cartClose: document.querySelector(".CartPanel-close"),
		wishlistClose: document.querySelector(".WishlistPanel-close")
	};

	// ------------------
	// ABRIR / CERRAR PANEL
	// ------------------
	const openPanel = (panel) => {
		if (panel) {
			panel.classList.add("isActive");
			panel.setAttribute("aria-hidden", "false");
			panel.style.display = "flex";
			panel.style.right = "0";
		}
	};

	const closePanel = (panel) => {
		if (panel) {
			panel.classList.remove("isActive");
			panel.setAttribute("aria-hidden", "true");
			panel.style.right = panel.id === "wishlistPanel" ? "-100%" : "-350px";
		}
	};

	const openCartPanel = () => {
		closePanel(dom.wishlistPanel);
		openPanel(dom.cartPanel);
	};

	const openWishlistPanel = () => {
		closePanel(dom.cartPanel);
		openPanel(dom.wishlistPanel);
	};

	// ------------------
	// ACTUALIZAR CONTADORES
	// ------------------
	const updateBadgeList = (nodes, value) => {
		nodes.forEach((node) => {
			node.textContent = value;
			node.style.display = value > 0 ? "flex" : "none";
		});
	};

	const updateBadges = () => {
		updateBadgeList(dom.cartCounts, state.cart.length);
		updateBadgeList(dom.wishlistCounts, state.wishlist.length);
	};

	// ------------------
	// RENDER DEL CARRITO
	// ------------------
	const renderCart = () => {
		if (!dom.cartContent || !dom.cartTotal) {
			return;
		}

		dom.cartContent.innerHTML = "";

		let total = 0;

		// Recorre productos del carrito
		state.cart.forEach((item, index) => {
			total += parseFloat(item.price);

			dom.cartContent.innerHTML += `
				<div class="CartItem">
					<img class="CartItem-img" src="${item.img}" alt="${item.title}">

					<div class="CartItem-info">
						<h4 class="CartItem-title">${item.title}</h4>
						<p class="CartItem-author">${item.author}</p>
						<p class="CartItem-price">${item.price}</p>
					</div>

					<button class="CartItem-remove" data-index="${index}">×</button>
				</div>
			`;
		});

		// Actualiza total
		dom.cartTotal.textContent = `${total.toFixed(2)} €`;

		// Mostrar mensaje si está vacío
		if (dom.emptyCartMessage) {
			dom.emptyCartMessage.style.display = state.cart.length > 0 ? "none" : "block";
		}

		// Mostrar botón checkout solo si hay productos
		if (dom.goCheckout) {
			dom.goCheckout.classList.add("show");
		}
	};

	// ------------------
	// RENDER DE WISHLIST
	// ------------------
	const renderWishlist = () => {
		if (!dom.wishlistContent) {
			return;
		}

		// Crear mensaje vacío si no existe
		if (!dom.wishlistEmptyMessage && dom.wishlistContent.parentElement) {
			const emptyMessage = document.createElement("p");
			emptyMessage.id = "wishlistEmptyMessage";
			emptyMessage.className = "CartEmpty Wishlist-empty";
			emptyMessage.textContent = "Tu wishlist está vacía ):";
			dom.wishlistContent.insertAdjacentElement("afterend", emptyMessage);
			dom.wishlistEmptyMessage = emptyMessage;
		}

		dom.wishlistContent.innerHTML = "";

		// Si no hay elementos
		if (state.wishlist.length === 0) {
			if (dom.wishlistEmptyMessage) {
				dom.wishlistEmptyMessage.style.display = "block";
			}
			return;
		}

		if (dom.wishlistEmptyMessage) {
			dom.wishlistEmptyMessage.style.display = "none";
		}

		// Renderizar items
		state.wishlist.forEach((item, index) => {
			dom.wishlistContent.innerHTML += `
				<div class="WishlistItem">
					<img src="${item.img}" width="50" alt="${item.title}">

					<div>
						<p>${item.title}</p>
						<p>${item.author}</p>
					</div>

					<button class="WishlistItem-add" data-index="${index}" type="button">Añadir al carrito</button>
					<button class="WishlistItem-remove" onclick="removeWishlistItem(${index})" type="button">×</button>
				</div>
			`;
		});
	};

	// ------------------
	// GUARDAR DATOS
	// ------------------
	const saveCart = () => {
		Storage.set("cart", state.cart);
	};

	const saveWishlist = () => {
		Storage.set("wishlist", state.wishlist);
	};

	// ------------------
	// ACCIONES SOBRE ITEMS
	// ------------------
	const removeCartItem = (index) => {
		state.cart.splice(index, 1);
		saveCart();
		renderCart();
		updateBadges();
	};

	const removeWishlistItem = (index) => {
		state.wishlist.splice(index, 1);
		saveWishlist();
		renderWishlist();
		updateBadges();
	};

	const addToCart = (item) => {
		state.cart.push(item);
		saveCart();
		renderCart();
		updateBadges();
	};

	const addToWishlist = (item) => {
		state.wishlist.push(item);
		saveWishlist();
		renderWishlist();
		updateBadges();
	};

	// ------------------
	// EVENTOS
	// ------------------
	const bindEvents = () => {

		// Abrir carrito
		dom.cartIcons.forEach((icon) => {
			icon.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				openCartPanel();
			});
		});

		// Abrir wishlist
		dom.wishlistIcons.forEach((icon) => {
			icon.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				openWishlistPanel();
			});
		});

		// Cerrar paneles (solo el botón superior)
		if (dom.cartClose) {
			dom.cartClose.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				closePanel(dom.cartPanel);
			});
		}

		if (dom.wishlistClose) {
			dom.wishlistClose.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				closePanel(dom.wishlistPanel);
			});
		}

		document.addEventListener("click", (event) => {
			const clickedInsideCart = dom.cartPanel && dom.cartPanel.contains(event.target);
			const clickedInsideWishlist = dom.wishlistPanel && dom.wishlistPanel.contains(event.target);
			const clickedOnAction = event.target.closest(".Shop-actions-item");
			const clickedOnCartClose = event.target.closest(".CartPanel-close");
			const clickedOnWishlistClose = event.target.closest(".WishlistPanel-close");
			const clickedOnRemoveButton = event.target.closest(".CartItem-remove");

			if (clickedOnRemoveButton) {
				return;
			}

			if (clickedOnCartClose || clickedOnWishlistClose) {
				return;
			}

			if (!clickedInsideCart && !clickedInsideWishlist && !clickedOnAction) {
				closePanel(dom.cartPanel);
				closePanel(dom.wishlistPanel);
			}
		});

		document.addEventListener("keydown", (event) => {
			if (event.key === "Escape") {
				closePanel(dom.cartPanel);
				closePanel(dom.wishlistPanel);
			}
		});

		// Eliminar item del carrito (delegación de eventos)
		if (dom.cartContent) {
			dom.cartContent.addEventListener("click", (event) => {
				const removeButton = event.target.closest(".CartItem-remove");
				if (!removeButton) {
					return;
				}

				removeCartItem(Number(removeButton.dataset.index));
			});
		}

		// Añadir item de wishlist al carrito
		if (dom.wishlistContent) {
			dom.wishlistContent.addEventListener("click", (event) => {
				const addButton = event.target.closest(".WishlistItem-add");
				if (!addButton) {
					return;
				}

				const index = Number(addButton.dataset.index);
				const item = state.wishlist[index];
				if (!item) {
					return;
				}

				addToCart(item);
			});
		}

		// Ir a checkout
		if (dom.goCheckout) {
			dom.goCheckout.addEventListener("click", (event) => {
				event.preventDefault();
				event.stopPropagation();
				saveCart();
				closePanel(dom.cartPanel);
				window.location.assign("checkout.html");
			});
		}
	};

	// ------------------
	// INICIALIZACIÓN
	// ------------------
	const init = () => {
		bindEvents();
		renderCart();
		renderWishlist();
		updateBadges();
	};

	return {
		init,
		addToCart,
		addToWishlist,
		removeCartItem,
		removeWishlistItem,
		renderCart,
		renderWishlist,
		updateBadges,
		openCartPanel,
		openWishlistPanel
	};
})();

// Exponer módulo globalmente
window.Shop = Shop;

window.openCartPanel = () => {
	const panel = document.getElementById("cartPanel");
	if (panel) {
		panel.classList.add("isActive");
		panel.setAttribute("aria-hidden", "false");
		panel.style.right = "0";
	}
};

window.openWishlistPanel = () => {
	const panel = document.getElementById("wishlistPanel");
	if (panel) {
		panel.classList.add("isActive");
		panel.setAttribute("aria-hidden", "false");
		panel.style.right = "0";
	}
};

window.closeCartPanel = () => {
	const panel = document.getElementById("cartPanel");
	if (panel) {
		panel.classList.remove("isActive");
		panel.setAttribute("aria-hidden", "true");
	}
};

window.closeWishlistPanel = () => {
	const panel = document.getElementById("wishlistPanel");
	if (panel) {
		panel.classList.remove("isActive");
		panel.setAttribute("aria-hidden", "true");
	}
};

window.goToCheckout = () => {
	if (window.Shop) {
		window.Shop.renderCart();
	}
	if (window.localStorage) {
		const cart = JSON.parse(localStorage.getItem("cart") || "[]");
		localStorage.setItem("cart", JSON.stringify(cart));
	}
	const panel = document.getElementById("cartPanel");
	if (panel) {
		panel.classList.remove("isActive");
		panel.setAttribute("aria-hidden", "true");
		panel.style.right = "-350px";
	}
	window.location.assign("checkout.html");
};

// Permitir eliminar desde HTML (onclick)
window.removeWishlistItem = (index) => {
	if (window.Shop) {
		window.Shop.removeWishlistItem(index);
	}
};

// Inicializar cuando carga el DOM
document.addEventListener("DOMContentLoaded", () => {
	window.Shop.init();
});