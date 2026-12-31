// PRODUCT DATA
const products = [
    {
        id: 1,
        name: "Sport Shoes",
        category: "Fashion",
        price: 1499,
        description: "Comfortable everyday footwear",
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
    },
    {
        id: 2,
        name: "Classic Watch",
        category: "Accessories",
        price: 999,
        description: "Elegant and stylish design",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
    },
    {
        id: 3,
        name: "Fashion Bag",
        category: "Fashion",
        price: 1299,
        description: "Perfect for everyday use",
        image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
    },
    {
        id: 4,
        name: "Headphones",
        category: "Electronics",
        price: 1799,
        description: "Enjoy your favourite music",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
    },
    {
        id: 5,
        name: "Digital Camera",
        category: "Electronics",
        price: 4999,
        description: "Capture your best moments",
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=500"
    },
    {
        id: 6,
        name: "Luxury Perfume",
        category: "Accessories",
        price: 899,
        description: "Fresh and long-lasting fragrance",
        image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=500"
    },
    {
        id: 7,
        name: "Table Lamp",
        category: "Home",
        price: 799,
        description: "Beautiful lamp for your room",
        image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=500"
    },
    {
        id: 8,
        name: "Decor Vase",
        category: "Home",
        price: 599,
        description: "Give your home a stylish look",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=500"
    }
];


// GET HTML ELEMENTS
const productContainer =
    document.getElementById("productContainer");

const searchInput =
    document.getElementById("searchInput");

const noProducts =
    document.getElementById("noProducts");


// LOAD CART FROM LOCAL STORAGE
let cart = [];

try {
    cart = JSON.parse(localStorage.getItem("shopEaseCart")) || [];
} catch (error) {
    cart = [];
}


// SAVE CART
function saveCart() {
    localStorage.setItem("shopEaseCart", JSON.stringify(cart));
}


// DISPLAY PRODUCTS
function displayProducts(items) {

    productContainer.innerHTML = "";

    noProducts.style.display =
        items.length === 0 ? "block" : "none";

    items.forEach(product => {

        const card = document.createElement("div");

        card.className = "product-card";

        card.innerHTML = `
            <img src="${product.image}"
                 alt="${product.name}">

            <h3>${product.name}</h3>

            <p>${product.description}</p>

            <h4>₹${product.price.toLocaleString("en-IN")}</h4>

            <button class="add-btn"
                    data-id="${product.id}">
                Add to Cart
            </button>
        `;

        productContainer.appendChild(card);
    });
}


// INITIAL DISPLAY
displayProducts(products);


// ADD PRODUCT TO CART
productContainer.addEventListener("click", function(event) {

    if (event.target.classList.contains("add-btn")) {

        const id = Number(event.target.dataset.id);

        const existingItem = cart.find(item => item.id === id);

        if (existingItem) {
            existingItem.quantity++;
        } else {
            cart.push({
                id: id,
                quantity: 1
            });
        }

        saveCart();
        updateCart();

        alert("Product added to cart!");
    }
});


// UPDATE CART
function updateCart() {

    const cartItems = document.getElementById("cartItems");

    const cartCount = document.getElementById("cartCount");

    const cartTotal = document.getElementById("cartTotal");

    cartItems.innerHTML = "";

    let total = 0;
    let count = 0;

    cart.forEach(item => {

        const product = products.find(p => p.id === item.id);

        if (!product) return;

        total += product.price * item.quantity;

        count += item.quantity;

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `
            <div>
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString("en-IN")}</p>
            </div>

            <div class="quantity">

                <button data-action="minus"
                        data-id="${item.id}">−</button>

                <span>${item.quantity}</span>

                <button data-action="plus"
                        data-id="${item.id}">+</button>

                <button class="remove-btn"
                        data-action="remove"
                        data-id="${item.id}">
                    Remove
                </button>

            </div>
        `;

        cartItems.appendChild(div);
    });

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cartCount.textContent = count;

    cartTotal.textContent = total.toLocaleString("en-IN");

    saveCart();
}


// CART QUANTITY AND REMOVE BUTTONS
document.getElementById("cartItems")
.addEventListener("click", function(event) {

    const action = event.target.dataset.action;

    const id = Number(event.target.dataset.id);

    if (!action) return;

    const item = cart.find(p => p.id === id);

    if (!item) return;

    if (action === "plus") {
        item.quantity++;
    }

    else if (action === "minus") {
        item.quantity--;

        if (item.quantity <= 0) {
            cart = cart.filter(p => p.id !== id);
        }
    }

    else if (action === "remove") {
        cart = cart.filter(p => p.id !== id);
    }

    updateCart();
});


// OPEN AND CLOSE MODALS
function openModal(id) {
    document.getElementById(id).classList.add("show");
}

function closeModal(id) {
    document.getElementById(id).classList.remove("show");
}


// CART BUTTON
document.getElementById("cartBtn")
.addEventListener("click", function() {

    updateCart();

    openModal("cartModal");
});


// LOGIN BUTTON
document.getElementById("loginBtn")
.addEventListener("click", function() {

    openModal("loginModal");
});


// CLOSE BUTTONS
document.querySelectorAll(".close-btn")
.forEach(button => {

    button.addEventListener("click", function() {

        closeModal(this.dataset.close);

    });
});


// CLOSE MODAL WHEN CLICKING OUTSIDE
document.querySelectorAll(".modal")
.forEach(modal => {

    modal.addEventListener("click", function(event) {

        if (event.target === modal) {
            modal.classList.remove("show");
        }

    });
});


// SEARCH PRODUCTS
function searchProducts() {

    const query = searchInput.value.toLowerCase().trim();

    const filtered = products.filter(product =>

        product.name.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query)

    );

    displayProducts(filtered);

    document.getElementById("products")
    .scrollIntoView({ behavior: "smooth" });
}

document.getElementById("searchBtn")
.addEventListener("click", searchProducts);

searchInput.addEventListener("input", searchProducts);


// CATEGORY FILTER
document.querySelectorAll(".category-card")
.forEach(button => {

    button.addEventListener("click", function() {

        const category = this.dataset.category;

        const filtered = products.filter(product =>
            product.category === category
        );

        displayProducts(filtered);

        document.querySelectorAll(".category-card")
        .forEach(card => card.classList.remove("active"));

        this.classList.add("active");

        document.getElementById("products")
        .scrollIntoView({ behavior: "smooth" });

    });

});


// SHOW ALL PRODUCTS
document.getElementById("showAll")
.addEventListener("click", function() {

    displayProducts(products);

    searchInput.value = "";

    document.querySelectorAll(".category-card")
    .forEach(card => card.classList.remove("active"));

});


// LOGIN FORM
document.getElementById("loginForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("userName").value;

    document.getElementById("loginMessage").textContent =
        "Welcome, " + name + "! Demo login successful.";

    document.getElementById("loginBtn").textContent = "Welcome!";

});


// CHECKOUT BUTTON
document.getElementById("checkoutBtn")
.addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    closeModal("cartModal");

    openModal("checkoutModal");

});


// CHECKOUT FORM
document.getElementById("checkoutForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value;

    const orderId = "SE" + Date.now().toString().slice(-6);

    alert(
        "Thank you, " + name + "!\n" +
        "Your demo order has been placed.\n" +
        "Order ID: " + orderId
    );

    cart = [];

    updateCart();

    this.reset();

    closeModal("checkoutModal");

    closeModal("cartModal");

});


// FIRST CART UPDATE
updateCart();