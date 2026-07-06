// ===============================
// CURRENT YEAR IN FOOTER
// ===============================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}

// ===============================
// CART STATE
// ===============================

let cart = JSON.parse(localStorage.getItem("cart")) || [];

function updateCartCount() {
    const countEls = document.querySelectorAll("#cart-count");
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    countEls.forEach((el) => {
        el.textContent = totalItems;
    });
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
    updateCartCount();
}

function addToCart(product) {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
}

function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
}

function changeQuantity(id, change) {
    cart = cart.map((item) => {
        if (item.id === id) {
            const updatedQty = item.quantity + change;
            return { ...item, quantity: updatedQty > 0 ? updatedQty : 0 };
        }
        return item;
    }).filter((item) => item.quantity > 0);

    saveCart();
    renderCart();
}

function renderCart() {
    const cartList = document.getElementById("cart-items-list");

    if (!cartList) return;

    if (cart.length === 0) {
        cartList.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Add a few products to get started.</p>
                <a href="products.html" class="btn">Browse Products</a>
            </div>
        `;
        updateSummary(0, 0);
        return;
    }

    cartList.innerHTML = cart.map((item) => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div>
                <h3>${item.name}</h3>
                <p class="price">₹${item.price.toLocaleString()}</p>
                <div class="qty-controls">
                    <button class="qty-btn" data-action="decrease" data-id="${item.id}">-</button>
                    <span>${item.quantity}</span>
                    <button class="qty-btn" data-action="increase" data-id="${item.id}">+</button>
                </div>
            </div>
            <div>
                <p class="price">₹${(item.price * item.quantity).toLocaleString()}</p>
                <button class="remove-btn" data-id="${item.id}">Remove</button>
            </div>
        </div>
    `).join("");

    const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    updateSummary(subtotal, subtotal);
}

function updateSummary(subtotal, total) {
    const subtotalEl = document.getElementById("subtotal");
    const totalEl = document.getElementById("total");

    if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
    if (totalEl) totalEl.textContent = `₹${total.toLocaleString()}`;
}

function bindCartEvents() {
    const cartList = document.getElementById("cart-items-list");

    if (!cartList) return;

    cartList.addEventListener("click", (event) => {
        const target = event.target;

        if (target.classList.contains("qty-btn")) {
            const id = target.dataset.id;
            const action = target.dataset.action;
            changeQuantity(id, action === "increase" ? 1 : -1);
        }

        if (target.classList.contains("remove-btn")) {
            removeFromCart(target.dataset.id);
        }
    });
}

// ===============================
// MOBILE MENU
// ===============================

const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// ===============================
// DARK / LIGHT MODE
// ===============================

const themeBtn = document.getElementById("theme-toggle");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");

    if (themeBtn) {
        themeBtn.innerHTML = theme === "dark"
            ? '<i class="fas fa-sun"></i>'
            : '<i class="fas fa-moon"></i>';
        themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
        themeBtn.setAttribute("title", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
    }
}

if (themeBtn) {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

    applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

    themeBtn.addEventListener("click", () => {
        const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
        localStorage.setItem("theme", newTheme);
        applyTheme(newTheme);
    });
}

// ===============================
// BACK TO TOP BUTTON
// ===============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (!topBtn) return;

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ===============================
// PRODUCT SEARCH
// ===============================

const searchInput = document.getElementById("searchInput");
const products = document.querySelectorAll(".menu-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const value = searchInput.value.toLowerCase();

        products.forEach((product) => {

            const title = product.querySelector("h3").textContent.toLowerCase();

            if (title.includes(value)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

}

// ===============================
// CATEGORY FILTER
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");

function applyFilter(filter) {
    products.forEach((product) => {
        const matches = filter === "all" || product.classList.contains(filter);
        product.style.display = matches ? "block" : "none";
    });

    filterButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.filter === filter);
    });
}

filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const filter = button.dataset.filter;
        applyFilter(filter);
    });
});

const urlFilter = new URLSearchParams(window.location.search).get("filter");
if (urlFilter) {
    applyFilter(urlFilter);
} else {
    applyFilter("all");
}// ===============================
// ADD TO CART BUTTONS
// ===============================

const addToCartButtons = document.querySelectorAll(".add-to-cart");

addToCartButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const card = button.closest(".product-card, .menu-card");
        const name = card?.querySelector("h3")?.textContent || button.dataset.name || "Product";
        const priceText = card?.querySelector(".price, span")?.textContent || button.dataset.price || "0";
        const image = card?.querySelector("img")?.getAttribute("src") || "images/product1.jpg";
        const price = Number(priceText.replace(/[^0-9]/g, ""));
        const id = button.dataset.id || name.toLowerCase().replace(/\s+/g, "-");

        addToCart({ id, name, price, image });
        button.textContent = "Added";
        button.disabled = true;

        setTimeout(() => {
            button.textContent = "Add to Cart";
            button.disabled = false;
        }, 1000);
    });
});

// ===============================
// CONTACT FORM VALIDATION
// ===============================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const message = document.getElementById("message").value.trim();

        const formMessage = document.getElementById("formMessage");

        const emailPattern =
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        const phonePattern =
            /^[0-9]{10}$/;

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            subject === "" ||
            message === ""
        ) {
            formMessage.style.color = "red";
            formMessage.textContent =
                "Please fill in all fields.";
            return;
        }

        if (!emailPattern.test(email)) {
            formMessage.style.color = "red";
            formMessage.textContent =
                "Please enter a valid email address.";
            return;
        }

        if (!phonePattern.test(phone)) {
            formMessage.style.color = "red";
            formMessage.textContent =
                "Phone number must contain exactly 10 digits.";
            return;
        }

        formMessage.style.color = "green";
        formMessage.textContent =
            "Message sent successfully!";

        contactForm.reset();

    });

}

// ===============================
// NEWSLETTER SUBSCRIPTION
// ===============================

const newsletterForms =
    document.querySelectorAll(".newsletter form");

newsletterForms.forEach(form => {

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const emailInput =
            form.querySelector("input");

        if (emailInput.value.trim() === "") {

            alert("Please enter your email.");

            return;

        }

        alert("Thank you for subscribing!");

        form.reset();

    });

});

// ===============================
// SMOOTH SCROLL
// ===============================

updateCartCount();
bindCartEvents();
renderCart();

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target =
            document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});

// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements = document.querySelectorAll(
    ".feature-card, .product-card, .menu-card, .category-card, .testimonial-card, .faq-item"
);

function revealOnScroll() {

    const windowHeight = window.innerHeight;

    revealElements.forEach(element => {

        const top =
            element.getBoundingClientRect().top;

        if (top < windowHeight - 100) {

            element.style.opacity = "1";
            element.style.transform = "translateY(0)";

        }

    });

}

revealElements.forEach(element => {

    element.style.opacity = "0";
    element.style.transform = "translateY(40px)";
    element.style.transition =
        "all 0.6s ease";

});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);

// ===============================
// ACTIVE NAVIGATION LINK
// ===============================

const currentPage =
    window.location.pathname.split("/").pop();

document.querySelectorAll(".nav-links a").forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});

// ===============================
// SIMPLE ADD TO CART BUTTON
// ===============================

const cartButtons =
    document.querySelectorAll(".product-card .btn, .menu-card .btn");

cartButtons.forEach(button => {

    button.addEventListener("click", () => {

        alert("Product added to cart!");

    });

});

// ===============================
// PAGE LOADER EFFECT
// ===============================

window.addEventListener("load", () => {

    document.body.style.opacity = "1";

});

// Initial page fade-in
document.body.style.opacity = "0";
document.body.style.transition = "opacity 0.5s ease-in-out";