
// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function () {
    navLinks.classList.toggle("active");

    const isOpen = navLinks.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.innerHTML = isOpen
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(function (link) {
    link.addEventListener("click", function () {
        navLinks.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Shopping Cart
let cart = [];

const cartCount = document.getElementById("cartCount");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeCart = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

// Add products to cart
document.querySelectorAll(".add-cart").forEach(function (button) {

    button.addEventListener("click", function () {

        const name = button.dataset.name;
        const price = Number(button.dataset.price);

        const existingProduct = cart.find(function (item) {
            return item.name === name;
        });

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        updateCart();

    });

});

// Update Cart
function updateCart() {

    cartCount.textContent = cart.reduce(function (total, item) {
        return total + item.quantity;
    }, 0);

    cartItems.innerHTML = "";

    let total = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty.</p>";
    }

    cart.forEach(function (item, index) {

        total += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        const name = document.createElement("span");
        name.textContent = `${item.name} x ${item.quantity}`;

        const price = document.createElement("strong");
        price.textContent = `$${(item.price * item.quantity).toFixed(2)}`;

        const remove = document.createElement("button");
        remove.className = "remove-item";
        remove.textContent = "Remove";

        remove.addEventListener("click", function () {
            cart.splice(index, 1);
            updateCart();
        });

        div.append(name, price, remove);
        cartItems.appendChild(div);
    });

    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

// Open Cart
cartBtn.addEventListener("click", function () {
    cartModal.classList.add("active");
    cartModal.setAttribute("aria-hidden", "false");
});

// Close Cart
closeCart.addEventListener("click", function () {
    cartModal.classList.remove("active");
    cartModal.setAttribute("aria-hidden", "true");
});

// Close cart by clicking outside
cartModal.addEventListener("click", function (event) {
    if (event.target === cartModal) {
        cartModal.classList.remove("active");
        cartModal.setAttribute("aria-hidden", "true");
    }
});

// Checkout
document.getElementById("checkoutBtn").addEventListener("click", function () {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for your order! Checkout is a demo.");
    cart = [];
    updateCart();

    cartModal.classList.remove("active");
    cartModal.setAttribute("aria-hidden", "true");
});

// Contact Form
document.getElementById("contactForm").addEventListener("submit", function (event) {

    event.preventDefault();

    alert("Thank you! Your message has been received in this demo.");

    this.reset();

});
