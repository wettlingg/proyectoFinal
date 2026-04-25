"use strict";

const Storage = {
	get(key) {
		return JSON.parse(localStorage.getItem(key)) || [];
	},
	set(key, value) {
		localStorage.setItem(key, JSON.stringify(value));
	}
};

const Shop = (() => {
	const state = {
		cart: Storage.get("cart"),
		wishlist: Storage.get("wishlist")
	};

	const dom = {
		cartCounts: document.querySelectorAll("#cartCount"),
		wishlistCounts: document.querySelectorAll("#wishlistCount"),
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

	const openPanel = (panel) => {
		if (panel) {
			panel.classList.add("isActive");
		}
	};

	const closePanel = (panel) => {
		if (panel) {
			panel.classList.remove("isActive");
		}
	};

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

	const renderCart = () => {
		if (!dom.cartContent || !dom.cartTotal) {
			return;
		}

		dom.cartContent.innerHTML = "";

		let total = 0;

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

		dom.cartTotal.textContent = `${total.toFixed(2)} €`;

		if (dom.emptyCartMessage) {
			dom.emptyCartMessage.style.display = state.cart.length > 0 ? "none" : "block";
		}

		if (dom.goCheckout) {
			dom.goCheckout.classList.toggle("show", state.cart.length > 0);
		}
	};

	const renderWishlist = () => {
		if (!dom.wishlistContent) {
			return;
		}

		if (!dom.wishlistEmptyMessage && dom.wishlistContent.parentElement) {
			const emptyMessage = document.createElement("p");
			emptyMessage.id = "wishlistEmptyMessage";
			emptyMessage.className = "CartEmpty Wishlist-empty";
			emptyMessage.textContent = "Tu wishlist está vacía ):";
			dom.wishlistContent.insertAdjacentElement("afterend", emptyMessage);
			dom.wishlistEmptyMessage = emptyMessage;
		}

		dom.wishlistContent.innerHTML = "";

		if (state.wishlist.length === 0) {
			if (dom.wishlistEmptyMessage) {
				dom.wishlistEmptyMessage.style.display = "block";
			}
			return;
		}

		if (dom.wishlistEmptyMessage) {
			dom.wishlistEmptyMessage.style.display = "none";
		}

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

	const saveCart = () => {
		Storage.set("cart", state.cart);
	};

	const saveWishlist = () => {
		Storage.set("wishlist", state.wishlist);
	};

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

	const bindEvents = () => {
		dom.cartIcons.forEach((icon) => {
			icon.addEventListener("click", (event) => {
				event.preventDefault();
				openPanel(dom.cartPanel);
			});
		});

		dom.wishlistIcons.forEach((icon) => {
			icon.addEventListener("click", (event) => {
				event.preventDefault();
				openPanel(dom.wishlistPanel);
			});
		});

		if (dom.cartClose) {
			dom.cartClose.addEventListener("click", () => closePanel(dom.cartPanel));
		}

		if (dom.wishlistClose) {
			dom.wishlistClose.addEventListener("click", () => closePanel(dom.wishlistPanel));
		}

		if (dom.cartContent) {
			dom.cartContent.addEventListener("click", (event) => {
				const removeButton = event.target.closest(".CartItem-remove");
				if (!removeButton) {
					return;
				}

				removeCartItem(Number(removeButton.dataset.index));
			});
		}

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

		if (dom.goCheckout) {
			dom.goCheckout.addEventListener("click", () => {
				saveCart();
				window.location.href = "checkout.html";
			});
		}
	};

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
		updateBadges
	};
})();

window.Shop = Shop;
window.removeWishlistItem = (index) => {
	if (window.Shop) {
		window.Shop.removeWishlistItem(index);
	}
};

document.addEventListener("DOMContentLoaded", () => {
	window.Shop.init();
});


